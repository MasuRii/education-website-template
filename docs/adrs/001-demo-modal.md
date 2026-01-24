# ADR-001: Global Demo Link Interception

## Context

Many features in the template (Login, Enrollment, Checkout) are non-functional demos. Users interacting with these elements might assume the system is broken if nothing happens, or they might be confused if links go nowhere. We need clear, consistent feedback for "Not Implemented" states.

## Decision

Implement a Global `DemoProvider` context and a `DemoLink` component to intercept navigation for demo-only features.

## Mechanism

- **Global Context**: `DemoProvider` wraps the application, managing the state of a `DemoModal`.
- **Component**: `DemoLink` wraps `next/link`.
- **Logic**: If a prop `demo={true}` is passed (or inferred from specific href patterns), `DemoLink` prevents default navigation and instead opens the `DemoModal`.

## Consequences

- **Positive**: Centralized control of "Not Implemented" states without scattering `onClick` handlers everywhere. Consistent user experience.
- **Negative**: Requires developers to use `DemoLink` instead of `Link` for these specific cases.

## Benefit

Prevents user frustration by clearly communicating the template nature of the site.
