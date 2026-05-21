import json
from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from pydantic import BaseModel
from app.database import get_db
from app.auth import get_current_user
from app.models.product import Product
from app.redis_client import get_cached_products, set_cached_products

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
async def list_products(
    category: str | None = Query(None),
    search: str | None = Query(None),
    db: Session = Depends(get_db),
    _: dict = Depends(get_current_user),
):
    """
    Get all products, optionally filtered by category or search term.

    REDIS FEATURE: Product caching
    - Products don't change often, so we cache them in Redis for 5 minutes
    - First request → query DB → store in Redis → return
    - Next requests within 5 min → return from Redis (FAST, no DB query)
    - After 5 min → cache expires → fresh DB query again
    - Search queries bypass cache (too many possible combinations)
    """

    # Skip cache for search queries (too dynamic)
    if not search:
        try:
            cached = await get_cached_products(category)
            if cached:
                return json.loads(cached)  # Cache HIT — return from Redis
        except Exception:
            pass  # Redis down — fall through to DB

    # Cache MISS or search query — fetch from database
    query = db.query(Product).filter(Product.is_active == True)

    if category:
        query = query.filter(Product.category == category)

    if search:
        query = query.filter(
            (Product.name.ilike(f"%{search}%")) | (Product.name_te.ilike(f"%{search}%"))
        )

    products = query.order_by(Product.category, Product.name).all()
    result = [ProductResponse.model_validate(p).model_dump() for p in products]

    # Store in Redis cache (only for non-search queries)
    if not search:
        try:
            await set_cached_products(json.dumps(result), category, ttl=300)
        except Exception:
            pass  # Redis down — continue without caching

    return result


@router.get("/{product_id}", response_model=ProductResponse)
async def get_product(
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
