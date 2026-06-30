# 🅿️ New-Gen Car Park

A full-stack **parking & EV-charging marketplace** built with **React Native (Expo)** on the front end and a **Node.js / Express + PostgreSQL** REST API on the back end. Drivers can discover, book, and pay for parking spots (including EV chargers), while owners can list spots, manage availability, and track earnings.

The app ships with **JWT/OTP authentication**, persisted sessions, input validation, rate limiting, and a comprehensive automated test suite.

---

## ✨ Features

### Driver
- Browse nearby parking spots on a map and in a list
- Search & filter spots (price, EV charging, covered, etc.)
- View spot details, reviews, and EV-charger specs
- Book a spot (multi-step flow) and pay
- Track active, upcoming, and completed bookings
- In-app chat, notifications, rate & review

### Owner
- Onboard and list a spot (multi-step flow)
- Owner dashboard with today's bookings & earnings
- Manage spots (toggle availability on/off)
- Accept / decline incoming booking requests
- View weekly earnings & payouts

### Platform
- **Authentication:** OTP-based login issuing a **JWT** bound to a server-side `sessions` row (supports revocation/logout)
- **Persisted sessions:** token stored via `AsyncStorage` and restored on launch
- **Security:** `express-validator` input validation, `express-rate-limit` (global + stricter auth limits)
- **45 screens**, **6 Zustand stores**, **11 API service clients**

---

## 🏗️ Architecture

```
┌─────────────────────────────┐        HTTPS/JSON        ┌──────────────────────────┐
│  React Native (Expo) app    │  ───────────────────────▶ │  Express REST API        │
│  screens → stores (zustand) │                          │  routes → mappers        │
│  → services → apiClient     │  ◀─────────────────────── │  → pg pool               │
└─────────────────────────────┘     Bearer JWT token      └────────────┬─────────────┘
                                                                        │ SQL
                                                                ┌───────▼────────┐
                                                                │   PostgreSQL   │
                                                                │  (carparkapp)  │
                                                                └────────────────┘
```

**Request flow:** `Screen → Zustand store → service → apiClient (adds Bearer token) → Express route → validate → pg query → snake_case→camelCase mapper → JSON`.

---

## 🧰 Tech Stack

| Layer | Technology |
| --- | --- |
| Mobile | React Native `0.74.5`, Expo `~51`, React `18.2`, TypeScript `~5.3` |
| Navigation | `@react-navigation/native` + native-stack |
| State | Zustand `^4.5` |
| Storage | `@react-native-async-storage/async-storage` |
| Backend | Node.js, Express `^4.19`, `pg` `^8.12` |
| Auth | `jsonwebtoken`, OTP (`otp_codes` + `sessions` tables) |
| Validation / Security | `express-validator`, `express-rate-limit`, `cors`, `morgan` |
| Database | PostgreSQL |
| Testing | Jest, `jest-expo`, `@testing-library/react-native`, `jest-junit` |

---

## 📁 Project Structure

```
car-park-app/
├── App.tsx                  # App entry, navigation container
├── app/
│   ├── navigation/          # RootNavigator + route types
│   └── screens/             # 45 screens (driver, owner, auth, states)
├── src/
│   ├── components/          # Reusable UI (AppButton, AppHeader, …)
│   ├── services/            # 11 API clients + apiClient + session
│   ├── store/               # 6 Zustand stores
│   ├── hooks/               # useAppNavigation
│   ├── types/               # Shared TypeScript types
│   ├── data/                # Mock fixtures (fallback/demo)
│   └── utils/
├── __tests__/               # 7 Jest suites (components, flows, screens, services, stores, …)
├── jest.setup.js            # In-memory fetch router + mocks
└── server/                  # Backend API (see below)
    ├── src/
    │   ├── index.js         # Express app, rate limiters, route mounting
    │   ├── db.js            # pg pool (loads .env by absolute path)
    │   ├── auth.js          # issueSession / revokeSession / requireAuth
    │   ├── validate.js      # express-validator runner
    │   ├── mappers.js       # snake_case → camelCase
    │   ├── routes/          # 8 route modules
    │   ├── schema.sql       # Tables, indexes, constraints
    │   └── scripts/         # migrate.js, seed.js
    └── .env.example
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL 13+ running locally (or a reachable instance)
- Expo CLI / a device or emulator (for the mobile app)

### 1. Backend (API + database)

```bash
cd server
npm install

# Configure environment
cp .env.example .env        # then edit .env with your PostgreSQL credentials & JWT secret

# Create schema and seed demo data
npm run setup               # = migrate + seed

# Start the API (http://localhost:3000)
npm start
```

Environment variables (`server/.env`):

| Variable | Description |
| --- | --- |
| `PGHOST`, `PGPORT`, `PGDATABASE`, `PGUSER`, `PGPASSWORD` | PostgreSQL connection |
| `PORT` | API port (default `3000`) |
| `JWT_SECRET` | Secret used to sign JWTs |
| `JWT_EXPIRES_IN` | Token lifetime (e.g. `7d`) |
| `DEV_OTP` | Fixed OTP accepted in non-production for easy testing (`482600`) |
| `NODE_ENV` | `development` / `production` |

> 🔒 `server/.env` is git-ignored. Never commit real secrets — use `.env.example` as the template.

### 2. Mobile app

```bash
# from the repo root
npm install
npm start            # Expo dev server — then press a (Android), i (iOS), or w (web)
```

By default the app talks to `http://localhost:3000/api`. Update the API base URL in `src/services/apiClient.ts` if your backend runs elsewhere (e.g. a device needs your machine's LAN IP).

---

## 🔌 API Reference

Base URL: `http://localhost:3000/api`

### Auth
| Method | Endpoint | Auth | Description |
| --- | --- | :---: | --- |
| `POST` | `/auth/otp/send` | – | Request an OTP for a phone number (returns `devCode` in non-prod) |
| `POST` | `/auth/otp/verify` | – | Verify OTP + role → returns `{ token, user }` |
| `GET`  | `/auth/me` | ✅ | Current authenticated user |
| `POST` | `/auth/logout` | ✅ | Revoke the current session |

### Spots / Reviews / EV
| Method | Endpoint | Auth | Description |
| --- | --- | :---: | --- |
| `GET` | `/spots` (`?q=`) | – | List / search spots |
| `GET` | `/spots/:id` | – | Spot details |
| `GET` | `/spots/:id/reviews` | – | Spot reviews |
| `GET` | `/spots/:id/charger` | – | EV charger for a spot |

### Bookings / Payments
| Method | Endpoint | Auth | Description |
| --- | --- | :---: | --- |
| `GET`  | `/bookings` (`?status=`) | – | List bookings |
| `GET`  | `/bookings/active` | – | Current active booking |
| `POST` | `/bookings` | ✅ | Create a booking |
| `POST` | `/payments` | ✅ | Pay for a booking |

### Chat / Notifications
| Method | Endpoint | Auth | Description |
| --- | --- | :---: | --- |
| `GET`  | `/chat/messages` | – | Conversation messages |
| `POST` | `/chat/messages` | ✅ | Send a message |
| `GET`  | `/notifications` | – | List notifications |
| `POST` | `/notifications/:id/read` | ✅ | Mark a notification read |

### Owner
| Method | Endpoint | Auth | Description |
| --- | --- | :---: | --- |
| `GET`   | `/owner/spots` | – | Owner's active spots |
| `PATCH` | `/owner/spots/:id/active` | ✅ | Toggle / set spot availability |
| `GET`   | `/owner/requests` | – | Pending booking requests |
| `POST`  | `/owner/requests/:id/accept` | ✅ | Accept a request |
| `POST`  | `/owner/requests/:id/decline` | ✅ | Decline a request |
| `GET`   | `/owner/earnings/weekly` | – | Weekly earnings series |

### Users
| Method | Endpoint | Auth | Description |
| --- | --- | :---: | --- |
| `GET`   | `/users/profile` | ✅ | Get profile |
| `PATCH` | `/users/profile` | ✅ | Update profile |

### Health
| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/health` | Liveness + DB connectivity probe |

> A PowerShell smoke test that exercises **every** endpoint lives at `server/scripts/smoke-all.ps1`.

---

## 🗄️ Database Schema (high level)

`users`, `parking_spots`, `ev_chargers`, `bookings`, `payments`, `reviews`,
`chat_messages`, `notifications` (`read` flag), `booking_requests` (`status`:
`pending` / `accepted` / `declined`), `otp_codes`, and `sessions`.

Schema and seed data: `server/src/schema.sql`, `server/src/scripts/`.

---

## ✅ Testing

| Command | Description |
| --- | --- |
| `npm test` | Run the Jest test suite |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Run tests and generate a coverage report |
| `npm run typecheck` | TypeScript type check |
| `npm run ci:test` | CI mode: coverage + JUnit results, non-interactive |

Tests run against an **in-memory fetch router** (`jest.setup.js`), so no live backend is required.

### Coverage
Collected from `app/screens`, `src/components`, `src/services`, `src/store`, `src/utils`, and `src/hooks`.

**Thresholds:** statements 80% · branches 70% · functions 80% · lines 80%.

Reports: `coverage/lcov.info`, `coverage/index.html`, `coverage/junit.xml`.

---

## 🔐 Security Notes
- JWTs are signed and bound to a server-side `sessions` row, enabling true logout/revocation.
- All write endpoints require a valid `Authorization: Bearer <token>` header (verified to return `401` when missing).
- Inputs are validated with `express-validator` (returns `400` with field-level errors).
- Rate limiting: 300 req/15 min globally, 20 req/15 min on `/api/auth`.
- Secrets live only in `server/.env` (git-ignored); `server/.env.example` documents required keys.

---

## 📜 License

This project is provided as-is for demonstration and educational purposes.
