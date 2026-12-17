"""End-to-end API tests for the FD Manager FastAPI + SQLite backend."""

from __future__ import annotations

import base64
import hashlib
import json
import re
from pathlib import Path
from typing import Iterator

import pytest
from fastapi.testclient import TestClient

from app.config import REPO_ROOT, Settings
from app.main import create_app


def _sample_deposit(**overrides: object) -> dict[str, object]:
    base: dict[str, object] = {
        "id": "fd_1",
        "fdNo": "FD-001",
        "holder": "Aarav Sharma",
        "bank": "Nabil Bank",
        "holderType": "individual",
        "principal": 100000,
        "rate": 10.5,
        "startDate": "2082-01-01",
        "maturityDate": "2083-01-01",
        "durationValue": 12,
        "durationUnit": "months",
        "compounding": "quarterly",
        "payout": "quarterly",
        "status": "active",
        "tags": ["tax-saving"],
        "payouts": [{"id": "p1", "date": "2082-04-01", "gross": 2500}],
        "certificates": [],
    }
    base.update(overrides)
    return base


def _make_client(tmp_path: Path, **overrides: object) -> Iterator[TestClient]:
    settings = Settings(
        db_path=tmp_path / "test.db",
        index_html_path=REPO_ROOT / "index.html",
        **overrides,  # type: ignore[arg-type]
    )
    app = create_app(settings)
    with TestClient(app) as client:
        yield client


@pytest.fixture()
def client(tmp_path: Path) -> Iterator[TestClient]:
    yield from _make_client(tmp_path)


def test_health_and_version(client: TestClient) -> None:
    pkg = json.loads((REPO_ROOT / "package.json").read_text(encoding="utf-8"))
    res = client.get("/api/health")
    assert res.status_code == 200
    body = res.json()
    assert body["status"] == "ok"
    assert body["version"] == pkg["version"]
    assert body["storage"] == "sqlite"
    assert body["authRequired"] is False
    assert body["counts"] == {"deposits": 0, "kv": 0, "audit": 0, "attachments": 0}
    assert res.headers["x-content-type-options"] == "nosniff"
    assert res.headers["cache-control"] == "no-store"


def test_index_html_rewrites_csp_and_preserves_script_hash(
    client: TestClient, tmp_path: Path
) -> None:
    disk_html = (REPO_ROOT / "index.html").read_text(encoding="utf-8")
    assert "connect-src 'none'" in disk_html
    disk_head = re.sub(r"<script>[\s\S]*?</script>", "", disk_html)
    assert '<meta name="fd-api-base"' not in disk_head

    res = client.get("/")
    assert res.status_code == 200
    assert "text/html" in res.headers["content-type"]
    served = res.text
    assert "connect-src 'self'" in served
    assert "connect-src 'none'" not in served
    assert '<meta name="fd-api-base" content="/api">' in served
    assert "x-frame-options" not in res.headers

    # Inline script bytes and CSP sha256 hash remain identical to disk index.html.
    script_m = re.search(r"<script>([\s\S]*?)</script>", served)
    assert script_m is not None
    digest = base64.b64encode(hashlib.sha256(script_m.group(1).encode("utf-8")).digest()).decode()
    assert f"script-src 'sha256-{digest}'" in served

    # Optional deny_frame=True adds X-Frame-Options: DENY.
    for strict in _make_client(tmp_path / "strict", deny_frame=True):
        r2 = strict.get("/index.html")
        assert r2.status_code == 200
        assert r2.headers["x-frame-options"] == "DENY"


def test_deposits_crud_filters_and_summary(client: TestClient) -> None:
    d1 = _sample_deposit(id="fd_1", principal=100000, rate=6.0, bank="Nabil Bank", holder="Aarav")
    d2 = _sample_deposit(id="fd_2", principal=900000, rate=10.0, bank="NIC Asia", holder="Sita", status="matured")
    d3 = _sample_deposit(id="fd_3", principal=500000, rate=2.0, bank="Nabil Bank", status="closed")

    assert client.post("/api/deposits", json=d1).status_code == 201
    assert client.put("/api/deposits/fd_2", json=d2).status_code == 200
    assert client.post("/api/deposits/bulk", json={"deposits": [d3]}).json() == {"saved": 1}

    # Path/body id mismatch rejected
    assert client.put("/api/deposits/wrong", json=d1).status_code == 400

    # Extra fields preserved losslessly
    fetched = client.get("/api/deposits/fd_1").json()
    assert fetched["tags"] == ["tax-saving"]
    assert fetched["payouts"] == [{"id": "p1", "date": "2082-04-01", "gross": 2500}]

    # Filters
    assert [d["id"] for d in client.get("/api/deposits?status=active").json()] == ["fd_1"]
    assert len(client.get("/api/deposits?bank=Nabil Bank").json()) == 2
    assert [d["id"] for d in client.get("/api/deposits?q=sita").json()] == ["fd_2"]

    # Summary: weighted avg across non-closed (100k*6 + 900k*10)/1M = 9.6
    summary = client.get("/api/deposits/summary").json()
    assert summary["totalCount"] == 3
    assert summary["activeCount"] == 1
    assert summary["maturedCount"] == 1
    assert summary["closedCount"] == 1
    assert summary["totalPrincipal"] == 1500000.0
    assert summary["activePrincipal"] == 1000000.0
    assert summary["weightedAvgRate"] == pytest.approx(9.6, abs=1e-4)

    # Delete & 404
    assert client.delete("/api/deposits/fd_1").status_code == 200
    assert client.get("/api/deposits/fd_1").status_code == 404
    assert client.delete("/api/deposits/fd_1").status_code == 404

    assert client.post("/api/deposits/bulk-delete", json={"ids": ["fd_2", "fd_3"]}).json() == {"deleted": 2}
    assert client.get("/api/deposits").json() == []


def test_validation_rejects_bad_inputs_and_prototype_pollution(client: TestClient) -> None:
    assert client.post("/api/deposits", json=_sample_deposit(principal=-1)).status_code == 422
    assert client.post("/api/deposits", json=_sample_deposit(rate=55)).status_code == 422
    assert client.post("/api/deposits", json=_sample_deposit(startDate="not-a-date")).status_code == 422
    assert client.post("/api/deposits", json=_sample_deposit(id="../bad")).status_code == 422

    # Prototype-polluting key in extra fields and kv
    raw_dep = json.dumps(_sample_deposit(extra={"__proto__": {"polluted": True}}))
    assert client.post("/api/deposits", content=raw_dep, headers={"Content-Type": "application/json"}).status_code == 422

    raw_kv = json.dumps({"v": {"constructor": {"x": 1}}})
    assert client.put("/api/kv/prefs", content=raw_kv, headers={"Content-Type": "application/json"}).status_code == 422

    # Executable attachment MIME rejected
    for bad_mime in ("image/svg+xml", "text/html", "application/javascript"):
        res = client.post(
            "/api/attachments",
            json={"id": "att_bad", "name": "x", "type": bad_mime, "size": 4, "dataUrl": f"data:{bad_mime};base64,AAAA"},
        )
        assert res.status_code == 422


def test_kv_audit_and_attachments_crud(client: TestClient) -> None:
    assert client.get("/api/kv/missing").status_code == 404
    assert client.put("/api/kv/prefs", json={"v": {"lang": "en", "accent": "teal"}}).status_code == 200
    assert client.get("/api/kv/prefs").json() == {"k": "prefs", "v": {"lang": "en", "accent": "teal"}}
    assert len(client.get("/api/kv").json()) == 1
    assert client.delete("/api/kv/prefs").status_code == 200
    assert client.get("/api/kv/prefs").status_code == 404

    a1 = client.post("/api/audit", json={"action": "add", "detail": "first"}).json()
    a2 = client.post("/api/audit", json={"action": "edit", "detail": "second"}).json()
    assert a2["id"] > a1["id"]
    assert [x["detail"] for x in client.get("/api/audit?limit=1").json()] == ["second"]
    assert client.delete("/api/audit").json() == {"deleted": 2}

    att = {
        "id": "att_1",
        "name": "cert.pdf",
        "type": "application/pdf",
        "size": 3,
        "dataUrl": "data:application/pdf;base64,YWJj",
    }
    assert client.put("/api/attachments/att_1", json=att).status_code == 200
    assert client.get("/api/attachments/att_1").json()["name"] == "cert.pdf"
    assert client.delete("/api/attachments/att_1").status_code == 200
    assert client.get("/api/attachments/att_1").status_code == 404


def test_atomic_commit_and_rollback(client: TestClient) -> None:
    # Failed op #2 rolls back op #1 and op #3
    res = client.post(
        "/api/store/commit",
        json={
            "ops": [
                {"type": "deposits.put", "value": _sample_deposit(id="rollback_me")},
                {"type": "deposits.put", "value": _sample_deposit(id="bad", rate=999)},
                {"type": "kv.set", "key": "prefs", "value": {"lang": "en"}},
            ]
        },
    )
    assert res.status_code == 400
    assert client.get("/api/deposits/rollback_me").status_code == 404
    assert client.get("/api/kv/prefs").status_code == 404

    # Unknown op rejected (422) without partial writes
    res2 = client.post(
        "/api/store/commit",
        json={
            "ops": [
                {"type": "deposits.put", "value": _sample_deposit(id="rollback_2")},
                {"type": "not.a.real.op"},
            ]
        },
    )
    assert res2.status_code == 422
    assert client.get("/api/deposits/rollback_2").status_code == 404

    # Valid multi-store commit applies cleanly
    ok = client.post(
        "/api/store/commit",
        json={
            "ops": [
                {"type": "deposits.put", "value": _sample_deposit(id="fd_ok")},
                {"type": "kv.set", "key": "calcScenarios", "value": [{"id": "c1", "tool": "emi"}]},
                {"type": "audit.add", "value": {"action": "commit"}},
                {
                    "type": "attachments.put",
                    "value": {
                        "id": "att_ok",
                        "name": "a.png",
                        "type": "image/png",
                        "size": 3,
                        "dataUrl": "data:image/png;base64,YWJj",
                    },
                },
            ]
        },
    )
    assert ok.status_code == 200
    assert ok.json() == {"ok": True, "applied": 4}
    snap = client.get("/api/store/snapshot").json()
    assert len(snap["deposits"]) == 1
    assert len(snap["kv"]) == 1
    assert len(snap["audit"]) == 1
    assert len(snap["attachments"]) == 1


def test_backup_export_and_restore_preserves_pin(client: TestClient) -> None:
    client.put("/api/kv/pinEnabled", json={"v": True})
    client.put("/api/kv/pinHash", json={"v": "secret-hash"})
    client.put("/api/kv/calcScenarios", json={"v": [{"id": "s1", "tool": "emi"}]})
    client.post("/api/deposits", json=_sample_deposit(id="fd_old"))

    backup = client.get("/api/backup").json()
    assert backup["appVersion"] == 3
    assert "pinEnabled" not in backup
    assert "pinHash" not in backup
    assert [d["id"] for d in backup["deposits"]] == ["fd_old"]

    # Merge adds new deposit and merges scenarios by id
    incoming = {
        "appVersion": 3,
        "deposits": [_sample_deposit(id="fd_new")],
        "calcScenarios": [{"id": "s2", "tool": "sip"}],
        "brand": {"name": "Himal Co"},
        "taxRates": {"individual": 6, "organization": 15},
    }
    r_merge = client.post("/api/backup/restore", json={"mode": "merge", "payload": incoming})
    assert r_merge.status_code == 200
    assert {d["id"] for d in client.get("/api/deposits").json()} == {"fd_old", "fd_new"}
    assert {s["id"] for s in client.get("/api/kv/calcScenarios").json()["v"]} == {"s1", "s2"}
    assert client.get("/api/kv/brand").json()["v"] == {"name": "Himal Co"}

    # Replace drops old records and scenarios but keeps PIN keys untouched
    r_rep = client.post(
        "/api/backup/restore",
        json={"mode": "replace", "payload": {"appVersion": 3, "deposits": [_sample_deposit(id="fd_only")]}},
    )
    assert r_rep.status_code == 200
    assert [d["id"] for d in client.get("/api/deposits").json()] == ["fd_only"]
    assert client.get("/api/kv/calcScenarios").status_code == 404
    assert client.get("/api/kv/pinEnabled").json()["v"] is True
    assert client.get("/api/kv/pinHash").json()["v"] == "secret-hash"


def test_optional_api_token_auth(tmp_path: Path) -> None:
    token = "test-secret-token-12345"
    for c in _make_client(tmp_path, api_token=token):
        h = c.get("/api/health").json()
        assert h["authRequired"] is True
        assert "counts" not in h

        assert c.get("/api/deposits").status_code == 401
        assert c.get("/api/deposits", headers={"Authorization": "Bearer wrong"}).status_code == 401
        assert c.get("/api/deposits", headers={"Authorization": f"Bearer {token}"}).status_code == 200
        assert c.get("/api/deposits", headers={"X-API-Key": token}).status_code == 200


def test_body_size_limit_and_persistence_across_restart(tmp_path: Path) -> None:
    for c in _make_client(tmp_path, max_body_bytes=512):
        assert c.post("/api/deposits", json=_sample_deposit(id="fd_persist")).status_code == 201
        too_big = {"v": "x" * 1024}
        assert c.put("/api/kv/prefs", json=too_big).status_code == 413

    # Fresh app instance against the same SQLite file sees persisted data
    for c2 in _make_client(tmp_path):
        assert c2.get("/api/deposits/fd_persist").status_code == 200


def test_bootstrap_single_round_trip_and_gzip(client: TestClient, tmp_path: Path) -> None:
    client.post("/api/deposits", json=_sample_deposit(id="fd_b1"))
    client.put("/api/kv/prefs", json={"v": {"lang": "en", "accent": "emerald"}})
    for i in range(60):
        client.post("/api/audit", json={"action": "ev", "detail": f"n{i}"})
    client.post(
        "/api/attachments",
        json={"id": "att_heavy", "name": "big.bin", "type": "application/octet-stream", "size": 3, "dataUrl": "data:application/octet-stream;base64,YWJj"},
    )

    res = client.get("/api/store/bootstrap?auditLimit=50")
    assert res.status_code == 200
    body = res.json()
    assert body["status"] == "ok"
    assert body["storage"] == "sqlite"
    assert "attachments" not in body
    assert [d["id"] for d in body["deposits"]] == ["fd_b1"]
    assert body["kv"]["prefs"] == {"lang": "en", "accent": "emerald"}
    assert len(body["audit"]) == 50
    assert body["audit"][0]["detail"] == "n10"
    assert body["audit"][-1]["detail"] == "n59"

    # Protected by API token when enabled
    for auth_c in _make_client(tmp_path / "auth_boot", api_token="tok-boot"):
        assert auth_c.get("/api/store/bootstrap").status_code == 401
        assert auth_c.get("/api/store/bootstrap", headers={"Authorization": "Bearer tok-boot"}).status_code == 200

    # GZip compresses GET / significantly
    gz = client.get("/", headers={"Accept-Encoding": "gzip"})
    assert gz.status_code == 200
    assert gz.headers.get("content-encoding") == "gzip"
