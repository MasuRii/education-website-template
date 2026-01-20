# Diagnostics Report

**Date:** 2026-01-20
**Status:** Initial Audit Complete

This report documents findings from the diagnostic analysis phase of the project, focusing on loading performance, theming, rendering stability, and link handling.

## 1. Loading & Hydration Issues (High Priority)

### 1.1 React Router Hydration
- **Findings:** The current React Router configuration in `apps/web/src/main.tsx` and `apps/web/src/App.tsx` lacks a `HydrateFallback` component. While `Suspense` is used for code splitting, the absence of a proper hydration fallback leads to console warnings and potentially unstable initial renders on slower connections.
- **Affected Files:** `apps/web/src/main.tsx`, `apps/web/src/App.tsx`, `apps/web/src/router.tsx`.

### 1.2 CSS Parsing & Assets
- **Findings:** An audit of `apps/web/src/theme/tokens.css` and `apps/web/src/index.css` showed no invalid properties like incorrect opacity syntax or vendor prefixes.
- **Font Loading:** Potential for optimization identified in `index.html` regarding font-display and preloading.

## 2. Theming System (Medium Priority)

### 2.1 CSS Variables
- **Findings:** `apps/web/src/theme/tokens.css` contains over 100 semantic tokens (brand, neutral, surface, text, border). However, there are no dark mode overrides defined.
- **Implementation Need:** A system to toggle and persist theme preference (light/dark) is required, along with a `dark-theme.css` file.

## 3. Rendering Stability (High Priority)

### 3.1 Zustand Store Audit (Completed)
- **Findings:**
  - `useCourseStore.ts`: `loadCourseById` lacked a loading guard, potentially causing race conditions when rapid navigation occurred. (FIXED)
  - `useCartStore.ts`: `addToCart` used non-atomic updates by reading state with `get()` and then setting it. (FIXED)
  - `useProgressStore.ts`: `markLessonComplete` and `markLessonIncomplete` used non-atomic updates. (FIXED)
  - `useUserStore.ts`: `login`, `loginWithSocial`, and `register` lacked loading guards. (FIXED)
- **Widespread Anti-Pattern:** Store destructuring (e.g., `const { data, action } = useStore()`) is prevalent in components, which causes unnecessary re-renders. This will be addressed in Task 4.1.4 and 4.2.2.

### 3.2 List Rendering & Memoization
- **Findings:** Multiple components use array indices as keys in `.map()` calls, which can cause rendering bugs and performance issues when lists are updated.
- **Affected Components:** `Dashboard.tsx`, `CourseDetail.tsx`, `Profile.tsx`, `Admin.tsx`, `About.tsx`.
- **Memoization Candidates:** `CourseCard`, `CategoryCard`, `InstructorCard`, `CartItem`, `CurriculumList`, `ReviewList`.

## 4. External Link Handling (Low Priority)

### 4.1 Demo Modal Integration
- **Findings:** Social media and external links are currently hardcoded as standard `<a>` tags. To maintain a "demo" experience, these should be intercepted to show a `DemoModal`.
- **Identified Locations for Conversion (TASK-5.3.1):**
  - `apps/web/src/components/Layout/Footer.tsx`:
    - Line 50: Social links (Facebook, Twitter, Instagram, Linkedin).
    - Line 106: Support links (Help Center, FAQ).
  - `apps/web/src/components/Features/InstructorCard.tsx`:
    - Lines 56, 66, 77: Instructor social links in horizontal card layout.
    - Lines 178, 188, 198: Instructor social links in grid card layout.
  - `apps/web/src/pages/CourseDetail.tsx`:
    - Line 538: Share button.
  - **Data Sources with External URLs:**
    - `apps/web/public/data/instructors.json`: Contains `socialLinks` object for all instructors.
    - `scripts/data/raw/coursera-courses.csv`: Raw data source with external Coursera links.
- **External Link Patterns:** Configured in `apps/web/src/constants/links.ts` including social media, course providers, and developer platforms.

## 5. Layout Components (New)

### 5.1 Component Audit
- **Layout Files:** `Footer.tsx`, `Header.tsx`, `MainLayout.tsx`, `Navbar.tsx`, `PageTransition.tsx`, `Sidebar.tsx`, `TopLoadingBar.tsx`.
- **Usage:** All pages are wrapped in `MainLayout` via the React Router configuration in `router.tsx`.
- **Hierarchy:**
  - `MainLayout` (Parent Container)
    - `TopLoadingBar` (Navigation progress)
    - `Header` (Sticky top bar)
      - `Navbar` (Navigation links)
    - `Sidebar` (Mobile navigation drawer)
    - `PageTransition` (Framer Motion animation wrapper)
      - `Outlet` (Dynamic page content)
    - `Footer` (Site footer)

---
*Report updated for TASK-3.4.1*

## 6. Post-Implementation Audit (TASK-6.6.5)

**Date:** 2026-01-20
**Status:** Audit Complete

### 6.1 Remaining Console Warnings/Errors
- **Font Preload 404:** The `<link rel="preload">` in `index.html` for the Inter font uses a hardcoded v13 URL that is now invalid (404). 
  - **Action:** Remove the hardcoded preload or use a more stable loading strategy.
- **External Image 404s:** Occasional failures from `images.unsplash.com` and `i.pravatar.cc`.
  - **Action:** These are external dependencies; recommend using local placeholders for better stability in demo environments.
- **Theme Persistence Flake:** E2E tests identified a case where `data-theme` was missing on the `/profile` page during rapid navigation/reload.
  - **Action:** Investigate potential race condition in `ThemeProvider` synchronization logic.

### 6.2 Test-Related Warnings (Vitest)
- **Framer Motion Variable Animation:** Warnings regarding non-animatable values when animating to `var(--color-*)`.
  - **Action:** Motion cannot interpolate CSS variables directly in some environments. Consider using hex/rgb values for animations or ensuring the variable is registered with `@property`.
- **Date Formatting Error:** `TypeError: dateObj.getTime is not a function` in `Notes.tsx`. 
  - **Action:** Ensure date objects are correctly initialized before being passed to `formatDate`.
- **Empty Image Source:** `An empty string ("") was passed to the src attribute` in `RelatedCourses.tsx`.
  - **Action:** Add guards to prevent rendering `<img>` tags with empty sources.
- **Act Warnings:** Widespread `act(...)` warnings in React 18 tests.
  - **Action:** Update tests to properly wrap state updates in `act(...)`.

### 6.3 Actionable Follow-ups
- [ ] Fix broken font preload in `index.html`.
- [ ] Investigate theme persistence timing on `/profile`.
- [ ] Replace external placeholder images with local assets for core UI components.
- [ ] Fix date formatting logic in `Notes.tsx`.
- [ ] Add guards for empty image sources in `RelatedCourses.tsx`.
- [ ] Address non-animatable CSS variable warnings in animations.
