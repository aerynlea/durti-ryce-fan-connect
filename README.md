# Durti-Ryce Fan Connect

An Expo and React Native app for finding Durti-Ryce shows, music, merch, and fan links. [Open the web app](https://durti-ryce-fan-connect.vercel.app/).

## Run locally

From the repository root:

```sh
npm ci
npm start
```

Open the app in Expo Go using the QR code from Expo, or use `npm run web` for the browser. To build the static web app, run `npm run build:web`. The build output is in `dist/`.

## Merch and backend

The app can show its built-in catalog and hand shoppers off to external store pages. Supabase-backed merch is optional for local development. See [the environment template](.env.example) for variable names and [the merch backend notes](docs/custom-merch-backend-mvp.md) for the Supabase, Stripe, and Printful setup. Do not use production credentials for local checks.

## Contribute

Use [GitHub Issues](https://github.com/aerynlea/durti-ryce-fan-connect/issues) for bug reports and suggestions. For a small change, open a focused pull request with what changed and how you checked it. For changes to checkout, backend setup, or the public site, discuss the plan in an issue first. See [AGENTS.md](AGENTS.md) for contributor and coding-agent guidance.
