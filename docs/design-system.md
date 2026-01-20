# Design System

This document outlines the design system used in the Education Website Template. The system is built on a foundation of design tokens, a consistent typography scale, and a set of reusable UI components with built-in animations.

## 🎨 Color Palette

We use a sophisticated education-focused palette with semantic meaning. All colors are defined as CSS variables in `apps/web/src/theme/tokens.css`.

### Brand Colors
- **Primary**: `#2563eb` (Blue) - Used for primary actions, links, and branding.
- **Secondary**: `#7c3aed` (Purple) - Used for accents and secondary brand elements.

### Semantic Colors
- **Success**: `#10b981` (Green) - Affirmative actions, success states.
- **Warning**: `#f59e0b` (Amber) - Cautionary states.
- **Error**: `#ef4444` (Red) - Error states, destructive actions.
- **Info**: `#0ea5e9` (Sky) - Informational states.

### Neutral Scale
We use a warm gray scale (`neutral-50` to `neutral-950`) for backgrounds, text, and borders.

## 🔡 Typography

The typography system uses a clear hierarchy to ensure readability and professional aesthetic.

- **Sans-serif (Body)**: `Inter`, system-ui
- **Display (Headings)**: `Plus Jakarta Sans`, `Inter`

### Font Scale
- **xs**: 0.75rem (12px)
- **sm**: 0.875rem (14px)
- **base**: 1rem (16px)
- **lg**: 1.125rem (18px)
- **xl**: 1.25rem (20px)
- **2xl**: 1.5rem (24px)
- **3xl**: 1.875rem (30px)
- **4xl**: 2.25rem (36px)
- **5xl**: 3rem (48px)
- **6xl**: 3.75rem (60px)

## ✨ Animations & Transitions

Animations are powered by **Framer Motion** and are designed to be performant and accessible.

### Transition Presets
- **Fast**: 150ms
- **Normal**: 200ms
- **Slow**: 300ms
- **Spring**: 500ms (Bouncy, natural feel)

### Animation Variants
Common variants are exported from `apps/web/src/animations/variants.ts`:
- `fadeIn` / `fadeOut`
- `slideInUp` / `slideInDown` / `slideInLeft` / `slideInRight`
- `scaleIn` / `scaleOut`
- `rotateIn`
- `staggerContainer`

### Accessibility (Reduced Motion)
All animations respect system-level reduced motion preferences. Use the `PresenceChild` wrapper or `useReducedMotion` hook to simplify or disable animations when requested.

## 🧱 UI Components

Reusable components are located in `apps/web/src/components/UI/`.

### Core Components
- **Button**: Supports multiple variants (Primary, Secondary, Outline, Ghost, Danger, Success), sizes, and loading states.
- **Card**: Versatile container with glass, elevated, and outlined variants.
- **Input / Textarea**: Form elements with floating labels and animated focus states.
- **Badge**: Status indicators with multiple color variants.
- **Avatar**: User profile representation with group and status support.

### Feedback & Overlays
- **Modal / ConfirmDialog**: Accessible overlay containers with spring animations.
- **Toast**: Real-time feedback notification system.
- **Alert**: Inline notification banners.
- **Tooltip**: Contextual information on hover/focus.
- **Spinner / Skeleton**: Loading indicators and content placeholders.

### Layout & Navigation
- **Tabs**: Animated navigation between content sections.
- **Pagination**: Smooth page switching for large lists.
- **Progress / CircularProgress**: Visual representation of task completion.

## 🌗 Theming

The design system supports a full light and dark mode implementation using CSS custom properties (tokens) and the `data-theme` attribute on the document root.

### Implementation Details
- **Persistence**: Theme preference is saved to `localStorage` and automatically re-hydrated on page load.
- **System Sync**: The system respects `prefers-color-scheme` and synchronizes in real-time with OS-level theme changes.
- **Toggle**: A centralized `ThemeToggle` component (Sun/Moon icons) allows users to manually switch themes.
- **FOUC Prevention**: Immediate attribute synchronization on store module load and `useLayoutEffect` in the provider ensure a flash-free experience.

### Semantic Overrides
When `data-theme='dark'` is applied, key semantic tokens are overridden in `apps/web/src/theme/dark-theme.css`:

- **Surfaces**: Shift from light grays to deep charcoal/black (`neutral-950` to `neutral-800`).
- **Text**: Inverts from dark grays to high-contrast light grays (`neutral-50` to `neutral-400`).
- **Borders**: Subtler, darker separation using `neutral-800` and `neutral-700`.
- **Subtle Accents**: Brand and semantic "subtle" colors use deeper, more saturated shades for better visibility on dark surfaces.
- **Shadows**: Opacity is increased to maintain depth and separation on dark backgrounds.

## Usage Guidelines

1. **Tokens Over Hardcoding**: Always use Tailwind theme classes (e.g., `text-brand-primary`, `bg-neutral-50`) or CSS variables (e.g., `var(--color-brand-primary)`) instead of hex codes.
2. **Consistent Spacing**: Use the spacing scale (`space-1` to `space-24`) for margins and padding.
3. **Accessibility First**: Ensure all interactive elements have proper ARIA attributes and focus states.
4. **Subtle Motion**: Animations should enhance the experience, not distract. Prefer subtle fades and slides over complex transforms.
