# E-Commerce Backend (MERN Stack - Module 5)

Node.js + Express + MongoDB REST API for the E-Commerce Platform assignment.

## Setup

```bash
npm install
cp .env.example .env   # then fill in MONGO_URI and JWT_SECRET
npm run seed            # optional: load sample products
npm run dev              # starts server with nodemon
```

## Environment Variables (.env)

| Variable | Description |
|---|---|
| PORT | Port the server runs on (default 5000) |
| MONGO_URI | MongoDB connection string |
| JWT_SECRET | Secret used to sign JWTs |
| JWT_EXPIRES_IN | Token expiry, e.g. 7d |
| CLIENT_URL | Frontend origin, for CORS |

## API Endpoints

### Auth
- `POST /api/auth/register` — { name, email, password }
- `POST /api/auth/login` — { email, password }

### Users (protected)
- `GET /api/users/profile`
- `PUT /api/users/profile`
- `GET /api/users` — admin only

### Products
- `GET /api/products?keyword=&category=&minPrice=&maxPrice=&sort=&page=&limit=`
- `GET /api/products/:id`
- `POST /api/products` — admin only
- `PUT /api/products/:id` — admin only
- `DELETE /api/products/:id` — admin only

### Orders (protected)
- `POST /api/orders`
- `GET /api/orders/my`
- `GET /api/orders` — admin only
- `PUT /api/orders/:id/status` — admin only

### Recommendations
- `GET /api/recommendations/trending`
- `GET /api/recommendations/:productId`

## Notes on the Recommendation System
`controllers/analyticsController.js` implements a content-based recommendation
algorithm (category + tags + price band + rating) directly in Node so the API
works standalone. If you have a RapidMiner Server deployment, swap the
`computeRecommendations()` function for an axios call to your RapidMiner REST
endpoint — the route contract (`GET /api/recommendations/:productId`) stays
the same either way.

## Deployment
Deploy to Render/Railway/Vercel (serverless functions need adjustment).
Set the same environment variables in your hosting provider's dashboard.
