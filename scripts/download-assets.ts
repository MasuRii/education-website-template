import axios from 'axios';
import { createWriteStream, existsSync } from 'fs';
import { mkdir } from 'fs/promises';
import { dirname,join } from 'path';
import { finished } from 'stream/promises';

/**
 * scripts/download-assets.ts
 * 
 * Asset download and management script with retry logic, timeout handling,
 * and progress tracking.
 * 
 * Refs: TASK-10
 */

interface Asset {
  url: string;
  path: string;
}

const ASSETS_BASE_DIR = join(process.cwd(), 'apps', 'astro-web', 'public', 'assets');

const ASSETS_TO_DOWNLOAD: Asset[] = [
  // Course Thumbnails
  { url: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800', path: 'placeholders/courses/course-1.jpg' },
  { url: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800', path: 'placeholders/courses/course-2.jpg' },
  { url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800', path: 'placeholders/courses/course-3.jpg' },
  { url: 'https://images.unsplash.com/photo-1551288049-bbbda536639a?w=800', path: 'placeholders/courses/course-4.jpg' },
  { url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800', path: 'placeholders/courses/course-5.jpg' },
  { url: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800', path: 'placeholders/courses/course-6.jpg' },
  // Instructor Avatars
  { url: 'https://i.pravatar.cc/150?u=inst-1', path: 'placeholders/avatars/instructor-1.jpg' },
  { url: 'https://i.pravatar.cc/150?u=inst-2', path: 'placeholders/avatars/instructor-2.jpg' },
  { url: 'https://i.pravatar.cc/150?u=inst-3', path: 'placeholders/avatars/instructor-3.jpg' },
  { url: 'https://i.pravatar.cc/150?u=inst-4', path: 'placeholders/avatars/instructor-4.jpg' },
  // User Avatars
  { url: 'https://i.pravatar.cc/150?u=1', path: 'placeholders/avatars/user-1.jpg' },
  { url: 'https://i.pravatar.cc/150?u=2', path: 'placeholders/avatars/user-2.jpg' },
  { url: 'https://i.pravatar.cc/150?u=3', path: 'placeholders/avatars/user-3.jpg' },
  { url: 'https://i.pravatar.cc/150?u=4', path: 'placeholders/avatars/user-4.jpg' },
];

/**
 * Downloads a file from a URL to a specific output path with retry logic.
 */
async function downloadFile(url: string, outputPath: string, retries = 3): Promise<void> {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const response = await axios({
        method: 'get',
        url,
        responseType: 'stream',
        timeout: 10000, // 10 seconds timeout
      });

      const writer = createWriteStream(outputPath);
      response.data.pipe(writer);
      await finished(writer);
      return;
    } catch (error) {
      if (attempt === retries) {
        throw new Error(`Failed to download ${url} after ${retries} attempts: ${(error as Error).message}`);
      }
      console.warn(`  ⚠️ Attempt ${attempt} failed for ${url}. Retrying...`);
      // Exponential backoff
      await new Promise(resolve => setTimeout(resolve, 1000 * attempt));
    }
  }
}

async function main() {
  console.log('🚀 Starting asset download process...');
  let processed = 0;
  let completed = 0;
  const total = ASSETS_TO_DOWNLOAD.length;

  for (const asset of ASSETS_TO_DOWNLOAD) {
    processed++;
    const fullPath = join(ASSETS_BASE_DIR, asset.path);
    const dir = dirname(fullPath);

    if (!existsSync(dir)) {
      await mkdir(dir, { recursive: true });
    }

    try {
      await downloadFile(asset.url, fullPath);
      completed++;
      const percentage = Math.round((processed / total) * 100);
      process.stdout.write(`\r[${processed}/${total}] (${percentage}%) ✅ ${asset.path}`);
    } catch (error) {
      process.stdout.write('\n');
      console.error(`[${processed}/${total}] ❌ Failed to download ${asset.path}:`, (error as Error).message);
    }
  }

  process.stdout.write('\n');
  console.log(`\n✨ Download process complete. ${completed}/${total} assets downloaded.`);
}

main().catch(err => {
  console.error('\nFatal error:', err);
  process.exit(1);
});
