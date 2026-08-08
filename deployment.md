# Deploying Waitless (Next.js) to Vercel

This is the App Router migration of Waitless for FE-04 ("Capstone skeleton,
deployed"), which specifically requires Server Components by default, Client
Components for interactivity, and a live Vercel preview.

## Option A — Vercel CLI (fastest)

```bash
npm install -g vercel
cd waitless-next
vercel
```

Follow the prompts (link or create a project — Vercel auto-detects Next.js).
For production:

```bash
vercel --prod
```

## Option B — Vercel dashboard (no CLI)

1. Push this project to a GitHub repository (the same capstone repo you've
   been using since Week 1 — don't create a new one).
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Framework preset: **Next.js** (auto-detected).
4. Build command: `next build` (default). Output: managed by Next.js (default).
5. Click **Deploy**.

No environment variables are required yet — the app is still fully
client-state (`localStorage`) with no backend, matching the current SRS scope.
If you add a real API/AI integration later in the Build phase, add its keys
under Vercel's Project → Settings → Environment Variables, and mirror them in
a local `.env.local` (already gitignored).

## Verifying the deploy

1. Visit `/health` — confirm it renders the fetched status data server-side.
2. `/book` → pick a department → submit.
3. `/queue` → confirm the ticket appears and is live.
4. `/admin` → call next for that department.
5. Back to `/queue` → confirm the status flips to "Now serving" without a refresh.
6. Resize to 375px and 1280px — confirm the layout holds at both (FE-04's
   evaluation criteria).

## A note on routing

Next.js App Router handles all routing server-side by default — there's no
SPA-style catch-all rewrite needed (unlike the old React Router + Vite setup,
where a host without a rewrite rule would 404 on refreshing `/book` directly).
