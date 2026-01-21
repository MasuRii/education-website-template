# ADR-006: Nano Stores for State Management

## Status
Accepted

## Context
Astro's Islands architecture isolates React components into independent "islands". Traditional React state management solutions like Zustand or React Context are difficult to share between these islands and pure Astro components. We needed a lightweight, framework-agnostic solution to synchronize state (e.g., theme, user session, notifications) across the entire application.

## Decision
We chose **Nano Stores** as the primary state management library.

### Implementation Details
- **Shared Stores**: Stores are defined in `src/stores/` and exported as plain JavaScript/TypeScript objects.
- **Cross-Framework**: Nano Stores can be consumed by both React components (via `@nanostores/react`) and vanilla JavaScript within Astro `<script>` tags.
- **Persistence**: Used `@nanostores/persistent` for stores that need to survive page reloads (e.g., `themeStore`, `userStore`).

## Consequences
- **Pros**:
  - Extremely lightweight (~1KB).
  - Framework-agnostic: Works with React, Vue, Svelte, and vanilla JS.
  - No complex "Provider" wrapping needed.
  - Perfect fit for Astro's partial hydration model.
- **Cons**:
  - Different API compared to popular libraries like Redux or Zustand.
  - Requires manual subscription management in vanilla JS (Astro scripts).
