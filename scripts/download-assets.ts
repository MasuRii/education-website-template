import axios from 'axios';
import { createHash } from 'crypto';
import { createReadStream, createWriteStream, existsSync } from 'fs';
import { mkdir, readFile, writeFile } from 'fs/promises';
import { dirname, join } from 'path';
import { finished } from 'stream/promises';

/**
 * scripts/download-assets.ts
 * 
 * Asset download and management script with retry logic, timeout handling,
 * and progress tracking. Now includes checksum generation and manifest management.
 * 
 * Refs: TASK-10, TASK-10.1
 */

interface Asset {
  url: string;
  path: string;
}

interface ManifestEntry {
  url: string;
  path: string;
  sha256: string;
  md5: string;
  lastUpdated: string;
}

const ASSETS_BASE_DIR = join(process.cwd(), 'apps', 'astro-web', 'public', 'assets');
const MANIFEST_PATH = join(ASSETS_BASE_DIR, 'asset-manifest.json');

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

/**
 * Generates SHA-256 and MD5 checksums for a file.
 */
async function generateChecksums(filePath: string): Promise<{ sha256: string, md5: string }> {
  const sha256Hash = createHash('sha256');
  const md5Hash = createHash('md5');
  const stream = createReadStream(filePath);

  return new Promise((resolve, reject) => {
    stream.on('data', (data) => {
      sha256Hash.update(data);
      md5Hash.update(data);
    });
    stream.on('end', () => {
      resolve({
        sha256: sha256Hash.digest('hex'),
        md5: md5Hash.digest('hex'),
      });
    });
    stream.on('error', reject);
  });
}

/**
 * Updates the asset manifest with new asset metadata.
 */
async function updateManifest(asset: Asset, checksums: { sha256: string, md5: string }): Promise<void> {
  const manifest = await readManifest();

  manifest[asset.path] = {
    url: asset.url,
    path: asset.path,
    sha256: checksums.sha256,
    md5: checksums.md5,
    lastUpdated: new Date().toISOString(),
  };

  await writeFile(MANIFEST_PATH, JSON.stringify(manifest, null, 2));
}

/**
 * Reads the asset manifest.
 */
async function readManifest(): Promise<Record<string, ManifestEntry>> {
  if (existsSync(MANIFEST_PATH)) {
    try {
      const content = await readFile(MANIFEST_PATH, 'utf-8');
      return JSON.parse(content);
    } catch {
      console.warn('  ⚠️ Failed to read existing manifest. Creating new one.');
    }
  }
  return {};
}

async function main() {
  console.log('🚀 Starting asset download and manifest update process...');
  let processed = 0;
  let completed = 0;
  let skipped = 0;
  const total = ASSETS_TO_DOWNLOAD.length;

  const manifest = await readManifest();

  for (const asset of ASSETS_TO_DOWNLOAD) {
    processed++;
    const fullPath = join(ASSETS_BASE_DIR, asset.path);
    const dir = dirname(fullPath);

    if (!existsSync(dir)) {
      await mkdir(dir, { recursive: true });
    }

    // Duplicate detection: Check if URL already exists in manifest with valid file
    const existingEntry = Object.values(manifest).find(entry => entry.url === asset.url);
    if (existingEntry && existsSync(fullPath)) {
      try {
        const currentChecksums = await generateChecksums(fullPath);
        if (currentChecksums.sha256 === existingEntry.sha256) {
          skipped++;
          const percentage = Math.round((processed / total) * 100);
          process.stdout.write(`\r[${processed}/${total}] (${percentage}%) ⏭️  ${asset.path} (already exists, matching checksum)`);
          continue;
        }
      } catch {
        // If error generating checksum, proceed to download
      }
    }

    try {
      await downloadFile(asset.url, fullPath);
      
      // Generate checksums and update manifest
      const checksums = await generateChecksums(fullPath);
      await updateManifest(asset, checksums);
      
      completed++;
      const percentage = Math.round((processed / total) * 100);
      process.stdout.write(`\r[${processed}/${total}] (${percentage}%) ✅ ${asset.path} (checksummed)`);
    } catch (error) {
      process.stdout.write('\n');
      console.error(`[${processed}/${total}] ❌ Failed to download or process ${asset.path}:`, (error as Error).message);
    }
  }

  process.stdout.write('\n');
  console.log(`\n✨ Asset management complete. ${completed} downloaded, ${skipped} skipped, ${total} total.`);
}

main().catch(err => {
  console.error('\nFatal error:', err);
  process.exit(1);
});
