# VaultViews frontend

Next.js app for VaultViews: a landing page, passwordless sign-in with Supabase Auth, and the signed-in area at `/app` where the analytical engine will live.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Landing page |
| `/login` | Email magic-link sign-in (invited users only) |
| `/auth/callback` | Exchanges the magic-link code for a session |
| `/auth/signout` | POST to sign out |
| `/app` | Signed-in area (protected by `proxy.ts`) |

## Environment variables

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

In Supabase, add every site URL you sign in from (for example `https://vaultviews.com` and `https://app.vaultviews.com`, plus the preview URLs you use) with `/auth/callback` to Authentication > URL Configuration > Redirect URLs.

## Development

```bash
npm install
npm run dev
```

Styling is plain CSS (global variables in `app/globals.css`, CSS modules per page). There is no Tailwind or other native build dependency.
