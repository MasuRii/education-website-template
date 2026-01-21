# Course Navigation and Organization Patterns Research

## 1. Curriculum Hierarchy Patterns

A standard hierarchy is essential for organizing complex educational content. Modern platforms (Coursera, Udemy, edX) follow a tiered structure:

*   **Course**: The top-level container (e.g., "Full-Stack Web Development").
*   **Module / Section**: Logical groupings of related topics (e.g., "Introduction to HTML & CSS").
*   **Lesson / Topic**: Individual learning units (e.g., "Understanding the Box Model").
*   **Content Item**: Specific media types within a lesson (Video, Reading, Quiz, Assignment).

### Best Practices:
*   **Granularity**: Lessons should be bite-sized (5-15 minutes) to facilitate micro-learning.
*   **Clear Labeling**: Use descriptive titles that reflect learning objectives.
*   **Numbered Indexing**: Optional but helpful for reference (e.g., "Module 1 > Lesson 1.2").

## 2. Breadcrumb Navigation Patterns

Breadcrumbs provide "wayfinding" and allow users to quickly jump back to parent levels.

### Patterns for Deep Structures:
*   **Hierarchical Breadcrumbs**: `My Courses > [Course Name] > [Module Name] > [Current Lesson]`
*   **Attribute-Based (Filter) Breadcrumbs**: Used in course catalogs (`All Courses > Web Development > React`).
*   **Dynamic Truncation**: On mobile, truncate middle levels (`My Courses > ... > Current Lesson`) or use a "Back to [Parent]" button.

### Implementation Tips:
*   Place breadcrumbs consistently below the main header but above the lesson content.
*   The last item (current page) should be non-clickable and visually distinct.

## 3. Table of Contents (TOC) Implementations

The TOC is the primary navigation tool within a course.

### Key Features:
*   **Collapsible Sections**: Modules should be expandable/collapsible to reduce cognitive load.
*   **Active State Highlighting**: The current lesson must be prominently highlighted.
*   **Persistent vs. On-Demand**: Sidebar TOC is standard for desktop; a modal or slide-over menu is used for mobile.
*   **Search/Filter**: Helpful for long courses to find specific topics.

## 4. Progress Indicators within Navigation

Integrating progress directly into navigation keeps learners motivated.

### Visual Patterns:
*   **Completion Icons**: Checkmarks (solid for complete, outline for incomplete).
*   **Progress Bars**: Horizontal bars per module or a single "overall" bar at the top of the TOC.
*   **Circular Progress**: Often used in course cards or dashboard views to show % completion.
*   **Locked States**: Padlock icons for lessons that require prerequisites.

## 5. Sidebar vs. Top Navigation

### Sidebar Navigation (Preferred for Course Player):
*   **Pros**: Excellent for deep hierarchies (TOC), constant visibility, easy to toggle.
*   **Cons**: Takes up horizontal screen real estate.
*   **Best For**: Lesson-to-lesson navigation, curriculum overview.

### Top Navigation:
*   **Pros**: Familiar global navigation, leaves more space for content.
*   **Cons**: Limited space for deep hierarchies.
*   **Best For**: Global site links (Home, Catalog, Dashboard), Breadcrumbs.

### Hybrid Approach:
*   Global links in a slim Top Nav.
*   Course-specific TOC in a collapsible Sidebar.

## 6. Mobile Optimization

*   **Off-canvas Drawer**: Slide-out TOC menu.
*   **Sticky "Next/Previous" Bar**: Fixed at the bottom of the screen for easy lesson switching.
*   **Horizontal Scroll for Breadcrumbs**: Allows access to the full path without breaking the layout.

---
*Date: 2026-01-22*
*Status: Finalized*
