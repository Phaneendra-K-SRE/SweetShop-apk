import pytest
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_health_check():
    """Test the health check endpoint."""
    response = client.get("/api/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert "Kwality" in data["app"]


def test_login_success():
    """Test successful login."""
    response = client.post("/api/auth/login", json={
        "username": "admin",
        "password": "kwality2024"
    })
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"


def test_login_wrong_password():
    """Test login with wrong password."""
    response = client.post("/api/auth/login", json={
        "username": "admin",
        "password": "wrongpassword"
    })
    assert response.status_code == 401


def test_login_wrong_username():
    """Test login with wrong username."""
    response = client.post("/api/auth/login", json={
        "username": "hacker",
        "password": "kwality2024"
    })
    assert response.status_code == 401


def test_products_requires_auth():
    """Test that products endpoint requires authentication."""
    response = client.get("/api/products/")
    assert response.status_code == 401


def test_orders_requires_auth():
    """Test that orders endpoint requires authentication."""
    response = client.get("/api/orders/")
    assert response.status_code == 401
