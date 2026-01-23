# Technical Architecture & Stack Decisions

**Project:** Education Website Template
**Date:** 2026-01-24
**Status:** APPROVED
**Author:** Architect Mode

## 1. Executive Summary

This architecture document defines the technical foundation for the **Education Website Template**. The primary design goal is **Adoptability**: ensuring the template is easy for developers to customize while maintaining high performance, SEO, and accessibility standards out of the box.

The architecture follows a **Hybrid Static/Dynamic** model. Core content (marketing pages, blogs) is statically generated for performance, while interactive elements (search, course filtering) utilize client-side hydration.

## 2. Technology Stack Selection

### 2.1 Core Framework: Next.js (App Router)

**Decision:** Next.js 14+ with App Router.
**Rationale:**

- **Hybrid Rendering:** Supports both Static Site Generation (SSG) for marketing pages/blogs (crucial for SEO) and Server Side Rendering (SSR) for dynamic course listings.
- **React Server Components (RSC):** Reduces client-side JavaScript bundle size, improving Core Web Vitals (LCP/TBT).
- **Ecosystem:** Massive plugin ecosystem, excellent image optimization (`next/image`), and font handling (`next/font`) built-in.

#### Trade-off Analysis: Next.js vs Astro

| Feature              | Next.js (Selected)                                                                             | Astro (Alternative)               |
| :------------------- | :--------------------------------------------------------------------------------------------- | :-------------------------------- |
| **Primary Use Case** | Web Apps & Complex Sites                                                                       | Content-Focused Static Sites      |
| **State Management** | Native React Context/Hooks                                                                     | Islands Architecture (Opt-in)     |
| **Ecosystem**        | Massive (Auth, Payments, SAAS)                                                                 | Growing, focused on content       |
| **Template Fit**     | Better for templates that might evolve into LMS/Apps                                           | Best for pure brochure/blog sites |
| **Decision**         | **Next.js** chosen to allow users to scale from a simple site to a full LMS without rewriting. |                                   |

### 2.2 Styling: Tailwind CSS + Shadcn/UI

**Decision:** Tailwind CSS with Shadcn/UI (Radix Primitives).
**Rationale:**

- **Customizability:** Utility-first approach allows rapid theming via `tailwind.config.ts`.
- **Ownership:** Shadcn/UI provides component code ownership (copy-paste), preventing vendor lock-in to a component library package.
- **Accessibility:** Built on Radix UI primitives, ensuring WCAG 2.1 compliance for interactive elements (Dropdowns, Dialogs).

### 2.3 Language: TypeScript

**Decision:** TypeScript (Strict Mode).
**Rationale:**

- **Safety:** Provides type safety for the `config` object and data models.
- **DX:** Improved autocomplete and self-documentation for developers adopting the template.

### 2.4 Data Layer: Repository Pattern (Adapter)

**Decision:** Repository Pattern to abstract data sources.
**Rationale:**

- **Decoupling:** The UI never knows where data comes from (MDX, Contentful, Strapi).
- **Flexibility:** Default implementation uses **Contentlayer** (or similar MDX loader). Users can switch to a Headless CMS by writing a new Adapter.

## 3. High-Level Architecture Diagram

```mermaid
graph TD
    subgraph "Client Layer"
        Browser[User Browser]
    end

    subgraph "Application Layer (Next.js)"
        Router[App Router]
        Layouts[Global Layouts]

        subgraph "Features"
            Mkt[Marketing Pages]
            Course[Course Catalog]
            Blog[Blog Engine]
        end

        Config[Theme/Site Config]
    end

    subgraph "Data Layer (Server)"
        Repo[Repository Interface]
        AdapterMDX[MDX Adapter (Default)]
        AdapterCMS[CMS Adapter (Optional)]

        MDXFile[Local MDX Files]
        API[(Headless CMS API)]
    end

    Browser --> Router
    Router --> Layouts
    Layouts --> Mkt & Course & Blog

    Mkt & Course & Blog --> Repo
    Repo -->|Implements| AdapterMDX
    Repo -.->|Implements| AdapterCMS

    AdapterMDX --> MDXFile
    AdapterCMS --> API

    Layouts --> Config
```

## 4. Project Structure

We adopt a **Feature-based** structure within `src/app` and **Colocation** for components.

```text
/
├── content/                # MDX Content Source
│   ├── courses/
│   ├── blog/
│   └── authors/
├── public/                 # Static Assets
├── src/
│   ├── app/                # Next.js App Router
│   │   ├── (marketing)/    # Marketing Route Group (Home, About)
│   │   ├── (shop)/         # Course Catalog Route Group
│   │   ├── layout.tsx      # Root Layout
│   │   └── globals.css     # Global Styles
│   ├── components/
│   │   ├── ui/             # Atomic UI (Buttons, Inputs - from Shadcn)
│   │   ├── blocks/         # Molecules (Hero, Features, Newsletter)
│   │   └── features/       # Organisms (CourseCard, FacultyGrid)
│   ├── lib/
│   │   ├── api/            # Repository Interfaces & Adapters
│   │   └── utils.ts        # Helpers
│   ├── config/             # Site Configuration
│   │   └── site.ts         # Main Config File
│   └── types/              # TypeScript Definitions
├── tailwind.config.ts      # Theme Tokens
└── next.config.mjs         # Framework Config
```

## 5. Component Architecture

We use a modified **Atomic Design**:

1.  **UI (Atoms):** Low-level, dumb components. (e.g., `src/components/ui/button.tsx`)
2.  **Blocks (Molecules):** Reusable sections. (e.g., `src/components/blocks/hero-section.tsx`)
3.  **Features (Organisms):** Business-logic aware. (e.g., `src/components/features/course-grid.tsx`)

## 6. Data Layer Design (The "Adapter")

To ensure the template works with _any_ data source, we define strict interfaces.

### 6.1 Core Interfaces

```typescript
// src/types/index.ts

export interface Course {
  id: string;
  slug: string;
  title: string;
  description: string;
  price: number;
  image: string;
  instructorId: string;
  modules: Module[];
}

export interface CourseRepository {
  getAllCourses(): Promise<Course[]>;
  getCourseBySlug(slug: string): Promise<Course | null>;
  searchCourses(query: string): Promise<Course[]>;
}
```

### 6.2 The Default Implementation (MDX)

```typescript
// src/lib/api/courses-mdx.ts
import { allCourses } from 'contentlayer/generated';
import { Course, CourseRepository } from '@/types';

export const courseService: CourseRepository = {
  async getAllCourses() {
    return allCourses.map(mapMDXToCourse);
  },

  async getCourseBySlug(slug) {
    const post = allCourses.find((p) => p.slug === slug);
    return post ? mapMDXToCourse(post) : null;
  },

  async searchCourses(query) {
    // Basic in-memory search for MDX
    return allCourses
      .filter((c) => c.title.toLowerCase().includes(query.toLowerCase()))
      .map(mapMDXToCourse);
  },
};
```

## 7. Configuration Design (`site.config.ts`)

The `site.config.ts` file acts as the "Control Panel" for the template. It is fully typed.

### 7.1 Type Definition

```typescript
// src/types/config.ts

export interface SiteConfig {
  name: string;
  description: string;
  url: string;
  ogImage: string;
  links: {
    twitter: string;
    github: string;
  };
  mainNav: NavItem[];
  features: {
    blog: boolean;
    studentLogin: boolean;
    newsletter: boolean;
  };
  branding: {
    themeColor: 'slate' | 'blue' | 'violet' | 'orange'; // Maps to Tailwind colors
    radius: number;
  };
}
```

### 7.2 User Configuration

```typescript
// src/config/site.ts
import { SiteConfig } from '@/types/config';

export const siteConfig: SiteConfig = {
  name: 'EduTemplate University',
  description: 'An open-source education platform.',
  url: 'https://edu-template.com',
  ogImage: 'https://edu-template.com/og.jpg',
  links: {
    twitter: 'https://twitter.com/shadcn',
    github: 'https://github.com/shadcn-ui/ui',
  },
  mainNav: [
    { title: 'Courses', href: '/courses' },
    { title: 'About', href: '/about' },
  ],
  features: {
    blog: true,
    studentLogin: false, // Feature flag to hide login
    newsletter: true,
  },
  branding: {
    themeColor: 'blue',
    radius: 0.5,
  },
};
```

## 8. State Management

1.  **Server State:** Handled by Next.js Server Components (fetching courses/posts).
2.  **URL State:** Filtering/Pagination uses URL Search Params (e.g., `?category=design`).
3.  **Client UI:** `useState` for local interaction (modals, forms).
4.  **Global Client State:** **Zustand** (Optional) for "Cart" or "Enrollment Flow" if needed.
