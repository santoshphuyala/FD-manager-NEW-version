"""v3 JSON backup export and atomic merge/replace restore endpoints."""

from __future__ import annotations

from typing import Any

from fastapi import APIRouter, Depends, Request

from ..auth import require_api_token
from ..models import BackupRestoreRequest

router = APIRouter(
    prefix="/api/backup",
    tags=["backup"],
    dependencies=[Depends(require_api_token)],
)


@router.get("")
def export_backup(request: Request) -> dict[str, Any]:
    version = request.app.state.settings.app_version
    return request.app.state.repo.export_backup_v3(version)


@router.post("/restore")
def restore_backup(body: BackupRestoreRequest, request: Request) -> dict[str, Any]:
    result = request.app.state.repo.restore_backup(body.payload, mode=body.mode)
    return {"ok": True, "mode": body.mode, "restored": result}
