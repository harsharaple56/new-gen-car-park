-- Schema for the Car Park app backend.

CREATE TABLE IF NOT EXISTS users (
  id             TEXT PRIMARY KEY,
  name           TEXT NOT NULL,
  phone          TEXT NOT NULL,
  email          TEXT,
  role           TEXT NOT NULL CHECK (role IN ('driver', 'owner')),
  avatar_url     TEXT,
  vehicle_number TEXT,
  bank_or_upi    TEXT
);

CREATE TABLE IF NOT EXISTS parking_spots (
  id             TEXT PRIMARY KEY,
  name           TEXT NOT NULL,
  address        TEXT NOT NULL,
  area           TEXT NOT NULL,
  rating         NUMERIC NOT NULL DEFAULT 0,
  reviews_count  INTEGER NOT NULL DEFAULT 0,
  price_per_hour NUMERIC NOT NULL DEFAULT 0,
  price_per_day  NUMERIC NOT NULL DEFAULT 0,
  tags           TEXT[] NOT NULL DEFAULT '{}',
  has_ev_charger BOOLEAN NOT NULL DEFAULT FALSE,
  available      BOOLEAN NOT NULL DEFAULT TRUE,
  owner_id       TEXT NOT NULL,
  distance_km    NUMERIC NOT NULL DEFAULT 0,
  -- owner dashboard fields
  active         BOOLEAN NOT NULL DEFAULT TRUE,
  bookings_today INTEGER NOT NULL DEFAULT 0,
  earned_today   NUMERIC NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS ev_chargers (
  id              TEXT PRIMARY KEY,
  spot_id         TEXT NOT NULL REFERENCES parking_spots(id) ON DELETE CASCADE,
  connector_types TEXT[] NOT NULL DEFAULT '{}',
  power           TEXT NOT NULL,
  rate_per_kwh    NUMERIC NOT NULL DEFAULT 0,
  available       BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS bookings (
  id             TEXT PRIMARY KEY,
  ref_id         TEXT NOT NULL,
  spot_id        TEXT NOT NULL,
  spot_name      TEXT NOT NULL,
  user_id        TEXT NOT NULL,
  date           TEXT NOT NULL,
  start_time     TEXT NOT NULL,
  end_time       TEXT NOT NULL,
  duration_hrs   NUMERIC NOT NULL DEFAULT 0,
  vehicle_number TEXT,
  amount         NUMERIC NOT NULL DEFAULT 0,
  status         TEXT NOT NULL CHECK (status IN ('upcoming', 'active', 'completed', 'cancelled', 'pending'))
);

CREATE TABLE IF NOT EXISTS payments (
  id         TEXT PRIMARY KEY,
  booking_id TEXT NOT NULL,
  amount     NUMERIC NOT NULL DEFAULT 0,
  method     TEXT NOT NULL,
  status     TEXT NOT NULL CHECK (status IN ('success', 'failed', 'pending'))
);

CREATE TABLE IF NOT EXISTS reviews (
  id         TEXT PRIMARY KEY,
  spot_id    TEXT NOT NULL,
  user_name  TEXT NOT NULL,
  rating     INTEGER NOT NULL DEFAULT 0,
  text       TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS chat_messages (
  id      TEXT PRIMARY KEY,
  from_me BOOLEAN NOT NULL DEFAULT FALSE,
  text    TEXT NOT NULL,
  time    TEXT NOT NULL,
  created TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS notifications (
  id     TEXT PRIMARY KEY,
  title  TEXT NOT NULL,
  descr  TEXT NOT NULL,
  time   TEXT NOT NULL,
  accent BOOLEAN NOT NULL DEFAULT FALSE,
  read   BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE IF NOT EXISTS booking_requests (
  id        TEXT PRIMARY KEY,
  name      TEXT NOT NULL,
  car       TEXT NOT NULL,
  time      TEXT NOT NULL,
  spot_name TEXT NOT NULL,
  slot      TEXT NOT NULL,
  status    TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'declined'))
);

-- One-time passwords issued for phone login.
CREATE TABLE IF NOT EXISTS otp_codes (
  phone      TEXT PRIMARY KEY,
  code       TEXT NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Persisted login sessions. A JWT is valid only while its session row exists and is not revoked.
CREATE TABLE IF NOT EXISTS sessions (
  id         TEXT PRIMARY KEY,
  user_id    TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  expires_at TIMESTAMPTZ NOT NULL,
  revoked    BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE INDEX IF NOT EXISTS idx_spots_owner ON parking_spots(owner_id);
CREATE INDEX IF NOT EXISTS idx_bookings_user ON bookings(user_id);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings(status);
CREATE INDEX IF NOT EXISTS idx_reviews_spot ON reviews(spot_id);
CREATE INDEX IF NOT EXISTS idx_chargers_spot ON ev_chargers(spot_id);
CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);

-- Idempotent upgrades for pre-existing databases.
ALTER TABLE notifications ADD COLUMN IF NOT EXISTS read BOOLEAN NOT NULL DEFAULT FALSE;
ALTER TABLE booking_requests ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'pending';
