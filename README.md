# Education Website Template

[![CI](https://github.com/MasuRii/education-website-template/actions/workflows/ci.yml/badge.svg)](https://github.com/MasuRii/education-website-template/actions/workflows/ci.yml)
[![Deploy to GitHub Pages](https://github.com/MasuRii/education-website-template/actions/workflows/deploy.yml/badge.svg)](https://github.com/MasuRii/education-website-template/actions/workflows/deploy.yml)

[**Live Demo**](https://MasuRii.github.io/education-website-template/)

A comprehensive Education Website Template built with **React**, **Vite**, and **TailwindCSS**. This project is a UI demonstration platform that uses static JSON data to simulate a full education platform experience on GitHub Pages.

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

## 🛠️ Tech Stack
- **Frontend Framework:** [React 18+](https://react.dev/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Runtime:** [Bun](https://bun.sh/)
- **Language:** [TypeScript](https://www.typescriptlang.org/) (Strict Mode)
- **Styling:** [TailwindCSS](https://tailwindcss.com/)
- **State Management:** [Zustand](https://github.com/pmndrs/zustand)
- **Deployment:** [GitHub Pages](https://pages.github.com/) via GitHub Actions

## 🏗️ Project Structure
- `apps/web/`: Main React application
- `packages/config/`: Shared configuration (TypeScript, ESLint, etc.)
- `scripts/`: Data generation and validation scripts
- `public/data/`: Static JSON datasets

## 🎨 Design System

The project features a comprehensive design system focused on professional adult education.

- **Tokens**: Semantic color palette and typography scale defined in `apps/web/src/theme/tokens.css`.
- **Components**: 20+ reusable UI components (Button, Card, Modal, Toast, etc.) in `apps/web/src/components/UI/`.
- **Animations**: Performance-conscious micro-interactions powered by **Framer Motion**.
- **Accessibility**: Built-in support for reduced motion, keyboard navigation, and ARIA standards.

For detailed documentation, see [docs/design-system.md](docs/design-system.md).

## 🌗 Theming

The project features a full light/dark mode system:
- **Toggle**: Integrated `ThemeToggle` component in the main header.
- **Persistence**: Theme preference is automatically saved to `localStorage`.
- **System Sync**: Respects system-level theme preferences on initial load and in real-time.
- **Implementation**: Uses CSS custom properties (semantic tokens) for seamless transitions.

## 📖 Architecture Decisions

- **ADR-001: Frontend-Only Mock Implementation**: Uses client-side fetching from static JSON files and `localStorage` for session-like persistence.
- **ADR-002: Bun Runtime Selection**: Leverages Bun for fast package management, builds, and testing.
- **ADR-003: React + Vite**: Standard modern stack for high-performance frontend development.
- **ADR-004: GitHub Pages Strategy**: Optimized for SPA routing on GitHub Pages using `actions/deploy-pages@v4`.

## 📜 License
MIT
