# SAMIA.COM

Professional brand super-platform: all earning paths together in one site.

- **Services** — sell video editing, caption writing, voice-over, design, and more.
- **Videos** — post videos (YouTube / Facebook / TikTok links) with likes.
- **Bazaar** — sell products with stock that adjusts automatically on orders.

## Money

- When a seller marks an order done, **90% goes instantly to the seller's
  wallet** and **10% commission goes to the platform owner**. No approval step.
- Withdrawals are instant inside the site via bKash / Nagad / Rocket.
  Real cash transfer is still manual — the site has no payment gateway,
  so the owner sends the money in the bKash / Nagad / Rocket app and the
  site records it as paid.
- Accounts use name + mobile + PIN. **The first account ever created is
  the platform owner/admin.** The admin panel is owner-only.
- The platform starts empty — no fake listings or fake earnings.

## Languages

Bangla, English, and Hindi, with a language switcher at the top.
User-entered posts are not translated; only site text changes.

## Deploy (Render free tier)

1. Push this repo to GitHub (`shoshikola19-debug/samia-com`).
2. Render Dashboard → **New +** → **Blueprint** → pick the repo.
3. In the service's **Environment**, set `DATABASE_URL` to a Neon
   Postgres connection string (new database in the existing Neon
   project). Without it the app falls back to a local SQLite file,
   which is lost on redeploy on the free tier.
4. Deploy. Live URL: **https://samia-com.onrender.com**

Free tier sleeps after ~15 min idle; the first load after sleep is slow.

## First step on the live link

**Bijoy must register FIRST on the new link** — the first account
becomes the owner. Accounts from the earlier Muse preview version do
NOT carry over; everyone registers fresh.

## Run locally

```bash
npm install
npm start        # http://localhost:3000 (SQLite file in data/)
npm test         # API smoke test against a temporary database
```
