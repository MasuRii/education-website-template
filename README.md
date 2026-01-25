# EduPlatform - Education Website Template

A modern, high-performance education platform template built with Next.js 14, TypeScript, Tailwind CSS, and Velite.

## Features

- **Next.js 14 App Router**: Leveraging the latest features of Next.js.
- **TypeScript**: Static typing for better developer experience and code quality.
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development.
- **Shadcn UI**: Beautifully designed, accessible components.
- **Velite**: Content management for MDX/Markdown with Zod-based validation.
- **Dark Mode**: Support for light, dark, and system themes.
- **Responsive Design**: Mobile-first approach ensuring a great experience on all devices.
- **Search**: CMD+K global search for courses, faculty, and blog posts.
- **Forms**: Type-safe forms with React Hook Form and Zod.
- **Security**: Pre-configured security headers and secret scanning.
- **External Link Handling**: Automatic interception of external links with a demo safety modal.
- **Mock Authentication**: Full login, signup, and profile flow with persistent session simulation.
- **Docker Support**: Dockerfile for production and Docker Compose for development.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Components**: [Shadcn UI](https://ui.shadcn.com/)
- **Content**: [Velite](https://velite.js.org/)
- **Forms**: [React Hook Form](https://react-hook-form.com/) & [Zod](https://zod.dev/)
- **Runtime**: [Bun](https://bun.sh/)

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) installed on your machine.

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/education-website-template.git
   cd education-website-template
   ```

2. Install dependencies:
   ```bash
   bun install
   ```

### Development

Run the development server:

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Build

To create an optimized production build:

```bash
bun run build
```

### Testing

Run the test suite:

```bash
bun test
```

### Linting & Formatting

Check for linting issues:

```bash
bun run lint
```

Format the codebase:

```bash
bun run format
```

### Type Checking

Verify types:

```bash
bun run typecheck
```

### Secret Scanning

Manually run secret scanning:

```bash
bun run check-secrets
```

## Project Structure

- `src/app`: Next.js App Router pages and layouts.
- `src/components`: Reusable UI components.
- `src/config`: Global site configuration.
- `src/lib`: Utility functions and API clients.
- `src/types`: TypeScript interfaces and types.
- `content/`: MDX and Markdown content for courses, blog, and authors.
- `public/`: Static assets including brand icons and optimized images.

## Features Documentation

### Visual Assets

The platform includes high-quality placeholder images for all courses, faculty members, and blog posts.

- **Logo**: Academic graduation cap SVG (`public/logo.svg`).
- **Course Images**: `/public/images/courses/`.
- **Faculty Portraits**: `/public/images/faculty/`.
- **Blog Covers**: `/public/images/blog/`.

### Demo Mode & Interception

To provide a safe demo experience, all external links are intercepted by the `ExternalLinkHandler`.

- Users are prompted with a `DemoModal` before leaving the site.
- Preference for skipping the modal can be saved for the current session.

### Authentication Flow

A comprehensive mock authentication system is implemented using `AuthContext`.

- **Login**: `src/app/login/page.tsx`.
- **Signup**: `src/app/signup/page.tsx`.
- **Profile**: `src/app/profile/page.tsx` (Protected Route).
- **Session**: Persisted in `localStorage` for a realistic simulation.

### Contact System

The Contact page (`src/app/contact/page.tsx`) features:

- Audience-tailored department selection.
- Comprehensive form validation using Zod.
- Helpful office hours and emergency contact information.

## Documentation

- [Deployment Guide](docs/deployment.md) - _Coming Soon_
- [Theming & Customization](docs/customization.md) - _Coming Soon_

## License

MIT
