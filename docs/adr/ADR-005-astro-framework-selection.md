# ADR-005: Astro Framework Selection

## Status
Accepted

## Context
The original implementation was a pure React Single Page Application (SPA) built with Vite. While functional, it suffered from:
- Large initial JavaScript bundles.
- Slower Time to Interactive (TTI) due to client-side rendering of static content.
- SEO challenges inherent to SPAs without SSR.
- Unnecessary hydration of static sections (Hero, Footer, etc.).

## Decision
We decided to migrate the project to the **Astro** framework.

### Architecture Details
- **MPA Architecture**: Transitioned from an SPA to a Multi-Page Application for better performance and smaller bundles.
- **Islands Architecture**: Use React only for interactive components (Islands) while keeping the majority of the UI as lightweight Astro components.
- **Directives**: Use `client:load`, `client:visible`, and `client:only` directives to precisely control when and where React components hydrate.

## Consequences
- **Pros**:
  - Dramatic reduction in shipped JavaScript (zero-JS by default for most pages).
  - Faster page loads and better Core Web Vitals.
  - Improved developer experience with Astro's component model.
  - Better SEO through native server-side rendering (at build time).
- **Cons**:
  - Learning curve for the Astro component syntax.
  - Need to manage state across framework boundaries (Astro to React).
  - Refactoring effort to split monolithic React components into Astro and React pieces.
