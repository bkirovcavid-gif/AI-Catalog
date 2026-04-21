# WHICH-AI

A dark-mode, minimalist catalog of 200+ AI tools with a popular section, admin-managed announcement banner, public submission form, and 4-language UI (English, Russian, Turkish, Chinese).

## Stack
- pnpm monorepo with React + Vite frontend (`artifacts/which-ai`) and Express API (`artifacts/api-server`).
- PostgreSQL via Drizzle ORM (`lib/db`). Schema: `ais`, `announcements`, `submissions`.
- API contract in `lib/api-spec/openapi.yaml`; client and zod types generated into `lib/api-client-react` and `lib/api-zod`.
- Frontend uses i18n React context for EN/RU/TR/ZH and Tailwind for styling.

## Admin
- Admin panel at `/admin`. Auth uses `x-admin-token` header (set in localStorage by the admin login form).
- Server reads `ADMIN_TOKEN` env var and `requireAdmin` middleware enforces it on all `/admin/*` routes.

## Data
- Seeded with 241 well-known AI tools across 20 categories. 20 are pre-marked as "popular".
- Logos use Google's favicon service: `https://www.google.com/s2/favicons?sz=128&domain={domain}`.
- One default welcome announcement is pre-loaded in 4 languages.

## Endpoints
Public: `GET /ais`, `/ais/popular`, `/ais/categories`, `/ais/stats`, `/announcements/active`, `POST /submissions`.
Admin: `GET/POST/PATCH/DELETE /admin/announcements`, `GET/PATCH /admin/submissions`, `PATCH /admin/ais/:id/popular`.
