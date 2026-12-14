# ps2-sitcom

Landing page + paid members area for the PS2 Sitcom Kit. Astro on Vercel, Stripe Checkout, no database, no passwords.

## How access works

1. Buy button → `POST /api/checkout` → Stripe Checkout.
2. Stripe redirects to `/api/claim?session_id=…`. The server asks Stripe if the session is paid, then sets a signed, HTTP-only cookie (`kit_access`, 1 year).
3. `/<lang>/guide` and `/api/file/<name>` are rendered on the server and only return paid content when the cookie is valid.
4. Lost access? The buyer enters their email on `/<lang>/guide`. The server finds the payment in Stripe and emails a 30-minute login link (Resend).

Stripe is the record of who paid. The tutorial lives in `src/guide/<lang>.md`, the paid files in `private/`. Neither is ever in the public static output.

## Setup

1. Stripe: create a product with a one-time price ($29). Copy the price id (`price_…`).
2. Resend: create an account, verify your domain, create an API key.
3. Copy `.env.example` to `.env` and fill it in. `npm install`, `npm run dev`.
4. Test a purchase with Stripe test mode (card `4242 4242 4242 4242`).

## Deploy (Vercel)

1. Push this repo to a **private** GitHub repo. `private/` and `src/guide/` are the paid content.
2. Import it in Vercel. Add the variables from `.env.example` in Project → Settings → Environment Variables. Set `SITE_URL` to your real domain, e.g. `https://ps2kit.com`.
3. Set `site` in `astro.config.mjs` to the same domain.
4. Switch to live Stripe keys when ready.

## Editing

- UI copy for all 7 languages: `src/i18n.ts`. Displayed price: `PRICE` in the same file (must match Stripe).
- Tutorial: `src/guide/<lang>.md`. Prompts (` ```text ` blocks) must be identical in every language.
- Paid files: `private/`. If you add one, add it to `FILES` in `src/pages/api/file/[name].ts` and `includeFiles` in `astro.config.mjs`.
- Demo videos (public): `public/demo/`.
- `npm test` checks tokens, translation keys and that every guide has the same prompts.
