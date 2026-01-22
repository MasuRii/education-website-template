import axios from 'axios';
import { execSync } from 'child_process';
import { createHash } from 'crypto';
import { createReadStream, createWriteStream, existsSync } from 'fs';
import { appendFile, mkdir, readFile, writeFile } from 'fs/promises';
import { dirname, join } from 'path';
import { finished } from 'stream/promises';

/**
 * scripts/download-assets.ts
 * 
 * Asset download and management script with retry logic, timeout handling,
 * and progress tracking. Now includes checksum generation, manifest management,
 * and 404 detection with curl.
 * 
 * Refs: TASK-10, TASK-10.1, TASK-10.2, TASK-10.3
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
  isFallback?: boolean;
}

const ASSETS_BASE_DIR = join(process.cwd(), 'apps', 'astro-web', 'public', 'assets');
const MANIFEST_PATH = join(ASSETS_BASE_DIR, 'asset-manifest.json');
const LOG_404_PATH = join(ASSETS_BASE_DIR, '404-assets.log');

const USER_AGENTS = [
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36',
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  'curl/8.4.0'
];

// 1x1 transparent GIF as fallback
const FALLBACK_IMAGE_BASE64 = 'R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

const ASSETS_TO_DOWNLOAD: Asset[] = [

  // Course Thumbnails
  { url: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800', path: 'placeholders/courses/course-1.jpg' },
  { url: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800', path: 'placeholders/courses/course-2.jpg' },
  { url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800', path: 'placeholders/courses/course-3.jpg' },
  { url: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800', path: 'placeholders/courses/course-4.jpg' },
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
 * Checks a URL using curl and returns the HTTP status code.
 * Supports redirects and custom timeouts.
 */
function checkUrlWithCurl(url: string, userAgent: string): number {
  try {
    // On Windows, /dev/null might not work, use NUL
    const nullDevice = process.platform === 'win32' ? 'NUL' : '/dev/null';
    const winCommand = `curl -o ${nullDevice} -s -w "%{http_code}" -L --max-time 10 -A "${userAgent}" "${url}"`;
    
    const output = execSync(winCommand).toString().trim();
    return parseInt(output, 10);
  } catch (error) {
    console.error(`  ⚠️ Curl check failed for ${url}:`, (error as Error).message);
    return 0;
  }
}


/**
 * Downloads a file from a URL to a specific output path with retry logic,
 * user-agent rotation, and 404 detection.
 */
async function downloadFile(url: string, outputPath: string, retries = 3): Promise<{ success: boolean, status: number }> {
  for (let attempt = 1; attempt <= retries; attempt++) {
    const userAgent = (USER_AGENTS[(attempt - 1) % USER_AGENTS.length] || USER_AGENTS[0]) as string;
    
    // Step 1 & 2: Check status with curl
    const statusCode = checkUrlWithCurl(url, userAgent);
    
    if (statusCode === 404) {
      await appendFile(LOG_404_PATH, `[${new Date().toISOString()}] 404 Not Found: ${url}\n`);
      return { success: false, status: 404 };
    }

    if (statusCode >= 200 && statusCode < 300) {
      try {
        const response = await axios({
          method: 'get',
          url,
          responseType: 'stream',
          timeout: 10000,
          headers: { 'User-Agent': userAgent }
        });

        const writer = createWriteStream(outputPath);
        response.data.pipe(writer);
        await finished(writer);
        return { success: true, status: statusCode };
      } catch (error) {
        if (attempt === retries) {
          let status = 500;
          if (axios.isAxiosError(error) && error.response) {
            status = error.response.status;
          }
          return { success: false, status };
        }
      }
    }


    if (attempt < retries) {
      console.warn(`\n  ⚠️ Attempt ${attempt} failed for ${url} (Status: ${statusCode}). Retrying with different UA...`);
      await new Promise(resolve => setTimeout(resolve, 1000 * attempt));
    }
  }
  
  return { success: false, status: 0 };
}

/**
 * Creates a fallback placeholder image.
 */
async function createFallback(outputPath: string): Promise<void> {
  const buffer = Buffer.from(FALLBACK_IMAGE_BASE64, 'base64');
  await writeFile(outputPath, buffer);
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
async function updateManifest(asset: Asset, checksums: { sha256: string, md5: string }, isFallback: boolean = false): Promise<void> {
  const manifest = await readManifest();

  manifest[asset.path] = {
    url: asset.url,
    path: asset.path,
    sha256: checksums.sha256,
    md5: checksums.md5,
    lastUpdated: new Date().toISOString(),
    isFallback,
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
  let fallbacks = 0;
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
      const result = await downloadFile(asset.url, fullPath);
      
      if (!result.success) {
        process.stdout.write('\n');
        console.warn(`[${processed}/${total}] ⚠️  Using fallback for ${asset.path} (Status: ${result.status})`);
        await createFallback(fullPath);
        fallbacks++;
      } else {
        completed++;
      }
      
      // Generate checksums and update manifest
      const checksums = await generateChecksums(fullPath);
      await updateManifest(asset, checksums, !result.success);
      
      const percentage = Math.round((processed / total) * 100);
      const icon = result.success ? '✅' : '🛠️ ';
      process.stdout.write(`\r[${processed}/${total}] (${percentage}%) ${icon} ${asset.path} (checksummed)`);
    } catch (error) {
      process.stdout.write('\n');
      console.error(`[${processed}/${total}] ❌ Failed to download or process ${asset.path}:`, (error as Error).message);
    }
  }

  process.stdout.write('\n');
  console.log(`\n✨ Asset management complete. ${completed} downloaded, ${fallbacks} fallbacks, ${skipped} skipped, ${total} total.`);
}


main().catch(err => {
  console.error('\nFatal error:', err);
  process.exit(1);
});
