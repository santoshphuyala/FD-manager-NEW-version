"""Runtime configuration loaded from environment variables (and optional .env)."""

from __future__ import annotations

import json
import os
from dataclasses import dataclass, field
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[2]
BACKEND_ROOT = REPO_ROOT / "backend"


def _load_dotenv_if_present() -> None:
    env_path = BACKEND_ROOT / ".env"
    if not env_path.is_file():
        return
    try:
        from dotenv import load_dotenv

        load_dotenv(env_path, override=False)
    except ImportError:
        pass


def _read_app_version() -> str:
    pkg = REPO_ROOT / "package.json"
    if pkg.is_file():
        try:
            data = json.loads(pkg.read_text(encoding="utf-8"))
            if isinstance(data.get("version"), str) and data["version"].strip():
                return data["version"].strip()
        except (OSError, ValueError):
            pass
    return "1.5.0"


def _parse_bool(value: str | None, default: bool = False) -> bool:
    if value is None or value == "":
        return default
    return value.strip().lower() in {"1", "true", "yes", "on"}


def _parse_csv(value: str | None) -> list[str]:
    if not value:
        return []
    return [item.strip() for item in value.split(",") if item.strip()]


@dataclass(frozen=True)
class Settings:
    app_version: str = field(default_factory=_read_app_version)
    host: str = "0.0.0.0"
    port: int = 8080
    db_path: Path = field(default_factory=lambda: BACKEND_ROOT / "data" / "fd_manager.db")
    index_html_path: Path = field(default_factory=lambda: REPO_ROOT / "index.html")
    max_body_bytes: int = 35 * 1024 * 1024
    api_token: str = ""
    cors_origins: list[str] = field(default_factory=list)
    deny_frame: bool = False

    @classmethod
    def from_env(cls) -> "Settings":
        _load_dotenv_if_present()
        raw_db = os.getenv("FD_DB_PATH", "").strip()
        if raw_db:
            db_path = Path(raw_db)
            if not db_path.is_absolute():
                db_path = (REPO_ROOT / db_path).resolve()
        else:
            db_path = BACKEND_ROOT / "data" / "fd_manager.db"

        raw_index = os.getenv("FD_INDEX_HTML", "").strip()
        index_html_path = (
            Path(raw_index).resolve() if raw_index else REPO_ROOT / "index.html"
        )

        max_mb = max(1, min(100, int(os.getenv("FD_MAX_BODY_MB", "35"))))
        port = max(1, min(65535, int(os.getenv("FD_PORT", "8080"))))
        return cls(
            app_version=_read_app_version(),
            host=os.getenv("FD_HOST", "0.0.0.0").strip() or "0.0.0.0",
            port=port,
            db_path=db_path,
            index_html_path=index_html_path,
            max_body_bytes=max_mb * 1024 * 1024,
            api_token=os.getenv("FD_API_TOKEN", "").strip(),
            cors_origins=_parse_csv(os.getenv("FD_CORS_ORIGINS")),
            deny_frame=_parse_bool(os.getenv("FD_DENY_FRAME"), default=False),
        )
