# StormSignal

Weather intelligence & resilience platform. Next.js 16 · React 19 · TypeScript · Tailwind 4 · Supabase.

## Setup
1. `npm install`
2. Copy `.env.example` to `.env.local` and fill it in.
3. Supabase Dashboard → SQL Editor → run `supabase/migration.sql` (tables, RLS, usage metering, signup trigger).
4. `npm run dev`

## What works
- **Auth**: sign-up, login, logout, password reset, protected `/dashboard` (proxy + server checks), session cookies via `@supabase/ssr`. Tested end-to-end in a browser against Supabase.
- **Dashboard** (needs migration): Locations (geocoding + CRUD), Alert rules (evaluated against 48h forecast), API explorer, Usage/credits (server-side metering via `consume_credit`), Settings, Billing, Admin.
- **Weather data**: Open-Meteo (keyless) via `/api/weather` and `/api/geocode`.
- **Gale AI**: `/api/assistant` grounds Gemini in the user's real saved locations and live forecasts. Needs `GEMINI_API_KEY`.
- **Payments**: Selar checkout links (set in env). A redirect never upgrades an account. Users submit a payment reference; an admin (`ADMIN_EMAILS` + `SUPABASE_SERVICE_ROLE_KEY`) approves in `/dashboard/admin`, or a trusted server calls `POST /api/webhooks/selar` with header `x-webhook-secret`.

## Limitations (honest list)
- Gemini and service-role keys were not provided, so AI replies and admin approval are untested live.
- Selar has no verified-payment callback wired; activation is admin/webhook based.
- Plan-to-link mapping assumed: 47plan=Starter $47, 57plan=Pro $57, 97plan=Business $97. Edit `src/lib/plans.ts` if wrong.
- Notifications are in-dashboard evaluation only (no email/SMS delivery).
- Hero globe, charts and mission visuals are original SVG/CSS approximations, not photographic assets.
- Customer "stories" are labelled illustrative scenarios, not real testimonials.

## Deploy (Vercel)
Import the repo, add every variable from `.env.example` (server-only ones as non-public), set `NEXT_PUBLIC_SITE_URL`, and add the Vercel URL to Supabase → Auth → URL Configuration.
