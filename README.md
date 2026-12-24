# Pizza House

Responsive Next.js storefront configured for Cloudflare Pages static export.

## Features
- Responsive landing page, menu, story and contact sections
- Menu category filters
- Browser-side cart with quantity controls and subtotal
- Static export; no server runtime required

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Build for Cloudflare Pages
```bash
npm install
npm run build
```
Next.js generates the static site in `out/`.

### Cloudflare Pages settings
- Framework preset: **Next.js (Static HTML Export)**
- Build command: **npm run build**
- Build output directory: **out**
- Root directory: **/**
- Node.js version: **20 or newer**

## Before publishing
This is a front-end demo. Cart interactions work in the browser, but payment processing and order submission are not connected. The menu, prices, address, opening hours and contact email are sample content and should be updated. Images load from Unsplash URLs.
