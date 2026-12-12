# Raffles Udaipur Calling Intelligence

Web app for Raffles Udaipur AI calling campaigns. Backend is FastAPI; frontend is React.

## Calling engine: Vaanii AI

Vaanii is used whenever `VAANII_API_KEY` and `VAANII_CAMPAIGN_ID` are both set.

1. Copy the campaign id from the Vaanii dashboard (Agents → Campaigns → Copy Campaign ID).
2. Set `VAANII_API_KEY`, `VAANII_CAMPAIGN_ID` and a random `VAANII_WEBHOOK_SECRET` (see `backend/env.example`).
3. On boot the API registers `https://<your-api-host>/api/webhooks/vaanii?token=<secret>` as the campaign webhook.
   The host comes from `PUBLIC_API_URL`, or `RENDER_EXTERNAL_URL` on Render.
4. A background job re-checks unfinished calls every 5 minutes, so a missed webhook still lands.

`VAANII_DIAL_MODE=immediate` dials each lead as soon as it is pushed. `auto` only enrolls leads and lets the
Vaanii campaign schedule the calls (better for very large uploads).

## Logins

`backend/seed_users.json` is the full user list and is re-synced on every boot (unlisted users are removed).
Passwords come from the env vars named in each entry (`SEED_PASSWORD_RAFFLES`, `SEED_PASSWORD_CLARA_TECH`).

## Deploy

- API: Render service `raffles-udaipur-api` (free plan, `render.yaml`). Render has no GitHub link, so pushes do not deploy it: trigger a deploy from the Render dashboard (Manual Deploy → Deploy latest commit) or `POST /v1/services/{id}/deploys`.
- Frontend: Vercel (`frontend/vercel.json`), with `REACT_APP_BACKEND_URL` pointing at the API.

Keep the API process always-on. A sleeping free host will drop background CSV jobs and inbound webhooks.
