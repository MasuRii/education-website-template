# UI Component Specifications

## 1. Global Interaction (Demo System)

### `src/components/demo-provider.tsx`

- **State**: `isModalOpen` (boolean).
- **Context**: `DemoContext` { `openDemo`, `closeDemo` }.
- **Usage**: Wraps the entire application in `layout.tsx`.

### `src/components/demo-modal.tsx`

- **UI**: `Dialog` (Radix UI) containing:
  - Title: "This is a Demo"
  - Body: "This feature is disabled in the template preview."
  - Action: "Close" or "View Source".

### `src/components/ui/demo-link.tsx`

- **Props**: `href`, `children`, `demo` (boolean), `className`.
- **Logic**:
  ```tsx
  const { openDemo } = useDemo();
  const handleClick = (e) => {
    if (demo) {
      e.preventDefault();
      openDemo();
    }
  }
  return <Link onClick={handleClick} ... />
  ```

## 2. Unified Search (`CommandMenu`)

**Location**: `src/components/command-menu.tsx`

- **Data Sources**: Directly imports `courses`, `posts`, `authors` from `.velite`.
- **Refinement**:
  - Remove any hardcoded items if they exist.
  - Add `onSelect` handling to navigate to correct routes:
    - Course: `/courses/[slug]`
    - Blog: `/blog/[slug]`
    - Faculty: `/faculty` (or anchor `#id`)
- **Requirements**:
  - **Data Privacy**: MUST filter out items where `published: false` to prevent data leakage.
  - **Architecture**: Logic MUST be decoupled into a pure utility `getFilteredResults` for testing.
  - **Security Constraint**: Filtering of `published: false` items MUST occur at the data access layer (Server Component or Build Step) before data is passed to the client. Do NOT rely on client-side filtering alone, as this exposes draft data in the network payload.

## 3. Course Detail Components

**Location**: `src/app/courses/[slug]/page.tsx`

### Architecture & Hierarchy

- **`Page.tsx` (Server Component)**:
  - Fetches Course data.
  - Fetches Instructor data using `course.instructorId`.
  - Passes `author` object to `InstructorCard`.
  - Wraps content in `CourseLayout`.

- **`CourseLayout`**:
  - **Requirement**: Implement with sticky sidebar for desktop and bottom bar for mobile actions.

### Main Content

- **`CourseOverview`**: Renders MDX content.
- **`CourseOutcomes`**: List of `learningOutcomes`.
- **`CourseSyllabus`**: Accordion component mapping `course.syllabus`.

### Sidebar

- **`PricingCard`**: Price, "30-Day Guarantee", "Lifetime Access".
- **`InstructorCard`**: Receives `author` object. Displays small bio + avatar.

## 4. Creator Credit

**Location**: `src/components/site-footer.tsx`

- **Strategy**: Add a discreet "Designed by [Creator]" in the footer bottom section, next to the copyright.
