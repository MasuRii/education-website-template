# Data Ingestion Specification: Real-World Database Fetching

## Overview

This document defines the process for fetching, sanitizing, and integrating external "real-world" academic data into the EduPlatform template. This ensures the site feels populated with legitimate university content rather than placeholder "lorem ipsum."

## 1. Data Sources

### Primary Target: Open Education Data

We will target open-source education databases or publicly available course catalogs (e.g., MIT OpenCourseWare index, Harvard Dataverse, or similar academic JSON/CSV exports).

### Backup Target: Synthetic "Legit" Data Generation

If external APIs are unavailable or unstable, we will use a script-driven approach to expand `docs/content/courses.json` and `docs/content/faculty.json` based on the 100+ academic descriptors defined in our master docs.

## 2. Ingestion Pipeline (The "Legitimacy" Script)

A custom utility `src/lib/scripts/ingest-data.ts` will handle the following:

### Step A: Fetch & Extraction

- Connect to external JSON/CSV endpoints.
- Parse course titles, departments, credit counts, and long-form descriptions.

### Step B: Schema Mapping

Map external fields to the **Velite Schema** defined in `velite.config.ts`:

- `course_name` -> `title`
- `dept_id` -> `category`
- `course_id` -> `id` / `slug`
- Generate `price` based on credit count ($500/credit).
- Assign a random instructor from the verified `faculty.json` pool.

### Step C: Content Enhancement

For each course, the script will:

1. Generate a valid `.mdx` file in `content/courses/`.
2. Inject a random high-quality image URL from the **Verified Image Collection** (Unsplash/Pexels).
3. Construct a realistic `syllabus` based on course titles (e.g., if title is "Calculus I", lessons include "Limits", "Derivatives").

## 3. Verification & Quality Control

### Consistency Check

The script must verify that every `instructorId` in the generated courses exists in the `authors` collection.

### Duplicate Detection

Courses with identical slugs must be flagged or suffixed to prevent build errors.

### "Legitimacy" Audit

- No "Next.js" or "React" artifacts in the core academic catalog.
- All departments (Arts, Business, CS, Science) must have a minimum of 5 courses each.
