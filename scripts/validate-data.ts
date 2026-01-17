import { existsSync, readFileSync } from 'fs';
import { join } from 'path';

import { Category } from '../apps/web/src/types/category';
import { Course } from '../apps/web/src/types/course';
import { Lesson } from '../apps/web/src/types/lesson';
import { Review } from '../apps/web/src/types/review';
import { Testimonial } from '../apps/web/src/types/testimonial';
import { Instructor, User } from '../apps/web/src/types/user';

/**
 * scripts/validate-data.ts
 * 
 * Validates the generated JSON data files for existence, schema compliance,
 * and referential integrity.
 * 
 * Refs: 2.11.1, 2.11.2, 2.11.3, 2.11.4, 2.11.5
 */

const DATA_DIR = join(process.cwd(), 'apps', 'web', 'public', 'data');
const REQUIRED_FILES = [
  'courses.json',
  'lessons.json',
  'categories.json',
  'instructors.json',
  'testimonials.json',
  'reviews.json',
  'users.json',
];

function validate() {
  let hasErrors = false;

  console.log('🔍 Starting data validation...');

  // 2.11.2 Validate all JSON files exist
  for (const file of REQUIRED_FILES) {
    const filePath = join(DATA_DIR, file);
    if (!existsSync(filePath)) {
      console.error(`❌ Missing required file: ${file}`);
      hasErrors = true;
    }
  }

  if (hasErrors) {
    console.error('💥 Critical files missing. Aborting further validation.');
    process.exit(1);
  }

  // Load all datasets
  const courses = JSON.parse(readFileSync(join(DATA_DIR, 'courses.json'), 'utf-8')) as Course[];
  const lessons = JSON.parse(readFileSync(join(DATA_DIR, 'lessons.json'), 'utf-8')) as Lesson[];
  const categories = JSON.parse(readFileSync(join(DATA_DIR, 'categories.json'), 'utf-8')) as Category[];
  const instructors = JSON.parse(readFileSync(join(DATA_DIR, 'instructors.json'), 'utf-8')) as Instructor[];
  const testimonials = JSON.parse(readFileSync(join(DATA_DIR, 'testimonials.json'), 'utf-8')) as Testimonial[];
  const reviews = JSON.parse(readFileSync(join(DATA_DIR, 'reviews.json'), 'utf-8')) as Review[];
  const users = JSON.parse(readFileSync(join(DATA_DIR, 'users.json'), 'utf-8')) as User[];

  /**
   * Helper to validate required fields and basic types
   * Refs: 2.11.3, 2.11.5
   */
  const validateSchema = (name: string, records: unknown[], schema: Record<string, string>) => {
    let errors = 0;
    records.forEach((recordObj, index) => {
      const record = recordObj as Record<string, unknown>;
      for (const [field, type] of Object.entries(schema)) {
        const value = record[field];
        if (value === undefined || value === null) {
          console.error(`❌ ${name}[${index}] is missing required field: "${field}"`);
          errors++;
          hasErrors = true;
        } else if (type === 'array' && !Array.isArray(value)) {
          console.error(`❌ ${name}[${index}] field "${field}" should be an array`);
          errors++;
          hasErrors = true;
        } else if (type !== 'array' && typeof value !== type) {
          console.error(`❌ ${name}[${index}] field "${field}" should be of type ${type} (got ${typeof value})`);
          errors++;
          hasErrors = true;
        }
      }
    });
    if (errors === 0) {
      console.log(`✅ ${name}: Schema valid for all ${records.length} records.`);
    }
  };

  // Define schemas for validation
  validateSchema('courses', courses, {
    id: 'string',
    title: 'string',
    description: 'string',
    instructorId: 'string',
    categoryId: 'string',
    price: 'number',
    level: 'string',
    duration: 'number',
    rating: 'number',
    reviewCount: 'number',
    enrollmentCount: 'number'
  });

  validateSchema('lessons', lessons, {
    id: 'string',
    courseId: 'string',
    title: 'string',
    order: 'number',
    type: 'string'
  });

  validateSchema('categories', categories, {
    id: 'string',
    name: 'string',
    icon: 'string',
    color: 'string'
  });

  validateSchema('instructors', instructors, {
    id: 'string',
    name: 'string',
    avatar: 'string',
    expertise: 'array'
  });

  validateSchema('testimonials', testimonials, {
    id: 'string',
    userId: 'string',
    name: 'string',
    quote: 'string'
  });

  validateSchema('reviews', reviews, {
    id: 'string',
    userId: 'string',
    courseId: 'string',
    rating: 'number',
    comment: 'string'
  });

  validateSchema('users', users, {
    id: 'string',
    email: 'string',
    name: 'string',
    role: 'string',
    enrolledCourses: 'array',
    completedCourses: 'array'
  });

  /**
   * Referential Integrity Checks
   * Ref: 2.11.4
   */
  console.log('🔗 Validating referential integrity...');

  const instructorIds = new Set(instructors.map(i => i.id));
  const categoryIds = new Set(categories.map(c => c.id));
  const courseIds = new Set(courses.map(c => c.id));
  const userIds = new Set(users.map(u => u.id));

  courses.forEach((course, index) => {
    if (!instructorIds.has(course.instructorId)) {
      console.error(`❌ Integrity: course[${index}] has invalid instructorId: ${course.instructorId}`);
      hasErrors = true;
    }
    if (!categoryIds.has(course.categoryId)) {
      console.error(`❌ Integrity: course[${index}] has invalid categoryId: ${course.categoryId}`);
      hasErrors = true;
    }
  });

  lessons.forEach((lesson, index) => {
    if (!courseIds.has(lesson.courseId)) {
      console.error(`❌ Integrity: lesson[${index}] has invalid courseId: ${lesson.courseId}`);
      hasErrors = true;
    }
  });

  reviews.forEach((review, index) => {
    if (!courseIds.has(review.courseId)) {
      console.error(`❌ Integrity: review[${index}] has invalid courseId: ${review.courseId}`);
      hasErrors = true;
    }
    if (!userIds.has(review.userId)) {
      console.error(`❌ Integrity: review[${index}] has invalid userId: ${review.userId}`);
      hasErrors = true;
    }
  });

  testimonials.forEach((testimonial, index) => {
    if (testimonial.courseId && !courseIds.has(testimonial.courseId)) {
      console.error(`❌ Integrity: testimonial[${index}] has invalid courseId: ${testimonial.courseId}`);
      hasErrors = true;
    }
    if (!userIds.has(testimonial.userId)) {
      console.error(`❌ Integrity: testimonial[${index}] has invalid userId: ${testimonial.userId}`);
      hasErrors = true;
    }
  });

  if (hasErrors) {
    console.error('\n💥 Data validation FAILED. See errors above.');
    process.exit(1);
  } else {
    console.log('\n🎉 All data validation checks passed successfully!');
  }
}

validate();
