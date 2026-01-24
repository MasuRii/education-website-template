# Education Website Template - Implementation Plan

> **Document Version:** 1.0  
> **Created:** January 25, 2026  
> **Status:** Draft - Ready for Implementation

---

## 1. Executive Summary

This implementation plan synthesizes research findings from four comprehensive studies to create a production-ready education website template using Next.js 14, TypeScript, Tailwind CSS, and Shadcn UI. The template will serve as a showcase for educational institution web presence, demonstrating modern design patterns, accessible user experiences, and professional component architecture.

### 1.1 Primary Goals and Objectives

| Goal                    | Description                                                                    | Success Metric                               |
| ----------------------- | ------------------------------------------------------------------------------ | -------------------------------------------- |
| **Visual Excellence**   | Implement modern imagery and asset strategy following 2024-2025 best practices | WCAG 2.1 AA compliance, Core Web Vitals pass |
| **User Experience**     | Create intuitive demo modal system for non-functional links                    | User understanding of demo nature >90%       |
| **Contact Excellence**  | Design comprehensive contact page with multi-channel support                   | Form completion rate >60%                    |
| **Authentication Flow** | Implement professional authentication UI with role-based demo capabilities     | Smooth transitions, realistic mock behavior  |

### 1.2 Expected Outcomes

Upon completion, this template will provide:

- ✅ **Complete Asset Library**: Responsive hero images, course thumbnails, profile photos, and icon system with proper WebP optimization
- ✅ **Demo Modal Infrastructure**: Accessible modal intercept system for placeholder links with customizable content
- ✅ **Professional Contact Page**: Multi-channel contact system with department routing, office hours display, and emergency contacts
- ✅ **Authentication UI**: Full login/signup flow with social login buttons, password reset simulation, and role-based profile views
- ✅ **State Management**: Mock authentication service with localStorage persistence for realistic demo experience

---

## 2. Phase-Based Implementation Roadmap

### 2.1 Phase Overview

```
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                                                                                     │
│  PHASE 1: FOUNDATION                    PHASE 2: DEMO SYSTEM                       │
│  ══════════════════                     ════════════════════════                   │
│  • Asset structure setup                • Modal component architecture             │
│  • Image optimization pipeline          • Link interception strategy               │
│  • Icon system implementation           • Content management system                │
│  • Color & typography system            • Accessibility compliance                 │
│                                                                                       │
│  Duration: Medium                       Duration: Medium                           │
│  Dependencies: None                     Dependencies: Phase 1                      │
│                                                                                     │
├─────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                     │
│  PHASE 4: AUTHENTICATION                PHASE 3: CONTACT PAGE                      │
│  ═══════════════════════                ══════════════════════                     │
│  • Auth service architecture            • Contact form with routing                │
│  • Login/signup pages                   • Department-specific contacts             │
│  • User profile components              • Office hours & map integration           │
│  • Route protection & state             • FAQ accordion section                    │
│  • Mock data & persistence              • Emergency contact section                │
│                                                                                       │
│  Duration: High                         Duration: Medium                           │
│  Dependencies: Phase 1, 2               Dependencies: Phase 1                      │
│                                                                                     │
└─────────────────────────────────────────────────────────────────────────────────────┘
```

### 2.2 Phase 1: Foundation (Images & Assets Strategy)

**Phase Objectives:**

- Establish asset directory structure following research specifications
- Implement responsive image delivery with WebP optimization
- Create color psychology-based design system for education
- Build comprehensive icon system for education platforms

**Dependencies:** None (Foundation phase)

**Specific Deliverables:**

| Deliverable                    | File Location                   | Effort |
| ------------------------------ | ------------------------------- | ------ |
| Asset directory structure      | `src/assets/`                   | Low    |
| Image component with srcset    | `src/components/ui/Image.tsx`   | Medium |
| Color tokens (blue/green)      | `tailwind.config.ts`            | Low    |
| Icon library (Lucide + custom) | `src/components/ui/Icons.tsx`   | Medium |
| Placeholder image service      | `src/lib/placeholder-images.ts` | Low    |
| Image optimization utilities   | `src/lib/image-optimizer.ts`    | Medium |

**Success Criteria:**

- [ ] All images implement lazy loading with appropriate thresholds
- [ ] Hero images use `loading="eager"` with explicit dimensions
- [ ] WebP format is default for all photographic content
- [ ] Color contrast meets WCAG 2.1 AA (4.5:1)
- [ ] Alt text is required on all image components

### 2.3 Phase 2: Demo Modal System

**Phase Objectives:**

- Create accessible modal component following Shadcn patterns
- Implement link interception for placeholder links
- Support multiple content types (social, navigation, forms)
- Ensure keyboard navigation and screen reader compatibility

**Dependencies:** Phase 1 (uses icon system)

**Specific Deliverables:**

| Deliverable             | File Location                             | Effort |
| ----------------------- | ----------------------------------------- | ------ |
| DemoModal component     | `src/components/DemoModal.tsx`            | Medium |
| Modal provider/context  | `src/context/ModalContext.tsx`            | Medium |
| Link interceptor hook   | `src/hooks/useDemoModal.ts`               | Low    |
| Content configurations  | `src/config/demo-modal-content.ts`        | Low    |
| Accessibility utilities | `src/lib/a11y-modal-utils.ts`             | Low    |
| Integration examples    | `src/components/integration-examples.tsx` | Medium |

**Success Criteria:**

- [ ] Modal appears within 100ms of trigger activation
- [ ] Focus is trapped within modal while open
- [ ] Escape key closes modal and returns focus
- [ ] Screen readers announce modal presence
- [ ] Reduced motion preference is respected

### 2.4 Phase 3: Contact Page Creation

**Phase Objectives:**

- Design comprehensive contact page with all required sections
- Implement department-specific routing for inquiries
- Create accessible form with inline validation
- Display office hours with timezone awareness
- Include emergency contact section

**Dependencies:** Phase 1, Phase 2 (uses modal for form feedback)

**Specific Deliverables:**

| Deliverable             | File Location                         | Effort |
| ----------------------- | ------------------------------------- | ------ |
| Contact page layout     | `src/app/contact/page.tsx`            | Medium |
| Contact form component  | `src/components/ContactForm.tsx`      | Medium |
| Department selector     | `src/components/DepartmentSelect.tsx` | Low    |
| Office hours component  | `src/components/OfficeHours.tsx`      | Low    |
| Contact cards component | `src/components/ContactCards.tsx`     | Low    |
| Emergency section       | `src/components/EmergencyContact.tsx` | Low    |
| FAQ accordion           | `src/components/FAQAccordion.tsx`     | Low    |

**Success Criteria:**

- [ ] Form fields show validation on blur (not on type)
- [ ] Department selector has proper ARIA attributes
- [ ] Emergency section is visually distinct
- [ ] Office hours format is consistent
- [ ] Mobile layout uses single-column design

### 2.5 Phase 4: Authentication Flows

**Phase Objectives:**

- Build mock authentication service with realistic behavior
- Create login and signup pages with social login buttons
- Implement user profile pages for student/instructor roles
- Add route protection and redirect handling
- Demonstrate password reset flow (UI only)

**Dependencies:** Phase 1, Phase 2 (may use modals for errors)

**Specific Deliverables:**

| Deliverable           | File Location                            | Effort |
| --------------------- | ---------------------------------------- | ------ |
| Mock auth service     | `src/lib/auth-service.ts`                | Medium |
| Auth context provider | `src/context/AuthContext.tsx`            | Medium |
| Login page            | `src/app/login/page.tsx`                 | Medium |
| Signup page           | `src/app/signup/page.tsx`                | Medium |
| Profile page          | `src/app/profile/page.tsx`               | High   |
| Route guards          | `src/components/auth/ProtectedRoute.tsx` | Medium |
| Social login buttons  | `src/components/auth/SocialButtons.tsx`  | Low    |
| Password reset UI     | `src/app/reset-password/page.tsx`        | Low    |

**Success Criteria:**

- [ ] Login simulation completes in 800ms with loading state
- [ ] Session persists across page refreshes
- [ ] User can switch between student/instructor roles
- [ ] Protected routes redirect to login
- [ ] Profile shows role-appropriate content

---

## 3. Detailed Task Breakdown

### 3.1 Images & Assets

#### 3.1.1 Placeholder Image Strategy

**Approach:** Use Lorem Picsum for development, transition to Placehold.co for branded placeholders

```typescript
// src/lib/placeholder-images.ts
export const placeholderImages = {
  hero: {
    desktop: 'https://picsum.photos/1920/1080?grayscale',
    mobile: 'https://picsum.photos/800/1200?grayscale',
    alt: 'Hero image placeholder - educational campus',
  },
  courseThumbnail: {
    standard: 'https://picsum.photos/1600/900',
    alt: 'Course thumbnail placeholder',
  },
  profilePhoto: {
    standard: 'https://api.dicebear.com/7.x/avataaars/svg?seed=User',
    alt: 'User profile photo placeholder',
  },
  team: {
    standard: 'https://picsum.photos/400/400',
    alt: 'Team member photo placeholder',
  },
};
```

#### 3.1.2 Image Source Recommendations

| Source       | Type         | Use Case                | License                 |
| ------------ | ------------ | ----------------------- | ----------------------- |
| Unsplash     | Stock Photos | Hero images, lifestyle  | Free (Unsplash License) |
| Pexels       | Stock Photos | Course thumbnails       | Free (CC0)              |
| Pixabay      | Mixed        | Illustrations, icons    | Free (CC0)              |
| Lorem Picsum | Placeholders | Development, wireframes | Free                    |
| Placehold.co | Placeholders | Branded placeholders    | Free                    |
| DiceBear     | Avatars      | Profile photos          | Free (MIT)              |

#### 3.1.3 File Structure for Assets

```
src/
├── assets/
│   ├── images/
│   │   ├── hero/
│   │   │   ├── hero-1920.webp
│   │   │   ├── hero-1200.webp
│   │   │   ├── hero-800.webp
│   │   │   └── hero-400.webp
│   │   ├── courses/
│   │   │   ├── course-1.webp
│   │   │   └── ...
│   │   ├── profiles/
│   │   │   ├── faculty/
│   │   │   └── students/
│   │   └── social/
│   │       ├── og-image.webp (1200x630)
│   │       └── favicon.ico
│   ├── icons/
│   │   ├── education-icons.svg
│   │   ├── social-icons.svg
│   │   └── ui-icons.svg
│   └── fonts/
│       ├── inter-var.woff2
│       └── merriweather-var.woff2
```

#### 3.1.4 Implementation Checklist

- [ ] Create asset directory structure
- [ ] Configure Next.js image optimization domain
- [ ] Implement responsive Image component wrapper
- [ ] Set up WebP conversion pipeline (build script)
- [ ] Generate srcset attributes for all hero images
- [ ] Add explicit width/height to prevent CLS
- [ ] Implement lazy loading for below-fold images
- [ ] Add placeholder component for loading states
- [ ] Configure favicon and social sharing images
- [ ] Set up accessibility labels for all images

#### 3.1.5 Tools and Libraries Needed

| Tool/Library   | Purpose                  | Installation              |
| -------------- | ------------------------ | ------------------------- |
| Sharp          | Node.js image processing | `npm install sharp`       |
| @next/image    | Next.js optimized images | Built-in                  |
| imagemin (CLI) | Build-time optimization  | `npm install -D imagemin` |
| SVGO           | SVG optimization         | `npm install -D svgo`     |

### 3.2 Demo Modals

#### 3.2.1 Modal Component Specifications

**Base Modal (Shadcn-inspired):**

```tsx
// src/components/ui/Modal.tsx
interface ModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
  title?: string;
  description?: string;
}

// Features required:
// - Portal rendering
// - Focus trap
// - Escape key handler
// - Click outside handler
// - ARIA attributes
// - Animation support
// - Reduced motion support
```

**Demo Modal Specific Features:**

```tsx
// src/components/DemoModal.tsx
interface DemoModalProps {
  triggerType: 'social' | 'navigation' | 'form' | 'feature';
  customContent?: DemoModalContent;
}
```

#### 3.2.2 Link Interception Strategy

```tsx
// src/hooks/useDemoModal.ts
export function useDemoModal() {
  const showModal = useModalStore((state) => state.showModal);

  const interceptLink = (event: MouseEvent, type: LinkType) => {
    event.preventDefault();
    const content = getDemoContent(type);
    showModal(content);
  };

  return { interceptLink };
}

// Usage:
// <a href="#" data-demo-trigger data-type="social" />
```

#### 3.2.3 Accessibility Requirements

| Requirement         | Implementation                      |
| ------------------- | ----------------------------------- |
| Keyboard focus trap | Focus stays within modal            |
| Focus return        | Return to trigger on close          |
| ARIA live regions   | Announce modal state changes        |
| Screen readers      | Proper role="dialog" and aria-modal |
| Reduced motion      | CSS media query preference          |

#### 3.2.4 Content Guidelines

**Social Media Links:**

```
"This is a demo template. Social media links are shown for design
purposes and would link to your institution's actual profiles."
Options: "Explore Template" | "View Documentation"
```

**Navigation Items:**

```
"This page is part of the demo showcase. In a production environment,
this would navigate to a fully implemented section."
Options: "See All Demo Pages" | "View Documentation"
```

**Forms:**

```
"This contact form demonstrates the UI for form submissions.
The demo simulates submission without sending data."
Options: "Try the Form" | "View Form Documentation"
```

### 3.3 Contact Page

#### 3.3.1 Page Structure and Sections

```
src/app/contact/page.tsx
├── Hero Section
│   └── Page title, description
├── Quick Contact Cards
│   ├── Phone card (click-to-call)
│   ├── Email card (mailto link)
│   └── Live chat button
├── Contact Form
│   ├── Department selector (required)
│   ├── Name fields
│   ├── Email field
│   ├── Phone (optional)
│   ├── Message textarea
│   └── Submit button
├── Office Hours Section
│   └── Timezone-aware hours display
├── Emergency Contact Section
│   ├── Crisis line
│   ├── Campus emergency
│   └── After-hours support
└── FAQ Accordion
    └── Common questions with answers
```

#### 3.3.2 Form Field Specifications

| Field      | Type     | Required | Validation               | Notes                     |
| ---------- | -------- | -------- | ------------------------ | ------------------------- |
| Department | Select   | Yes      | Must select valid option | Route to appropriate team |
| First Name | Text     | Yes      | Min 2 chars              |                           |
| Last Name  | Text     | Yes      | Min 2 chars              |                           |
| Email      | Email    | Yes      | Email format             |                           |
| Phone      | Tel      | No       | Optional format          | For callback requests     |
| Message    | Textarea | Yes      | Min 20 chars             |                           |
| Urgency    | Select   | No       | Default: Normal          | For routing               |

#### 3.3.3 Contact Information Hierarchy

1. **Emergency Contacts** (Top, distinct visual treatment)
2. **Quick Contact Cards** (Phone, Email, Chat)
3. **Contact Form** (Primary engagement method)
4. **Department Directory** (Staff contacts by team)
5. **Office Hours & Location**
6. **FAQ Section** (Self-service options)

#### 3.3.4 Educational Platform Specifics

**Department Routing Categories:**

```typescript
const DEPARTMENTS = {
  admissions: {
    label: 'Admissions',
    subcategories: ['Undergraduate', 'Graduate', 'International', 'Transfer'],
  },
  academicAdvising: {
    label: 'Academic Advising',
    subcategories: ['Schedule Appointment', 'Degree Requirements', 'Tutoring'],
  },
  financialAid: {
    label: 'Financial Aid',
    subcategories: ['Scholarships', 'Loans', 'Work Study', 'FAFSA'],
  },
  studentServices: {
    label: 'Student Services',
    subcategories: ['Housing', 'Career Services', 'Disability', 'Counseling'],
  },
  itHelpDesk: {
    label: 'IT Help Desk',
    subcategories: ['Account Issues', 'Technical Support', 'Software Access'],
  },
  general: {
    label: 'General Inquiries',
    subcategories: [],
  },
};
```

### 3.4 Authentication

#### 3.4.1 Login/Signup Page Designs

**Login Page Layout:**

```
┌─────────────────────────────────────┐
│ Logo                                │
│                                     │
│ ┌─────────────────────────────────┐ │
│ │ Sign In                         │ │
│ │                                 │ │
│ │ ┌─────────────────────────────┐ │ │
│ │ │ Email                       │ │ │
│ │ └─────────────────────────────┘ │ │
│ │                                 │ │
│ │ ┌─────────────────────────────┐ │ │
│ │ │ Password                    │ │ │
│ │ └─────────────────────────────┘ │ │
│ │                                 │ │
│ │ [Sign In]                       │ │
│ │ [Forgot password?]              │ │
│ │                                 │ │
│ │ ───────────── OR ─────────────  │ │
│ │                                 │ │
│ │ [Sign in with Google]           │ │
│ │ [Sign in with Apple]            │ │
│ │                                 │ │
│ │ No account? [Sign up]           │ │
│ └─────────────────────────────────┘ │
│                                     │
│ [Privacy] [Terms] [Help]            │
└─────────────────────────────────────┘
```

#### 3.4.2 User Profile Sections

**Header Section:**

- Profile photo (editable)
- Name and credentials
- Role badge (Student/Instructor/Admin)
- Bio/description
- Edit profile button

**Personal Information Card:**

- Email address
- Phone number
- Institution/Organization
- Timezone
- Language preference

**Learning Profile (Student):**

- Current enrolled courses with progress
- Completed courses
- Achievements and badges
- Learning goals
- Skills inventory

**Account Settings:**

- Notification preferences
- Privacy settings
- Security (password change)
- Accessibility options

#### 3.4.3 Mock Data Structure

```typescript
// src/lib/mock-auth-data.ts

// Demo user personas
export const demoUsers = {
  student: {
    id: 'demo-student-001',
    email: 'student@demo.edu',
    password: 'demo123',
    role: 'student',
    firstName: 'Alex',
    lastName: 'Chen',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
    bio: 'Computer Science student passionate about web development',
    enrolledCourses: [
      {
        id: 'course-react',
        title: 'Advanced React Patterns',
        progress: 68,
        nextLesson: 'Compound Component Pattern',
        thumbnailUrl: '/images/courses/react.jpg',
      },
      {
        id: 'course-node',
        title: 'Node.js Microservices',
        progress: 32,
        nextLesson: 'Service Discovery',
        thumbnailUrl: '/images/courses/nodejs.jpg',
      },
    ],
    achievements: ['Quick Starter', '7-Day Streak', 'First Project'],
  },
  instructor: {
    id: 'demo-instructor-001',
    email: 'instructor@demo.edu',
    password: 'demo123',
    role: 'instructor',
    firstName: 'Sarah',
    lastName: 'Johnson',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    bio: 'Senior Software Engineer with 10 years experience',
    teachingCourses: [
      {
        id: 'course-react',
        title: 'Advanced React Patterns',
        students: 1243,
        rating: 4.8,
        thumbnailUrl: '/images/courses/react.jpg',
      },
    ],
  },
};
```

#### 3.4.4 State Management Approach

```typescript
// src/context/AuthContext.tsx
interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

interface AuthContextValue extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  signup: (data: SignupData) => Promise<void>;
  updateProfile: (data: Partial<User>) => Promise<void>;
}

// Persistence strategy:
// - sessionStorage for demo sessions (cleared on browser close)
// - localStorage for extended demos (persists across sessions)
// - In-memory for quick reset scenarios
```

---

## 4. Technical Specifications

### 4.1 Required Dependencies/Packages

```json
{
  "dependencies": {
    "next": "^14.2.0",
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    "typescript": "^5.4.0",
    "tailwindcss": "^3.4.0",
    "shadcn-ui": "^2.0.0",
    "lucide-react": "^0.400.0",
    "clsx": "^2.1.0",
    "tailwind-merge": "^2.3.0",
    "zustand": "^4.5.0",
    "framer-motion": "^11.0.0"
  },
  "devDependencies": {
    "@types/node": "^20.12.0",
    "@types/react": "^18.3.0",
    "autoprefixer": "^10.4.0",
    "postcss": "^8.4.0",
    "sharp": "^0.33.0"
  }
}
```

### 4.2 Component Architecture

```
src/components/
├── ui/                          # Base UI components (Shadcn)
│   ├── Button.tsx
│   ├── Input.tsx
│   ├── Label.tsx
│   ├── Select.tsx
│   ├── Textarea.tsx
│   ├── Card.tsx
│   ├── Accordion.tsx
│   └── Modal.tsx               # Base modal component
├── contact/                     # Contact page components
│   ├── ContactForm.tsx
│   ├── DepartmentSelect.tsx
│   ├── OfficeHours.tsx
│   ├── ContactCards.tsx
│   ├── EmergencyContact.tsx
│   └── FAQAccordion.tsx
├── auth/                        # Authentication components
│   ├── LoginForm.tsx
│   ├── SignupForm.tsx
│   ├── SocialButtons.tsx
│   ├── PasswordResetForm.tsx
│   ├── ProtectedRoute.tsx
│   └── ProfileHeader.tsx
├── demo/                        # Demo modal system
│   ├── DemoModal.tsx
│   ├── DemoModalContent.tsx
│   └── DemoLink.tsx
└── integration-examples/        # Example implementations
    ├── SocialLinksExample.tsx
    └── NavLinksExample.tsx
```

### 4.3 File Organization Recommendations

```
src/
├── app/
│   ├── contact/
│   │   └── page.tsx
│   ├── login/
│   │   └── page.tsx
│   ├── signup/
│   │   └── page.tsx
│   ├── profile/
│   │   └── page.tsx
│   └── reset-password/
│       └── page.tsx
├── components/
│   ├── ui/                     # Shadcn components
│   ├── contact/
│   ├── auth/
│   ├── demo/
│   └── integration-examples/
├── lib/
│   ├── auth-service.ts         # Mock authentication
│   ├── placeholder-images.ts   # Image placeholders
│   ├── image-optimizer.ts      # Image utilities
│   └── demo-modal-content.ts   # Modal text content
├── hooks/
│   ├── useDemoModal.ts
│   └── useAuth.ts
├── context/
│   ├── AuthContext.tsx
│   └── ModalContext.tsx
├── config/
│   ├── demo-modal-content.ts
│   └── departments.ts
└── types/
    ├── auth.ts
    ├── contact.ts
    └── demo.ts
```

### 4.4 Integration Points with Existing Code

**Next.js 14 App Router Integration:**

- Use `layout.tsx` for auth provider wrapping
- Implement middleware for protected routes
- Use server components where possible
- Client components marked with `'use client'`

**Tailwind CSS Integration:**

- Extend theme in `tailwind.config.ts` with education colors
- Use CSS variables for modal overlay colors
- Implement responsive breakpoints for contact page

**Shadcn UI Integration:**

- Install base components via CLI
- Customize Modal component for demo-specific features
- Extend Form components for contact form

---

## 5. Success Criteria

### 5.1 Phase 1 (Foundation) Success Criteria

| Criterion           | Measurement           | Target          |
| ------------------- | --------------------- | --------------- |
| Image performance   | LCP score             | < 2.5s          |
| Image accessibility | Alt text coverage     | 100%            |
| Color compliance    | WCAG contrast ratio   | 4.5:1 minimum   |
| CLS prevention      | Explicit dimensions   | All images      |
| Responsive images   | srcset implementation | All hero images |

### 5.2 Phase 2 (Demo Modal) Success Criteria

| Criterion             | Measurement             | Target   |
| --------------------- | ----------------------- | -------- |
| Modal latency         | Trigger to render       | < 100ms  |
| Keyboard access       | Tab navigation works    | 100%     |
| Focus management      | Focus trap active       | Verified |
| Screen reader         | ARIA attributes correct | Verified |
| Animation performance | 60fps animations        | Verified |

### 5.3 Phase 3 (Contact Page) Success Criteria

| Criterion             | Measurement           | Target            |
| --------------------- | --------------------- | ----------------- |
| Form completion       | Abandonment rate      | < 40%             |
| Validation UX         | Error message clarity | User survey > 4/5 |
| Mobile responsiveness | Layout adaptation     | All breakpoints   |
| Accessibility         | Keyboard navigation   | All fields        |
| Department routing    | Correct routing       | 100%              |

### 5.4 Phase 4 (Authentication) Success Criteria

| Criterion           | Measurement            | Target        |
| ------------------- | ---------------------- | ------------- |
| Login simulation    | Realistic delay        | 800ms ± 200ms |
| Session persistence | Refresh maintains auth | 100%          |
| Route protection    | Unauthorized blocked   | 100%          |
| Role switching      | Works correctly        | 100%          |
| State recovery      | Reload restores state  | 100%          |

### 5.5 Overall Project Success Criteria

- ✅ Template is fully functional without backend
- ✅ All interactive elements have clear demo behavior
- ✅ Accessibility compliance meets WCAG 2.1 AA
- ✅ Mobile responsiveness works on all breakpoints
- ✅ Documentation is comprehensive and accurate
- ✅ Code is clean, documented, and maintainable

---

## 6. Timeline Estimates

### 6.1 Complexity-Based Timeline

| Phase                   | Complexity | Tasks | Estimated Effort |
| ----------------------- | ---------- | ----- | ---------------- |
| Phase 1: Foundation     | Medium     | 10    | 3-4 days         |
| Phase 2: Demo Modal     | Medium     | 8     | 2-3 days         |
| Phase 3: Contact Page   | Medium     | 10    | 3-4 days         |
| Phase 4: Authentication | High       | 12    | 5-6 days         |

### 6.2 Implementation Sequence

```mermaid
gantt
    title Implementation Timeline
    dateFormat  YYYY-MM-DD
    section Foundation
    Asset Structure          :f1, 2026-01-26, 1d
    Image Components         :f2, after f1, 2d
    Color System             :f3, after f1, 1d
    Icon Library             :f4, after f1, 1d
    section Demo Modal
    Modal Component          :m1, after f4, 2d
    Link Interception        :m2, after m1, 1d
    Content System           :m3, after m1, 1d
    section Contact Page
    Page Layout              :c1, after m2, 1d
    Form Components          :c2, after c1, 2d
    Support Sections         :c3, after c2, 1d
    section Authentication
    Auth Service             :a1, after m3, 2d
    Login/Signup Pages       :a2, after a1, 2d
    Profile Pages            :a3, after a2, 2d
```

---

## 7. Risk Considerations

### 7.1 Potential Challenges

| Risk                      | Impact | Likelihood | Mitigation Strategy                           |
| ------------------------- | ------ | ---------- | --------------------------------------------- |
| **Accessibility issues**  | High   | Medium     | Test with screen readers, use automated tools |
| **Modal performance**     | Medium | Low        | Use CSS transforms, lazy-load modal content   |
| **State complexity**      | Medium | Medium     | Use Zustand for simple state, document flow   |
| **Mobile responsiveness** | High   | Low        | Test on actual devices, use responsive design |
| **Image optimization**    | Medium | Medium     | Use build pipeline, CDN caching               |
| **Demo clarity**          | High   | Low        | Add visible "Demo" indicators, clear copy     |

### 7.2 Risk Mitigation Strategies

**Accessibility First:**

- Run WAVE evaluation weekly
- Test with keyboard only navigation
- Include alt text in code review checklist
- Use axe DevTools in development

**Performance Optimization:**

- Implement code splitting for modal components
- Use Next.js Image component automatic optimization
- Lazy load non-critical sections
- Monitor Core Web Vitals in development

**State Management Safety:**

- Document all state transitions
- Use TypeScript for type safety
- Implement proper cleanup in useEffect
- Test state recovery scenarios

**Testing Strategy:**

- Unit tests for auth service
- Integration tests for modal interactions
- E2E tests for user flows
- Manual accessibility testing

---

## 8. Implementation Checklist

### 8.1 Pre-Implementation Setup

- [ ] Clone repository and verify structure
- [ ] Install dependencies
- [ ] Configure TypeScript compiler options
- [ ] Set up Tailwind CSS configuration
- [ ] Install Shadcn UI base components
- [ ] Configure ESLint and Prettier

### 8.2 Phase 1 Tasks

- [ ] Create `src/assets/images/` directory structure
- [ ] Add placeholder images to public folder
- [ ] Implement `ResponsiveImage` component
- [ ] Configure Next.js image domains
- [ ] Set up color tokens in Tailwind config
- [ ] Add icon library with Lucide icons
- [ ] Create image optimization script
- [ ] Implement accessibility utilities

### 8.3 Phase 2 Tasks

- [ ] Create `Modal` component (Shadcn-based)
- [ ] Build `DemoModal` component
- [ ] Implement `ModalProvider` context
- [ ] Create `useDemoModal` hook
- [ ] Define content configurations
- [ ] Add link interception to common components
- [ ] Implement focus trap
- [ ] Add accessibility testing

### 8.4 Phase 3 Tasks

- [ ] Build `ContactPage` layout
- [ ] Create `ContactForm` with validation
- [ ] Implement department selector
- [ ] Build `OfficeHours` component
- [ ] Create `EmergencyContact` section
- [ ] Build `FAQAccordion` component
- [ ] Add mobile responsive styles
- [ ] Test form validation

### 8.5 Phase 4 Tasks

- [ ] Implement `AuthService` (mock)
- [ ] Create `AuthContext` provider
- [ ] Build `LoginPage`
- [ ] Build `SignupPage`
- [ ] Build `ProfilePage` (both roles)
- [ ] Implement `ProtectedRoute` component
- [ ] Add route guards
- [ ] Create social login buttons
- [ ] Build password reset UI

---

## 9. References

### Research Documents

| Document                                   | Path                                                                     | Key Findings                                       |
| ------------------------------------------ | ------------------------------------------------------------------------ | -------------------------------------------------- |
| Educational Website Imagery Best Practices | `docs/research/educational-website-imagery-best-practices-2025-01-25.md` | Image specs, WebP optimization, accessibility      |
| Demo Modal Patterns                        | `docs/research/demo-modal-patterns-2026-01-25.md`                        | Modal UX, link interception, accessibility         |
| Educational Contact Page Design            | `docs/research/educational-contact-page-design-2025-01-25.md`            | Form specs, department routing, emergency contacts |
| Authentication UX Patterns                 | `docs/research/authentication-ux-patterns-2025-01-25.md`                 | Auth flows, profile design, mock data              |

### External Resources

| Resource              | Use                      |
| --------------------- | ------------------------ |
| Next.js Documentation | Framework patterns       |
| Shadcn UI             | Component architecture   |
| Tailwind CSS          | Styling system           |
| MDN Web Docs          | Accessibility guidelines |
| WCAG 2.1              | Accessibility standards  |

---

## 10. Appendices

### Appendix A: Component Props Reference

#### Demo Modal Content Type

```typescript
type DemoModalContent = {
  title: string;
  message: string;
  primaryAction?: {
    label: string;
    onClick: () => void;
  };
  secondaryActions?: Array<{
    label: string;
    onClick: () => void;
  }>;
  icon?: 'info' | 'warning' | 'success';
};
```

#### Contact Form Field

```typescript
type ContactField = {
  name: string;
  label: string;
  type: 'text' | 'email' | 'tel' | 'textarea' | 'select';
  required: boolean;
  placeholder?: string;
  validation?: ValidationRule[];
};
```

#### User Profile Data

```typescript
type ProfileData = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: 'student' | 'instructor' | 'admin';
  avatar?: string;
  bio?: string;
  enrolledCourses?: CourseProgress[];
  achievements?: Achievement[];
};
```

---

_Document generated: January 25, 2026_  
_For use with: Next.js 14, TypeScript, Tailwind CSS, Shadcn UI_
