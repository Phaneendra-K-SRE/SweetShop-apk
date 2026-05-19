from fastapi import APIRouter, HTTPException, status
from pydantic import BaseModel
from app.auth import verify_password, hash_password, create_access_token
from app.config import get_settings

router = APIRouter(prefix="/api/auth", tags=["Authentication"])
settings = get_settings()


class LoginRequest(BaseModel):
    username: str
    password: str


class LoginResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    username: str


# Store hashed password at startup
_hashed_admin_password = hash_password(settings.ADMIN_PASSWORD)


@router.post("/login", response_model=LoginResponse)
def login(request: LoginRequest):
    """Authenticate owner and return JWT token."""
    if request.username != settings.ADMIN_USERNAME:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid username or password",
        )

    if not verify_password(request.password, _hashed_admin_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid username or password",
        )

    token = create_access_token(data={"sub": request.username})
    return LoginResponse(access_token=token, username=request.username)
