# Velite Content Schemas

## Overview

This document defines the content models used in `velite.config.ts`.

## 1. Course Collection (`courses`)

**File**: `velite.config.ts`

**Note**: Ensure `instructorId` corresponds to a valid Author ID during build or via strict typing.

```typescript
schema: s.object({
  id: s.string(), // Unique ID for relations
  title: s.string(),
  slug: s.path(), // Auto-generated from filename or defined
  description: s.string(),
  price: s.number(),
  currency: s.string().default('USD'),
  image: s.string(), // Cover image path
  category: s.string(),
  level: s.enum(['Beginner', 'Intermediate', 'Advanced']),
  instructorId: s.string(), // Foreign key to authors.id
  duration: s.string(),
  published: s.boolean().default(true),
  featured: s.boolean().default(false),
  learningOutcomes: s.array(s.string()).default([]), // "What you'll learn"
  syllabus: s.array(
    s.object({
      title: s.string(),
      description: s.string().optional(),
      duration: s.string().optional(),
      lessons: s
        .array(
          s.object({
            title: s.string(),
            duration: s.string().optional(),
            isFreePreview: s.boolean().default(false),
          })
        )
        .default([]),
    })
  ),
  content: s.mdx(),
});
```

## 2. Faculty Collection (`authors`)

_Reusing existing `authors` collection but treating as Faculty._

```typescript
schema: s.object({
  id: s.string(),
  name: s.string(),
  role: s.string(), // e.g., "Senior React Engineer"
  bio: s.string(),
  image: s.string(),
  socials: s
    .object({
      twitter: s.string().optional(),
      github: s.string().optional(),
      linkedin: s.string().optional(),
      website: s.string().optional(),
    })
    .optional(),
});
```

## 3. Review Collection (`reviews`)

```typescript
reviews: defineCollection({
  name: 'Review',
  pattern: 'reviews/**/*.md',
  schema: s.object({
    author: s.string(),
    role: s.string(),
    avatar: s.image(),
    content: s.markdown(),
    courseId: s.string(),
    rating: s.number().min(1).max(5),
  }),
});
```

## 4. Posts Collection (`posts`)

```typescript
schema: s.object({
  title: s.string(),
  slug: s.path(),
  date: s.isodate(),
  description: s.string().optional(),
  cover: s.image().optional(),
  video: s.file().optional(),
  metadata: s.metadata(),
  published: s.boolean().default(true),
  content: s.mdx(),
});
```
