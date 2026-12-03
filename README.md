# Donation Manager APIs

This is the standalone Next.js API deployment for the Donation Manager web and
Rider mobile app. It contains the current 28 web API route files plus four
mobile authentication routes. The mobile app routes are:

- `POST /api/mobile/auth/login`
- `POST /api/mobile/auth/refresh`
- `POST /api/mobile/auth/logout`
- `GET /api/mobile/auth/me`
- `GET` and `PATCH /api/dashboard/rider/notifications`
- `PATCH /api/dashboard/tasks/[taskId]`
- `POST /api/dashboard/tasks/[taskId]/collection`

## Deploy on Vercel

1. Push this folder as its own GitHub repository.
2. Import that repository into Vercel. Set the project Root Directory to the
   repository root. Vercel detects Next.js and uses `npm run build`.
3. Configure `DATABASE_URL` and a long random `AUTH_SECRET` as server-side
   Production environment variables. Add `WEB_ALLOWED_ORIGINS` with the exact
   HTTPS origin(s) of the web app, comma-separated, without paths or trailing
   slashes. Add any AI provider key only if the assistant API is needed.
4. Deploy and confirm `/api/health/database` returns a connected status.
5. Set the Rider app's `EXPO_PUBLIC_API_URL` to this deployment's HTTPS origin,
   then rebuild the app.

Never put `DATABASE_URL`, `AUTH_SECRET`, or AI keys in browser/mobile variables.
`AUTH_SECRET_APP` is also present in the local environment template for the
mobile deployment, but the current API source does not read it; setting that
variable alone does not change mobile authentication behavior.

## Shared web and mobile use

The mobile app can call the deployed API with `EXPO_PUBLIC_API_URL`. The web
project still has its own API calls and must be updated to use this API origin
before the two deployments share these route handlers. The Vercel web and API
deployments should use the same production database and `AUTH_SECRET`.

For browser cookie authentication across deployments, use custom sibling
subdomains (for example `www.example.com` and `api.example.com`), set
`SESSION_COOKIE_DOMAIN=.example.com`, allow the web origin in
`WEB_ALLOWED_ORIGINS`, and make browser requests with credentials enabled.
Vercel's default `*.vercel.app` domains do not share cookies; assign custom
domains before relying on web cookie sign-in across origins. CORS is restricted
to the configured origins; it does not replace authentication or authorization.

## Database setup

Use the existing production database only after confirming the database target.
Apply the project schema and required migrations once, before deploying API
changes that depend on them. Mobile authentication requires
`database/migrate_mobile_sessions.sql`; run `npm run db:migrate:mobile-sessions`
from this directory with `DATABASE_URL` configured. The migration is additive
and does not seed demo data.

For local development, copy `.env.example` to `.env.local`, configure the
variables, then run `npm ci` and `npm run dev`. Run `npm run test:routes` to
verify that the expected web and Rider API routes are present.
