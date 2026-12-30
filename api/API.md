# API reference (v1)

Base URL: `https://<your-host>/v1`. All routes except `/auth/*` need `Authorization: Bearer <accessToken>`.
Errors look like `{ "error": { "code": "...", "message": "..." } }`.

| Method | Path | Body or query | Notes |
| --- | --- | --- | --- |
| POST | `/auth/google` | `{ idToken }` | Returns `{ user, accessToken, refreshToken, expiresIn }` |
| POST | `/auth/refresh` | `{ refreshToken }` | Rotates the refresh token |
| POST | `/auth/logout` | `{ refreshToken }` | Revokes that session |
| GET | `/me` | | Current user |
| DELETE | `/me` | | Deletes the account and all data |
| GET | `/settings` | | `{ settings }` |
| PUT | `/settings` | partial settings | Merged into the stored document |
| GET | `/deeds` | `?from=&to=` (YYYY-MM-DD) | Max 400 days |
| PUT | `/deeds/:day` | `{ done: string[] }` | Idempotent |
| GET | `/fasts` | `?from=&to=` | |
| PUT | `/fasts/:day` | `{ status: "fasted" \| "missed" \| "excused" \| null }` | `null` clears |
| GET | `/khatm` | | `{ plan }` or `{ plan: null }` |
| PUT | `/khatm` | `{ goalDays, startedOn, pagesRead }` | |
| GET | `/donations` | `?limit=` | Giving log (no payments are processed) |
| POST | `/donations` | `{ amountMinor, currency, cause, givenOn }` | |
| DELETE | `/donations/:id` | | |
| GET | `/health`, `/health/db` | | Liveness and readiness |
