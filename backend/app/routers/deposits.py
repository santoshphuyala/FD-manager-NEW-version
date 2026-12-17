"""Fixed-deposit CRUD, bulk, search and summary endpoints."""

from __future__ import annotations

from typing import Any

from fastapi import APIRouter, Depends, HTTPException, Query, Request, status

from ..auth import require_api_token
from ..models import Deposit, DepositBulkRequest, DepositSummary, IdListRequest

router = APIRouter(
    prefix="/api/deposits",
    tags=["deposits"],
    dependencies=[Depends(require_api_token)],
)


@router.get("")
def list_deposits(
    request: Request,
    status_filter: str | None = Query(default=None, alias="status"),
    bank: str | None = Query(default=None),
    holder: str | None = Query(default=None),
    q: str | None = Query(default=None),
) -> list[dict[str, Any]]:
    return request.app.state.repo.list_deposits(
        status=status_filter, bank=bank, holder=holder, q=q
    )


@router.get("/summary", response_model=DepositSummary)
def deposit_summary(request: Request) -> dict[str, Any]:
    return request.app.state.repo.deposit_summary()


@router.get("/{dep_id}")
def get_deposit(dep_id: str, request: Request) -> dict[str, Any]:
    dep = request.app.state.repo.get_deposit(dep_id)
    if dep is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Deposit not found")
    return dep


@router.post("", status_code=status.HTTP_201_CREATED)
def upsert_deposit(dep: Deposit, request: Request) -> dict[str, Any]:
    return request.app.state.repo.put_deposit(dep)


@router.put("/{dep_id}")
def replace_deposit(dep_id: str, dep: Deposit, request: Request) -> dict[str, Any]:
    if dep.id != dep_id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Path id does not match deposit.id",
        )
    return request.app.state.repo.put_deposit(dep)


@router.post("/bulk")
def bulk_upsert_deposits(body: DepositBulkRequest, request: Request) -> dict[str, int]:
    count = request.app.state.repo.put_many_deposits(body.deposits)
    return {"saved": count}


@router.post("/bulk-delete")
def bulk_delete_deposits(body: IdListRequest, request: Request) -> dict[str, int]:
    deleted = request.app.state.repo.delete_many_deposits(body.ids)
    return {"deleted": deleted}


@router.delete("/{dep_id}")
def delete_deposit(dep_id: str, request: Request) -> dict[str, Any]:
    existed = request.app.state.repo.delete_deposit(dep_id)
    if not existed:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Deposit not found")
    return {"deleted": True, "id": dep_id}


@router.delete("")
def clear_deposits(request: Request) -> dict[str, int]:
    return {"deleted": request.app.state.repo.clear_deposits()}
