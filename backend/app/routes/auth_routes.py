from fastapi import APIRouter, HTTPException, status, Request, Depends
from pydantic import BaseModel
from app.auth import verify_password, hash_password, create_access_token, get_current_user
from app.config import get_settings
from app.redis_client import (
    check_rate_limit,
    reset_rate_limit,
    get_rate_limit_remaining,
    blacklist_token,
)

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
async def login(request: LoginRequest, req: Request):
    """
    Authenticate owner and return JWT token.

    REDIS FEATURE: Rate limiting
    - Max 5 login attempts per IP per 5 minutes
    - Prevents brute-force password attacks
    """
    client_ip = req.client.host if req.client else "unknown"

    # ── Rate Limit Check (Redis) ──
    allowed = await check_rate_limit(key=f"login:{client_ip}", max_attempts=5, window_seconds=300)
    if not allowed:
        remaining_info = await get_rate_limit_remaining(f"login:{client_ip}")
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Too many login attempts. Try again in 5 minutes.",
        )

    # ── Credential Verification ──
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

    # ── Success: Reset rate limit & issue token ──
    await reset_rate_limit(f"login:{client_ip}")
    token = create_access_token(data={"sub": request.username})
    return LoginResponse(access_token=token, username=request.username)


@router.post("/logout")
async def logout(req: Request, user: dict = Depends(get_current_user)):
    """
    Logout by blacklisting the current JWT token.

    REDIS FEATURE: Token blacklisting
    - After logout, the token is stored in Redis with a TTL
    - Any request using this token will be rejected
    - Redis auto-deletes the entry when the token would have expired anyway
    """
    # Extract token from Authorization header
    auth_header = req.headers.get("Authorization", "")
    token = auth_header.replace("Bearer ", "")

    if token:
        await blacklist_token(token, expire_seconds=settings.ACCESS_TOKEN_EXPIRE_MINUTES * 60)

    return {"message": "Logged out successfully"}
