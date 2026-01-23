# Data Model & Schema Design

**Status:** Draft
**Principles:** Database Schema Designer (3NF where applicable, adapted for JSON/Mock)
**Validation:** Zod Schemas

## 1. Entities

### User (`User`)

Represents a student or instructor.

```typescript
interface User {
  id: string; // UUID
  email: string;
  name: string;
  role: 'student' | 'instructor' | 'admin';
  avatarUrl?: string; // Verified external URL
  bio?: string; // Markdown supported
  createdAt: string; // ISO 8601
}
```

### Course (`Course`)

The core product.

```typescript
interface Course {
  id: string; // UUID
  title: string;
  slug: string; // URL friendly, unique
  description: string; // Short summary
  richDescription: string; // Markdown/HTML full description
  thumbnailUrl: string; // Verified external URL
  instructorId: string; // FK -> User.id
  price: number; // 0 for free
  level: 'beginner' | 'intermediate' | 'advanced';
  category: string; // e.g., "Development", "Design"
  tags: string[];
  status: 'draft' | 'published' | 'archived';
  createdAt: string;
  updatedAt: string;
  // Denormalized aggregates for performance
  rating: number; // 0-5
  totalReviews: number;
  totalStudents: number;
  totalDuration: number; // minutes
}
```

### Module (`Module`)

A section of a course (e.g., "Chapter 1").

```typescript
interface Module {
  id: string; // UUID
  courseId: string; // FK -> Course.id
  title: string;
  order: number; // 1-based index
}
```

### Lesson (`Lesson`)

A specific learning unit.

```typescript
interface Lesson {
  id: string; // UUID
  moduleId: string; // FK -> Module.id
  title: string;
  type: 'video' | 'text' | 'quiz';
  contentUrl?: string; // Video URL or standard content
  textContent?: string; // Markdown
  duration: number; // minutes
  isFreePreview: boolean; // Allow guest access
  order: number;
}
```

### Enrollment (`Enrollment`)

Connects a User to a Course.

```typescript
interface Enrollment {
  id: string; // UUID
  userId: string; // FK -> User.id
  courseId: string; // FK -> Course.id
  enrolledAt: string;
  status: 'active' | 'completed' | 'refunded';
  progress: number; // 0-100 percentage
  completedLessonIds: string[]; // Array of Lesson IDs
}
```

### Review (`Review`)

```typescript
interface Review {
  id: string;
  courseId: string;
  userId: string;
  rating: number; // 1-5
  comment: string;
  createdAt: string;
}
```

## 2. Relationships (Mock DB)

Since we are using a JSON file/Mock DB initially, we will simulate relational integrity:

- **Cascading Deletes:** Not strictly enforced in JSON but handled by API logic.
- **Foreign Keys:** `instructorId`, `courseId`, `userId` must exist.
- **Indexes:** We will create "lookup maps" in memory for fast access (e.g., `coursesBySlug`).

## 3. Zod Validation

All API inputs and Mock Data loading will be validated against strict Zod schemas to ensure type safety at runtime.
