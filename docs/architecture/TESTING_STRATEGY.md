# Testing Strategy & Quality Assurance

**Status:** Draft
**Frameworks:** Vitest (Unit/Integration), Playwright (E2E)
**Runtime:** Bun

## 1. Unit Testing (Vitest)

**Goal:** Verify individual functions, hooks, and isolated components.
**Coverage Target:** >80% Statements

### Configuration (`vitest.config.ts`)

- Environment: `happy-dom` or `jsdom`
- Reporters: `verbose`, `html`
- Coverage: `v8`

### Scope

- **UI Primitives (`src/components/ui/*.tsx`)**:
  - Verify rendering with variants (e.g., `Button` primary/secondary).
  - Verify event handlers (onClick).
  - _Note:_ Since we use Shadcn/UI (Radix), we assume internal accessibility is good, but we test _our_ implementation/styling.
- **Utility Functions (`src/lib/utils.ts`)**:
  - Test `cn()` class merging.
  - Test date formatters, currency formatters.
- **Hooks (`src/hooks/*.ts`)**:
  - Test custom logic (e.g., `useCart`, `useProgress`).

## 2. Integration Testing (Vitest + React Testing Library)

**Goal:** Verify how components interact (Container/Section level).

### Scope

- **Course Card**:
  - Verify price formatting.
  - Verify "Add to Cart" interaction.
- **Filter Sidebar**:
  - Verify selecting a filter updates the URL or state.
- **Forms**:
  - Verify validation errors (Zod) appear on invalid input.
  - Verify successful submission triggers API call.

## 3. End-to-End Testing (Playwright)

**Goal:** Verify Critical User Journeys (CUJ) in a browser environment.
**Browsers:** Chromium, Firefox, WebKit.

### Critical User Journeys

1.  **Guest Discovery**:
    - Visit Home -> Search "React" -> Click Result -> View Course Details.
2.  **Purchase Flow (Mock)**:
    - View Course -> Click "Enroll" -> Fill Mock Checkout -> Success Page -> Dashboard.
3.  **Learning Flow**:
    - Dashboard -> Click Course -> View Video -> Mark Complete -> Progress Updates.

## 4. Regression Testing

- run `bun test:e2e` before every merge to `main`.
- run `bun test:unit` on every commit (pre-commit hook).

## 5. Accessibility Testing (A11y)

- **Tool:** `axe-core` (integrated into Playwright).
- **Rule:** No "critical" or "serious" violations allowed.
- **Manual Check:** Keyboard navigation (Tab index) for all interactive elements.

## 6. Asset Verification

- **Script:** `scripts/verify-assets.ts`
- **Logic:**
  - Parse `db.json` and all React files for `src="..."`.
  - Extract URLs.
  - HEAD request each URL.
  - Fail build if any 404.
