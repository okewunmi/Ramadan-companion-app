-- Ramadan Companion: initial schema (Neon / Postgres 15+)

CREATE TABLE users (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  google_sub    text NOT NULL UNIQUE,
  email         text NOT NULL,
  name          text,
  picture       text,
  created_at    timestamptz NOT NULL DEFAULT now(),
  last_login_at timestamptz NOT NULL DEFAULT now()
);

-- One row per signed-in device. Only a hash of the refresh token is stored.
CREATE TABLE sessions (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  refresh_hash text NOT NULL UNIQUE,
  user_agent   text,
  created_at   timestamptz NOT NULL DEFAULT now(),
  expires_at   timestamptz NOT NULL,
  revoked_at   timestamptz
);
CREATE INDEX sessions_user_idx ON sessions (user_id) WHERE revoked_at IS NULL;

-- App settings as one JSON document (small, read and written as a whole).
CREATE TABLE user_settings (
  user_id    uuid PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  data       jsonb NOT NULL DEFAULT '{}'::jsonb,
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Daily checklist: which deeds were completed on a given day.
CREATE TABLE daily_deeds (
  user_id    uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  day        date NOT NULL,
  done       jsonb NOT NULL DEFAULT '[]'::jsonb,
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, day)
);

-- Fasting log.
CREATE TABLE fasts (
  user_id    uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  day        date NOT NULL,
  status     text NOT NULL CHECK (status IN ('fasted', 'missed', 'excused')),
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, day)
);

-- Quran completion plan. One active plan per user.
CREATE TABLE khatm_plans (
  user_id    uuid PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  goal_days  integer NOT NULL CHECK (goal_days BETWEEN 1 AND 365),
  started_on date NOT NULL,
  pages_read integer NOT NULL DEFAULT 0 CHECK (pages_read BETWEEN 0 AND 604),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Personal giving log. Amounts are stored in minor units (kobo, cents) to avoid float errors.
CREATE TABLE donations (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  amount_minor bigint NOT NULL CHECK (amount_minor > 0),
  currency     char(3) NOT NULL,
  cause        text NOT NULL CHECK (cause IN ('feed', 'zakat_fitr', 'water', 'other')),
  given_on     date NOT NULL,
  created_at   timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX donations_user_given_idx ON donations (user_id, given_on DESC);
