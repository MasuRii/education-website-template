# ADR-002: Dynamic Search Implementation

## Context

The current search functionality is limited or static. Users expect to find courses, blog posts, and faculty members through a unified search interface. The template uses `velite` for content management, which provides structured data at build time.

## Decision

Implement a unified `CommandMenu` (using `cmdk` or similar) that aggregates data from all Velite collections (`courses`, `posts`, `authors`).

## Mechanism

- **Data Aggregation**: Import `courses`, `posts`, and `authors` collections directly from `.velite`.
- **Filtering**: Filter these collections based on the user's input string.
- **Navigation**: Handle `onSelect` events to route to the correct dynamic path:
  - Courses: `/courses/[slug]`
  - Posts: `/blog/[slug]`
  - Faculty: `/faculty`

## Consequences

- **Positive**: Provides instant, type-safe search across the entire site content without needing an external search index (Algolia/Elasticsearch) for this scale.
- **Negative**: Search index is client-side, which is acceptable for a static template but might need scaling strategies for larger datasets.

## Benefit

Enhances discoverability and navigation speed for end-users.
