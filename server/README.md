# Car Park App — Backend API

Express + PostgreSQL backend that serves the React Native app.

## Prerequisites
- Node.js 18+
- A running PostgreSQL server (default: `localhost:5432`, user `postgres`)

## Setup

```powershell
cd server
npm install

# Create the database, apply schema, and seed initial data
npm run setup

# Start the API (http://localhost:3000)
npm start
```

Connection settings live in `.env` (copy from `.env.example`).

## Scripts
- `npm run migrate` — create the `carparkapp` database (if missing) and apply `src/schema.sql`
- `npm run seed` — load the initial data set
- `npm run setup` — migrate then seed
- `npm start` — run the API server
- `npm run dev` — run the API server with file watching

## Endpoints (base `/api`)
- `GET  /health`
- `GET  /auth/me`, `POST /auth/otp/send`, `POST /auth/otp/verify`, `POST /auth/logout`
- `GET  /users/profile`, `PATCH /users/profile`
- `GET  /spots`, `GET /spots?q=`, `GET /spots/:id`, `GET /spots/:id/reviews`, `GET /spots/:id/charger`
- `GET  /bookings`, `GET /bookings?status=`, `GET /bookings/active`, `POST /bookings`
- `POST /payments`
- `GET  /chat/messages`, `POST /chat/messages`
- `GET  /notifications`
- `GET  /owner/spots`, `GET /owner/requests`, `GET /owner/earnings/weekly`
