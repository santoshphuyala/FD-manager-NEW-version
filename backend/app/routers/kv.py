"""Key-value store endpoints (settings, preferences, auxiliary collections, scenarios)."""

from __future__ import annotations

from typing import Any

from fastapi import APIRouter, Depends, HTTPException, Request, status

from ..auth import require_api_token
from ..models import KvEntry, KvSetRequest

router = APIRouter(
    prefix="/api/kv",
    tags=["kv"],
    dependencies=[Depends(require_api_token)],
)


@router.get("", response_model=list[KvEntry])
def list_kv(request: Request) -> list[dict[str, Any]]:
    return request.app.state.repo.list_kv()


@router.get("/{key}", response_model=KvEntry)
def get_kv(key: str, request: Request) -> dict[str, Any]:
    found, value = request.app.state.repo.get_kv(key)
    if not found:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Key not found")
    return {"k": key, "v": value}


@router.put("/{key}", response_model=KvEntry)
def set_kv(key: str, body: KvSetRequest, request: Request) -> dict[str, Any]:
    return request.app.state.repo.set_kv(key, body.v)


@router.delete("/{key}")
def delete_kv(key: str, request: Request) -> dict[str, Any]:
    existed = request.app.state.repo.delete_kv(key)
    if not existed:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Key not found")
    return {"deleted": True, "k": key}


@router.delete("")
def clear_kv(request: Request) -> dict[str, int]:
    return {"deleted": request.app.state.repo.clear_kv()}
