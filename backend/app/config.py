from pydantic_settings import BaseSettings
from functools import lru_cache


class Settings(BaseSettings):
    """Application settings loaded from environment variables."""

    APP_NAME: str = "Kwality Sweets API"
    APP_VERSION: str = "1.0.0"
    DEBUG: bool = False

    # Database
    DATABASE_URL: str = "postgresql://kwality:sweetpass@localhost:5432/kwality_sweets"

    # Auth
    SECRET_KEY: str = "change-this-to-a-secure-random-key-in-production"
    ADMIN_USERNAME: str = "admin"
    ADMIN_PASSWORD: str = "kwality2024"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 480  # 8 hours

    # Redis
    REDIS_URL: str = "redis://localhost:6379"

    # CORS
    CORS_ORIGINS: list[str] = ["http://localhost:5173", "http://localhost:3000"]

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"


@lru_cache()
def get_settings() -> Settings:
    return Settings()
