"""SQLite repository matching the frontend Store API and atomic commit semantics."""

from __future__ import annotations

import json
import sqlite3
from datetime import datetime, timezone
from typing import Any

from pydantic import ValidationError

from .db import Database
from .models import (
    Attachment,
    AuditEntryCreate,
    CommitOp,
    Deposit,
    ID_RE,
    KV_KEY_RE,
    PIN_KV_KEYS,
    assert_safe_json,
)


class StoreError(ValueError):
    """Caller/validation error raised inside a storage operation (triggers rollback)."""


def _utc_now() -> str:
    return datetime.now(timezone.utc).isoformat().replace("+00:00", "Z")


def _dump_json(value: Any) -> str:
    return json.dumps(value, ensure_ascii=False, allow_nan=False, separators=(",", ":"))


def _validate_kv_key(key: str) -> str:
    if not isinstance(key, str) or not KV_KEY_RE.match(key):
        raise StoreError(f"Invalid kv key: {key!r}")
    return key


def _validate_id(item_id: str, label: str = "id") -> str:
    if not isinstance(item_id, str) or not ID_RE.match(item_id):
        raise StoreError(f"Invalid {label}: {item_id!r}")
    return item_id


def _upsert_deposit(conn: sqlite3.Connection, dep: Deposit) -> dict[str, Any]:
    now = _utc_now()
    doc = dep.model_dump(mode="json")
    doc.setdefault("createdAt", now)
    doc["updatedAt"] = doc.get("updatedAt") or now
    conn.execute(
        """
        INSERT INTO deposits (
            id, holder, bank, fd_no, principal, rate,
            start_date, maturity_date, status, updated_at, data
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(id) DO UPDATE SET
            holder = excluded.holder,
            bank = excluded.bank,
            fd_no = excluded.fd_no,
            principal = excluded.principal,
            rate = excluded.rate,
            start_date = excluded.start_date,
            maturity_date = excluded.maturity_date,
            status = excluded.status,
            updated_at = excluded.updated_at,
            data = excluded.data
        """,
        (
            dep.id,
            dep.holder,
            dep.bank,
            dep.fdNo,
            float(dep.principal),
            float(dep.rate),
            dep.startDate,
            dep.maturityDate,
            dep.status,
            doc["updatedAt"],
            _dump_json(doc),
        ),
    )
    return doc


def _upsert_kv(conn: sqlite3.Connection, key: str, value: Any) -> dict[str, Any]:
    _validate_kv_key(key)
    assert_safe_json(value)
    conn.execute(
        """
        INSERT INTO kv (k, v, updated_at) VALUES (?, ?, ?)
        ON CONFLICT(k) DO UPDATE SET
            v = excluded.v,
            updated_at = excluded.updated_at
        """,
        (key, _dump_json(value), _utc_now()),
    )
    return {"k": key, "v": value}


def _insert_audit(conn: sqlite3.Connection, entry: AuditEntryCreate) -> dict[str, Any]:
    doc = entry.model_dump(mode="json")
    ts = doc.get("ts")
    ts_str = str(ts) if ts is not None else _utc_now()
    doc.setdefault("ts", ts_str)
    explicit_id = doc.get("id")
    if explicit_id is not None:
        conn.execute(
            "INSERT OR REPLACE INTO audit (id, ts, data) VALUES (?, ?, ?)",
            (int(explicit_id), ts_str, _dump_json(doc)),
        )
        return doc
    doc.pop("id", None)
    cur = conn.execute(
        "INSERT INTO audit (ts, data) VALUES (?, ?)",
        (ts_str, _dump_json(doc)),
    )
    doc["id"] = int(cur.lastrowid)
    conn.execute("UPDATE audit SET data = ? WHERE id = ?", (_dump_json(doc), doc["id"]))
    return doc


def _upsert_attachment(conn: sqlite3.Connection, att: Attachment) -> dict[str, Any]:
    doc = att.model_dump(mode="json")
    conn.execute(
        """
        INSERT INTO attachments (id, name, type, size, updated_at, data)
        VALUES (?, ?, ?, ?, ?, ?)
        ON CONFLICT(id) DO UPDATE SET
            name = excluded.name,
            type = excluded.type,
            size = excluded.size,
            updated_at = excluded.updated_at,
            data = excluded.data
        """,
        (att.id, att.name, att.type, int(att.size), _utc_now(), _dump_json(doc)),
    )
    return doc


class StoreRepository:
    """Data-access facade used by all FastAPI routers."""

    def __init__(self, db: Database) -> None:
        self.db = db

    # ---------- deposits ----------

    def list_deposits(
        self,
        *,
        status: str | None = None,
        bank: str | None = None,
        holder: str | None = None,
        q: str | None = None,
    ) -> list[dict[str, Any]]:
        clauses: list[str] = []
        params: list[Any] = []
        if status:
            clauses.append("status = ?")
            params.append(status)
        if bank:
            clauses.append("bank = ?")
            params.append(bank)
        if holder:
            clauses.append("holder = ?")
            params.append(holder)
        if q:
            like = f"%{q.lower()}%"
            clauses.append(
                "(LOWER(holder) LIKE ? OR LOWER(bank) LIKE ? OR LOWER(fd_no) LIKE ?)"
            )
            params.extend([like, like, like])
        where = f" WHERE {' AND '.join(clauses)}" if clauses else ""
        sql = f"SELECT data FROM deposits{where} ORDER BY rowid DESC"
        with self.db.connect() as conn:
            rows = conn.execute(sql, params).fetchall()
        return [json.loads(r["data"]) for r in rows]

    def get_deposit(self, dep_id: str) -> dict[str, Any] | None:
        _validate_id(dep_id, "deposit id")
        with self.db.connect() as conn:
            row = conn.execute("SELECT data FROM deposits WHERE id = ?", (dep_id,)).fetchone()
        return json.loads(row["data"]) if row else None

    def put_deposit(self, dep: Deposit) -> dict[str, Any]:
        with self.db.transaction() as conn:
            return _upsert_deposit(conn, dep)

    def put_many_deposits(self, deps: list[Deposit]) -> int:
        with self.db.transaction() as conn:
            for dep in deps:
                _upsert_deposit(conn, dep)
        return len(deps)

    def delete_deposit(self, dep_id: str) -> bool:
        _validate_id(dep_id, "deposit id")
        with self.db.transaction() as conn:
            cur = conn.execute("DELETE FROM deposits WHERE id = ?", (dep_id,))
        return cur.rowcount > 0

    def delete_many_deposits(self, ids: list[str]) -> int:
        if not ids:
            return 0
        for item in ids:
            _validate_id(item, "deposit id")
        placeholders = ",".join("?" for _ in ids)
        with self.db.transaction() as conn:
            cur = conn.execute(f"DELETE FROM deposits WHERE id IN ({placeholders})", ids)
        return cur.rowcount

    def clear_deposits(self) -> int:
        with self.db.transaction() as conn:
            cur = conn.execute("DELETE FROM deposits")
        return cur.rowcount

    def deposit_summary(self) -> dict[str, Any]:
        with self.db.connect() as conn:
            rows = conn.execute(
                "SELECT holder, bank, principal, rate, status FROM deposits"
            ).fetchall()
        total_count = len(rows)
        active_count = matured_count = closed_count = 0
        total_principal = active_principal = rate_weighted = 0.0
        by_bank: dict[str, dict[str, Any]] = {}
        by_holder: dict[str, dict[str, Any]] = {}

        for r in rows:
            p = float(r["principal"] or 0.0)
            rate = float(r["rate"] or 0.0)
            st = str(r["status"] or "active")
            total_principal += p
            if st == "closed":
                closed_count += 1
                continue
            if st == "matured":
                matured_count += 1
            else:
                active_count += 1
            active_principal += p
            rate_weighted += p * rate

            b = str(r["bank"] or "Unknown")
            bb = by_bank.setdefault(b, {"bank": b, "count": 0, "principal": 0.0})
            bb["count"] += 1
            bb["principal"] = round(bb["principal"] + p, 2)

            h = str(r["holder"] or "Unknown")
            bh = by_holder.setdefault(h, {"holder": h, "count": 0, "principal": 0.0})
            bh["count"] += 1
            bh["principal"] = round(bh["principal"] + p, 2)

        weighted_avg = round(rate_weighted / active_principal, 4) if active_principal > 0 else 0.0
        return {
            "totalCount": total_count,
            "activeCount": active_count,
            "maturedCount": matured_count,
            "closedCount": closed_count,
            "totalPrincipal": round(total_principal, 2),
            "activePrincipal": round(active_principal, 2),
            "weightedAvgRate": weighted_avg,
            "byBank": sorted(by_bank.values(), key=lambda x: x["principal"], reverse=True),
            "byHolder": sorted(by_holder.values(), key=lambda x: x["principal"], reverse=True),
        }

    # ---------- kv ----------

    def list_kv(self) -> list[dict[str, Any]]:
        with self.db.connect() as conn:
            rows = conn.execute("SELECT k, v FROM kv ORDER BY k ASC").fetchall()
        return [{"k": r["k"], "v": json.loads(r["v"])} for r in rows]

    def get_kv(self, key: str) -> tuple[bool, Any]:
        _validate_kv_key(key)
        with self.db.connect() as conn:
            row = conn.execute("SELECT v FROM kv WHERE k = ?", (key,)).fetchone()
        if row is None:
            return False, None
        return True, json.loads(row["v"])

    def set_kv(self, key: str, value: Any) -> dict[str, Any]:
        with self.db.transaction() as conn:
            return _upsert_kv(conn, key, value)

    def delete_kv(self, key: str) -> bool:
        _validate_kv_key(key)
        with self.db.transaction() as conn:
            cur = conn.execute("DELETE FROM kv WHERE k = ?", (key,))
        return cur.rowcount > 0

    def clear_kv(self) -> int:
        with self.db.transaction() as conn:
            cur = conn.execute("DELETE FROM kv")
        return cur.rowcount

    # ---------- audit ----------

    def list_audit(self, *, limit: int | None = None) -> list[dict[str, Any]]:
        with self.db.connect() as conn:
            if limit is not None:
                rows = conn.execute(
                    "SELECT data FROM audit ORDER BY id DESC LIMIT ?", (limit,)
                ).fetchall()
                rows = list(reversed(rows))
            else:
                rows = conn.execute("SELECT data FROM audit ORDER BY id ASC").fetchall()
        return [json.loads(r["data"]) for r in rows]

    def add_audit(self, entry: AuditEntryCreate) -> dict[str, Any]:
        with self.db.transaction() as conn:
            return _insert_audit(conn, entry)

    def clear_audit(self) -> int:
        with self.db.transaction() as conn:
            cur = conn.execute("DELETE FROM audit")
        return cur.rowcount

    # ---------- attachments ----------

    def list_attachments(self) -> list[dict[str, Any]]:
        with self.db.connect() as conn:
            rows = conn.execute("SELECT data FROM attachments ORDER BY rowid ASC").fetchall()
        return [json.loads(r["data"]) for r in rows]

    def get_attachment(self, att_id: str) -> dict[str, Any] | None:
        _validate_id(att_id, "attachment id")
        with self.db.connect() as conn:
            row = conn.execute(
                "SELECT data FROM attachments WHERE id = ?", (att_id,)
            ).fetchone()
        return json.loads(row["data"]) if row else None

    def put_attachment(self, att: Attachment) -> dict[str, Any]:
        with self.db.transaction() as conn:
            return _upsert_attachment(conn, att)

    def delete_attachment(self, att_id: str) -> bool:
        _validate_id(att_id, "attachment id")
        with self.db.transaction() as conn:
            cur = conn.execute("DELETE FROM attachments WHERE id = ?", (att_id,))
        return cur.rowcount > 0

    def clear_attachments(self) -> int:
        with self.db.transaction() as conn:
            cur = conn.execute("DELETE FROM attachments")
        return cur.rowcount

    # ---------- atomic commit ----------

    def commit(self, ops: list[CommitOp]) -> int:
        with self.db.transaction() as conn:
            for op in ops:
                t = op.type
                try:
                    if t == "deposits.put":
                        dep = Deposit.model_validate(op.value)
                        _upsert_deposit(conn, dep)
                    elif t == "deposits.putMany":
                        if not isinstance(op.value, list):
                            raise StoreError("deposits.putMany requires a list")
                        for item in op.value:
                            _upsert_deposit(conn, Deposit.model_validate(item))
                    elif t == "deposits.remove":
                        if not op.id:
                            raise StoreError("deposits.remove requires id")
                        conn.execute(
                            "DELETE FROM deposits WHERE id = ?",
                            (_validate_id(op.id, "deposit id"),),
                        )
                    elif t == "deposits.removeMany":
                        ids = op.ids or []
                        if ids:
                            clean = [_validate_id(i, "deposit id") for i in ids]
                            ph = ",".join("?" for _ in clean)
                            conn.execute(f"DELETE FROM deposits WHERE id IN ({ph})", clean)
                    elif t == "deposits.clear":
                        conn.execute("DELETE FROM deposits")
                    elif t == "kv.set":
                        if not op.key:
                            raise StoreError("kv.set requires key")
                        _upsert_kv(conn, op.key, op.value)
                    elif t == "kv.clear":
                        conn.execute("DELETE FROM kv")
                    elif t == "audit.add":
                        _insert_audit(conn, AuditEntryCreate.model_validate(op.value or {}))
                    elif t == "audit.clear":
                        conn.execute("DELETE FROM audit")
                    elif t == "attachments.put":
                        _upsert_attachment(conn, Attachment.model_validate(op.value))
                    elif t == "attachments.remove":
                        if not op.id:
                            raise StoreError("attachments.remove requires id")
                        conn.execute(
                            "DELETE FROM attachments WHERE id = ?",
                            (_validate_id(op.id, "attachment id"),),
                        )
                    elif t == "attachments.clear":
                        conn.execute("DELETE FROM attachments")
                    else:
                        raise StoreError(f"Unknown storage operation: {t}")
                except ValidationError as exc:
                    raise StoreError(f"Invalid payload for {t}: {exc.errors()[0]['msg']}") from exc
        return len(ops)

    # ---------- snapshot, bootstrap & backup ----------

    def bootstrap(self, *, audit_limit: int = 50) -> dict[str, Any]:
        """Return deposits, all kv pairs (as a dict) and recent audit rows in one read."""
        with self.db.connect() as conn:
            deps = [
                json.loads(r["data"])
                for r in conn.execute("SELECT data FROM deposits ORDER BY rowid DESC")
            ]
            kv = {
                r["k"]: json.loads(r["v"])
                for r in conn.execute("SELECT k, v FROM kv ORDER BY k ASC")
            }
            audit_rows = conn.execute(
                "SELECT data FROM audit ORDER BY id DESC LIMIT ?", (audit_limit,)
            ).fetchall()
            audit = [json.loads(r["data"]) for r in reversed(audit_rows)]
        return {
            "deposits": deps,
            "kv": kv,
            "audit": audit,
        }

    def snapshot(self) -> dict[str, Any]:
        with self.db.connect() as conn:
            deps = [
                json.loads(r["data"])
                for r in conn.execute("SELECT data FROM deposits ORDER BY rowid DESC")
            ]
            kv = [
                {"k": r["k"], "v": json.loads(r["v"])}
                for r in conn.execute("SELECT k, v FROM kv ORDER BY k ASC")
            ]
            audit = [
                json.loads(r["data"])
                for r in conn.execute("SELECT data FROM audit ORDER BY id ASC")
            ]
            atts = [
                json.loads(r["data"])
                for r in conn.execute("SELECT data FROM attachments ORDER BY rowid ASC")
            ]
        return {
            "v": 2,
            "updatedAt": _utc_now(),
            "deposits": deps,
            "kv": kv,
            "audit": audit,
            "attachments": atts,
        }

    def export_backup_v3(self, app_version: str) -> dict[str, Any]:
        snap = self.snapshot()
        kv_map = {
            item["k"]: item["v"] for item in snap["kv"] if item["k"] not in PIN_KV_KEYS
        }
        prefs = kv_map.get("prefs") if isinstance(kv_map.get("prefs"), dict) else {}
        return {
            "app": "FD Manager",
            "appVersion": 3,
            "version": app_version,
            "exportedAt": _utc_now(),
            "developer": "Santosh Phuyal",
            "settings": {
                "lang": prefs.get("lang", "ne"),
                "num": prefs.get("num", "ne"),
                "accent": prefs.get("accent", "indigo"),
                "memory": kv_map.get("memory"),
            },
            "brand": kv_map.get("brand") if isinstance(kv_map.get("brand"), dict) else {},
            "taxRates": kv_map.get("taxRates"),
            "aiBench": kv_map.get("aiBench"),
            "deposits": snap["deposits"],
            "attachments": snap["attachments"],
            "interestRuns": kv_map.get("interestRuns") or [],
            "calcScenarios": kv_map.get("calcScenarios") or [],
            "receipts": kv_map.get("receipts") or [],
            "loans": kv_map.get("loans") or [],
            "rateQuotes": kv_map.get("rateQuotes") or [],
            "tdsCerts": kv_map.get("tdsCerts") or [],
            "trash": kv_map.get("trash") or [],
        }

    def restore_backup(self, payload: dict[str, Any], *, mode: str) -> dict[str, int]:
        """Atomically merge or replace a v2/v3 backup without touching PIN keys."""
        if not isinstance(payload, dict):
            raise StoreError("Backup payload must be a JSON object")
        raw_deps = payload.get("deposits", [])
        if not isinstance(raw_deps, list):
            raise StoreError("Backup deposits must be a list")
        deps = []
        for item in raw_deps:
            try:
                deps.append(Deposit.model_validate(item))
            except ValidationError as exc:
                raise StoreError(f"Invalid deposit in backup: {exc.errors()[0]['msg']}") from exc

        raw_atts = payload.get("attachments", [])
        if not isinstance(raw_atts, list):
            raise StoreError("Backup attachments must be a list")
        atts = []
        for item in raw_atts:
            try:
                atts.append(Attachment.model_validate(item))
            except ValidationError as exc:
                raise StoreError(
                    f"Invalid attachment in backup: {exc.errors()[0]['msg']}"
                ) from exc

        aux_list_keys = (
            "interestRuns",
            "calcScenarios",
            "receipts",
            "loans",
            "rateQuotes",
            "tdsCerts",
            "trash",
        )
        for k in aux_list_keys:
            if k in payload and payload[k] is not None and not isinstance(payload[k], list):
                raise StoreError(f"Backup field {k} must be a list")

        with self.db.transaction() as conn:
            if mode == "replace":
                conn.execute("DELETE FROM deposits")
                conn.execute("DELETE FROM attachments")
                ph = ",".join("?" for _ in PIN_KV_KEYS)
                conn.execute(f"DELETE FROM kv WHERE k NOT IN ({ph})", tuple(PIN_KV_KEYS))

            for dep in deps:
                _upsert_deposit(conn, dep)
            for att in atts:
                _upsert_attachment(conn, att)

            settings = payload.get("settings")
            if isinstance(settings, dict):
                prefs = {
                    k: settings[k]
                    for k in ("lang", "num", "accent")
                    if isinstance(settings.get(k), str)
                }
                if prefs:
                    _upsert_kv(conn, "prefs", prefs)
                if "memory" in settings:
                    _upsert_kv(conn, "memory", settings["memory"])
                if "brand" not in payload and isinstance(settings.get("brand"), dict):
                    _upsert_kv(conn, "brand", settings["brand"])

            for obj_key in ("brand", "taxRates", "aiBench"):
                if obj_key in payload and payload[obj_key] is not None:
                    if not isinstance(payload[obj_key], dict):
                        raise StoreError(f"Backup field {obj_key} must be an object")
                    _upsert_kv(conn, obj_key, payload[obj_key])

            for k in aux_list_keys:
                incoming = payload.get(k)
                if incoming is None:
                    continue
                if mode == "merge":
                    row = conn.execute("SELECT v FROM kv WHERE k = ?", (k,)).fetchone()
                    existing = json.loads(row["v"]) if row else []
                    if isinstance(existing, list):
                        merged: dict[str, Any] = {}
                        anon: list[Any] = []
                        for rec in existing + incoming:
                            if isinstance(rec, dict) and rec.get("id") is not None:
                                merged[str(rec["id"])] = rec
                            else:
                                anon.append(rec)
                        _upsert_kv(conn, k, list(merged.values()) + anon)
                    else:
                        _upsert_kv(conn, k, incoming)
                else:
                    _upsert_kv(conn, k, incoming)

        return {"deposits": len(deps), "attachments": len(atts)}

    def counts(self) -> dict[str, int]:
        with self.db.connect() as conn:
            return {
                table: int(conn.execute(f"SELECT COUNT(*) FROM {table}").fetchone()[0])
                for table in ("deposits", "kv", "audit", "attachments")
            }
