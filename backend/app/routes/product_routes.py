from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from pydantic import BaseModel
from app.database import get_db
from app.auth import get_current_user
from app.models.product import Product

router = APIRouter(prefix="/api/products", tags=["Products"])


class ProductResponse(BaseModel):
    id: int
    name: str
    name_te: str
    category: str
    price: float
    unit: str

    class Config:
        from_attributes = True


@router.get("/", response_model=list[ProductResponse])
def list_products(
    category: str | None = Query(None),
    search: str | None = Query(None),
    db: Session = Depends(get_db),
    _: dict = Depends(get_current_user),
):
    """Get all products, optionally filtered by category or search term."""
    query = db.query(Product).filter(Product.is_active == True)

    if category:
        query = query.filter(Product.category == category)

    if search:
        query = query.filter(
            (Product.name.ilike(f"%{search}%")) | (Product.name_te.ilike(f"%{search}%"))
        )

    return query.order_by(Product.category, Product.name).all()


@router.get("/{product_id}", response_model=ProductResponse)
def get_product(
    product_id: int,
    db: Session = Depends(get_db),
    _: dict = Depends(get_current_user),
):
    """Get a single product by ID."""
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        from fastapi import HTTPException
        raise HTTPException(status_code=404, detail="Product not found")
    return product
