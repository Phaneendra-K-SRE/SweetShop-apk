# 🍬 Kwality Sweets — Shop Management System

> A full-stack inventory, billing, and order management application for **Kwality Sweets** — a 30-year legacy sweet shop. Built with React, FastAPI, PostgreSQL, and Docker for production-grade deployment.

![React](https://img.shields.io/badge/Frontend-React_19-61DAFB?logo=react)
![FastAPI](https://img.shields.io/badge/Backend-FastAPI-009688?logo=fastapi)
![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL-4169E1?logo=postgresql)
![Docker](https://img.shields.io/badge/DevOps-Docker-2496ED?logo=docker)
![CI/CD](https://img.shields.io/badge/CI%2FCD-GitHub_Actions-2088FF?logo=githubactions)

---

## 📋 Features

| Module | Description |
|--------|-------------|
| **🔐 Owner Login** | Secure JWT authentication (single owner account) |
| **📊 Dashboard** | Daily revenue, orders, cash vs UPI breakdown, category sales |
| **🧾 Billing / POS** | Product grid, Telugu search, cart, payment modes (Cash/PhonePe/GPay/Paytm), receipt |
| **📦 Inventory** | Track daily stock received from Kharkhana (factory) |
| **📋 Orders** | Search, filter by date/payment, order detail view |
| **🍬 Products** | Full catalog — 120+ items across 4 categories |
| **📈 Reports** | Daily revenue, payment summary, top sellers |
| **🎉 Function Orders** | Bulk/special orders for events (upcoming) |

### Product Categories
- **Sweets (మిఠాయి)** — Kalakand, Barfi, Laddu, Bengali sweets (56 items)
- **Hots (హాట్స్)** — Pakodi, Mixture, Samosa, Chips (25 items)
- **Bakery (బేకరి)** — Cakes, Biscuits, Buns, Bread (24 items)
- **Home Foods (హోం ఫుడ్స్)** — Bobbatlu, Kajjikaya, Ariselu (19 items)

---

## 🏗️ Architecture

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│   React App  │────▶│    Nginx     │────▶│   FastAPI    │
│   (Vite)     │     │  (Reverse    │     │   Backend    │
│              │     │   Proxy)     │     │              │
└──────────────┘     └──────────────┘     └──────┬───────┘
                                                 │
                                          ┌──────┴───────┐
                                          │              │
                                     ┌────▼────┐   ┌────▼────┐
                                     │PostgreSQL│   │  Redis  │
                                     │   DB     │   │  Cache  │
                                     └─────────┘   └─────────┘
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Python 3.11+
- Docker & Docker Compose (optional)

### Option 1: Run with Docker (Recommended)

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/kwality-sweets.git
cd kwality-sweets

# Start all services
docker compose up --build

# App is live at http://localhost:3000
```

### Option 2: Run Locally (Development)

**Frontend:**
```bash
cd frontend
npm install
npm run dev
# → http://localhost:5173
```

**Backend:**
```bash
cd backend
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
# → http://localhost:8000
# → API docs: http://localhost:8000/docs
```

---

## 🔐 Login Credentials

| Field | Value |
|-------|-------|
| Username | `admin` |
| Password | `kwality2024` |

> ⚠️ Change these in production! Backend uses JWT + bcrypt for real auth.

---

## 📁 Project Structure

```
kwality-sweets/
├── frontend/                 # React + Vite
│   ├── src/
│   │   ├── App.jsx           # Main app with sidebar routing
│   │   ├── main.jsx          # Entry point
│   │   ├── index.css         # Design system (dark theme)
│   │   ├── data/
│   │   │   └── products.js   # 120+ items catalog with Telugu names
│   │   ├── store/
│   │   │   └── AppContext.jsx # Global state (Context + useReducer)
│   │   └── pages/
│   │       ├── LoginPage.jsx
│   │       ├── Dashboard.jsx
│   │       ├── BillingPage.jsx
│   │       ├── InventoryPage.jsx
│   │       ├── OrdersPage.jsx
│   │       ├── ProductsPage.jsx
│   │       └── ReportsPage.jsx
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
├── backend/                  # Python FastAPI
│   ├── app/
│   │   ├── main.py           # FastAPI app entry
│   │   ├── config.py         # Settings & env vars
│   │   ├── database.py       # PostgreSQL connection
│   │   ├── auth.py           # JWT authentication
│   │   ├── models/
│   │   │   ├── user.py
│   │   │   ├── product.py
│   │   │   ├── order.py
│   │   │   └── inventory.py
│   │   └── routes/
│   │       ├── auth_routes.py
│   │       ├── product_routes.py
│   │       ├── order_routes.py
│   │       └── inventory_routes.py
│   ├── tests/
│   │   └── test_api.py
│   ├── Dockerfile
│   └── requirements.txt
├── docker-compose.yml        # Full stack orchestration
├── .github/
│   └── workflows/
│       └── ci.yml            # CI/CD pipeline
├── .env.example              # Environment template
└── README.md
```

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Frontend | React 19 + Vite | UI with modern dark theme |
| Icons | Lucide React | Lightweight icon library |
| State | Context + useReducer | Global state management |
| Backend | Python FastAPI | REST API with auto Swagger docs |
| Database | PostgreSQL | Relational data storage |
| Cache | Redis | Sessions & rate limiting |
| Auth | JWT + bcrypt | Secure token-based auth |
| Proxy | Nginx | Reverse proxy & static serving |
| Containers | Docker + Compose | Multi-service orchestration |
| CI/CD | GitHub Actions | Automated test, build, deploy |

---

## 🔧 Environment Variables

Copy `.env.example` to `.env` and update:

```env
# Database
DATABASE_URL=postgresql://kwality:sweetpass@db:5432/kwality_sweets

# Auth
SECRET_KEY=your-secret-key-change-in-production
ADMIN_USERNAME=admin
ADMIN_PASSWORD=kwality2024

# Redis
REDIS_URL=redis://redis:6379
```

---

## 📈 DevOps / SRE Learning Path

This project is designed for practicing DevOps & SRE skills:

- [x] **Containerization** — Docker + Docker Compose
- [x] **CI/CD** — GitHub Actions pipeline
- [ ] **Kubernetes** — Deploy on Minikube / EKS
- [ ] **Monitoring** — Prometheus + Grafana dashboards
- [ ] **Infrastructure as Code** — Terraform for AWS
- [ ] **Logging** — ELK Stack / Loki
- [ ] **Secrets Management** — HashiCorp Vault

---

## 🤝 Contributing

1. Fork the repo
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file.

---

<p align="center">
  Made with ❤️ for <strong>Kwality Sweets</strong> — 30 years of sweetness 🍬
</p>
