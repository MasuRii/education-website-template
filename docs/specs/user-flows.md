# User Flows

## 1. Course Detail Page Flow

**Location**: `src/app/courses/[slug]/page.tsx`

1.  **Hero Section Interaction**:
    - User views Breadcrumbs, Title, Description, Badges.
    - User clicks "Enroll Now" -> Triggers `DemoModal`.

2.  **Content Consumption**:
    - User reads `CourseOverview`.
    - User expands `CourseSyllabus` accordion items.
    - User reviews `CourseOutcomes`.

3.  **Sidebar Interaction**:
    - User views `PricingCard`.
    - User views `InstructorCard` and potentially clicks to see more about the faculty.

## 2. Search Navigation Flow

1.  **Initiation**: User opens `CommandMenu` (Cmd+K or search icon).
2.  **Input**: User types query.
3.  **Selection**:
    - Select Course -> Navigates to `/courses/[slug]`.
    - Select Blog Post -> Navigates to `/blog/[slug]`.
    - Select Faculty -> Navigates to `/faculty` or specific faculty page.

## 3. Demo Interception Flow

1.  **Trigger**: User clicks a feature marked as "Demo" (e.g., Login, Checkout).
2.  **Interception**: `DemoLink` component catches the event.
3.  **Feedback**: `DemoModal` opens explaining the template nature.
4.  **Resolution**: User closes modal or clicks "View Source".
