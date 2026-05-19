from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from pydantic import BaseModel
from datetime import date
from app.database import get_db
from app.auth import get_current_user
from app.models.inventory import InventoryReceipt

router = APIRouter(prefix="/api/inventory", tags=["Inventory"])


class InventoryUpdate(BaseModel):
    product_id: int
    quantity: float
    receipt_date: date | None = None


class InventoryResponse(BaseModel):
    id: int
    product_id: int
    quantity: float
    receipt_date: date

    class Config:
        from_attributes = True


@router.post("/", response_model=InventoryResponse, status_code=201)
def record_receipt(
    data: InventoryUpdate,
    db: Session = Depends(get_db),
    _: dict = Depends(get_current_user),
):
    """Record stock received from Kharkhana."""
    receipt_date = data.receipt_date or date.today()

    # Upsert: update if exists for same product + date, else insert
    existing = db.query(InventoryReceipt).filter(
        InventoryReceipt.product_id == data.product_id,
        InventoryReceipt.receipt_date == receipt_date,
    ).first()

    if existing:
        existing.quantity = data.quantity
        db.commit()
        db.refresh(existing)
        return existing

    receipt = InventoryReceipt(
        product_id=data.product_id,
        quantity=data.quantity,
        receipt_date=receipt_date,
    )
    db.add(receipt)
    db.commit()
    db.refresh(receipt)
    return receipt


@router.get("/", response_model=list[InventoryResponse])
def list_receipts(
    receipt_date: date | None = Query(None),
    db: Session = Depends(get_db),
    _: dict = Depends(get_current_user),
):
    """List inventory receipts for a given date."""
    query = db.query(InventoryReceipt)

    if receipt_date:
        query = query.filter(InventoryReceipt.receipt_date == receipt_date)

    return query.order_by(InventoryReceipt.receipt_date.desc()).all()
