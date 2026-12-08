# StyleMate — Tech Doc Audit & Updated Specification (v1.1)

This document reviews your original **StyleMate Technical Design & Project Scope Document (v1.0)** against the **Assignment Project Details** and internal technical consistency, followed by the updated **v1.1 Specification** that resolves all gaps before implementation.

---

## Part 1: Audit Findings — What Needed Updating

Your v1.0 document is already well-structured and hits the core architectural pillars (Next.js App Router, feature-based structure, TanStack Query vs. Zustand separation, MSW mocking, Vitest/RTL/Playwright). However, cross-checking against the assignment requirements and Next.js App Router mechanics surfaced **8 concrete updates**:

| #   | Area                                                                               | Issue Found in v1.0                                                                                                                                                                                                                                                                                                                                                                                                                                           | Update Applied in v1.1                                                                                                                                                                                                                                                                  |
| --- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | **Wishlist Auth Contradiction** (Sections 3.5 & 4.2)                               | Section 3.5 specifies that unauthenticated users can maintain and view a temporary local wishlist and merge it upon login, but Section 4.2 lists `/wishlist` under **Protected Pages**, blocking guests from accessing `/wishlist`.                                                                                                                                                                                                                           | Moved `/wishlist` to **Hybrid / Publicly Accessible** (renders guest `localStorage` wishlist + a "Sign in to sync" banner; syncs with API and merges guest items upon login/signup). Kept `/profile` and `/profile/preferences` strictly protected.                                     |
| 2   | **Taxonomy & Budget Mismatches** (Sections 3.2, 3.3, 3.4)                          | Explore (3.2) lists 5 styles and omits `Smart Casual` (which it then uses in its own example) and `Traditional / Ethnic`, omits `Travel` occasion, and caps budget at `Above ₹5,000`. Quiz (3.3) lists 7 styles, 6 occasions, and 5 budget tiers up to `Above ₹10,000`. Meanwhile, Section 3.4's sample outfit totals **₹11,487**.                                                                                                                            | Standardized a single canonical taxonomy (`src/config/taxonomy.ts`) shared across Explore, Style Quiz, Profile Preferences, and Mock Data: **7 styles**, **6 occasions**, **4 seasons**, and **5 budget tiers** (up to `Above ₹10,000`).                                                |
| 3   | **API Integration Readiness** (Assignment #3 vs. Section 8)                        | Missing **response normalisation** (`ApiResponse<T>`, `PaginatedResponse<T>`, DTO-to-domain mappers), **token handling & route protection mechanics** (`/api/auth/logout`, `/api/auth/session`, cookie-backed `middleware.ts` + 401 handling), incomplete `/api/outfits` query params (`q`, `season`, `price-asc`/`price-desc`, missing `createdAt` on `Outfit`), and missing recommendation match metadata (`exactMatches`, `fallbackReason`, `matchScore`). | Added explicit `ApiResponse<T>` / `PaginatedResponse<T>` envelopes, DTO mapper layer, cookie + token storage adapter for Next.js `middleware.ts`, full `/api/outfits` and `/api/auth/*` contracts, `RecommendationResponse` schema, and hydrated `WishlistItem` DTOs.                   |
| 4   | **MSW + Next.js App Router Conflict** (Sections 5.1, 6.2, 8.5)                     | Folder tree includes both `src/app/api/mock/` and root `mocks/` (`browser.ts`, `server.ts`, `handlers/`). Also, MSW `setupWorker` intercepts browser `fetch` (Client Components + TanStack Query), not Server Component SSR fetches by default.                                                                                                                                                                                                               | Removed redundant `src/app/api/mock/`. Clarified hybrid architecture: Server Components render page shells/metadata/SEO, while interactive data hooks (TanStack Query) fetch via `apiClient` intercepted by MSW `setupWorker` in browser/E2E and MSW `setupServer` in Vitest.           |
| 5   | **SSR Hydration Safety for Persisted State** (Sections 7.2 & 7.4)                  | Persisting guest wishlist and quiz answers in `localStorage` via Zustand causes React SSR hydration mismatches if read on initial render.                                                                                                                                                                                                                                                                                                                     | Specified `zustand/middleware` `persist` with `skipHydration: true` + `useHasHydrated()` guard before reading persisted client state.                                                                                                                                                   |
| 6   | **UI/UX Assignment Details** (Assignment #4 vs. Sections 3.2, 3.4, 9)              | Assignment explicitly mentions **tables**, **URL-synced filters/search/pagination**, and **consistent design tokens**. v1.0 describes colours only qualitatively ("Warm off-white") and doesn't specify URL query sync or a semantic breakdown table.                                                                                                                                                                                                         | Added an accessible **Product & Cost Breakdown Table** (`<table>` with total row) on Outfit Details, **URL-synced Explore filters/search/sort/pagination**, exact hex tokens + `next/font` typography pairing, and curated local/optimized image rules (`fetchPriority="high"` on LCP). |
| 7   | **Testing, Accessibility & ADRs** (Assignments #5, #6, #7 vs. Sections 10, 13, 14) | Missing automated accessibility verification (`@axe-core/playwright`, `vitest-axe`) to verify "no critical accessibility issues"; missing **Architectural Decisions & Assumptions (ADR)** section; Section 13 CI omits **Prettier** and **E2E/component tests**; Section 14 puts API Integration in Phase 7 despite saying contracts must be built early.                                                                                                     | Added `@axe-core/playwright` + `vitest-axe` gates, a dedicated **ADRs & Assumptions** section, full CI checks (`format:check`, `lint`, `typecheck`, `test`, `build`, `e2e`), and moved API contracts + MSW to **Phase 2** of the roadmap.                                               |
| 8   | **Feature Module Coupling Guardrails** (Section 6.1 & 6.2)                         | Eight feature folders (`discovery`, `outfits`, `products`, `style-quiz`, `recommendations`, `wishlist`, `authentication`, `profile`) lack import boundary rules, risking circular imports (`outfits` ↔ `wishlist` ↔ `products`).                                                                                                                                                                                                                              | Defined unidirectional feature dependency rules and public `index.ts` barrel exports per feature.                                                                                                                                                                                       |

---

## Part 2: Updated Technical Design & Project Scope Document (v1.1)

# StyleMate

## Technical Design & Project Scope Document

**Project Type:** Customer-facing Fashion Discovery & Personal Styling Platform  
**Frontend Framework:** Next.js (App Router)  
**Language:** TypeScript (Strict Mode)  
**Architecture:** Feature-based modular architecture  
**Document Version:** 1.1

---

### 1. Project Overview

_(Unchanged from v1.0: Outfit-first discovery platform helping users discover personal fashion preferences, explore curated outfit combinations, learn styling tips, and shop products via external brand links.)_

---

### 2. Project Scope & Canonical Taxonomy

The application focuses on six primary modules: **Home & Discovery**, **Explore Outfits**, **Style Quiz & Recommendations**, **Outfit Details**, **Wishlist**, and **User Profile & Authentication**.

#### Canonical Fashion Taxonomy (Shared Across Explore, Quiz, Profile & Mock Data)

| Dimension                 | Canonical Values                                                                                                                          |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| **Category**              | `men`, `women`                                                                                                                            |
| **Style (7)**             | `casual`, `smart-casual`, `formal`, `streetwear`, `minimalist`, `old-money`, `traditional`                                                |
| **Occasion (6)**          | `everyday`, `office`, `date-night`, `party`, `wedding`, `travel`                                                                          |
| **Season (4)**            | `summer`, `winter`, `monsoon`, `all-season`                                                                                               |
| **Budget Tier (5)**       | `Under ₹1,000` (0–999), `₹1,000–₹3,000` (1000–3000), `₹3,000–₹5,000` (3000–5000), `₹5,000–₹10,000` (5000–10000), `Above ₹10,000` (10001+) |
| **Preferred Colours (7)** | `black`, `white`, `beige`, `blue`, `brown`, `neutral`, `any`                                                                              |

_(Out of scope remains unchanged: payments, cart/checkout, live brand inventory, AI generation, AR try-on, social feed, admin CMS.)_

---

### 3. Application Modules & Functional Updates

1. **Home & Discovery (`/`)**: Hero featured collection (`priority` + `fetchPriority="high"` LCP image), Discover Your Style CTA, Trending Outfits, Shop by Occasion (links to `/explore?occasion=...`), Explore Categories (`/explore?category=...`), Popular Style Collections (`/explore?style=...`), Footer.
2. **Explore Outfits (`/explore`)**:
   - Combinable filters: Category, Style, Occasion, Season, Budget Tier, plus debounced keyword Search (`q`), Sort (`popular`, `newest`, `price-asc`, `price-desc`), and Pagination.
   - All filter/search/sort/page values sync with URL query parameters so deep links from Home and browser Back/Forward work seamlessly.
   - Responsive filter panel (persistent sidebar on desktop, accessible slide-over `Drawer` on mobile).
3. **Style Quiz (`/style-quiz`) & Recommendations (`/recommendations`)**:
   - 5-step wizard (Category → Styles [multi] → Occasions [multi] → Budget → Preferred Colours [multi]).
   - Preserves answers across Back/Next navigation and persists progress safely in `localStorage` via Zustand.
   - Rule-based scoring engine ranks outfits by category match, style overlap, occasion overlap, budget fit, and colour overlap.
   - Returns `{ exactMatches, fallbackReason, items }` with `matchScore` and `matchedCriteria` badges; displays an explanatory banner if showing alternative suggestions.
4. **Outfit Details (`/outfits/[slug]`)**:
   - Main outfit editorial imagery, style/occasion/season badges, estimated total cost, description, styling tips, Wishlist toggle, and similar outfits.
   - **Individual Product Breakdown**: Both visual **Product Cards** and an accessible semantic **Product & Cost Breakdown Table** (`<table>` with Product, Brand, Category, Price, Buy Now link, and `<tfoot>` Estimated Total).
   - **Buy Now** opens `product.productUrl` in a new tab (`target="_blank" rel="noopener noreferrer"`).
5. **Wishlist (`/wishlist`)**:
   - Accessible to both guests and authenticated users (resolved contradiction from v1.0).
   - Guests save outfits/products to a `localStorage`-persisted store and see a banner inviting them to sign in to sync across devices.
   - Authenticated users fetch/mutate via `/api/wishlist`. On login or signup, any guest wishlist items are automatically merged into the user's account without duplicates.
6. **User Profile & Authentication (`/login`, `/signup`, `/profile`, `/profile/preferences`)**:
   - Mock authentication isolated behind an `AuthService` interface.
   - Login/signup sets a session cookie (`stylemate_session`) so Next.js `middleware.ts` can enforce server-side route protection on `/profile` and `/profile/preferences`.
   - `/profile` displays/edits personal details; `/profile/preferences` updates saved style, occasion, budget, and colour preferences.

---

### 4. Updated Navigation & Route Protection

| Route                  | Access                             | Page                                 |
| ---------------------- | ---------------------------------- | ------------------------------------ |
| `/`                    | Public                             | Home & Discovery                     |
| `/explore`             | Public                             | Explore Outfits (URL-synced filters) |
| `/outfits/[slug]`      | Public                             | Outfit Details & Product Breakdown   |
| `/style-quiz`          | Public                             | 5-Step Style Questionnaire           |
| `/recommendations`     | Public                             | Personalised Outfit Results          |
| `/wishlist`            | Hybrid (Guest local + Auth synced) | Saved Outfits & Products             |
| `/login`               | Public (Auth)                      | Login                                |
| `/signup`              | Public (Auth)                      | Sign Up                              |
| `/profile`             | **Protected** (`middleware.ts`)    | Profile Overview & Edit              |
| `/profile/preferences` | **Protected** (`middleware.ts`)    | Fashion Preferences Management       |

---

### 5. Updated Architecture, Folder Structure & Module Boundaries

#### Dependency Direction Rules (Preventing Tight Coupling)

- `app/` → imports from `features/*`, `components/*`, `providers/*`.
- `features/*` → imports from `services/*`, `components/ui/*`, `components/shared/*`, `lib/*`, `config/*`, `types/*`.
- Cross-feature imports must only target another feature's public `index.ts` barrel and follow a strict DAG:
  - `products` & `wishlist` (leaf entity features) ← `outfits` ← `discovery`, `recommendations`
  - `authentication` ← `wishlist` (merge hook), `profile`
- Presentation components (`components/`) **never** call `fetch`, `localStorage`, or mock data directly.

#### Updated Folder Tree (`src/app/api/mock/` Removed)

```text
stylemate/
├── public/images/
│   ├── outfits/
│   └── products/
├── src/
│   ├── app/
│   │   ├── (public)/
│   │   │   ├── page.tsx
│   │   │   ├── explore/page.tsx
│   │   │   ├── outfits/[slug]/page.tsx
│   │   │   ├── style-quiz/page.tsx
│   │   │   ├── recommendations/page.tsx
│   │   │   └── wishlist/page.tsx
│   │   ├── (auth)/
│   │   │   ├── login/page.tsx
│   │   │   └── signup/page.tsx
│   │   ├── (protected)/
│   │   │   └── profile/
│   │   │       ├── page.tsx
│   │   │       └── preferences/page.tsx
│   │   ├── layout.tsx
│   │   ├── loading.tsx
│   │   ├── error.tsx
│   │   └── not-found.tsx
│   ├── middleware.ts
│   ├── features/
│   │   ├── discovery/
│   │   ├── outfits/
│   │   ├── products/
│   │   ├── style-quiz/
│   │   ├── recommendations/
│   │   ├── wishlist/
│   │   ├── authentication/
│   │   └── profile/
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   └── shared/
│   ├── services/
│   │   ├── api/
│   │   │   ├── client.ts
│   │   │   ├── endpoints.ts
│   │   │   └── errors.ts
│   │   └── auth/
│   │       └── token-storage.ts
│   ├── providers/
│   │   ├── query-provider.tsx
│   │   ├── mock-provider.tsx
│   │   └── app-providers.tsx
│   ├── hooks/
│   ├── lib/
│   ├── types/
│   └── config/
├── mocks/
│   ├── browser.ts
│   ├── server.ts
│   ├── data/
│   └── handlers/
├── tests/
│   └── e2e/
└── .github/workflows/ci.yml
```

---

### 6. Updated API Contracts, Normalisation & Auth Strategy

#### Standard API Envelopes (`src/types/api.ts`)

```typescript
export interface ApiResponse<T> {
  data: T;
  meta?: Record<string, unknown>;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ApiError {
  code: string;
  message: string;
  status: number;
  details?: Record<string, string[]>;
}
```

#### Complete Endpoint Table

| Method   | Endpoint                 | Purpose                                                                                                             |
| -------- | ------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| `GET`    | `/api/outfits`           | Query outfits (`q`, `category`, `style`, `occasion`, `season`, `minBudget`, `maxBudget`, `sortBy`, `page`, `limit`) |
| `GET`    | `/api/outfits/:slug`     | Fetch outfit detail + products + similar outfits                                                                    |
| `GET`    | `/api/categories`        | Fetch curated categories & counts                                                                                   |
| `GET`    | `/api/products/:id`      | Fetch single product details                                                                                        |
| `GET`    | `/api/recommendations`   | Fetch recommendations for authenticated user's saved preferences                                                    |
| `POST`   | `/api/recommendations`   | Score & rank outfits from quiz preferences payload                                                                  |
| `GET`    | `/api/wishlist`          | Fetch hydrated wishlist items for authenticated user                                                                |
| `POST`   | `/api/wishlist`          | Add outfit or product to wishlist (deduplicated)                                                                    |
| `POST`   | `/api/wishlist/merge`    | Merge guest local wishlist items on login/signup                                                                    |
| `DELETE` | `/api/wishlist/:id`      | Remove wishlist item                                                                                                |
| `POST`   | `/api/auth/login`        | Authenticate user, return token + user profile                                                                      |
| `POST`   | `/api/auth/signup`       | Register user, return token + user profile                                                                          |
| `POST`   | `/api/auth/logout`       | Invalidate session                                                                                                  |
| `GET`    | `/api/users/me`          | Fetch current authenticated user                                                                                    |
| `PATCH`  | `/api/users/me`          | Update user profile info                                                                                            |
| `GET`    | `/api/users/preferences` | Fetch saved style preferences                                                                                       |
| `PUT`    | `/api/users/preferences` | Update saved style preferences                                                                                      |

#### Response Normalisation & Token Handling

- Every feature service accepts raw backend DTOs (`OutfitDto`, `WishlistItemDto`, etc.) and maps them to clean frontend domain models (`mapOutfitDtoToOutfit`), decoupling UI from backend field conventions (e.g., `snake_case` → `camelCase`).
- `apiClient` attaches `Authorization: Bearer <token>` from `authTokenStorage`, normalizes all HTTP/network failures into `AppApiError`, and triggers session cleanup on `401 Unauthorized`.

---

### 7. Updated Design Tokens, Accessibility & Testing Strategy

- **Exact Colour Tokens (`globals.css`)**:
  - `--bg-primary: #FAF8F5` (Warm off-white)
  - `--bg-secondary: #F2EDE6` (Light beige)
  - `--text-primary: #1C1917` (Dark charcoal)
  - `--text-secondary: #6B6560` (Muted stone)
  - `--accent: #B4533C` (Muted terracotta)
  - `--border: #E5DFD7` (Soft border)
- **Typography (`next/font/google`)**: `Cormorant Garamond` (editorial display headings) + `Plus Jakarta Sans` (body & UI).
- **Accessibility & Performance**:
  - Automated WCAG 2.1 AA checks in Vitest (`vitest-axe`) and Playwright (`@axe-core/playwright`) with zero critical/serious violations permitted.
  - Accessible skeletons with `aria-busy="true"` + `role="status"` live region announcements.
  - `next/image` with `fetchPriority="high"` and `priority` on hero LCP image, `sizes` on responsive grids, and `prefers-reduced-motion` support.
- **CI Checks (`.github/workflows/ci.yml`)**: `npm ci` → `format:check` → `lint` → `typecheck` → `test` (Vitest unit + RTL component) → `build` → `test:e2e` (Playwright + Axe).

---

### 8. Architectural Decisions & Assumptions (ADRs)

| Decision                                     | Choice                                                                                    | Rationale & Trade-offs                                                                                                                                                                                         |
| -------------------------------------------- | ----------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **ADR-1: Server vs. Client State**           | TanStack Query for API data; Zustand (`skipHydration`) for guest wishlist & quiz progress | Prevents stale API duplication in global stores and prevents Next.js SSR hydration mismatches with `localStorage`.                                                                                             |
| **ADR-2: MSW in Next.js App Router**         | MSW `setupWorker` (client/E2E) + `setupServer` (Vitest) + App Router page shells          | Avoids Next.js `fetch`-patching issues in server components while keeping all data flows going through `apiClient` → MSW so swapping to a real REST backend only requires disabling `NEXT_PUBLIC_API_MOCKING`. |
| **ADR-3: Cookie-Backed Mock Auth**           | `authTokenStorage` syncs a lightweight session cookie alongside token storage             | Allows `src/middleware.ts` to protect `/profile` and `/profile/preferences` on the server before page render, matching real production session architecture.                                                   |
| **ADR-4: Rule-Based Recommendation Scoring** | Deterministic weighted scoring over outfit metadata with alternative fallback             | Zero external AI latency/cost, 100% unit-testable, and guarantees results even when exact filter intersections are empty.                                                                                      |
| **ADR-5: Hybrid Wishlist Access**            | Public `/wishlist` for guests (`localStorage`) + API sync & merge on login                | Resolves the v1.0 scope conflict and matches modern e-commerce/discovery UX without forcing immediate signup.                                                                                                  |

---

### 9. Corrected Implementation Roadmap Order

1. **Phase 1 — Foundation & Canonical Taxonomy**: Next.js 15/16 App Router, TypeScript strict, Tailwind, ESLint/Prettier, Env config, Taxonomy & Domain/API contracts.
2. **Phase 2 — API Layer & MSW Mock Backend** _(moved up from Phase 7)_: `apiClient`, error normalisation, DTO mappers, filtering/recommendation engines, MSW handlers & providers.
3. **Phase 3 — Design System & Layout Shell**: Editorial tokens, `next/font`, Header/MobileNav/Footer, shared UI & accessible feedback primitives.
4. **Phase 4 — Discovery, Explore & Outfit Details**: Home page, URL-synced Explore page, Outfit Details with product cards & semantic breakdown table.
5. **Phase 5 — Style Quiz & Recommendations**: 5-step wizard with SSR-safe persistence & ranked recommendations page.
6. **Phase 6 — Wishlist, Auth & Protected Profile**: Hybrid wishlist + guest merge, login/signup, `middleware.ts` route protection, Profile & Preferences.
7. **Phase 7 — E2E, Accessibility Audit, CI & Documentation**: Playwright 5 user journeys + Axe audit, GitHub Actions CI, `README.md`.
