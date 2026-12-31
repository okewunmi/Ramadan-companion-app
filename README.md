# Ramadan Companion

A Ramadan and daily-worship app: prayer times, Sehri and Iftar countdowns, Qibla, Quran reader with audio,
Khatm planner, duas, 99 Names, tasbih, fasting tracker, daily deeds, Zakat, charity log, Hijri calendar,
Eid cards and on-device reminders. Sign in with Google. Data is stored in Neon Postgres.

| Part | Tech | Folder |
| --- | --- | --- |
| Mobile app (iOS and Android) | React Native, Expo, Expo Router, TypeScript | [`mobile/`](mobile) |
| API | Node.js, Express, TypeScript | [`api/`](api) |
| Database | Neon (serverless Postgres) | [`api/migrations/`](api/migrations) |
| Auth | Google ID token, then short-lived JWT plus rotating refresh tokens | |

Design notes and diagrams: [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md). Endpoint list: [`api/API.md`](api/API.md).

> **Honest status:** this code was written without being compiled or run. Expect a few type errors or version
> mismatches on first run. Start with `npm run typecheck` in both folders and fix what it reports.

## 1. Create the database (Neon)

1. Create a project at [neon.tech](https://neon.tech).
2. Copy the **pooled** connection string (the host contains `-pooler`).
3. `cd api && cp .env.example .env`, then fill in `DATABASE_URL`.
4. Create the tables: `npm install && npm run migrate`.

## 2. Google sign-in

In Google Cloud Console, create an OAuth consent screen and three OAuth client IDs: **Web**, **iOS** and **Android**
(Android needs your package name and SHA-1). Put all three IDs, comma-separated, in `GOOGLE_CLIENT_IDS` in `api/.env`,
and each one in `mobile/.env` (`EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID`, `..._IOS_...`, `..._ANDROID_...`).

## 3. Run the API

```bash
cd api
# set JWT_SECRET to a long random string, e.g.  openssl rand -base64 48
npm run dev          # http://localhost:3000/health
```

## 4. Run the app

```bash
cd mobile
cp .env.example .env   # set EXPO_PUBLIC_API_URL to your API (use your computer's LAN IP on a real phone)
npm install
npx expo install --fix # aligns Expo packages with your installed SDK
npx expo start
```

Google sign-in needs a development build (`npx expo run:android` or `eas build --profile development`), not Expo Go.
Before releasing, change the placeholder bundle id and package name `com.example.ramadancompanion` in `mobile/app.config.ts`.

## 5. Deploy the API

Any Node host works (Render, Railway, Fly.io). Build command `npm install && npm run build`, start command `npm start`,
and set the same environment variables as `api/.env`. Then point `EXPO_PUBLIC_API_URL` at it and build with EAS.

## 6. Push to GitHub

```bash
git remote add origin https://github.com/<you>/ramadan-companion.git
git push -u origin main
```

Every step of the build is its own commit, so `git log --oneline` reads like a build diary.
`.env` files are git-ignored; never commit them.

## Known limits

- Expo packages are listed as `*`; `npx expo install --fix` picks versions that match your SDK.
- The Google button has no official logo yet.
- Duas, the 99 Names and Zakat text need review by a qualified scholar before release.
- Charity is a personal log only. The app does not take payments.
- Quran text and audio come from public services (alquran.cloud and the Islamic Network CDN). Check their terms for your use.
- No automated tests yet.
