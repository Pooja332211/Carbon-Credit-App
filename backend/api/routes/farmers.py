"""
api/routes/farmers.py
──────────────────────
Read-only endpoints for farmers, reports, and carbon wallet history.
"""
from fastapi import APIRouter, HTTPException
from db import (
    get_all_farmers,
    get_farmer_by_id,
    get_reports,
    get_wallet_history,
)
from core.logger import get_logger

log = get_logger("api.farmers")
router = APIRouter()


@router.get(
    "/farmers",
    summary="List farmers",
    tags=["Farmers"],
)
def list_farmers(limit: int = 50, offset: int = 0):
    return {
        "farmers": get_all_farmers(limit=min(max(limit, 1), 100), offset=max(offset, 0)),
        "count": len(get_all_farmers(limit=min(max(limit, 1), 100), offset=max(offset, 0))),
    }


@router.get(
    "/farmers/{farmer_id}",
    summary="Get farmer profile",
    tags=["Farmers"],
)
def get_farmer_profile(farmer_id: int):
    farmer = get_farmer_by_id(farmer_id)
    if not farmer:
        raise HTTPException(status_code=404, detail="Farmer not found")
    return {"farmer": farmer}


from core.auth import get_current_user
from fastapi import APIRouter, HTTPException, Depends

@router.get(
    "/history",
    summary="List report history",
    tags=["Reports"],
)
def list_reports(
    limit: int = 50, 
    offset: int = 0, 
    farmer_id: int | None = None,
    current_user: dict = Depends(get_current_user)
):
    # Only allow users to see their own reports
    target_id = current_user["id"]
    if farmer_id and farmer_id != target_id:
        raise HTTPException(status_code=403, detail="Not authorized to view these reports")
        
    reports = get_reports(
        limit=min(max(limit, 1), 100),
        offset=max(offset, 0),
        farmer_id=target_id,
    )
    return {"reports": reports, "count": len(reports)}


@router.get(
    "/wallet/{farmer_id}",
    summary="Get farmer wallet history",
    tags=["Wallet"],
)
def get_wallet_history_route(farmer_id: int, limit: int = 50):
    wallet = get_wallet_history(farmer_id, limit=min(max(limit, 1), 100))
    if wallet is None:
        raise HTTPException(status_code=404, detail="Farmer wallet not found")
    return {"wallet": wallet}
