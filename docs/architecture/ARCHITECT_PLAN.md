# Education Website Template - Production Ready Architecture Plan

**Date:** 2026-01-24
**Status:** PENDING APPROVAL
**Role:** Architect
**Target:** Production-grade, highly customizable education template.

## 1. Executive Summary & Standards

This plan delivers a **production-ready** education website template. It goes beyond simple UI, strictly defining data models, testing strategies, and asset validation to ensure a robust foundation for any educational platform.

- **Zero Hallucination Code**: Every component is specified.
- **Strict Types**: TypeScript + Zod for runtime validation.
- **Quality First**: E2E, Unit, and A11y tests included.
- **Performance**: Core Web Vitals optimized (Next.js Image, Font optimization).
- **Runtime**: **Bun** for maximum speed.

### Recommended Tech Stack

| Component      | Choice                       | Rationale                                              |
| -------------- | ---------------------------- | ------------------------------------------------------ |
| **Runtime**    | **Bun 1.0+**                 | Fast package manager, test runner, and runtime.        |
| **Framework**  | **Next.js 14+ (App Router)** | React Server Components for performance/SEO.           |
| **Language**   | **TypeScript 5.x**           | Strict Mode enabled.                                   |
| **Validation** | **Zod**                      | Schema validation for data and forms.                  |
| **Styling**    | **Tailwind CSS + Shadcn/UI** | Accessible, customizable, owner-controlled components. |
| **State**      | **Zustand**                  | Lightweight global state (for Cart/Player).            |
| **Testing**    | **Vitest + Playwright**      | See `docs/architecture/TESTING_STRATEGY.md`.           |
| **Assets**     | **Strict Verification**      | Automated scripts to prevent broken images.            |

## 2. Architecture Artifacts

- **Testing Strategy**: `docs/architecture/TESTING_STRATEGY.md` (Created)
- **Data Model**: `docs/architecture/DATA_MODEL.md` (Created - follows Schema Designer best practices)
- **Asset Policy**: All external assets must be verified via `scripts/verify-assets.ts`.

## 3. Detailed Implementation Plan

### Phase 0: Project Initialization & Tooling (S)

- [ ] 1. **Init**: Initialize Next.js with Bun, TypeScript, Tailwind, ESLint.
  - `bun create next-app`
  - Configure `bun.lockb`.
- [ ] 2. **Linting/Formatting**: Configure Prettier and ESLint with strict rules (no unused vars, consistent imports).
- [ ] 3. **Testing Setup**:
  - Install `vitest`, `@testing-library/react`, `happy-dom`.
  - Create `vitest.config.ts`.
  - Install `playwright` and init `playwright.config.ts`.
- [ ] 4. **CI/CD**: Create `.github/workflows/ci.yml` to run Lint + Unit Tests on push.

### Phase 1: Data Layer & Core Logic (M) - _The Backbone_

- [ ] 5. **Schema Definition**: Implement Zod schemas matching `DATA_MODEL.md` in `src/lib/validations/schema.ts`.
- [ ] 6. **Type Inference**: Export TypeScript types from Zod schemas in `src/types/index.ts`.
- [ ] 7. **Mock Database**: Create `src/lib/db.json` with comprehensive seed data (Users, Courses, Lessons).
- [ ] 8. **Data Access Layer**: Create `src/lib/api/courses.ts` and `src/lib/api/users.ts`.
  - Implement `getAllCourses()`, `getCourseBySlug()`, `getUserProgress()`.
  - **Requirement**: Functions must throw typed errors on missing data.
- [ ] 9. **Unit Test**: Test Data Access Layer (expect correct data return, handle "not found").

### Phase 2: Design System (Shadcn/UI) (M)

- [ ] 10. **Init Shadcn**: Run `bunx shadcn-ui@latest init`.
- [ ] 11. **Install Primitives**: Button, Card, Input, Label, Sheet, DropdownMenu, Separator, Badge, Progress, Skeleton, Accordion, Avatar.
- [ ] 12. **Theming**: Configure `globals.css` with CSS variables for Primary/Secondary colors (Light/Dark support).
- [ ] 13. **Typography**: Configure `next/font` (Inter + headings font).

### Phase 3: Shared Components (M)

- [ ] 14. **SiteHeader**: Responsive, sticky, with `MobileNav` (Sheet) and `UserNav` (Dropdown).
- [ ] 15. **ThemeToggle**: Dark mode switcher using `next-themes`.
- [ ] 16. **CourseCard**:
  - Props: `Course` object.
  - Features: Image optimization, Price formatter, Badge for "Best Seller".
- [ ] 17. **RatingStars**: Reusable 0-5 star display.
- [ ] 18. **VideoPlayer**: Wrapper around `next-video` or HTML5 video with custom controls (Play/Pause/Speed).
- [ ] 19. **Unit Tests**: Snapshot tests for Header and CourseCard.

### Phase 4: Public Pages (L)

- [ ] 20. **Landing Page (`app/(marketing)/page.tsx`)**:
  - Hero Section (H1, Subtext, Search Bar).
  - Featured Courses (Server Component fetching top 3 courses).
  - Value Props / Trust Signals.
- [ ] 21. **Course Catalog (`app/(shop)/courses/page.tsx`)**:
  - **Search Params**: Handle `?category`, `?level`, `?sort`.
  - **Filter Sidebar**: Accordion filters for Category/Price.
  - **Pagination**: Server-side pagination logic.
- [ ] 22. **Product Page (`app/(shop)/courses/[slug]/page.tsx`)**:
  - **Layout**: 2-column (Content Left, Sticky Purchase Card Right).
  - **Curriculum**: Accordion list of Modules/Lessons (Duration, Title).
  - **Instructor**: Bio card.
- [ ] 23. **Integration Test**: Verify Search Params filter the course list correctly.

### Phase 5: LMS & Dashboard (XL)

- [ ] 24. **Auth Layouts**: `app/(auth)/login/page.tsx` and `register/page.tsx` (UI only, ready for Auth.js).
- [ ] 25. **Dashboard (`app/(dashboard)/dashboard/page.tsx`)**:
  - "My Courses" grid.
  - Resume Button (links to last watched lesson).
- [ ] 26. **Classroom Layout (`app/(lms)/learn/[courseId]/layout.tsx`)**:
  - Sidebar: Module/Lesson list with "Locked" / "Completed" / "Active" states.
  - Content Area: Scrollable.
- [ ] 27. **Classroom Page (`app/(lms)/learn/[courseId]/[lessonId]/page.tsx`)**:
  - Render Video or Text content.
  - "Next Lesson" button.
  - "Complete" toggle (Updates local Mock DB state).

### Phase 6: Production Polish & Scripts (M)

- [ ] 28. **Asset Verification**: Write `scripts/verify-assets.ts` using `fetch` to validate all URLs in `db.json`.
- [ ] 29. **Metadata**: Add `generateMetadata` to all pages for SEO (OpenGraph images, Title templates).
- [ ] 30. **Sitemap**: Create `app/sitemap.ts`.
- [ ] 31. **Error Handling**: Create `app/not-found.tsx` and `app/error.tsx` (Global error boundaries).

### Phase 7: Final Validation (L)

- [ ] 32. **E2E Test Suite**: Implement the "Guest Discovery" and "Learning Flow" tests from `TESTING_STRATEGY.md`.
- [ ] 33. **Performance Audit**: Run Lighthouse locally. Optimize images if score < 90.
- [ ] 34. **Documentation**: Write `README.md` with:
  - "Getting Started"
  - "How to customize colors"
  - "How to replace Mock DB"
  - "Running Tests"

## 4. Risks & Mitigations

- **Risk**: Mock Data becomes stale.
  - _Mitigation_: Schema validation prevents app start with invalid data.
- **Risk**: Complex LMS state (progress tracking).
  - _Mitigation_: Keep it simple initially (local storage or simple mock API) but architect `useProgress` hook to be swappable.
