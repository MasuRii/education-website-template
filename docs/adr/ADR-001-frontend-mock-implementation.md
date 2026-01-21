# ADR-001: Frontend-Only Mock Implementation

## Status
Accepted

## Context
The project is designed as a comprehensive Education Website Template that can be easily showcased and deployed as a static site, specifically targeting platforms like GitHub Pages. It requires features like user sessions, course enrollment, and progress tracking, which typically necessitate a backend server and database.

## Decision
We decided to implement a frontend-only architecture that simulates full-stack functionality:
- **Static Data**: All application data (courses, users, instructors, etc.) is stored in static JSON files located in `public/data/`.
- **Data Fetching**: A custom utility `src/utils/data.ts` handles fetching this data, using `node:fs` during build (SSR) and `fetch` at runtime (Client).
- **Session Simulation**: User state and progress are persisted in the browser's `localStorage`.
- **Mock Logic**: API-like interactions (e.g., login, profile updates) are handled entirely on the client by updating the local state and `localStorage`.

## Consequences
- **Pros**:
  - No backend infrastructure required.
  - Zero-cost deployment to GitHub Pages.
  - High performance as a static site.
  - Easy to preview and share.
- **Cons**:
  - Data is not persisted across different browsers or devices.
  - Security is non-existent (all data is public).
  - Limited to client-side logic only.
