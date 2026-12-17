"""Health and status endpoint."""

from __future__ import annotations

from typing import Any

from fastapi import APIRouter, Request

router = APIRouter(prefix="/api", tags=["health"])


@router.get("/health")
def health(request: Request) -> dict[str, Any]:
    settings = request.app.state.settings
    repo = request.app.state.repo
    payload: dict[str, Any] = {
        "status": "ok",
        "service": "fd-manager-api",
        "version": settings.app_version,
        "storage": "sqlite",
        "authRequired": bool(settings.api_token),
    }
    if not settings.api_token:
        payload["counts"] = repo.counts()
    return payload
