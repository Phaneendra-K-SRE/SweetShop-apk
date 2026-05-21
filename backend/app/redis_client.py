import redis.asyncio as redis
from app.config import get_settings

settings = get_settings()

# Redis connection (singleton)
redis_client: redis.Redis | None = None


async def get_redis() -> redis.Redis:
    """Get or create Redis connection."""
    global redis_client
    if redis_client is None:
        redis_client = redis.from_url(
            settings.REDIS_URL,
            decode_responses=True,  # Return strings instead of bytes
        )
    return redis_client


async def close_redis():
    """Close Redis connection on shutdown."""
    global redis_client
    if redis_client:
        await redis_client.close()
        redis_client = None


# ──────────────────────────────────────
# 1. RATE LIMITING (protect login)
# ──────────────────────────────────────

async def check_rate_limit(key: str, max_attempts: int = 5, window_seconds: int = 300) -> bool:
    """
    Rate limiter: Allow max N attempts per IP/key within a time window.

    Returns True if request is ALLOWED, False if BLOCKED.

    Example: 5 login attempts per 5 minutes per IP address.
    After 5 failed tries → blocked for 5 minutes.
    """
    r = await get_redis()
    current = await r.get(f"rate:{key}")

    if current and int(current) >= max_attempts:
        return False  # BLOCKED

    pipe = r.pipeline()
    pipe.incr(f"rate:{key}")
    pipe.expire(f"rate:{key}", window_seconds)
    await pipe.execute()
    return True  # ALLOWED


async def reset_rate_limit(key: str):
    """Reset rate limit after successful login."""
    r = await get_redis()
    await r.delete(f"rate:{key}")


async def get_rate_limit_remaining(key: str, max_attempts: int = 5) -> int:
    """Get remaining attempts."""
    r = await get_redis()
    current = await r.get(f"rate:{key}")
    if current is None:
        return max_attempts
    return max(0, max_attempts - int(current))


# ──────────────────────────────────────
# 2. TOKEN BLACKLIST (secure logout)
# ──────────────────────────────────────

async def blacklist_token(token: str, expire_seconds: int = 28800):
    """
    Add a JWT token to blacklist when user logs out.

    expire_seconds = 8 hours (same as token lifetime).
    After token naturally expires, Redis auto-deletes the entry.
    """
    r = await get_redis()
    await r.set(f"blacklist:{token}", "1", ex=expire_seconds)


async def is_token_blacklisted(token: str) -> bool:
    """Check if a token has been revoked (user logged out)."""
    r = await get_redis()
    result = await r.get(f"blacklist:{token}")
    return result is not None


# ──────────────────────────────────────
# 3. PRODUCT CACHE (performance)
# ──────────────────────────────────────

async def get_cached_products(category: str | None = None) -> str | None:
    """
    Get products from Redis cache.
    Returns JSON string or None if cache miss.
    """
    r = await get_redis()
    cache_key = f"products:{category or 'all'}"
    return await r.get(cache_key)


async def set_cached_products(data: str, category: str | None = None, ttl: int = 300):
    """
    Cache products in Redis for 5 minutes (300 seconds).
    After 5 min, next request fetches fresh data from DB.
    """
    r = await get_redis()
    cache_key = f"products:{category or 'all'}"
    await r.set(cache_key, data, ex=ttl)


async def invalidate_product_cache():
    """Clear all product caches (call when products are updated)."""
    r = await get_redis()
    keys = []
    async for key in r.scan_iter("products:*"):
        keys.append(key)
    if keys:
        await r.delete(*keys)


# ──────────────────────────────────────
# 4. DAILY STATS CACHE (dashboard speed)
# ──────────────────────────────────────

async def cache_daily_stats(date_str: str, stats_json: str, ttl: int = 60):
    """Cache daily stats for 60 seconds to speed up dashboard."""
    r = await get_redis()
    await r.set(f"stats:{date_str}", stats_json, ex=ttl)


async def get_cached_daily_stats(date_str: str) -> str | None:
    """Get cached daily stats."""
    r = await get_redis()
    return await r.get(f"stats:{date_str}")
