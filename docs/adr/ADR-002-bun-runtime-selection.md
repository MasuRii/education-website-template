# ADR-002: Bun Runtime Selection

## Status
Accepted (Updated)

## Context
Modern web development requires fast toolchains for package management, building, and testing. The project needed a reliable and high-performance environment that could handle the migration and subsequent development efficiently.

## Decision
We chose **Bun** as the primary runtime and package manager for this project.

### Update (Astro Migration)
With the migration to Astro, Bun continues to be the foundation:
- **Package Management**: Using `bun install` for lightning-fast dependency resolution.
- **Task Runner**: Using `bun run dev`, `bun run build`, and `bun run preview`.
- **Astro Integration**: Astro 5.0+ works seamlessly with Bun, providing fast build times for the MPA architecture.
- **Testing**: While using Playwright for E2E tests, Bun is used to execute the test runner and manage the test environment.

## Consequences
- **Pros**:
  - Significantly faster installation and build times compared to Node.js/npm.
  - Built-in support for TypeScript and JSX.
  - Unified toolchain for most development tasks.
- **Cons**:
  - Requires developers to have Bun installed (though Node.js compatibility is mostly maintained).
  - Some edge cases in library compatibility (minimized in this project).
