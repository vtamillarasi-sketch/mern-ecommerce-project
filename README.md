# MERN Stack E-Commerce Platform (Module 5 Assignment)

Two folders, run separately:

- `ecommerce-backend/` — Node.js + Express + MongoDB REST API
- `ecommerce-frontend/` — React (Vite) + Redux Toolkit client

## Quick Start

### 1. Backend
```bash
cd ecommerce-backend
npm install
cp .env.example .env      # fill in MONGO_URI and JWT_SECRET
npm run seed                # loads sample products (optional but recommended)
npm run dev                  # http://localhost:5000
```

### 2. Frontend
```bash
cd ecommerce-frontend
npm install
cp .env.example .env      # VITE_API_BASE_URL=http://localhost:5000/api
npm run dev                  # http://localhost:5173
```

## Making yourself an admin user
The recommendation/product-management endpoints that require admin access
(`POST/PUT/DELETE /api/products`, `GET /api/orders`, order status updates)
check `role: "admin"` on the User document. After registering a user through
the app, promote it manually in MongoDB:

```js
// in mongosh, connected to your database
db.users.updateOne({ email: "you@example.com" }, { $set: { role: "admin" } })
```

## What's implemented against the assignment brief
- JWT auth + bcryptjs password hashing (`/api/auth`)
- Role-based middleware (`protect`, `adminOnly`)
- CRUD for Products, Orders, User profiles
- Product filtering/sorting/search via query params
- Content-based recommendation engine (`/api/recommendations/:productId`) —
  see the note in `ecommerce-backend/README.md` about swapping in a real
  RapidMiner Server call if you have that infrastructure
- React Router + Axios frontend wired to every backend endpoint
- Redux Toolkit slices for auth and cart (persisted to localStorage) and
  products/orders (server-synced)
- Tailwind-based responsive UI, contact form with client-side validation
- Login/logout flow synced with backend JWT issuance

## Deployment notes
- Backend → Render/Railway (set env vars from `.env.example` in the dashboard)
- Frontend → Netlify/Vercel (set `VITE_API_BASE_URL` to your deployed backend URL)
- Push both folders to GitHub (either as one repo with two subfolders, or two repos)
