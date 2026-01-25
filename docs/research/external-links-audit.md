# External Links Audit

This document lists all external links found in the EduPlatform codebase that may require handling via the DemoModal.

## Summary of External Links

| File Path                                                    | Line | URL                                        | Description              |
| ------------------------------------------------------------ | ---- | ------------------------------------------ | ------------------------ |
| `src/config/site.ts`                                         | 5    | `https://eduplatform.example.com`          | Site URL                 |
| `src/config/site.ts`                                         | 6    | `https://eduplatform.example.com/og.jpg`   | OG Image URL             |
| `src/config/site.ts`                                         | 30   | `https://twitter.com/eduplatform`          | Twitter Link             |
| `src/config/site.ts`                                         | 31   | `https://github.com/eduplatform/template`  | GitHub Link              |
| `src/components/integration-examples/SocialLinksExample.tsx` | 10   | `https://twitter.com/eduplatform`          | Twitter Link Example     |
| `src/components/integration-examples/SocialLinksExample.tsx` | 13   | `https://github.com/eduplatform`           | GitHub Link Example      |
| `src/components/integration-examples/SocialLinksExample.tsx` | 16   | `https://linkedin.com/company/eduplatform` | LinkedIn Link Example    |
| `src/components/site-footer.tsx`                             | 50   | `https://github.com/MasuRii`               | Author GitHub Link       |
| `src/components/faculty-card.tsx`                            | 15   | `https://twitter.com/${value}`             | Dynamic Twitter Pattern  |
| `src/components/faculty-card.tsx`                            | 17   | `https://github.com/${value}`              | Dynamic GitHub Pattern   |
| `src/components/faculty-card.tsx`                            | 19   | `https://linkedin.com/in/${value}`         | Dynamic LinkedIn Pattern |
| `content/authors/dr-michael-ross.md`                         | 8    | `https://michaelross-art.edu`              | Faculty Website          |
| `content/authors/emily-carter.md`                            | 8    | `https://emilycarter.design`               | Faculty Website          |

## Patterns Identified

- **Social Media:** Twitter, GitHub, LinkedIn
- **APIs/Assets:** `api.dicebear.com`, `images.unsplash.com`, `images.pexels.com` (These should be excluded from modal interception as they are internal resources for the site's function).
- **External Personal Sites:** Faculty member websites.

## Verification Status

- All links are either valid placeholders (example.com) or active social media links (twitter.com, github.com).
- API and Asset URLs are functional.
