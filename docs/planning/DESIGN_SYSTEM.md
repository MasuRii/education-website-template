# Design System & UI Guidelines

**Project:** Education Website Template  
**Version:** 1.1  
**Status:** APPROVED  
**Date:** 2026-01-24

---

## 1. Design Principles

Our design philosophy centers on **Academic Excellence meets Digital Modesty**. The interface inspires trust through stability while engaging users with modern, subtle interactivity.

- **Trustworthy & Academic**: Professional typography and structured layouts convey authority. We avoid "flashy" trends in favor of timeless editorial design.
- **Modern & Clean**: Generous whitespace (negative space) and consistent alignment prevent cognitive overload.
- **Accessible First**: Every component is designed to meet **WCAG 2.1 AA** standards. Accessibility is a constraint that breeds creativity, not a limitation.
- **Highly Themable**: The system relies on semantic CSS variables, allowing institutions to effortlessly swap brand colors and fonts without touching code.

---

## 2. Typography System

We utilize a classic pairing of a readable Sans-Serif for UI/Body text and a distinguished Serif for Headings to strike the "Academic yet Modern" balance.

### Font Families

- **Headings (Serif):** `Merriweather` (Google Font)
  - _Usage:_ H1 - H4, Hero titles, Pull quotes.
  - _Characteristics:_ High x-height, readable at small sizes, authoritative.
  - _Fallbacks:_ Georgia, Cambria, Times New Roman, Serif.
- **Body (Sans-Serif):** `Inter` (Google Font)
  - _Usage:_ Paragraphs, UI elements, Buttons, Navigation, Metadata.
  - _Characteristics:_ Tall x-height, neutral, highly legible numbers.
  - _Fallbacks:_ system-ui, -apple-system, Segoe UI, Roboto, Sans-Serif.

### Type Scale (Mobile / Desktop)

| Level         | Tag         | Size (Mobile)   | Size (Desktop)  | Line Height | Weight | Tracking |
| :------------ | :---------- | :-------------- | :-------------- | :---------- | :----- | :------- |
| **Display**   | `.display`  | 3rem (48px)     | 4.5rem (72px)   | 1.1         | 800    | -0.02em  |
| **H1**        | `h1`        | 2.25rem (36px)  | 3rem (48px)     | 1.2         | 700    | -0.02em  |
| **H2**        | `h2`        | 1.875rem (30px) | 2.25rem (36px)  | 1.3         | 700    | -0.01em  |
| **H3**        | `h3`        | 1.5rem (24px)   | 1.875rem (30px) | 1.4         | 600    | Normal   |
| **H4**        | `h4`        | 1.25rem (20px)  | 1.5rem (24px)   | 1.4         | 600    | Normal   |
| **Body Lg**   | `.text-lg`  | 1.125rem (18px) | 1.125rem (18px) | 1.6         | 400    | Normal   |
| **Body Base** | `p`, `body` | 1rem (16px)     | 1rem (16px)     | 1.6         | 400    | Normal   |
| **Small**     | `small`     | 0.875rem (14px) | 0.875rem (14px) | 1.5         | 500    | Normal   |
| **Tiny**      | `.text-xs`  | 0.75rem (12px)  | 0.75rem (12px)  | 1.5         | 500    | 0.02em   |

---

## 3. Color Palette & Theming

The color system is **semantic**. Colors are named by their _function_, enabling safe theming.

### CSS Variables Strategy

We use Tailwind CSS with CSS variables for dynamic runtime theming.

```css
:root {
  /* Brand Colors - Editable by User */
  --primary: 222.2 47.4% 11.2%; /* Deep Navy */
  --primary-foreground: 210 40% 98%;

  --secondary: 210 40% 96.1%; /* Soft Grey/Blue */
  --secondary-foreground: 222.2 47.4% 11.2%;

  --accent: 210 40% 96.1%;
  --accent-foreground: 222.2 47.4% 11.2%;

  /* Functional Colors */
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;

  --muted: 210 40% 96.1%;
  --muted-foreground: 215.4 16.3% 46.9%;

  --popover: 0 0% 100%;
  --popover-foreground: 222.2 84% 4.9%;

  --card: 0 0% 100%;
  --card-foreground: 222.2 84% 4.9%;

  --border: 214.3 31.8% 91.4%;
  --input: 214.3 31.8% 91.4%;

  /* Semantic Feedback */
  --destructive: 0 84.2% 60.2%;
  --destructive-foreground: 210 40% 98%;

  --success: 142 76% 36%;
  --success-foreground: 355 100% 100%;

  --warning: 38 92% 50%;
  --warning-foreground: 0 0% 10%;

  --radius: 0.5rem;
}

.dark {
  --background: 222.2 84% 4.9%;
  --foreground: 210 40% 98%;

  --primary: 210 40% 98%;
  --primary-foreground: 222.2 47.4% 11.2%;

  --muted: 217.2 32.6% 17.5%;
  --muted-foreground: 215 20.2% 65.1%;

  --card: 222.2 84% 4.9%;
  --card-foreground: 210 40% 98%;

  --border: 217.2 32.6% 17.5%;
  --input: 217.2 32.6% 17.5%;
}
```

### Palette Usage

| Role            | Variable        | Usage                                           |
| :-------------- | :-------------- | :---------------------------------------------- |
| **Primary**     | `--primary`     | Main CTA buttons, active states, key headings.  |
| **Secondary**   | `--secondary`   | Secondary buttons, backgrounds for sections.    |
| **Accent**      | `--accent`      | Interactive elements, hover states, highlights. |
| **Destructive** | `--destructive` | Delete actions, errors, critical warnings.      |
| **Muted**       | `--muted`       | Disabled states, secondary text, skeletons.     |
| **Border**      | `--border`      | Dividers, inputs, card borders.                 |

---

## 4. Component Library Specification

### 4.1 Buttons

- **Primary Button**: Solid background (`bg-primary`), white text. Used for main actions.
  - _Hover_: 90% opacity.
  - _Active_: Scale 0.98.
  - _Focus_: Ring-2 ring-offset-2.
- **Secondary Button**: Ghost or Outline style. Used for alternative actions.
- **Destructive Button**: Red background. Used for dangerous actions.

### 4.2 Cards

- **Container**: `bg-card`, `border`, `rounded-lg`, `shadow-sm` (hover: `shadow-md`, `translate-y-[-2px]`).
- **Image**: Aspect ratio 16:9 (Course) or 1:1 (Faculty).
- **Content**: `p-4` or `p-6`.
- **Footer**: Distinct section for Metadata or Actions.

### 4.3 Navigation

- **Sticky Header**: `h-16`, `border-b`, `backdrop-blur-md` (frosted glass effect).
- **Mega Menu**: Categorized dropdowns with descriptions.
- **Mobile Menu**: Slide-in Sheet (Right side).

### 4.4 Form Inputs

- **Default**: `h-10`, `px-3`, `rounded-md`, `border-input`, `bg-background`.
- **Focus**: `ring-2`, `ring-ring` (primary).
- **Error**: `border-destructive`, `text-destructive` helper.

### 4.5 Micro-interactions & Motion

- **Duration**: Fast (150ms-200ms) for UI feedback, Moderate (300ms) for large transitions.
- **Easing**: `ease-out` for entering, `ease-in` for exiting.
- **Reduced Motion**: Respect `prefers-reduced-motion` by disabling transforms/transitions.

---

## 5. Spacing & Layout

We use the **4px Grid System**. All spacing values should be multiples of 4.

| Token | Size     | Pixels | Usage                          |
| :---- | :------- | :----- | :----------------------------- |
| `0.5` | 0.125rem | 2px    | Micro details                  |
| `1`   | 0.25rem  | 4px    | Tight spacing                  |
| `2`   | 0.5rem   | 8px    | Related elements (icon + text) |
| `4`   | 1rem     | 16px   | Component internal padding     |
| `6`   | 1.5rem   | 24px   | Card padding                   |
| `8`   | 2rem     | 32px   | Section spacing (tight)        |
| `12`  | 3rem     | 48px   | Section spacing (normal)       |
| `16`  | 4rem     | 64px   | Section spacing (loose)        |

---

## 6. Responsiveness & Breakpoints

**Mobile-First** approach.

| Breakpoint      | Prefix | Width  | Typical Device |
| :-------------- | :----- | :----- | :------------- |
| **Small**       | `sm:`  | 640px  | Large Phones   |
| **Medium**      | `md:`  | 768px  | Tablets        |
| **Large**       | `lg:`  | 1024px | Laptops        |
| **Extra Large** | `xl:`  | 1280px | Desktops       |
| **2X Large**    | `2xl:` | 1536px | Large Monitors |

---

## 7. Accessibility (A11y) Guidelines

Compliance Goal: **WCAG 2.1 Level AA**

### 7.1 Color & Contrast

- **Text Contrast**: Minimum **4.5:1** ratio against background.
- **UI Components**: Borders must have **3:1** contrast.
- **Independence**: Color is never the sole conveyor of meaning.

### 7.2 Keyboard Navigation

- **Focus Ring**: Visible focus indicators are mandatory.
- **Skip Links**: "Skip to Content" must be the first tab target.
- **Tab Order**: Logical (Left -> Right, Top -> Bottom).

### 7.3 Screen Readers

- **Images**: `alt` text for informative images; `alt=""` for decorative.
- **Headings**: Strict hierarchy (H1 -> H2 -> H3). No skipping.
- **Labels**: All inputs must have associated labels (visible or `aria-label`).
