"""Optional token authentication dependency for /api/* routes."""

from __future__ import annotations

import hmac
from fastapi import Header, HTTPException, Request, status


def require_api_token(
    request: Request,
    authorization: str | None = Header(default=None),
    x_api_key: str | None = Header(default=None, alias="X-API-Key"),
) -> None:
    """Enforce FD_API_TOKEN when configured; no-op for open local development."""
    expected: str = request.app.state.settings.api_token
    if not expected:
        return

    provided = ""
    if authorization and authorization.lower().startswith("bearer "):
        provided = authorization[7:].strip()
    elif x_api_key:
        provided = x_api_key.strip()

    if not provided or not hmac.compare_digest(provided, expected):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Missing or invalid API token",
            headers={"WWW-Authenticate": "Bearer"},
        )
