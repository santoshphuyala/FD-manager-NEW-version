"""Binary/data-URI attachment endpoints (certificates, receipts, logos)."""

from __future__ import annotations

from typing import Any

from fastapi import APIRouter, Depends, HTTPException, Request, status

from ..auth import require_api_token
from ..models import Attachment

router = APIRouter(
    prefix="/api/attachments",
    tags=["attachments"],
    dependencies=[Depends(require_api_token)],
)


@router.get("")
def list_attachments(request: Request) -> list[dict[str, Any]]:
    return request.app.state.repo.list_attachments()


@router.get("/{att_id}")
def get_attachment(att_id: str, request: Request) -> dict[str, Any]:
    att = request.app.state.repo.get_attachment(att_id)
    if att is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Attachment not found"
        )
    return att


@router.put("/{att_id}")
def put_attachment(att_id: str, att: Attachment, request: Request) -> dict[str, Any]:
    if att.id != att_id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Path id does not match attachment.id",
        )
    return request.app.state.repo.put_attachment(att)


@router.post("", status_code=status.HTTP_201_CREATED)
def create_attachment(att: Attachment, request: Request) -> dict[str, Any]:
    return request.app.state.repo.put_attachment(att)


@router.delete("/{att_id}")
def delete_attachment(att_id: str, request: Request) -> dict[str, Any]:
    existed = request.app.state.repo.delete_attachment(att_id)
    if not existed:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Attachment not found"
        )
    return {"deleted": True, "id": att_id}


@router.delete("")
def clear_attachments(request: Request) -> dict[str, int]:
    return {"deleted": request.app.state.repo.clear_attachments()}
