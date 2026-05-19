from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from pydantic import BaseModel
from datetime import date, datetime, timezone
from app.database import get_db
from app.auth import get_current_user
from app.models.order import Order, OrderItem

router = APIRouter(prefix="/api/orders", tags=["Orders"])


class OrderItemCreate(BaseModel):
    product_id: int
    product_name: str
    quantity: float
    unit_price: float
    category: str | None = None


class OrderCreate(BaseModel):
    customer_name: str = "Walk-in"
    payment_method: str
    order_type: str = "walkin"
    items: list[OrderItemCreate]


class OrderItemResponse(BaseModel):
    product_name: str
    quantity: float
    unit_price: float
    total_price: float
    category: str | None

    class Config:
        from_attributes = True


class OrderResponse(BaseModel):
    id: int
    order_id: str
    customer_name: str
    payment_method: str
    total: float
    order_type: str
    order_date: date
    created_at: datetime
    items: list[OrderItemResponse]

    class Config:
        from_attributes = True


@router.post("/", response_model=OrderResponse, status_code=201)
def create_order(
    order_data: OrderCreate,
    db: Session = Depends(get_db),
    _: dict = Depends(get_current_user),
):
    """Create a new order with items."""
    import time
    order_id_str = f"ORD-{int(time.time() * 1000)}"

    total = sum(item.quantity * item.unit_price for item in order_data.items)

    order = Order(
        order_id=order_id_str,
        customer_name=order_data.customer_name,
        payment_method=order_data.payment_method,
        total=total,
        order_type=order_data.order_type,
        order_date=date.today(),
    )
    db.add(order)
    db.flush()

    for item in order_data.items:
        order_item = OrderItem(
            order_id=order.id,
            product_id=item.product_id,
            product_name=item.product_name,
            quantity=item.quantity,
            unit_price=item.unit_price,
            total_price=item.quantity * item.unit_price,
            category=item.category,
        )
        db.add(order_item)

    db.commit()
    db.refresh(order)
    return order


@router.get("/", response_model=list[OrderResponse])
def list_orders(
    order_date: date | None = Query(None),
    payment_method: str | None = Query(None),
    search: str | None = Query(None),
    db: Session = Depends(get_db),
    _: dict = Depends(get_current_user),
):
    """List orders with optional filters."""
    query = db.query(Order)

    if order_date:
        query = query.filter(Order.order_date == order_date)

    if payment_method:
        query = query.filter(Order.payment_method == payment_method)

    if search:
        query = query.filter(
            (Order.order_id.ilike(f"%{search}%")) | (Order.customer_name.ilike(f"%{search}%"))
        )

    return query.order_by(Order.created_at.desc()).limit(100).all()


@router.get("/daily-summary")
def daily_summary(
    report_date: date = Query(default=None),
    db: Session = Depends(get_db),
    _: dict = Depends(get_current_user),
):
    """Get daily sales summary."""
    if report_date is None:
        report_date = date.today()

    orders = db.query(Order).filter(Order.order_date == report_date).all()

    total_revenue = sum(o.total for o in orders)
    total_orders = len(orders)

    by_payment = {}
    for o in orders:
        m = o.payment_method
        if m not in by_payment:
            by_payment[m] = {"count": 0, "total": 0}
        by_payment[m]["count"] += 1
        by_payment[m]["total"] += o.total

    return {
        "date": report_date.isoformat(),
        "total_revenue": total_revenue,
        "total_orders": total_orders,
        "avg_order_value": total_revenue / total_orders if total_orders else 0,
        "by_payment": by_payment,
    }
