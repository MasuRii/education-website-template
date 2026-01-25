# Favicon and Logo Standards for Education Websites (2024-2025)

## Overview

A consistent and professional brand identity is crucial for education platforms. This research covers favicon standards, logo design patterns, and asset requirements for the EduPlatform project.

## Favicon Standards & Sizes (2024)

Modern browsers and platforms require a set of icons to ensure the best appearance across all devices.

### 1. Essential Favicon Files

| File Name                    | Size               | Usage                               |
| ---------------------------- | ------------------ | ----------------------------------- |
| `favicon.ico`                | 32x32 (multi-size) | Legacy browser support (fallback)   |
| `favicon-16x16.png`          | 16x16              | Browser tabs, "small" display       |
| `favicon-32x32.png`          | 32x32              | Browser tabs, modern standard       |
| `apple-touch-icon.png`       | 180x180            | iOS home screen, bookmarked sites   |
| `android-chrome-192x192.png` | 192x192            | Android Chrome / PWA splash         |
| `android-chrome-512x512.png` | 512x512            | Android Chrome / PWA splash (large) |

### 2. Web Manifest (`manifest.json`)

A web manifest is required for PWA features and to define icons for Android/Chrome.

```json
{
  "name": "EduPlatform Academy",
  "short_name": "EduPlatform",
  "icons": [
    {
      "src": "/android-chrome-192x192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/android-chrome-512x512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ],
  "theme_color": "#ffffff",
  "background_color": "#ffffff",
  "display": "standalone"
}
```

## Logo Design Best Practices for Education

### 1. Symbolic Themes

Common academic symbols that resonate with users:

- **Graduation Cap (Mortarboard):** Traditional symbol of achievement and completion.
- **Open Book:** Represents knowledge, reading, and self-improvement.
- **Pencil/Pen:** Symbolizes writing, creativity, and active learning.
- **Globe:** Represents global education and connected learning.
- **Shield/Crest:** Evokes a sense of tradition, trust, and established authority.

### 2. Color Palettes

- **Primary:** Navy Blue, Crimson, or Forest Green (Trust, Authority).
- **Secondary:** Gold, Silver, or Slate (Excellence, Stability).
- **Accent:** Vibrant Orange or Teal (Innovation, Modernity).

## Resource Recommendations

### 1. Free SVG Icons & Logos

- **Icons8 / Ouch:** High-quality vector illustrations and 3D icons.
- **Flaticon:** Extensive library of academic and school-themed icons.
- **The Noun Project:** Professional, minimalist SVG icons (requires attribution for free tier).
- **Lucide / Tabler Icons:** For UI-specific iconography.

### 2. Asset Acquisition Strategy

For the demo, we should prioritize:

1. **SVG Logo:** Lightweight, infinitely scalable, and dark-mode friendly.
2. **Web-safe Font:** Ensuring legibility of the "EduPlatform" wordmark.
3. **Transparent Background:** Crucial for header integration.

## Next Steps

1. Select a primary academic symbol (e.g., Graduation Cap).
2. Design/Acquire the SVG logo (`public/logo.svg`).
3. Generate all favicon sizes using an automated tool.
4. Update `app/layout.tsx` with proper `<link>` tags and metadata.
