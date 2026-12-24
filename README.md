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

## Preview and deploy
```bash
npm install
npm run preview
npm run deploy
```

## Cloudflare Workers Builds settings

This repository is configured for **Workers**, not Cloudflare Pages static export. In the Cloudflare build settings, use:

- Build command: `npx opennextjs-cloudflare build`
- Deploy command: `npx wrangler deploy`
- Root directory: `/`
- Production branch: `main`

The OpenNext build creates `.open-next/worker.js` and `.open-next/assets`; Wrangler then deploys that Worker. Do not use `npm run build` as the Workers build command on its own, because that only runs the underlying Next.js build and does not create the Cloudflare Worker bundle.

Alternatively, outside the split Workers Builds flow, run `npm run deploy` from a terminal; that script performs both steps.

## Before publishing
This is a front-end demo. Cart interactions work in the browser, but payment processing and order submission are not connected. The menu, prices, address, opening hours and contact email are sample content and should be updated. Images load from Unsplash URLs.
