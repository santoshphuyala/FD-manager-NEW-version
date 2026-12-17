"""Pydantic v2 schemas matching the FD Manager IndexedDB & v3 backup model."""

from __future__ import annotations

import math
import re
from typing import Any, Literal

from pydantic import BaseModel, ConfigDict, Field, field_validator, model_validator

ID_RE = re.compile(r"^[A-Za-z0-9._:@-]{1,128}$")
KV_KEY_RE = re.compile(r"^[A-Za-z0-9._-]{1,64}$")
DATE_KEY_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")
FORBIDDEN_KEYS = frozenset({"__proto__", "constructor", "prototype"})
FORBIDDEN_DATA_MIMES = (
    "data:image/svg+xml",
    "data:text/html",
    "data:application/xhtml+xml",
    "data:application/javascript",
    "data:text/javascript",
)
MAX_ATTACHMENT_DATA_URL_CHARS = ((32 * 1024 * 1024 + 2) // 3) * 4 + 4096

PIN_KV_KEYS = frozenset({"pinEnabled", "pinHash", "pinSalt", "pinLen", "pinAuth"})


def assert_safe_json(value: Any, *, depth: int = 0) -> Any:
    """Reject prototype-polluting object keys, non-finite floats, and extreme nesting."""
    if depth > 40:
        raise ValueError("JSON payload exceeds maximum nesting depth")
    if isinstance(value, float) and not math.isfinite(value):
        raise ValueError("Non-finite floating-point value is not allowed")
    if isinstance(value, dict):
        for k, v in value.items():
            if not isinstance(k, str) or k in FORBIDDEN_KEYS:
                raise ValueError(f"Disallowed object key: {k!r}")
            assert_safe_json(v, depth=depth + 1)
    elif isinstance(value, list):
        for item in value:
            assert_safe_json(item, depth=depth + 1)
    return value


class Deposit(BaseModel):
    """Canonical fixed-deposit record; preserves extra frontend fields losslessly."""

    model_config = ConfigDict(extra="allow")

    id: str = Field(..., min_length=1, max_length=128)
    holder: str = Field(default="", max_length=200)
    bank: str = Field(default="", max_length=200)
    fdNo: str = Field(default="", max_length=120)
    principal: float = Field(..., ge=0)
    rate: float = Field(..., ge=0, le=50)
    startDate: str = Field(default="")
    maturityDate: str = Field(default="")
    status: str = Field(default="active", max_length=32)
    tdsRate: float | None = Field(default=None, ge=0, le=100)
    updatedAt: str | None = None
    createdAt: str | None = None

    @field_validator("id")
    @classmethod
    def _check_id(cls, v: str) -> str:
        if not ID_RE.match(v):
            raise ValueError("Deposit id contains invalid characters")
        return v

    @field_validator("principal", "rate")
    @classmethod
    def _check_finite(cls, v: float) -> float:
        if not math.isfinite(v):
            raise ValueError("Value must be finite")
        return v

    @field_validator("startDate", "maturityDate")
    @classmethod
    def _check_date(cls, v: str) -> str:
        if v and not DATE_KEY_RE.match(v):
            raise ValueError("Date must use YYYY-MM-DD format")
        return v

    @model_validator(mode="after")
    def _check_extras(self) -> "Deposit":
        if self.model_extra:
            assert_safe_json(self.model_extra)
        return self


class DepositBulkRequest(BaseModel):
    deposits: list[Deposit] = Field(default_factory=list, max_length=10000)


class IdListRequest(BaseModel):
    ids: list[str] = Field(default_factory=list, max_length=10000)

    @field_validator("ids")
    @classmethod
    def _check_ids(cls, items: list[str]) -> list[str]:
        for item in items:
            if not isinstance(item, str) or not ID_RE.match(item):
                raise ValueError(f"Invalid id: {item!r}")
        return items


class DepositSummary(BaseModel):
    totalCount: int
    activeCount: int
    maturedCount: int
    closedCount: int
    totalPrincipal: float
    activePrincipal: float
    weightedAvgRate: float
    byBank: list[dict[str, Any]]
    byHolder: list[dict[str, Any]]


class KvSetRequest(BaseModel):
    v: Any = None

    @field_validator("v")
    @classmethod
    def _check_v(cls, v: Any) -> Any:
        return assert_safe_json(v)


class KvEntry(BaseModel):
    k: str
    v: Any


class AuditEntryCreate(BaseModel):
    model_config = ConfigDict(extra="allow")

    id: int | None = Field(default=None, ge=1)
    ts: str | int | float | None = None
    action: str | None = Field(default=None, max_length=120)
    detail: str | None = Field(default=None, max_length=2000)

    @model_validator(mode="after")
    def _check_extras(self) -> "AuditEntryCreate":
        if self.model_extra:
            assert_safe_json(self.model_extra)
        return self


class Attachment(BaseModel):
    model_config = ConfigDict(extra="allow")

    id: str = Field(..., min_length=1, max_length=128)
    name: str = Field(default="", max_length=255)
    type: str = Field(default="application/octet-stream", max_length=128)
    size: int = Field(default=0, ge=0, le=32 * 1024 * 1024)
    dataUrl: str | None = None

    @field_validator("id")
    @classmethod
    def _check_id(cls, v: str) -> str:
        if not ID_RE.match(v):
            raise ValueError("Attachment id contains invalid characters")
        return v

    @field_validator("dataUrl")
    @classmethod
    def _check_data_url(cls, v: str | None) -> str | None:
        if v is None or v == "":
            return v
        if len(v) > MAX_ATTACHMENT_DATA_URL_CHARS:
            raise ValueError("Attachment exceeds 32 MiB limit")
        lower = v[:64].lower()
        if not lower.startswith("data:"):
            raise ValueError("Attachment dataUrl must be a data: URI")
        if any(lower.startswith(bad) for bad in FORBIDDEN_DATA_MIMES):
            raise ValueError("Executable attachment MIME type is not allowed")
        return v

    @model_validator(mode="after")
    def _check_extras(self) -> "Attachment":
        if self.model_extra:
            assert_safe_json(self.model_extra)
        return self


class CommitOp(BaseModel):
    type: Literal[
        "deposits.put",
        "deposits.putMany",
        "deposits.remove",
        "deposits.removeMany",
        "deposits.clear",
        "kv.set",
        "kv.clear",
        "audit.add",
        "audit.clear",
        "attachments.put",
        "attachments.remove",
        "attachments.clear",
    ]
    key: str | None = None
    id: str | None = None
    ids: list[str] | None = None
    value: Any = None


class CommitRequest(BaseModel):
    ops: list[CommitOp] = Field(..., max_length=5000)


class BackupRestoreRequest(BaseModel):
    model_config = ConfigDict(extra="allow")

    mode: Literal["merge", "replace"] = "merge"
    payload: dict[str, Any]

    @field_validator("payload")
    @classmethod
    def _check_payload(cls, v: dict[str, Any]) -> dict[str, Any]:
        return assert_safe_json(v)
