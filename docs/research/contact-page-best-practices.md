# Research: Contact Page Best Practices for Education Websites

## Overview

A contact page on an education platform serves multiple audiences (prospective students, current students, faculty, partners). Best practices focus on intent-based routing, clear communication of physical and digital touchpoints, and streamlined form design.

## Key Findings

### 1. Intent-Based Segmentation

- **Pattern**: Instead of a single generic form, guide users to select their intent first.
- **Benefit**: Routes inquiries to the correct department and reduces friction.
- **Examples**: Dropdown for "Subject" or a grid of query types ("Prospective Student", "Technical Support", "Media Inquiry").

### 2. Essential Contact Information

- **Physical Address**: Include a Google Maps link or embed.
- **Direct Channels**: Phone number and email address for urgent or specific needs.
- **Office Hours**: Crucial for academic institutions to manage expectations for response times.

### 3. Contact Form Design

- **Recommended Fields**:
  - Full Name (required)
  - Email Address (required, validated)
  - Subject/Inquiry Type (dropdown preferred)
  - Message (required, with minimum length)
- **Validation**:
  - Real-time client-side validation using Zod/React Hook Form.
  - Clear, non-technical error messages (e.g., "Please enter a valid academic email").
- **CTA**: Use action-oriented labels like "Send Message" or "Submit Inquiry".

### 4. Layout Patterns

- **Two-Column Layout**: Contact details on one side (or top) and the form on the other (or bottom).
- **Whitespace**: Use ample whitespace to maintain a professional, academic feel.
- **Visual Hierarchy**: Bold headers and clear icons for different contact methods.

### 5. Success and Error States

- **Success**: Modal or inline message confirming receipt and stating an expected response time (e.g., "We usually respond within 24-48 hours").
- **Error**: Graceful handling of network failures or submission errors.

## Reference Implementations to Model

1. **Princeton University**: Excellent audience segmentation and clear paths.
2. **Scribd**: Great example of intent-based query selection before form display.
3. **Zaytuna College**: Clean, modern academic design with strong visual hierarchy.
4. **Dakota Wesleyan University**: Approachable, student-centered layout.

## Implementation Strategy for EduPlatform

- Use **Shadcn UI** `Card`, `Input`, `Textarea`, and `Button` components.
- Implement a `Select` component for inquiry types.
- Add a "Frequently Asked Questions" section or link to reduce unnecessary inquiries.
- Include a mock map using a placeholder image or a simple styled container.
