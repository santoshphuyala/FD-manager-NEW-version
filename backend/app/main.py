"""FastAPI application entrypoint serving the REST API and single-file frontend."""

from __future__ import annotations

import json
import re
from contextlib import asynccontextmanager
from typing import AsyncIterator

from fastapi import FastAPI, HTTPException, Request, Response, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.gzip import GZipMiddleware
from fastapi.responses import HTMLResponse, JSONResponse
from starlette.types import ASGIApp, Message, Receive, Scope, Send

from .config import Settings
from .db import Database
from .repository import StoreError, StoreRepository
from .routers import attachments, audit, backup, deposits, health, kv, store

CSP_CONNECT_RE = re.compile(
    r'(<meta\s+http-equiv="Content-Security-Policy"\s+content="[^"]*?)'
    r"connect-src\s+'none'"
    r'([^"]*?")',
    re.IGNORECASE,
)


class BodySizeLimitMiddleware:
    """Reject HTTP request bodies larger than max_bytes (413 Payload Too Large)."""

    def __init__(self, app: ASGIApp, max_bytes: int) -> None:
        self.app = app
        self.max_bytes = max_bytes

    async def __call__(self, scope: Scope, receive: Receive, send: Send) -> None:
        if scope["type"] != "http":
            await self.app(scope, receive, send)
            return

        for key, value in scope.get("headers") or ():
            if key.lower() == b"content-length":
                try:
                    if int(value) > self.max_bytes:
                        await self._send_too_large(send)
                        return
                except ValueError:
                    pass

        received = 0
        exceeded = False
        response_started = False

        async def limited_receive() -> Message:
            nonlocal received, exceeded
            message = await receive()
            if message["type"] == "http.request":
                received += len(message.get("body", b""))
                if received > self.max_bytes:
                    exceeded = True
                    raise _PayloadTooLargeError()
            return message

        async def tracked_send(message: Message) -> None:
            nonlocal response_started
            if message["type"] == "http.response.start":
                response_started = True
            await send(message)

        try:
            await self.app(scope, limited_receive, tracked_send)
        except _PayloadTooLargeError:
            if exceeded and not response_started:
                await self._send_too_large(send)

    async def _send_too_large(self, send: Send) -> None:
        body = json.dumps(
            {"detail": f"Request body exceeds limit of {self.max_bytes} bytes"}
        ).encode("utf-8")
        await send(
            {
                "type": "http.response.start",
                "status": 413,
                "headers": [
                    (b"content-type", b"application/json"),
                    (b"content-length", str(len(body)).encode("ascii")),
                ],
            }
        )
        await send({"type": "http.response.body", "body": body})


class _PayloadTooLargeError(Exception):
    pass


def _render_connected_index(raw_html: str) -> str:
    """Enable same-origin /api access when served by FastAPI without altering script hash."""
    html = CSP_CONNECT_RE.sub(r"\1connect-src 'self'\2", raw_html, count=1)
    marker = "</head>"
    meta = '<meta name="fd-api-base" content="/api">\n'
    idx = html.lower().find(marker)
    if idx >= 0:
        html = html[:idx] + meta + html[idx:]
    else:
        html = meta + html
    return html


def create_app(settings: Settings | None = None) -> FastAPI:
    cfg = settings or Settings.from_env()
    db = Database(cfg.db_path)
    repo = StoreRepository(db)

    @asynccontextmanager
    async def lifespan(_app: FastAPI) -> AsyncIterator[None]:
        db.init()
        yield

    app = FastAPI(
        title="FD Manager API",
        version=cfg.app_version,
        description=(
            "Offline-first Python FastAPI + SQLite backend for FD Manager. "
            "Mirrors the browser IndexedDB Store API (including atomic multi-store commits) "
            "and serves the generated single-file index.html on /."
        ),
        lifespan=lifespan,
    )
    app.state.settings = cfg
    app.state.db = db
    app.state.repo = repo

    app.add_middleware(GZipMiddleware, minimum_size=1024)
    app.add_middleware(BodySizeLimitMiddleware, max_bytes=cfg.max_body_bytes)
    if cfg.cors_origins:
        app.add_middleware(
            CORSMiddleware,
            allow_origins=cfg.cors_origins,
            allow_credentials=False,
            allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
            allow_headers=["Authorization", "Content-Type", "X-API-Key"],
        )

    @app.middleware("http")
    async def security_headers(request: Request, call_next) -> Response:  # type: ignore[no-untyped-def]
        response: Response = await call_next(request)
        response.headers.setdefault("X-Content-Type-Options", "nosniff")
        response.headers.setdefault("Referrer-Policy", "no-referrer")
        response.headers.setdefault(
            "Permissions-Policy", "camera=(), microphone=(), geolocation=()"
        )
        if request.url.path.startswith("/api/"):
            response.headers.setdefault("Cache-Control", "no-store")
        elif cfg.deny_frame and request.url.path in ("/", "/index.html"):
            response.headers.setdefault("X-Frame-Options", "DENY")
        return response

    @app.exception_handler(StoreError)
    async def handle_store_error(_request: Request, exc: StoreError) -> JSONResponse:
        return JSONResponse(
            status_code=status.HTTP_400_BAD_REQUEST,
            content={"detail": str(exc)},
        )

    app.include_router(health.router)
    app.include_router(deposits.router)
    app.include_router(kv.router)
    app.include_router(audit.router)
    app.include_router(attachments.router)
    app.include_router(store.router)
    app.include_router(backup.router)

    cached_index: dict[str, object] = {"sig": None, "html": ""}

    @app.get("/", include_in_schema=False)
    @app.get("/index.html", include_in_schema=False)
    def serve_index() -> HTMLResponse:
        index_path = cfg.index_html_path
        if not index_path.is_file():
            raise HTTPException(
                status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
                detail="index.html not found — run `npm run build` at the repository root.",
            )
        st = index_path.stat()
        sig = (st.st_mtime_ns, st.st_size)
        if cached_index["sig"] != sig:
            raw = index_path.read_text(encoding="utf-8")
            cached_index["html"] = _render_connected_index(raw)
            cached_index["sig"] = sig
        return HTMLResponse(
            content=str(cached_index["html"]),
            headers={"Cache-Control": "no-cache"},
        )

    @app.get("/favicon.ico", include_in_schema=False)
    def favicon() -> Response:
        return Response(status_code=status.HTTP_204_NO_CONTENT)

    return app


app = create_app()
