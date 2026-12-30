# Ramadan Companion

A Ramadan and daily-worship companion app: prayer times, Sehri and Iftar countdowns,
Qibla, Quran reader, Khatm planner, duas, tasbih, fasting tracker, Zakat, charity log and more.

| Part | Tech | Folder |
| --- | --- | --- |
| Mobile app (iOS and Android) | React Native, Expo, Expo Router, TypeScript | [`mobile/`](mobile) |
| API | Node.js, Express, TypeScript | [`api/`](api) |
| Database | Neon (serverless Postgres) | [`api/migrations/`](api/migrations) |
| Auth | Sign in with Google, short-lived JWT plus rotating refresh tokens | |

> Work in progress. Each step of the build is its own commit, so `git log` reads like a build diary.
