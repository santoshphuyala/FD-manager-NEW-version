"""Audit log endpoints."""

from __future__ import annotations

from typing import Any

from fastapi import APIRouter, Depends, Query, Request, status

from ..auth import require_api_token
from ..models import AuditEntryCreate

router = APIRouter(
    prefix="/api/audit",
    tags=["audit"],
    dependencies=[Depends(require_api_token)],
)


@router.get("")
def list_audit(
    request: Request,
    limit: int | None = Query(default=None, ge=1, le=10000),
) -> list[dict[str, Any]]:
    return request.app.state.repo.list_audit(limit=limit)


@router.post("", status_code=status.HTTP_201_CREATED)
def add_audit(entry: AuditEntryCreate, request: Request) -> dict[str, Any]:
    return request.app.state.repo.add_audit(entry)


@router.delete("")
def clear_audit(request: Request) -> dict[str, int]:
    return {"deleted": request.app.state.repo.clear_audit()}
