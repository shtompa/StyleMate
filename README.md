# StyleMate

> _"Don't just discover clothes. Discover how to wear them."_

StyleMate is a customer-facing fashion discovery and personal styling platform built with **Next.js (App Router)** and **TypeScript**. Rather than browsing isolated products, users discover complete curated outfit formulas by style, occasion, season, and budget, inspect individual product breakdowns with direct brand purchase links, take an interactive 5-step Style Quiz, and manage a synced Wishlist and Style Profile.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, React 19, Turbopack)
- **Language:** TypeScript (`strict: true`)
- **Styling & Design System:** Tailwind CSS v4 + CSS design tokens derived from Stitch (`Cormorant Garamond` + `Plus Jakarta Sans`, `#FAF8F5` / `#F2EDE6` / `#1C1917` / `#953C27` / `#E5DFD7`)
- **Icons:** Lucide React
- **Server State:** TanStack Query v5
- **Client State:** Zustand v5 (`persist` with `skipHydration: true` for SSR safety)
- **Forms & Validation:** React Hook Form + Zod
- **API Mocking:** MSW v3 (`setupWorker` in browser/E2E, `setupServer` in Vitest)
- **Testing & A11y:** Vitest, React Testing Library, `vitest-axe`, Playwright, `@axe-core/playwright`
- **Code Quality & CI:** ESLint, Prettier, GitHub Actions

---

## Getting Started

### Prerequisites

- Node.js 22+ (tested on Node v26)
- npm 10+

### Environment Configuration

Environment configs are separated by target environment:

- `.env.example` — Template variables
- `.env.development` — Local development (`NEXT_PUBLIC_API_MOCKING=enabled`)
- `.env.production` — Production (`NEXT_PUBLIC_API_MOCKING=disabled`)

```env
NEXT_PUBLIC_APP_ENV=development
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000/api
NEXT_PUBLIC_API_MOCKING=enabled
```

### Installation & Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

**Demo Account Credentials:**

- Email: `aarav@stylemate.in`
- Password: `Password123!`

---

## Scripts

| Command                | Purpose                                     |
| ---------------------- | ------------------------------------------- |
| `npm run dev`          | Start Next.js development server            |
| `npm run build`        | Build production bundle                     |
| `npm run start`        | Serve production bundle                     |
| `npm run lint`         | Run ESLint across codebase                  |
| `npm run format`       | Format codebase with Prettier               |
| `npm run format:check` | Check Prettier formatting                   |
| `npm run typecheck`    | Run `next typegen` + `tsc --noEmit`         |
| `npm test`             | Run Vitest unit & component tests           |
| `npm run test:e2e`     | Run Playwright E2E + Axe WCAG 2.1 AA audits |

---

## Architecture & Project Structure

StyleMate uses a **feature-based modular architecture** separating presentation, business logic, and data access:

```text
src/
├── app/
│   ├── (public)/          # /, /explore, /outfits/[slug], /style-quiz, /recommendations, /wishlist
│   ├── (auth)/            # /login, /signup
│   ├── (protected)/       # /profile, /profile/preferences (guarded by src/proxy.ts)
│   ├── layout.tsx         # Root fonts, AppProviders, Header, MobileNav, Footer
│   ├── loading.tsx / error.tsx / not-found.tsx
├── proxy.ts               # Next.js 16 server-side route protection for /profile/*
├── features/
│   ├── discovery/         # Home hero, trending, occasions, category split, collections
│   ├── outfits/           # OutfitCard, OutfitGrid, ExploreView, OutfitDetailsView, filters, mappers
│   ├── products/          # ProductCard, ProductBreakdownTable
│   ├── style-quiz/        # 5-step QuizWizard, Zod step validation, persisted store
│   ├── recommendations/   # Rule-based scoring engine, RecommendationsView
│   ├── wishlist/          # Hybrid guest/auth store, WishlistButton, WishlistView
│   ├── authentication/    # AuthService adapter, LoginForm, SignupForm, useAuth
│   └── profile/           # ProfileView, PreferencesForm, profileService
├── components/
│   ├── layout/            # Header, ConnectedHeader, MobileNav, Footer, PageContainer
│   ├── shared/            # EmptyState, ErrorState, Pagination, PriceDisplay, SafeImage
│   └── ui/                # Button, Badge, Dialog, Drawer, Skeleton, Toast
├── services/
│   ├── api/               # apiClient, API_ENDPOINTS, AppApiError normalization
│   └── auth/              # Cookie + storage token adapter (authTokenStorage)
├── providers/             # MockProvider (MSW), QueryProvider, AppProviders
├── config/                # env.ts (Zod env validation), taxonomy.ts (canonical domain enums)
└── types/                 # domain.ts (frontend models), api.ts (backend DTO contracts)
```

---

## Swapping MSW for a Real Backend

Components and hooks never import mock data or call `fetch` directly:

1. UI components call feature hooks (`useOutfits`, `useRecommendations`, `useWishlist`, `useAuth`).
2. Feature hooks call feature services (`outfitService`, `recommendationService`, `wishlistService`, `authService`), which normalize snake_case API DTOs into camelCase domain models.
3. Feature services delegate all HTTP calls to `src/services/api/client.ts` (`apiClient`), which attaches `Authorization: Bearer <token>` and normalizes errors into `AppApiError`.
4. To connect a live backend, set `NEXT_PUBLIC_API_BASE_URL` to your backend origin and `NEXT_PUBLIC_API_MOCKING=disabled`.

---

## Key Architectural Decisions (ADRs)

1. **Server vs. Client State:** TanStack Query manages all API data; Zustand (`skipHydration: true`) manages only client-side quiz progress and guest wishlist state to avoid stale duplication and SSR hydration mismatches.
2. **Cookie-Backed Mock Sessions:** `authTokenStorage` mirrors session tokens to `stylemate_session` cookies so Next.js 16 `src/proxy.ts` enforces route protection on `/profile` before rendering.
3. **Hybrid Wishlist + Merge:** `/wishlist` is accessible to guests via `localStorage` and automatically merges items into `/api/wishlist/merge` upon login or signup.
4. **Canonical Taxonomy:** All styles, occasions, seasons, and budget tiers live in `src/config/taxonomy.ts` so Explore filters, Style Quiz steps, Profile preferences, and mock handlers stay consistent.
5. **Automated Accessibility Gate:** Every core route is verified against WCAG 2.1 AA in Playwright using `@axe-core/playwright` and in component tests using `vitest-axe`.

---

## Documentation

- [Technical Design & Project Scope Document (v1.1)](docs/tech-doc.md)
- [Stitch Design System Reference](docs/stitch-design-system.md)
