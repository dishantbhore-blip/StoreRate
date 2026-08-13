# StoreRate

StoreRate is a full-stack store-rating application. Authenticated users can browse stores and manage their own 1–5 ratings; owners can view stores assigned to them; administrators can review users, stores, ratings, and platform totals.

## Tech stack

- React, TypeScript, Vite, React Router, Axios, Lucide React
- Node.js, Express, MySQL (`mysql2`), JWT, bcrypt

## Run locally

1. Create `server/.env` with `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `DB_PORT`, `JWT_SECRET`, and `JWT_EXPIRES_IN`.
2. Create `client/.env` with `VITE_API_URL=http://localhost:5000/api`.
3. In one terminal, run `cd server`, `npm install`, then `npm run dev`.
4. In another terminal, run `cd client`, `npm install`, then `npm run dev`.

The existing MySQL database requires `users`, `stores`, and `ratings` tables. Do not commit either `.env` file.

## API used by the frontend

- `POST /api/auth/register`, `POST /api/auth/login`
- `GET /api/stores`, `GET /api/stores/:id`, `GET /api/stores/mine`
- `POST /api/ratings`, `GET /api/ratings/mine`, `GET /api/ratings/store/:storeId`, `GET /api/ratings/store/:storeId/summary`, `PUT /api/ratings/:id`, `DELETE /api/ratings/:id`
- `GET /api/admin/overview`, `GET /api/admin/users`, `GET /api/admin/ratings`

## Validation

Run `npm run build` and `npm run lint` from `client/`. The backend can be syntax-checked with `node --check server.js` from `server/`.

## Screenshots

Add submission screenshots here after starting the application with your local MySQL data.
