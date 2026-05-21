# 🍬 Kwality Sweets — Shop Management Application

A full-stack inventory, billing, and order management web application for **Kwality Sweets** — a 30-year legacy sweet shop.

---

## Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Frontend | React + Vite | React 19, Vite 6 |
| Backend | Python + FastAPI | Python 3.12, FastAPI 0.115 |
| Database | PostgreSQL | 16+ |
| Cache | Redis | 7+ |
| Auth | JWT + bcrypt | — |

---

## Project Structure

```
kwality-sweets/
├── frontend/                 # React SPA
│   ├── src/
│   │   ├── App.jsx           # Main app with sidebar navigation
│   │   ├── main.jsx          # Entry point
│   │   ├── index.css         # Styles (dark theme)
│   │   ├── data/products.js  # Product catalog (120+ items)
│   │   ├── store/AppContext.jsx  # State management
│   │   └── pages/            # 7 pages (Login, Dashboard, Billing, etc.)
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── backend/                  # FastAPI REST API
│   ├── app/
│   │   ├── main.py           # App entry point + route registration
│   │   ├── config.py         # Settings (reads from env vars)
│   │   ├── database.py       # PostgreSQL connection (SQLAlchemy)
│   │   ├── auth.py           # JWT authentication
│   │   ├── models/           # DB models (User, Product, Order, Inventory)
│   │   └── routes/           # API endpoints
│   ├── tests/test_api.py     # API tests
│   └── requirements.txt      # Python dependencies
│
├── .env.example              # Required environment variables
├── .gitignore
├── LICENSE
└── README.md                 # ← You are here
```

---

## How to Run Locally

### Prerequisites
- **Node.js** 18+ and npm
- **Python** 3.11+
- **PostgreSQL** 16+ (running locally or via Docker)
- **Redis** 7+ (running locally or via Docker)

### 1. Frontend

```bash
cd frontend
npm install
npm run dev
```

- **Dev server:** `http://localhost:5173`
- **Build command:** `npm run build` (outputs to `frontend/dist/`)
- **Build output:** Static HTML/CSS/JS files — can be served by any web server (Nginx, Apache, S3, etc.)

### 2. Backend

```bash
cd backend
python -m venv .venv

# Activate virtual environment
# Linux/Mac:
source .venv/bin/activate
# Windows:
.venv\Scripts\activate

pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

- **API server:** `http://localhost:8000`
- **Swagger docs:** `http://localhost:8000/docs`
- **ReDoc:** `http://localhost:8000/redoc`
- **Start command (production):** `uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 4`

### 3. Run Tests

```bash
cd backend
pytest tests/ -v
```

---

## Environment Variables

The backend reads configuration from environment variables. Copy `.env.example` to `.env` and update:

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://kwality:sweetpass@localhost:5432/kwality_sweets` | ✅ |
| `SECRET_KEY` | JWT signing secret (use a long random string) | `change-this-...` | ✅ |
| `ADMIN_USERNAME` | Owner login username | `admin` | ✅ |
| `ADMIN_PASSWORD` | Owner login password | `kwality2024` | ✅ |
| `REDIS_URL` | Redis connection string | `redis://localhost:6379` | ✅ |
| `CORS_ORIGINS` | Allowed frontend origins (JSON array) | `["http://localhost:5173"]` | ⚠️ |

---

## Ports & Endpoints

| Service | Port | Protocol |
|---------|------|----------|
| Frontend (dev) | 5173 | HTTP |
| Backend API | 8000 | HTTP |
| PostgreSQL | 5432 | TCP |
| Redis | 6379 | TCP |

### API Endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `GET` | `/api/health` | ❌ | Health check (for monitoring/readiness probes) |
| `POST` | `/api/auth/login` | ❌ | Login → returns JWT token |
| `GET` | `/api/products/` | ✅ | List products (filter by `?category=` or `?search=`) |
| `GET` | `/api/products/{id}` | ✅ | Get single product |
| `POST` | `/api/orders/` | ✅ | Create new order |
| `GET` | `/api/orders/` | ✅ | List orders (filter by `?order_date=` `?payment_method=`) |
| `GET` | `/api/orders/daily-summary` | ✅ | Daily revenue summary |
| `POST` | `/api/inventory/` | ✅ | Record stock received |
| `GET` | `/api/inventory/` | ✅ | List inventory receipts |

### Health Check

```bash
curl http://localhost:8000/api/health
# Response: {"status": "healthy", "app": "Kwality Sweets API", "version": "1.0.0"}
```

---

## Database

The app uses **PostgreSQL**. Tables are auto-created on first startup via SQLAlchemy.

### Tables
- `users` — Owner authentication
- `products` — 120+ sweet shop items (Sweets, Hots, Bakery, Home Foods)
- `orders` — Sales transactions
- `order_items` — Line items per order
- `inventory_receipts` — Daily stock received from Kharkhana

### Create Database Manually

```sql
CREATE USER kwality WITH PASSWORD 'sweetpass';
CREATE DATABASE kwality_sweets OWNER kwality;
```

---

## Login Credentials

| Field | Value |
|-------|-------|
| Username | `admin` |
| Password | `kwality2024` |

> ⚠️ These are defaults. Change via `ADMIN_USERNAME` and `ADMIN_PASSWORD` env vars in production.

---

## Architecture Notes (for DevOps)

- **Frontend** is a React SPA. After `npm run build`, it produces static files in `dist/`. These need to be served by a web server. All routes should fall back to `index.html` (SPA routing).
- **Backend** is a stateless Python API. Can be horizontally scaled with multiple workers/replicas.
- **Frontend calls backend** at `/api/*`. In production, set up a reverse proxy to route `/api/*` to the backend and serve frontend static files for everything else.
- **Database migrations** are auto-applied on startup (tables created if they don't exist).
- **No file uploads** — all data is in the database.
- **Session-less** — uses JWT tokens. No sticky sessions needed for load balancing.

---

## License

MIT License — see [LICENSE](LICENSE)
