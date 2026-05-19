from sqlalchemy import Column, Integer, String, Float, Boolean
from app.database import Base


class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    name_te = Column(String(100), nullable=False)  # Telugu name
    category = Column(String(20), nullable=False, index=True)  # sweets, hots, bakery, home_foods
    price = Column(Float, nullable=False)
    unit = Column(String(10), default="kg")  # kg, pc, packet, 100gm, 1/4
    is_active = Column(Boolean, default=True)
