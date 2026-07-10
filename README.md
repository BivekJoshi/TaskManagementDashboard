# Taskflow — Task Management Dashboard

A task management dashboard built with the Next.js App Router. Mock authentication,
full task CRUD against a mock REST API, client-side search/filter/sort, light and
dark themes, and motion throughout.

## Installation

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

The app runs at [http://localhost:3000](http://localhost:3000).

Sign in with any valid email address and a password of at least six characters.
The login form comes prefilled with `demo@taskflow.dev` / `password`.

### Scripts

| Command                | What it does               |
| ---------------------- | -------------------------- |
| `npm run dev`          | Dev server (Turbopack)     |
| `npm run build`        | Production build           |
| `npm start`            | Serve the production build |
| `npm run typecheck`    | `tsc --noEmit`             |
| `npm run lint`         | ESLint                     |
| `npm run format`       | Prettier, writing in place |
| `npm run format:check` | Prettier, check only       |

## Environment variables

None. The mock API is served by Next.js Route Handlers inside this app, so there
is nothing to configure and no `.env` file to create.

## Project structure

```
src/
  app/
    (app)/                 route group: every authenticated screen
      layout.tsx           AuthGuard + AppShell
      dashboard/page.tsx
      tasks/page.tsx
      tasks/[id]/page.tsx  task detail (deep-linkable)
    api/
      auth/login/route.ts  mock login
      tasks/route.ts       GET list, POST create
      tasks/[id]/route.ts  GET one, PATCH, DELETE
    login/page.tsx
    error.tsx              root error boundary
    not-found.tsx
  components/
    common/                StatCard, EmptyState, ErrorState, ConfirmDialog, Loading
    layout/                AppShell, Header, Sidebar, NavLinks, ThemeToggle, UserMenu, PageTransition
    ui/                    shadcn/ui primitives
  features/
    auth/                  AuthGuard, GuestGuard, LoginForm
    dashboard/             DashboardView, SummaryCards, UpcomingTasks
    tasks/                 TasksView, TaskList, TaskCard, TaskTable, TaskFiltersBar,
                           TaskFormDialog, TaskDeleteDialog, TaskDetailView, badges, skeletons
  hooks/                   useDebouncedValue, useMounted, useFilteredTasks, useTaskStats, useCachedTask
  lib/                     cn(), motion variants, zod schemas
  server/                  in-memory task store (mock database)
  services/                RTK Query api slice + tasksApi + authApi
  store/                   configureStore, rootReducer, persist config, typed hooks, slices
  types/                   Task, User, TaskFilters
  utils/                   date helpers, filter/sort/stats, RTK Query error normalisation
  constants/               labels, badge classes, routes, defaults
```

## Architecture notes

**Server state lives in RTK Query. Client state lives in slices. They never overlap.**
The task list is only ever read from the RTK Query cache — it is never copied into
a slice, so the two cannot drift. `useFilteredTasks` reads the cache, reads the
`filters` slice, and derives the visible subset with `useMemo`. Dashboard stats are
derived from the same cache rather than fetched from a separate endpoint.

**Four slices, three of them persisted.**

| Slice             | Persisted | Why                                                                        |
| ----------------- | --------- | -------------------------------------------------------------------------- |
| `auth`            | yes       | Session survives reload                                                    |
| `preferences`     | yes       | Grid vs. table view                                                        |
| `filters`         | yes       | Search, status, priority, sort order                                       |
| `ui`              | **no**    | Dialog open state; a rehydrated dialog pointing at a deleted task is a bug |
| `api` (RTK Query) | **no**    | A rehydrated cache would serve stale tasks before any refetch resolves     |

The whitelist lives in [`src/store/index.ts`](src/store/index.ts).

**Theme is owned by `next-themes` alone, not mirrored into Redux.** `next-themes`
already writes to its own `localStorage` key and applies the class before first
paint. Persisting it a second time in the `preferences` slice would give two
sources of truth that disagree on reload. This is why `<html>` carries
`suppressHydrationWarning` — the theme class is set by an inline script before
React hydrates.

**Auth is guarded on the client, not in middleware.** The session lives in
`localStorage` via redux-persist, which the server cannot read. `PersistGate` holds
rendering back for the one tick it takes to rehydrate, so `AuthGuard` always sees a
settled `isAuthenticated` and never flashes the login page at a signed-in user on a
hard refresh.

**Optimistic updates.** Status toggles and deletes patch the RTK Query cache
immediately via `onQueryStarted` and roll back with `.undo()` if the request fails.
Measured in a real browser, a status toggle repaints in ~230 ms against a 400 ms
simulated server latency.

**One dialog instance, driven by the store.** `TaskFormDialog` and
`TaskDeleteDialog` are mounted once in `AppShell`. A card on the dashboard and a
row on the tasks page open the same instance by dispatching `taskEditRequested(id)`.
That is what `selectedTaskId` in the `ui` slice is for.

## Features

- **Auth** — mock login, logout with confirmation, persisted session, route guards
  in both directions (signed-out users can't reach `/dashboard`; signed-in users
  are bounced off `/login`).
- **Dashboard** — total, completed, pending, and high-priority counts in one
  reusable `StatCard`, animated count-up, plus an "Up next" list.
- **Tasks** — create, read, update, delete. Grid and table views. Deep-linkable
  detail route.
- **Search & filters** — debounced title search (300 ms), status and priority
  filters, due-date sort toggle. All client-side, all persisted.
- **Theme** — light, dark, and system, with no flash on load.
- **States** — skeletons shaped like the content they replace, empty states
  (no tasks vs. no matches — different copy, different action), API errors with
  retry, and a distinct offline message for transport failures.
- **Responsive** — sidebar rail collapses to a slide-in drawer below `lg`; the
  table sheds columns as the viewport narrows.

### Bonus features implemented

Optimistic updates, debounced search, form validation with React Hook Form + Zod
(one schema shared by the client form _and_ the route handlers, so they cannot
drift), a `/` keyboard shortcut to focus search, and accessibility work: ARIA
labels on every icon-only control, `aria-current` on the active nav link,
`role="alert"` on error text, visible focus rings, and `sr-only` text where the
animated count would otherwise read wrong to a screen reader.

## Libraries used

| Library                 | Role                                                            |
| ----------------------- | --------------------------------------------------------------- |
| Next.js 16 (App Router) | Framework, routing, mock API via Route Handlers                 |
| TypeScript              | Types throughout; `strict` on, no `any` in app code             |
| Tailwind CSS v4         | Styling                                                         |
| shadcn/ui + Radix       | Accessible primitives (dialog, select, dropdown, sheet, table…) |
| Redux Toolkit           | `auth`, `ui`, `filters`, `preferences` slices                   |
| RTK Query               | Fetch, create, update, delete tasks; cache + tag invalidation   |
| Redux Persist           | Persists `auth`, `preferences`, `filters` — never the API cache |
| next-themes             | Light/dark/system, no flash before hydration                    |
| Framer Motion           | Page, list, card, dialog, and drawer motion                     |
| React Hook Form + Zod   | Form state and validation                                       |
| Sonner                  | Toasts                                                          |
| Lucide                  | Icons                                                           |
| ESLint + Prettier       | Linting and formatting                                          |

## Assumptions

- **Authentication is theatre.** Any syntactically valid email and a six-character
  password succeed. The returned token is decorative — nothing verifies it, and no
  request is authorised against it. The display name is derived from the email
  local part (`ada.lovelace@…` becomes "Ada Lovelace").
- **Tasks are global, not per-user.** Every user sees the same task list. There is
  no ownership model.
- **Due dates are calendar dates, not instants.** They are stored as bare
  `yyyy-mm-dd` strings and parsed in local time, so "due 4 July" means the 4th
  wherever you are. Parsing them with `new Date(iso)` would shift the day for
  anyone west of Greenwich.
- **Filtering is client-side**, as the brief permits. The task list is small enough
  that fetching it once and filtering in memory beats a round trip per keystroke.
- **The API adds 400 ms of latency on purpose** so loading states are visible
  rather than theoretical.

## Known limitations

- **The mock database is in-memory.** `src/server/task-store.ts` holds tasks in a
  module-level array. Data survives across requests within one server process, so
  it works in `next dev` and on a single-instance deploy, but it resets on restart
  and would diverge across instances on a multi-instance serverless deploy. Swapping
  it for a real database means changing that one file.
- **The authenticated app is client-rendered.** `PersistGate` renders nothing on
  the server, because rehydration needs `localStorage`. The trade is a correct first
  paint (no login-page flash) in exchange for no SSR of task content. With a
  cookie-backed session this could move to a server component and a middleware guard.
- **Two dev-only console warnings come from `next-themes`** — a script-tag notice
  and an `<html>` attribute hydration notice. Both are inherent to setting the theme
  class before React hydrates, both are what `suppressHydrationWarning` exists for,
  and neither appears in a production build.
- **No pagination or infinite scroll.** With a seeded list of eight tasks it would
  be scaffolding around nothing. The filter/sort layer is a pure function over an
  array, so moving it server-side later is a contained change.
- **No unit or E2E test suite is checked in.** The app was verified end-to-end by
  driving it in headless Chrome — guard redirects, CRUD, optimistic-update timing,
  the persistence whitelist, theme toggle, and responsive breakpoints — but those
  checks were run as a throwaway script rather than committed as a suite.
- **Drag-and-drop reordering and URL-synced filters** were scoped out. Filters live
  in Redux and persist, but they are not reflected in the query string, so a
  filtered view can't be shared by copying the URL.
