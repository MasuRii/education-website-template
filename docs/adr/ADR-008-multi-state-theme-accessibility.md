# ADR-008: Multi-State Theme and Accessibility Architecture

## Status
Accepted

## Context
Initial implementation only supported Light and Dark modes. Professional education platforms require higher accessibility standards, including High Contrast support and user-controlled animation reduction.

## Decision
Extend the theming and accessibility architecture to support a three-state theme cycle and granular accessibility preferences.

1. **Three-State Cycle**: Expand `themeStore` to support `light`, `dark`, and `high-contrast` modes.
2. **Semantic Token Expansion**: Enhance `tokens.css` with a larger set of semantic variables that adapt across all three themes, specifically focusing on contrast ratios (WCAG 2.1 AA).
3. **Reduced Motion Store**: Implement a dedicated `accessibilityStore` to manage `reducedMotion` preferences, syncing with both system settings (`prefers-reduced-motion`) and user overrides.
4. **FOUC Prevention**: Use a blocking inline script in the `<head>` to apply the theme before the first paint.
5. **Astro/React Sync**: Use Nano Stores to ensure both Astro components and React islands react to theme and accessibility changes instantly.

## Consequences
- **Pros**: Significantly improved accessibility, better user experience for motion-sensitive users, and a more robust design system.
- **Cons**: Increased CSS complexity; more states to test during QA.
