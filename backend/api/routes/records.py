"""
api/routes/records.py
──────────────────────
Read-only endpoints for stored analysis records.
"""
from fastapi import APIRouter
from db import get_recent_records
from core.logger import get_logger

log = get_logger("api.records")
router = APIRouter()


@router.get(
    "/records",
    summary="Get recent analysis records",
    tags=["Records"],
)
def list_records(limit: int = 20):
    records = get_recent_records(limit=min(limit, 100))
    return {"records": records, "count": len(records)}
