"""Atomic multi-store commit and full snapshot endpoints."""

from __future__ import annotations

from typing import Any

from fastapi import APIRouter, Depends, Query, Request

from ..auth import require_api_token
from ..models import CommitRequest

router = APIRouter(
    prefix="/api/store",
    tags=["store"],
    dependencies=[Depends(require_api_token)],
)


@router.get("/bootstrap")
def bootstrap_state(
    request: Request,
    audit_limit: int = Query(default=50, ge=0, le=500, alias="auditLimit"),
) -> dict[str, Any]:
    """Single-round-trip initial state load (deposits, kv map, recent audit; no attachments)."""
    data = request.app.state.repo.bootstrap(audit_limit=audit_limit)
    return {
        "status": "ok",
        "storage": "sqlite",
        "version": request.app.state.settings.app_version,
        **data,
    }


@router.post("/commit")
def commit_ops(body: CommitRequest, request: Request) -> dict[str, Any]:
    applied = request.app.state.repo.commit(body.ops)
    return {"ok": True, "applied": applied}


@router.get("/snapshot")
def get_snapshot(request: Request) -> dict[str, Any]:
    return request.app.state.repo.snapshot()
