# Architecture and system design

## Goals

- Many concurrent users, with load that does not grow with the number of features.
- Works offline for the things people need every day (prayer times, Qibla, tasbih, duas).
- Secure by default: no database credentials in the app, no long-lived tokens on the wire.
- A codebase that a team can grow: components, contexts, hooks and services each have one job.

## High-level view

```mermaid
flowchart LR
  subgraph Device["Phone (Expo / React Native)"]
    UI["Screens and components"]
    CTX["Contexts: Theme, Auth, Settings, Location, Prayer"]
    HOOKS["Hooks and React Query cache"]
    ADHAN["adhan (prayer maths, on device)"]
    LOCAL["Secure Store and Async Storage"]
    NOTIF["Local notifications"]
    UI --> CTX --> HOOKS
    CTX --> ADHAN
    CTX --> LOCAL
    CTX --> NOTIF
  end
  GOOGLE["Google Identity"]
  subgraph Backend["API (Express, stateless)"]
    MW["Helmet, CORS, rate limit, auth middleware"]
    ROUTES["Routes: auth, me, settings, deeds, fasts, khatm, donations"]
    MW --> ROUTES
  end
  NEON[("Neon Postgres")]
  QURAN["Quran text API (public)"]
  UI -- "Google sign-in" --> GOOGLE
  HOOKS -- "HTTPS + Bearer JWT" --> MW
  ROUTES -- "HTTP driver, pooled" --> NEON
  HOOKS -- "cached, read-only" --> QURAN
```

### Why there is an API between the app and Neon

A mobile app can be unpacked by anyone, so a database connection string must never ship inside it.
The API is the only thing that holds `DATABASE_URL`. It also gives one place to validate input,
enforce per-user access (every query is scoped by `user_id`), rate limit, and change the schema
without forcing an app update.

## What runs where (and why that keeps load low)

| Concern | Where | Reason |
| --- | --- | --- |
| Prayer times, Sehri, Iftar, Qibla, Hijri date | On device (`adhan` plus a small tabular Hijri converter) | Pure maths. Zero server cost per user and works offline. |
| Prayer and Iftar reminders | Local notifications scheduled on device | No push server needed. Re-scheduled when location or settings change. |
| Tasbih counter, last-read Quran position | Async Storage | Instant and private. |
| Settings, daily deeds, fasting log, Khatm plan, charity log | Neon via API | Needs to follow the user across devices. |
| Quran text and translation | Public Quran API, cached forever by React Query | Avoids hosting and licensing the text. |

The only per-user server traffic is small JSON reads and writes, a few per session.

## Authentication flow

```mermaid
sequenceDiagram
  participant App
  participant Google
  participant API
  participant DB as Neon
  App->>Google: OAuth (PKCE) with platform client id
  Google-->>App: id_token
  App->>API: POST /v1/auth/google { idToken }
  API->>Google: verify signature, audience, expiry
  API->>DB: upsert user by google_sub, create session (refresh hash)
  API-->>App: accessToken (15 min), refreshToken (30 days)
  App->>API: requests with Authorization: Bearer accessToken
  App->>API: POST /v1/auth/refresh when access token expires
  API->>DB: rotate refresh token (old one revoked)
```

Security notes:

- The Google ID token is verified on the server against the list of allowed client ids.
- Access tokens are short-lived JWTs. Refresh tokens are random, stored only as a SHA-256 hash,
  and rotated on every use. Re-using a revoked refresh token revokes every session of that user.
- Tokens live in the platform keychain or keystore (Expo Secure Store), never in plain storage.
- Users can delete their account from the app (`DELETE /v1/me`), which cascades to all their data.
  App stores require this.

## Data model

See [`api/migrations/001_init.sql`](../api/migrations/001_init.sql). Every user-owned table has
`user_id` as the leading column of its primary key or an index, so queries stay fast as the table grows.

## Scaling plan

1. **Stateless API.** No in-memory sessions, so any number of instances can run behind a load balancer.
2. **Neon.** The API uses Neon's HTTP driver, which opens no long-lived connections, so many API
   instances do not exhaust Postgres connections. Use the pooled connection string
   (the host with `-pooler`) in production.
3. **Indexes** on `(user_id, day)` and `(user_id, given_on)` keep per-user range reads cheap.
4. **Rate limiting** per IP, stricter on `/auth`. Move the counter store to Redis if you run many instances.
5. **Caching.** Quran text is immutable. React Query keeps it for the life of the install.
6. **Read replicas.** Neon read replicas are available if reads ever dominate. Not needed at launch.
7. **Observability.** Request logging is in place. Add Sentry for the app and the API before launch.

## App structure (mobile)

```
mobile/src
  app/          Expo Router routes (screens only, thin)
  components/   ui/ (design system) and feature folders
  context/      Theme, Auth, Settings, Location, Prayer providers
  hooks/        Data hooks (React Query) and utility hooks
  services/     API client, token store, notifications, Quran API
  theme/        Design tokens for light and dark
  utils/        Pure functions (dates, Hijri, prayer maths)
  data/         Static content (duas, names)
```

Rules we follow:

- Screens compose components and read state from hooks. They hold no business logic.
- Contexts hold app-wide state only (theme, session, settings, location, prayer times).
  Server data lives in React Query so it is cached, retried and invalidated in one place.
- Pure logic lives in `utils/` so it can be unit tested without React.
- Route protection uses Expo Router protected routes: signed-out, onboarding and app are three guarded groups.

## Content and compliance notes

- Religious text (duas, names, translations) must be reviewed by a qualified scholar before release.
- Prayer calculation methods differ by region. The method and madhab are user settings.
- Hijri dates use a tabular calendar and can differ by a day from local moon sighting.
  Users can shift the date by up to two days in Settings.
