# Testing Strategy & QA Standards

This document defines the testing philosophy, tools, and standards for the Education Website Template. We follow a **Test-Driven Development (TDD)** approach to ensure high reliability, maintainability, and accessibility.

## 1. Testing Philosophy: TDD First

We adhere to the **Iron Law of TDD**: _No production code without a failing test first._

### The Red-Green-Refactor Cycle

1.  **RED**: Write a minimal failing test for the next bit of functionality.
2.  **GREEN**: Write the simplest code possible to make the test pass.
3.  **REFACTOR**: Clean up the code while keeping the tests green.

**Why TDD?**

- Ensures 100% requirements coverage.
- Prevents over-engineering (minimal code to pass).
- Acts as living documentation.
- Provides a safety net for future refactoring.

---

## 2. The Testing Pyramid

We use a balanced testing pyramid to optimize for speed, cost, and confidence.

| Level           | Tool         | Scope                                    | Focus                                |
| :-------------- | :----------- | :--------------------------------------- | :----------------------------------- |
| **Unit**        | Vitest       | Pure functions, hooks, UI primitives     | Logic, edge cases, speed             |
| **Integration** | Vitest + RTL | Complex components, page sections, forms | Component interaction, state flow    |
| **E2E**         | Playwright   | Critical User Journeys (CUJ)             | Real browser behavior, cross-browser |

### Unit Testing Scope

- **Utility Functions**: Data formatting, validation logic, math helpers.
- **Custom Hooks**: State management logic, API fetching wrappers.
- **Atomic Components**: Button variants, Input states, Icons.

### Integration Testing Scope

- **Course Discovery**: Filtering, searching, and pagination logic.
- **Cart/Enrollment**: Adding items, state persistence, checkout transitions.
- **User Dashboard**: Progress tracking, course access, profile updates.

### E2E Testing Scope (Critical User Journeys)

1.  **Onboarding**: Landing page -> Sign up -> Welcome tour.
2.  **Course Purchase**: Search -> Course Detail -> Checkout -> Success.
3.  **Learning Experience**: Open Course -> Watch Video -> Complete Lesson -> Achievement.

---

## 3. Tools & Frameworks

- **Unit/Integration**: [Vitest](https://vitest.dev/) (Fast, Vite-native)
- **Component Testing**: [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/) (User-centric queries)
- **E2E Testing**: [Playwright](https://playwright.dev/) (Cross-browser, robust)
- **Mocking**: [MSW (Mock Service Worker)](https://mswjs.io/) for API mocking.
- **Schema Validation**: [Zod](https://zod.dev/) for runtime type safety and form validation.

---

## 4. Coverage Targets

We track code coverage to identify untested paths, not just to hit a number.

| Metric        | Target | Rationale                                  |
| :------------ | :----- | :----------------------------------------- |
| **Lines**     | ≥ 90%  | High confidence in business logic.         |
| **Branches**  | ≥ 85%  | Ensures edge cases (ifs/else) are handled. |
| **Functions** | 100%   | No "dead code" or untested utilities.      |

_Coverage is monitored via Vitest's built-in coverage (v8/istanbul)._

---

## 5. Accessibility (A11y) Standards

Accessibility is a first-class citizen. We aim for **WCAG 2.1 AA** compliance.

### Automated Testing

- **Tool**: `@axe-core/playwright`
- **Execution**: Integrated into E2E tests.
- **Rule**: Zero "Critical" or "Serious" violations.

### Manual Checks

- **Keyboard Navigation**: All interactive elements must be reachable and operable via `Tab` and `Enter/Space`.
- **Screen Readers**: Verify logical reading order and meaningful `aria-label` attributes.
- **Contrast**: Minimum contrast ratio of 4.5:1 for normal text.

---

## 6. Performance Testing

We use **Lighthouse CI** to prevent performance regressions.

### Key Metrics (Budgets)

- **Performance**: > 90
- **Accessibility**: 100
- **Best Practices**: > 90
- **SEO**: 100

### Performance Strategy

- **Baseline**: Establish a baseline on the production-ready build.
- **CI Integration**: Run Lighthouse on Pull Requests. Fail if scores drop below thresholds.
- **Optimization**: Monitor LCP (Largest Contentful Paint) and CLS (Cumulative Layout Shift).

---

## 7. QA Workflow & Quality Gates

1.  **Pre-commit**: Run `lint` and `type-check`.
2.  **Pull Request**:
    - Run Unit & Integration tests (`vitest run`).
    - Build application (`next build`).
    - Run E2E tests (`playwright test`).
    - Run Accessibility audit.
    - Run Lighthouse CI.
3.  **Deployment**: Smoke test on the preview/staging environment.

---

## 8. Naming Conventions

Tests should describe the **behavior**, not the implementation.

```typescript
// Good
it('should show an error message when the email is invalid');
it('should calculate the total price including tax correctly');

// Bad
it('testEmailValidation');
it('should call handleButtonClick');
```

Follow the **AAA Pattern**:

- **Arrange**: Set up the test data and environment.
- **Act**: Perform the action (click, input, etc.).
- **Assert**: Verify the expected outcome.
