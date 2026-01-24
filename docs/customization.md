# Customization Guide

This guide explains how to customize the theme, typography, and content of the Education Website Template.

## Theming

The template uses **Tailwind CSS** and **shadcn/ui** for styling.

### CSS Variables

Global styles and color variables are defined in `src/app/globals.css`. You can modify the HSL values to change the primary, secondary, and accent colors.

```css
:root {
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  --primary: 221.2 83.2% 53.3%;
  /* ... */
}
```

### Dark Mode

Dark mode is supported out of the box using `next-themes`. The colors for dark mode are defined in the `.dark` class in `globals.css`.

## Typography

The template uses `next/font` for optimized font loading.

- **Headings**: `Merriweather` (Serif)
- **Body**: `Inter` (Sans-serif)

To change the fonts, update `src/app/layout.tsx` and `tailwind.config.ts`.

## Content Management (Velite)

Content is managed using [Velite](https://velite.js.org/), which processes MDX and YAML files into type-safe data.

### Adding Courses

1. Add a new `.mdx` file to `content/courses/`.
2. Follow the frontmatter schema defined in `velite.config.ts`.

### Adding Blog Posts

1. Add a new `.mdx` file to `content/blog/`.
2. Update the frontmatter with title, date, and author.

### Adding Faculty Members

1. Add a new `.md` file to `content/authors/`.
2. Include the name, title, bio, and social links.

## Configuration

Global site configuration (name, description, social links) is located in `src/config/site.ts`.

```typescript
export const siteConfig = {
  name: 'Education Website Template',
  description: 'A modern education website template...',
  links: {
    github: 'https://github.com/...',
    twitter: 'https://twitter.com/...',
  },
};
```
