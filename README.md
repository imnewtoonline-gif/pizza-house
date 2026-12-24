# Pizza House

Responsive Next.js storefront configured for **Cloudflare Workers with OpenNext**.

## Features
- Responsive landing page, menu, story and contact sections
- Menu category filters
- Browser-side cart with quantity controls and subtotal
- Next.js App Router deployed through the OpenNext Cloudflare adapter

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Build and preview for Cloudflare Workers
```bash
npm install
npm run preview
```

## Deploy to Cloudflare Workers
```bash
npm run deploy
```

The deployment script runs the OpenNext build and then deploys the generated Worker using Wrangler. The repository includes `wrangler.jsonc` and `open-next.config.ts` for this setup.

### Cloudflare dashboard / Workers Builds settings
- Connect this GitHub repository: `imnewtoonline-gif/pizza-house`
- Build command: `npm run deploy`
- Deploy command: leave blank (the deploy script performs the deployment)
- Root directory: `/`
- Production branch: `main`

If using a Workers Builds configuration that separates build and deploy commands, use `npm run preview` only for local testing; use the repository's `npm run deploy` as the deployment command. Do not run a second `npx wrangler deploy` after the build.

## Before publishing
This is a front-end demo. Cart interactions work in the browser, but payment processing and order submission are not connected. The menu, prices, address, opening hours and contact email are sample content and should be updated. Images load from Unsplash URLs.
