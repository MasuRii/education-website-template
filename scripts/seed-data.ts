import { parse } from 'csv-parse/sync';
import { readFileSync } from 'fs';
import { mkdir, writeFile } from 'fs/promises';
import { join } from 'path';

import { Course, CourseLevel } from '../apps/web/src/types/course';
import { Lesson } from '../apps/web/src/types/lesson';
import { Instructor } from '../apps/web/src/types/user';

/**
 * scripts/seed-data.ts
 * 
 * Transforms raw datasets into the structured JSON data used by the frontend.
 * 
 * Refs: 2.4.2, 2.4.3, 2.4.4, 2.4.5, 2.5.1, 2.5.2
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

const SAMPLE_VIDEO_URLS = [
  'https://www.youtube.com/embed/dQw4w9WgXcQ',
  'https://www.youtube.com/embed/9bZkp7q19f0',
  'https://www.youtube.com/embed/fHI8X4OXW-Q',
  'https://www.youtube.com/embed/M25zXP_Jp4A',
  'https://www.youtube.com/embed/PkZNo7MFNFg',
];

const LESSON_TOPICS = [
  'Introduction and Course Overview',
  'Setting Up Your Environment',
  'Core Concepts and Fundamentals',
  'Advanced Techniques and Best Practices',
  'Real-world Case Studies',
  'Interactive Project Implementation',
  'Performance Optimization Strategies',
  'Final Project and Summary',
  'Bonus Content: Tips and Tricks',
  'Q&A Session and Conclusion',
];

const INSTRUCTOR_NAMES = [
  'Dr. Sarah Chen', 'Prof. Michael Roberts', 'Elena Rodriguez', 'David Kim', 'Amina Yusuf',
  'James Wilson', 'Dr. Maria Garcia', 'Thomas Anderson', 'Lisa Zhang', 'Robert Miller',
  'Sophie Martin', 'Alexander Brown', 'Yuki Tanaka', 'Carlos Mendez', 'Fatima Al-Sayed',
  'Erik Lindholm', 'Priya Sharma', 'John Doe', 'Jane Smith', 'William Turner',
  'Elizabeth Bennet', 'Fitzwilliam Darcy', 'Sherlock Holmes', 'John Watson', 'Hercule Poirot',
  'Jane Marple', 'Atticus Finch', 'Scout Finch', 'Jay Gatsby', 'Daisy Buchanan'
];

const INSTRUCTOR_BIOS = [
  'Expert in computer science with over 15 years of industry experience.',
  'Dedicated educator focused on making complex topics accessible to everyone.',
  'Software architect specializing in scalable web applications and cloud infrastructure.',
  'Data scientist and researcher with a passion for machine learning and AI ethics.',
  'Award-winning designer with a track record of creating intuitive user experiences.',
  'Experienced project manager and business consultant for Fortune 500 companies.',
  'Full-stack developer who loves teaching the latest web technologies.',
  'Cybersecurity expert with a focus on ethical hacking and network defense.',
  'Mobile app developer with millions of downloads across iOS and Android.',
  'Digital marketing strategist with expertise in SEO, SEM, and social media.',
];

function getRandomThumbnail(): string {
  const thumbnail = PLACEHOLDER_THUMBNAILS[Math.floor(Math.random() * PLACEHOLDER_THUMBNAILS.length)];
  return thumbnail ?? PLACEHOLDER_THUMBNAILS[0]!;
}

function getRandomVideoUrl(): string {
  const videoUrl = SAMPLE_VIDEO_URLS[Math.floor(Math.random() * SAMPLE_VIDEO_URLS.length)];
  return videoUrl ?? SAMPLE_VIDEO_URLS[0]!;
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

async function seedInstructors() {
  console.log('🌱 Seeding instructors...');
  const instructors: Instructor[] = [];

  for (let i = 0; i < INSTRUCTOR_NAMES.length; i++) {
    const id = `inst-${i + 1}`;
    instructors.push({
      id,
      name: INSTRUCTOR_NAMES[i]!,
      avatar: `https://i.pravatar.cc/150?u=${id}`,
      bio: INSTRUCTOR_BIOS[i % INSTRUCTOR_BIOS.length]!,
      expertise: ['Software Development', 'Education', 'Technology'].slice(0, Math.floor(Math.random() * 3) + 1),
      socialLinks: {
        linkedin: `https://linkedin.com/in/${id}`,
        twitter: `https://twitter.com/${id}`,
        youtube: `https://youtube.com/c/${id}`,
      },
      courseCount: 0, // Will be updated
      studentCount: Math.floor(Math.random() * 10000) + 500,
      rating: 4 + Math.random(),
      joinedAt: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24 * 365 * 3).toISOString(), // Up to 3 years ago
    });
  }

  return instructors;
}

async function seedCourses(instructors: Instructor[]) {
  console.log('🌱 Seeding courses...');

  const courses: Course[] = [];
  const instructorIds = instructors.map(inst => inst.id);

  // Process Udemy
  try {
    const udemyRaw = readFileSync(join(RAW_DATA_DIR, 'udemy-courses.csv'), 'utf-8');
    const udemyRecords = parse(udemyRaw, { columns: true, skip_empty_lines: true }) as UdemyRecord[];

    for (const record of udemyRecords) {
      const categoryId = record.subject.toLowerCase().replace(/\s+/g, '-');
      const instructorId = instructorIds[Math.floor(Math.random() * instructorIds.length)]!;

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
      const instructorId = instructorIds[Math.floor(Math.random() * instructorIds.length)]!;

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
  const selectedCourses = courses.slice(0, 200);
  
  // Update instructor course counts based on selected courses
  for (const instructor of instructors) {
    instructor.courseCount = selectedCourses.filter(c => c.instructorId === instructor.id).length;
  }

  await writeFile(join(OUTPUT_DATA_DIR, 'courses.json'), JSON.stringify(selectedCourses, null, 2));
  await writeFile(join(OUTPUT_DATA_DIR, 'instructors.json'), JSON.stringify(instructors, null, 2));
  
  console.log(`✨ Generated courses.json with ${selectedCourses.length} courses`);
  console.log(`✨ Generated instructors.json with ${instructors.length} instructors`);

  return selectedCourses;
}

async function seedLessons(courses: Course[]) {
  console.log('🌱 Seeding lessons...');

  const lessons: Lesson[] = [];

  for (const course of courses) {
    const lessonCount = Math.floor(Math.random() * 8) + 3; // 3 to 10 lessons per course

    for (let i = 0; i < lessonCount; i++) {
      const type = Math.random() > 0.2 ? 'video' : (Math.random() > 0.5 ? 'text' : 'quiz');
      
      lessons.push({
        id: crypto.randomUUID(),
        courseId: course.id,
        title: LESSON_TOPICS[i % LESSON_TOPICS.length] || `Lesson ${i + 1}`,
        content: `<h3>${LESSON_TOPICS[i % LESSON_TOPICS.length]}</h3><p>This is a detailed lesson content for ${course.title}. In this section, we will cover key concepts and practical applications related to the subject.</p><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>`,
        videoUrl: getRandomVideoUrl(),
        duration: Math.floor(Math.random() * 20) + 5, // 5 to 25 minutes
        order: i + 1,
        type,
        resources: i === 0 ? ['https://example.com/course-syllabus.pdf', 'https://example.com/source-code.zip'] : undefined,
      });
    }
  }

  await writeFile(join(OUTPUT_DATA_DIR, 'lessons.json'), JSON.stringify(lessons, null, 2));
  console.log(`✨ Generated lessons.json with ${lessons.length} lessons`);
}

async function main() {
  try {
    const instructors = await seedInstructors();
    const courses = await seedCourses(instructors);
    await seedLessons(courses);
  } catch (error) {
    console.error('💥 Seeding failed:', error);
    process.exit(1);
  }
}

main();
