<div align="center">

# 🎫 Waitless (Next.js)

### Book ahead. Watch your token move. Skip the wait.

App Router migration of the Waitless appointment & queue system, built for
FE-04 "Capstone skeleton, deployed" — Server Components by default, Client
Components only where interactivity is needed, deployed on Vercel.

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=next.js&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-13-EF62A8?logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](#license)

**[ Live Demo → _add your Vercel URL here after deploying_ ](#deployment)**

</div>

---

## What changed from the Vite version

This is a migration, not a rewrite. The functional spec (SRS), the 4
departments, the ETA formula, and the single-active-ticket model are
unchanged. What moved:

| | Vite version | This version |
|---|---|---|
| Routing | React Router v7 (client-side) | Next.js App Router (file-based) |
| Rendering | Client-only SPA | Server Components by default, Client Components for interactivity |
| Routes | `/`, `/book`, `/queue`, `/admin` | Same, plus `/health` (FE-04 deliverable) |
| Charting | `recharts`, code-split via `React.lazy` | `recharts`, code-split via `next/dynamic` (`ssr: false`) |
| Fonts | `<link>` tags in `index.html` | Same `<link>` tags in `app/layout.js` (kept over `next/font/google` since this project has no build-time internet access to fetch fonts) |

## Problem statement

Walk-in service counters — clinics, labs, billing desks — usually give visitors
two bad options: show up and wait indefinitely with no visibility into their
position, or bother front-desk staff for updates. Waitless replaces that with
a live, shared token system: visitors book ahead and watch their exact
position and ETA update in real time, and staff run the whole queue from one
dashboard.

## Features

- **Live token booking** — pick a department, see live wait estimates before booking
- **Real-time queue position** — status (waiting -> now serving -> completed) and ETA update instantly
- **Admin call-next dashboard** — per-department filter, live stats, waiting list, backlog chart
- **No account, no app** — book with just a name and phone number
- **Cancel anytime**, with a confirm step
- **Health-check page** (`/health`) — Server Component that awaits a mock fetch and renders the result, per FE-04's brief
- **Fully client-state** — all queue state lives in `localStorage`; refreshing never loses a ticket

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router) |
| Rendering | Server Components by default, `"use client"` only for interactivity |
| Styling | Tailwind CSS v4 (CSS-first `@theme` tokens in `app/globals.css`) |
| Animation | Framer Motion |
| Icons | Lucide React |
| Charts | Recharts (lazy-loaded via `next/dynamic`, admin-only) |
| Notifications | react-hot-toast |
| State | Context API + `useReducer`, persisted to `localStorage` |
| Linting | ESLint 9 flat config (`eslint-config-next`) |
| No backend | still fully client-side — matches current SRS scope |

## Folder structure

```
waitless-next/
├── app/
│   ├── layout.js              # root layout: fonts, Providers, Navbar, Footer
│   ├── page.js                # Landing (Server Component)
│   ├── globals.css            # Tailwind v4 @theme design tokens
│   ├── not-found.js
│   ├── health/page.js         # FE-04 health-check deliverable
│   ├── book/
│   │   ├── page.js            # Server shell
│   │   └── BookClient.jsx     # Client: department select -> form -> success
│   ├── queue/
│   │   ├── page.js
│   │   └── QueueClient.jsx    # Client: live ticket, cancel, progress tracker
│   └── admin/
│       ├── page.js
│       └── AdminClient.jsx    # Client: call-next, stats, chart, reset
├── components/
│   ├── ui/                    # Button (polymorphic `as` prop), Card, Input, StatusBadge
│   ├── layout/                # Navbar (mobile menu), Footer, PageWrapper
│   ├── landing/                # Hero, Stats, HowItWorks, Features, Benefits, Testimonials, CTA
│   ├── ticket/                 # FlipDigit, FlipToken, TicketCard, ProgressTracker
│   ├── booking/                # DepartmentCard, SkeletonCard, BookingForm, BookingSuccess
│   ├── admin/                  # Sidebar, StatCard, NowServingPanel, QueueTable, BacklogChart, ResetControl
│   └── Providers.jsx            # QueueProvider + Toaster
├── context/QueueContext.jsx     # single source of truth — reducer + localStorage
├── hooks/
│   ├── useQueue.js              # selectors + action helpers over QueueContext
│   └── useLocalStorage.js
├── data/
│   ├── departments.js           # 4 departments + baseWaitMinutes (from the SRS)
│   └── departmentVisuals.js
├── utils/
│   ├── eta.js                   # position x baseWaitMinutes, unchanged formula
│   └── token.js
├── deployment.md
└── README.md
```

## Installation

Requires Node.js 20+.

```bash
git clone <your-repo-url>
cd waitless-next
npm install
```

## Usage

```bash
npm run dev       # start the dev server (http://localhost:3000)
npm run build     # production build
npm run start     # run the production build locally
npm run lint      # run ESLint
```

Try the full loop locally:
1. Go to `/book`, pick a department, submit the form
2. Watch your ticket live on `/queue`
3. Open `/admin`, filter to that department, click **Call next**
4. Switch back to `/queue` — status updates instantly, no refresh needed
5. Visit `/health` to see the FE-04 fetched-data deliverable

## Server vs. Client Components

Per the FE-04 brief ("Server Components by default, Client Components only
where you need interactivity"):

- **Server**: `app/page.js`, `Stats`, `HowItWorks`, `Features`, `Benefits`,
  `Testimonials`, `Footer`, `/health` (awaits its fetch server-side)
- **Client**: `Hero` (animated demo), `Navbar` (mobile menu state), all three
  `*Client.jsx` page bodies (`BookClient`, `QueueClient`, `AdminClient` — each
  reads live `QueueContext` state), `QueueContext`/`useQueue` themselves,
  `BacklogChart` (recharts needs the browser, lazy-loaded via `next/dynamic`)

## Future scope

Per the SRS, today's scope is intentionally client-only. Documented future
scope: secure login, real backend + database, SMS/email notifications,
QR-code check-in, analytics, and cloud deployment.

## Deployment

See [`deployment.md`](./deployment.md) for the full Vercel walkthrough.

## Author

**Aarna Ghosh** — B.Tech CSE, Manipal University Jaipur. Teammate: Alisha Raj.
Built as part of the CSE3132 Software Engineering Lab capstone and the
FlyRank Frontend AI Engineering track (FE-04), with
[Claude](https://claude.com) as an AI pair-programmer.

## License

MIT
