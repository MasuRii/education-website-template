# Education Website Template

[![CI](https://github.com/MasuRii/education-website-template/actions/workflows/ci.yml/badge.svg)](https://github.com/MasuRii/education-website-template/actions/workflows/ci.yml)
[![Deploy to GitHub Pages](https://github.com/MasuRii/education-website-template/actions/workflows/deploy.yml/badge.svg)](https://github.com/MasuRii/education-website-template/actions/workflows/deploy.yml)

[**Live Demo**](https://MasuRii.github.io/education-website-template/)

A comprehensive Education Website Template migrated to **Astro**, featuring high-performance static rendering with **React** islands for complex interactivity. This project serves as a UI demonstration platform using static JSON data to simulate a full education platform experience on GitHub Pages.

## 🚀 Quick Start

### Prerequisites
- [Bun](https://bun.sh/) v1.1 or higher

### Installation
```bash
bun install
```

### Development
```bash
bun run dev
```

### Build
```bash
bun run build
```

### Preview
```bash
bun run preview
```

### Data Management
```bash
# Fetch, seed, and validate all data
bun run data:all

# Manage assets
bun run assets:download  # Download course assets
bun run assets:verify    # Verify file integrity
bun run assets:health    # Full health check
```

## 🛠️ Tech Stack
- **Framework:** [Astro 5.0+](https://astro.build/)
- **UI Components:** [React 19+](https://react.dev/) (via `@astrojs/react`)
- **Visualizations:** [Recharts](https://recharts.org/)
- **Build Tool:** [Vite](https://vitejs.dev/) (Internal to Astro)
- **Runtime:** [Bun](https://bun.sh/)
- **Language:** [TypeScript](https://www.typescriptlang.org/) (Strict Mode)
- **Styling:** [TailwindCSS v4](https://tailwindcss.com/)
- **State Management:** [Nano Stores](https://github.com/nanostores/nanostores)
- **Testing:** [Playwright](https://playwright.dev/) (E2E, Accessibility, Visual Regression)
- **Deployment:** [GitHub Pages](https://pages.github.com/) via GitHub Actions

## 🏗️ Project Structure
- `apps/astro-web/`: Main Astro application
- `packages/config/`: Shared configuration (TypeScript, ESLint, etc.)
- `scripts/`: Data generation, asset management, and validation scripts
- `public/data/`: Static JSON datasets
- `tests/`: Playwright E2E and quality assurance tests

## 🎨 Design System

The project features a comprehensive design system focused on professional adult education.

- **Tokens**: Semantic color palette and typography scale defined in `apps/astro-web/src/styles/tokens.css`.
- **Components**: 50+ reusable UI components (Astro and React) including advanced dashboards and course navigation.
- **Animations**: Performance-conscious micro-interactions powered by **Framer Motion**.
- **Accessibility**: Built-in support for reduced motion, keyboard navigation, and ARIA standards (verified via Playwright).

## 🌗 Theming

The project features a comprehensive three-state theme system:
- **Modes**: Light, Dark, and High Contrast.
- **Toggle**: Integrated `ThemeToggle` React island in the main header.
- **Persistence**: Theme preference is automatically saved to `localStorage`.
- **System Sync**: Respects system-level theme preferences in real-time.
- **Implementation**: Uses CSS custom properties and Nano Stores for seamless state management.

## 🧪 Testing & Quality

We use Playwright and Lighthouse for a robust quality assurance suite:
- **Smoke Tests**: Verifies all main pages load correctly.
- **Navigation**: Ensures links and mobile menus function as expected.
- **Interactions**: Tests complex UI components like modals and toasts.
- **Accessibility**: Validates WCAG 2.1 AA compliance (ARIA, keyboard nav, landmarks).
- **Visual Regression**: Ensures pixel-perfect consistency across updates.
- **Performance**: Lighthouse CI audit ensuring 90+ scores.

Run tests with:
```bash
# Run all Playwright tests
npx playwright test

# Run accessibility tests specifically
npx playwright test tests/accessibility.spec.ts

# Run Lighthouse audit
bun run lighthouse
```

## 📖 Architecture Decisions

- [**ADR-001: Frontend-Only Mock Implementation**](./docs/adr/ADR-001-frontend-mock-implementation.md): Uses client-side fetching from static JSON files and `localStorage` for session-like persistence.
- [**ADR-002: Bun Runtime Selection**](./docs/adr/ADR-002-bun-runtime-selection.md): Leverages Bun for fast package management, builds, and testing.
- [**ADR-005: Astro Framework Selection**](./docs/adr/ADR-005-astro-framework-selection.md): Migrated from pure React/Vite to Astro for better performance (MPA/Islands architecture).
- [**ADR-006: Nano Stores for State Management**](./docs/adr/ADR-006-nano-stores-state-management.md): Replaced Zustand with Nano Stores for lightweight, framework-agnostic state.
- [**Final Implementation Report**](./docs/FINAL_REPORT.md): Summary of all features and enhancements implemented in Jan 2026.

## 📜 License
MIT
