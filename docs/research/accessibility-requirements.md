# Accessibility Requirements for Education Websites (WCAG 2.1/2.2 AA)

This document outlines the accessibility standards and best practices for the Education Website Template, ensuring compliance with modern requirements (WCAG 2.1/2.2 Level AA).

## 1. General Standards
- **Primary Standard**: WCAG 2.1 Level AA (compliance required for public agencies by 2026).
- **Secondary Standard**: WCAG 2.2 Level AA (introduces new criteria for focus appearance, dragging movements, and target size).

## 2. Screen Reader Optimization
### Semantic Structure
- Use **Landmark Regions**: `<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`.
- Maintain a proper **Heading Hierarchy**: Only one `<h1>` per page; sequential `<h2>` through `<h6>`.
- Use **Lists** (`<ul>`, `<ol>`, `<li>`) for groups of related items (e.g., course features).

### ARIA Implementation
- **ARIA Labels**: Use `aria-label` for buttons or links with icons and no visible text (e.g., mobile menu toggle, social icons).
- **ARIA States**: Use `aria-expanded` for accordions/dropdowns and `aria-current="page"` for active navigation links.
- **Live Regions**: Use `aria-live="polite"` for dynamic updates that don't require immediate attention (e.g., "Progress saved").

### Content Best Practices
- **Alt Text**: Descriptive text for meaningful images; empty `alt=""` for decorative ones.
- **Table Navigation**: Use `<thead>`, `<tbody>`, `<th>` with `scope="col|row"` for tabular data (e.g., grades, course schedules).
- **Language**: Set `<html lang="en">` (or appropriate language) to ensure correct pronunciation.

## 3. Keyboard Navigation
- **Logical Tab Order**: Interactive elements must follow the visual flow of the page.
- **Visible Focus**: Never suppress the default focus ring unless providing a high-visibility alternative.
- **Skip Links**: Provide a "Skip to Content" link at the very top of every page.
- **Focus Management**:
  - **Modals**: Implement a focus trap; return focus to the trigger button upon closing.
  - **Dynamic Content**: Programmatically move focus to new content when it appears (e.g., after clicking "Next Lesson").
- **Drag and Drop**: Provide an accessible alternative, such as a "Move to..." menu or keyboard-driven reordering.

## 4. Course Navigation & Layout
- **Sequential Navigation**: Previous/Next buttons should be clearly labeled and at the top/bottom of lesson content.
- **Expandable Sections**: Use the `<details>` and `<summary>` elements or ARIA-enabled accordions for course modules.
- **Breadcrumbs**: Use `<nav aria-label="Breadcrumb">` with an `<ol>` to provide context within the course hierarchy.

## 5. Assessments & Quizzes
- **Form Labels**: Every input must have a `<label>` or `aria-labelledby` association.
- **Error Handling**: Use `aria-describedby` to link error messages to their respective fields.
- **Instructions**: Provide clear, accessible instructions before the user starts an assessment.
- **Time Limits**: If a quiz is timed, provide a way to request more time or disable the timer (unless essential).

## 6. Visuals & Motion
- **Contrast**: 
  - Text: Minimum 4.5:1 ratio.
  - UI Components (borders, icons): Minimum 3:1 ratio.
- **Text Resizing**: Support resizing up to 200% without loss of functionality.
- **Motion**:
  - Respect `prefers-reduced-motion` media query for all animations.
  - Provide a way to pause, stop, or hide moving/blinking content.

## 7. Accessibility Checklist

| Category | Requirement | Verified |
| :--- | :--- | :---: |
| Structure | Page has a single `<h1>` | [ ] |
| Structure | Heading levels are sequential | [ ] |
| Structure | Landmark regions are correctly implemented | [ ] |
| Navigation | "Skip to Content" link exists and works | [ ] |
| Navigation | Focus indicator is highly visible on all elements | [ ] |
| Navigation | Tab order is logical and intuitive | [ ] |
| Images | All images have appropriate `alt` text | [ ] |
| Forms | All inputs have associated labels | [ ] |
| Forms | Error messages are programmatically linked to inputs | [ ] |
| Interactivity | Modals trap focus and can be closed with `Esc` | [ ] |
| Interactivity | Accordions use `aria-expanded` correctly | [ ] |
| Color | Text contrast meets 4.5:1 minimum | [ ] |
| Color | UI component contrast meets 3:1 minimum | [ ] |
| Motion | Animations respect `prefers-reduced-motion` | [ ] |
| Multimedia | Videos have captions and transcripts | [ ] |
| Multimedia | Audio descriptions provided for visual-heavy video | [ ] |
