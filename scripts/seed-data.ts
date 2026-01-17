import { parse } from 'csv-parse/sync';
import { readFileSync } from 'fs';
import { mkdir, writeFile } from 'fs/promises';
import { join } from 'path';

import { Course, CourseLevel } from '../apps/web/src/types/course';

/**
 * scripts/seed-data.ts
 * 
 * Transforms raw datasets into the structured JSON data used by the frontend.
 * 
 * Refs: 2.4.2, 2.4.3, 2.4.4, 2.4.5
 */

const RAW_DATA_DIR = join(process.cwd(), 'scripts', 'data', 'raw');
const OUTPUT_DATA_DIR = join(process.cwd(), 'apps', 'web', 'public', 'data');

// Mock data for missing fields
const PLACEHOLDER_THUMBNAILS = [
  'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=800&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=60',
];

function getRandomThumbnail(): string {
  const thumbnail = PLACEHOLDER_THUMBNAILS[Math.floor(Math.random() * PLACEHOLDER_THUMBNAILS.length)];
  return thumbnail ?? PLACEHOLDER_THUMBNAILS[0]!;
}

interface UdemyRecord {
  course_id: string;
  course_title: string;
  url: string;
  is_paid: string;
  price: string;
  num_subscribers: string;
  num_reviews: string;
  num_lectures: string;
  level: string;
  content_duration: string;
  published_timestamp: string;
  subject: string;
}

interface CourseraRecord {
  'Course Name': string;
  University: string;
  'Difficulty Level': string;
  'Course Rating': string;
  'Course URL': string;
  'Course Description': string;
  Skills: string;
}

function mapUdemyLevel(level: string): CourseLevel {
  if (level.includes('Beginner')) return 'beginner';
  if (level.includes('Intermediate')) return 'intermediate';
  if (level.includes('Expert')) return 'advanced';
  return 'beginner'; // Default for 'All Levels' or others
}

function mapCourseraLevel(level: string): CourseLevel {
  if (level === 'Beginner') return 'beginner';
  if (level === 'Intermediate') return 'intermediate';
  if (level === 'Advanced') return 'advanced';
  return 'beginner';
}

async function seedCourses() {
  console.log('🌱 Seeding courses...');

  const courses: Course[] = [];

  // Process Udemy
  try {
    const udemyRaw = readFileSync(join(RAW_DATA_DIR, 'udemy-courses.csv'), 'utf-8');
    const udemyRecords = parse(udemyRaw, { columns: true, skip_empty_lines: true }) as UdemyRecord[];

    for (const record of udemyRecords) {
      const categoryId = record.subject.toLowerCase().replace(/\s+/g, '-');
      const instructorId = `inst-${Math.floor(Math.random() * 25) + 1}`; // Temporary mock instructor

      courses.push({
        id: crypto.randomUUID(),
        title: record.course_title,
        description: `Learn everything about ${record.subject} in this comprehensive course.`,
        thumbnail: getRandomThumbnail(),
        price: record.is_paid === 'True' ? parseFloat(record.price) : 0,
        level: mapUdemyLevel(record.level),
        duration: Math.round(parseFloat(record.content_duration) * 60), // hours to minutes
        instructorId,
        categoryId,
        rating: 4 + Math.random(), // Random rating between 4.0 and 5.0
        reviewCount: parseInt(record.num_reviews) || 0,
        enrollmentCount: parseInt(record.num_subscribers) || 0,
        isPublished: true,
        createdAt: record.published_timestamp,
        tags: [record.subject],
        skills: [record.subject, 'Online Learning'],
      });
    }
    console.log(`✅ Processed ${udemyRecords.length} Udemy courses`);
  } catch (error) {
    console.warn('⚠️ Could not process Udemy courses:', (error as Error).message);
  }

  // Process Coursera
  try {
    const courseraRaw = readFileSync(join(RAW_DATA_DIR, 'coursera-courses.csv'), 'utf-8');
    const courseraRecords = parse(courseraRaw, { columns: true, skip_empty_lines: true }) as CourseraRecord[];

    for (const record of courseraRecords) {
      const categoryId = 'academic'; // Coursera data doesn't have a clear subject in this CSV header
      const instructorId = record.University.toLowerCase().replace(/\s+/g, '-');

      courses.push({
        id: crypto.randomUUID(),
        title: record['Course Name'],
        description: record['Course Description'] || '',
        thumbnail: getRandomThumbnail(),
        price: Math.floor(Math.random() * 150) + 49, // Random price for Coursera
        level: mapCourseraLevel(record['Difficulty Level']),
        duration: Math.floor(Math.random() * 1200) + 300, // Random duration 5-25 hours in minutes
        instructorId,
        categoryId,
        rating: parseFloat(record['Course Rating']) || 4.5,
        reviewCount: Math.floor(Math.random() * 5000) + 100,
        enrollmentCount: Math.floor(Math.random() * 50000) + 1000,
        isPublished: true,
        createdAt: new Date().toISOString(),
        tags: (record.Skills || '').split(' ').filter((s: string) => s.length > 2),
        skills: (record.Skills || '').split(' ').filter((s: string) => s.length > 2),
      });
    }
    console.log(`✅ Processed ${courseraRecords.length} Coursera courses`);
  } catch (error) {
    console.warn('⚠️ Could not process Coursera courses:', (error as Error).message);
  }

  // Limit to a reasonable amount for the template if needed, but the requirement is 100+
  // We already have thousands potentially.
  
  await mkdir(OUTPUT_DATA_DIR, { recursive: true });
  await writeFile(join(OUTPUT_DATA_DIR, 'courses.json'), JSON.stringify(courses.slice(0, 200), null, 2));
  console.log(`✨ Generated courses.json with ${Math.min(courses.length, 200)} courses`);
}

async function main() {
  try {
    await seedCourses();
  } catch (error) {
    console.error('💥 Seeding failed:', error);
    process.exit(1);
  }
}

main();
