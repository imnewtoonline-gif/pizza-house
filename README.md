# Pizza House

Responsive Next.js storefront configured for **Cloudflare Workers with OpenNext** and **Supabase Auth**.

## Features
- Responsive storefront, menu, story and contact sections
- Menu category filters and browser-side cart
- Protected storefront: visitors must sign in before accessing the site
- Email/password sign-up and sign-in
- Google OAuth single sign-on (SSO)
- Supabase profile table with row-level security (RLS)
- Authenticated backend identity endpoint at `/api/me` using `@supabase/server`

## Local setup
1. Create or select the Supabase project whose URL is `https://exfjyrdhsgyjevicmnpn.supabase.co` (confirm the project reference in Supabase before using it).
2. Copy `.env.example` to `.env.local`. Replace the publishable-key placeholder with the project's publishable key. Add a real `SUPABASE_SECRET_KEY` only if you need admin operations; never commit it.
3. Run the SQL in `supabase/schema.sql` in the Supabase SQL Editor.
4. In Supabase **Authentication → URL Configuration**, set your Site URL to your deployed site and add `https://YOUR_DOMAIN/auth/callback` and `http://localhost:3000/auth/callback` to Redirect URLs.
5. To enable Google SSO, configure Google as a provider in **Authentication → Sign In / Providers**. Add the Google OAuth client ID and client secret in Supabase. In Google Cloud, add the Supabase provider callback URL shown by Supabase under **Authorized redirect URIs**.
6. Install and run:
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Supabase packages and authentication
- `@supabase/ssr` owns the cookie-based session used by the Next.js login page, OAuth callback, server components and middleware. It remains necessary for this app's browser login flow.
- `@supabase/server` is used by backend API handlers for stateless bearer-token verification. The example endpoint `GET /api/me` requires an `Authorization: Bearer <access_token>` header and returns the verified user's ID and email.
- `@supabase/supabase-js` is the underlying client SDK.
- The optional Supabase server skill can be installed in a local AI coding environment with `npx skills add supabase/server`; it is not required at runtime.

## Cloudflare Workers deployment
In Workers Builds, set these as build/runtime environment variables:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_URL`
- `SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_JWKS_URL`

Add `SUPABASE_SECRET_KEY` only as a **Cloudflare Secret** if backend admin operations are added. The current user-authenticated `/api/me` endpoint does not need the secret key. Never place a secret key in Git, a normal plaintext variable, or any `NEXT_PUBLIC_*` variable.

Then use:
- Build command: `npx opennextjs-cloudflare build`
- Deploy command: `npx wrangler deploy`
- Root directory: `/`
- Production branch: `main`

The OpenNext build creates `.open-next/worker.js` and `.open-next/assets`. Alternatively, run `npm run deploy` from a terminal.

## Security notes
- Supabase Auth handles password storage; this app never stores raw passwords.
- Only the Supabase URL and publishable key are used by the browser.
- Never put a Supabase secret/service-role key, Google OAuth client secret, SSH private key, or other private credential in frontend code, Git, or `NEXT_PUBLIC_*` variables.
- SSH keys are not needed for application login. Private-key file patterns are ignored by Git.
- Enable email confirmation and configure rate limits in Supabase Auth before public launch.

## Database
Run `supabase/schema.sql` in the Supabase SQL Editor. Supabase Auth creates the auth user; the trigger creates a corresponding row in `public.profiles`. Row-level security restricts profile access to the signed-in owner.

The cart and checkout are still demo-only; no orders or payments are persisted.


## Private admin dashboard and menu management

The admin area is at `/glitch`. The path is intentionally non-obvious, but the path itself is not the security boundary: the dashboard and its API require a Supabase Auth user whose server-controlled `app_metadata.role` is `admin`. Ordinary users cannot grant themselves this role.

### First administrator setup

1. Run the updated `supabase/schema.sql` in the Supabase SQL Editor. It creates the menu table, row-level security policies and seeds the current demo menu.
2. In Cloudflare Workers → Settings → Variables and Secrets, add these as **Secrets**:
   - `SUPABASE_SECRET_KEY`: the Supabase secret key for this project (server-side only).
   - `ADMIN_SETUP_TOKEN`: a long, random, one-time setup password you generate. Do not commit it or send it in chat.
3. Confirm `SUPABASE_URL` is set to the same project URL as `NEXT_PUBLIC_SUPABASE_URL`.
4. Deploy the latest `main` commit.
5. Visit `https://YOUR_DOMAIN/glitch`, choose **First-time setup**, and enter the administrator email, a password of at least 10 characters, and the `ADMIN_SETUP_TOKEN` secret.
6. After setup, sign in at `/glitch`. The bootstrap endpoint refuses to create another administrator once an admin exists.

The dashboard at `/glitch/dashboard` supports adding, editing, hiding and deleting menu items. Changes are stored in Supabase and loaded by the public storefront. The menu table's RLS policies allow public reads of available items and allow writes only to users with the admin role.

Never put `SUPABASE_SECRET_KEY` or `ADMIN_SETUP_TOKEN` in GitHub, browser variables, or any `NEXT_PUBLIC_*` variable. The `/glitch` path is not a substitute for authentication and role checks.
