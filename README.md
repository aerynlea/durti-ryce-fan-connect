# Durti-Ryce Fan Connect

Durti-Ryce Fan Connect is a mobile-first Expo + React Native app for finding shows and tickets, discovering music and videos, browsing merch, and staying connected to the band.

## Current Features

- `Home` screen with a branded hero, next show, merch highlights, and newsletter signup
- `Shows` tab with upcoming live dates, venue details, ticket links, and map links
- `Music` tab with audio and video hub links
- `Merch` tab with live store-inspired products, images, pricing, cart behavior, and checkout handoff
- `Artists` tab with artist profiles and links
- `Fan Club` tab with membership tier links
- `More` tab with booking, social, and contact access

## Merch Integration

The merch section is currently connected to the live Durti-Ryce store flow by linking users to the real store/product pages for final checkout.

Current in-app merch experience:

- browse featured products
- add products to a local cart
- review quantities and totals
- continue to the live store for checkout

## Tech Stack

- `Expo`
- `React Native`
- `JavaScript`

## Custom Merch Backend Plan

The project now includes starter planning files for a true shared merch system using:

- `Supabase` for database and server functions
- `Stripe` for checkout
- `Printful` for fulfillment

Files added for this:

- [docs/custom-merch-backend-mvp.md](docs/custom-merch-backend-mvp.md)
- [supabase/schema.sql](supabase/schema.sql)
- [supabase/seed-sample-merch.sql](supabase/seed-sample-merch.sql)
- [supabase/functions/create-checkout-session/index.ts](supabase/functions/create-checkout-session/index.ts)
- [supabase/functions/stripe-webhook/index.ts](supabase/functions/stripe-webhook/index.ts)
- [supabase/functions/sync-printful-products/index.ts](supabase/functions/sync-printful-products/index.ts)
- [supabase/functions/get-or-create-cart/index.ts](supabase/functions/get-or-create-cart/index.ts)
- [supabase/functions/get-cart/index.ts](supabase/functions/get-cart/index.ts)
- [supabase/functions/upsert-cart-item/index.ts](supabase/functions/upsert-cart-item/index.ts)
- [.env.example](.env.example)

## Phase 1 Wiring

The app is now wired for the first Supabase integration step:

- [lib/supabase.js](lib/supabase.js) creates the client
- [lib/merch.js](lib/merch.js) fetches and normalizes products
- [lib/cart.js](lib/cart.js) is ready for the shared cart function endpoints
- [`App.js`](App.js) can now read merch from Supabase when env vars are present

To finish phase 1 locally you still need to:

1. Add your values to `.env`
2. Run the Supabase schema
3. Install the new dependency:

```bash
npm install
```

To see Supabase-backed merch right away:

1. Run [seed-sample-merch.sql](supabase/seed-sample-merch.sql) in the Supabase SQL Editor
2. Restart Expo
3. Open the `Merch` tab and look for the catalog status message confirming Supabase-backed merch

## Next Shared Backend Step

The project now also includes starter guest-cart function scaffolding for:

- creating or reusing a guest cart
- loading cart items
- adding variants to the shared cart

Before those functions can be used end-to-end, you still need to:

1. deploy the Supabase Edge Functions
2. add `EXPO_PUBLIC_API_URL` to `.env`
3. add `SUPABASE_SERVICE_ROLE_KEY` for server-side function access

## Run Locally

From the repository root:

```bash
npm install
npm start
```

Scan the Expo QR code with Expo Go to open the app on your phone.

## Contributing

See [AGENTS.md](AGENTS.md) for contribution and verification guidance. Keep proposed changes focused and describe what you checked.

## Roadmap

- connect newsletter signup to a real email platform
- improve merch checkout flow with deeper store integration
- add more artist profiles and media
- add push notifications
- add fan club exclusives and premium content
- improve navigation with a more native mobile tab system
