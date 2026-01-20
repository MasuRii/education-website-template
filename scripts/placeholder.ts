import axios from 'axios';
import { createWriteStream } from 'fs';
import { mkdir } from 'fs/promises';
import { join } from 'path';
import { finished } from 'stream/promises';

/**
 * scripts/placeholder.ts
 * 
 * Utility script to download and manage local placeholder assets.
 * Helps maintain an offline-friendly demo environment.
 * 
 * Refs: TASK-8.1.3
 */

const ASSETS_DIR = join(process.cwd(), 'apps', 'web', 'public', 'assets', 'placeholders');

const COURSE_IMAGES = [
  'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800',
  'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800',
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
  'https://images.unsplash.com/photo-1551288049-bbbda536639a?w=800',
  'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800',
  'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800',
];

const AVATARS = [
  'https://i.pravatar.cc/150?u=1',
  'https://i.pravatar.cc/150?u=2',
  'https://i.pravatar.cc/150?u=3',
  'https://i.pravatar.cc/150?u=4',
  'https://i.pravatar.cc/150?u=inst-1',
  'https://i.pravatar.cc/150?u=inst-2',
  'https://i.pravatar.cc/150?u=inst-3',
  'https://i.pravatar.cc/150?u=inst-4',
];

async function downloadFile(url: string, outputPath: string): Promise<void> {
  const response = await axios({
    method: 'get',
    url,
    responseType: 'stream',
  });

  const writer = createWriteStream(outputPath);
  response.data.pipe(writer);
  await finished(writer);
}

async function main() {
  console.log('🚀 Downloading placeholder assets...');

  try {
    await mkdir(join(ASSETS_DIR, 'courses'), { recursive: true });
    await mkdir(join(ASSETS_DIR, 'avatars'), { recursive: true });

    console.log('📥 Downloading course thumbnails...');
    for (let i = 0; i < COURSE_IMAGES.length; i++) {
      const url = COURSE_IMAGES[i]!;
      const outputPath = join(ASSETS_DIR, 'courses', `course-${i + 1}.jpg`);
      await downloadFile(url, outputPath);
      console.log(`  ✅ course-${i + 1}.jpg`);
    }

    console.log('📥 Downloading avatars...');
    for (let i = 0; i < AVATARS.length; i++) {
      const url = AVATARS[i]!;
      const isInstructor = url.includes('inst');
      const prefix = isInstructor ? 'instructor' : 'user';
      const index = isInstructor ? AVATARS.filter(a => a.includes('inst')).indexOf(url) + 1 : AVATARS.filter(a => !a.includes('inst')).indexOf(url) + 1;
      
      const outputPath = join(ASSETS_DIR, 'avatars', `${prefix}-${index}.jpg`);
      await downloadFile(url, outputPath);
      console.log(`  ✅ ${prefix}-${index}.jpg`);
    }

    console.log('✨ Placeholder assets downloaded successfully.');
  } catch (error) {
    console.error('❌ Failed to download placeholders:', (error as Error).message);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}
