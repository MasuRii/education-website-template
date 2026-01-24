# Visual Content Strategy (Images)

## Recommended Sources

Reliable sources for royalty-free, commercial-use educational imagery.

| Source           | Best For                                           | Status/Notes                                                                                                       |
| :--------------- | :------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------- |
| **Unsplash**     | High-quality, artistic campus & student life shots | **Active**. Use specific collections (see below). `source.unsplash.com` is **DEPRECATED**. Use direct URLs or API. |
| **Pexels**       | Diverse student groups, classroom action shots     | **Active**. Excellent for "modern university" vibes.                                                               |
| **Lorem Picsum** | Technical placeholders                             | **Active**. Use `https://picsum.photos/id/[ID]/800/600` for specific consistent images.                            |

## Curated Collections (Verified)

Use these specific collections to maintain visual consistency.

### A. University Campus & Architecture

- **Theme**: Modern buildings, libraries, green spaces.
- **Unsplash Collection**: `https://unsplash.com/collections/3348849/university-campus`
- **Keywords**: _campus, university building, library, quad, lecture hall_

### B. Students & Diversity

- **Theme**: Diverse groups studying, collaborating, walking.
- **Unsplash Collection**: `https://unsplash.com/collections/8960897/diverse-students`
- **Keywords**: _students studying, group project, diverse classmates, laptop study_

### C. Classrooms & Labs

- **Theme**: Active learning, science labs, lecture environments.
- **Pexels Search**: `https://www.pexels.com/search/university%20classroom/`
- **Keywords**: _auditorium, science lab, computer lab, professor teaching_

## Image Verification Protocol

To ensure the site looks professional and remains performant, all images must pass a 3-step verification protocol.

### 1. Integrity Check (Non-Corrupted)

Use the `file` command to verify the image header and content match the extension.

```bash
# Example for a directory of images
find public/images -type f -exec file {} \; | grep -iE "image|data"
```

### 2. Uniqueness Check (No Duplicates)

Generate SHA-256 hashes for all image assets to ensure no two files are identical, even if they have different names.

```bash
# Generate and compare hashes
find public/images -type f -exec sha256sum {} + | sort | uniq -w 64 -d
```

_Note: If the output is non-empty, duplicates exist and must be resolved._

### 3. Visual Standard Check

All images must:

- Be at least 1920px wide for heros, 800px for cards.
- Have a consistent aspect ratio (16:9 for banners, 1:1 for headshots).
- Undergo WebP/AVIF conversion for production optimization.
