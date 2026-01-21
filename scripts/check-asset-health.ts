import { execSync } from 'child_process';
import { createHash } from 'crypto';
import { createReadStream, existsSync, readdirSync, statSync } from 'fs';
import { readFile } from 'fs/promises';
import { join, relative } from 'path';

/**
 * scripts/check-asset-health.ts
 * 
 * Comprehensive health check for managed assets:
 * 1. Verifies manifest integrity.
 * 2. Checks filesystem existence.
 * 3. Validates checksums (detects corruption).
 * 4. Checks remote URL status using curl.
 * 5. Detects duplicates and orphaned files.
 * 
 * Refs: TASK-10.4
 */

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

/**
 * Generates SHA-256 checksum for a file.
 */
async function generateSHA256(filePath: string): Promise<string> {
  const hash = createHash('sha256');
  const stream = createReadStream(filePath);

  return new Promise((resolve, reject) => {
    stream.on('data', (data) => hash.update(data));
    stream.on('end', () => resolve(hash.digest('hex')));
    stream.on('error', reject);
  });
}

/**
 * Checks a URL using curl and returns the HTTP status code.
 */
function checkUrlWithCurl(url: string): number {
  try {
    const nullDevice = process.platform === 'win32' ? 'NUL' : '/dev/null';
    const command = `curl -o ${nullDevice} -s -w "%{http_code}" -L --max-time 5 "${url}"`;
    const output = execSync(command).toString().trim();
    return parseInt(output, 10);
  } catch {
    return 0;
  }
}

/**
 * Recursively gets all files in a directory.
 */
function getAllFiles(dir: string, fileList: string[] = []): string[] {
  if (!existsSync(dir)) return fileList;
  const files = readdirSync(dir);
  for (const file of files) {
    const name = join(dir, file);
    if (statSync(name).isDirectory()) {
      getAllFiles(name, fileList);
    } else {
      fileList.push(name);
    }
  }
  return fileList;
}

async function checkHealth() {
  console.log('🏥 Starting comprehensive asset health check...');

  if (!existsSync(MANIFEST_PATH)) {
    console.error('❌ Manifest file not found. Run download-assets first.');
    process.exit(1);
  }

  let manifest: Record<string, ManifestEntry>;
  try {
    const content = await readFile(MANIFEST_PATH, 'utf-8');
    manifest = JSON.parse(content);
  } catch (error) {
    console.error('❌ Failed to parse manifest:', (error as Error).message);
    process.exit(1);
  }

  const entries = Object.values(manifest);
  const totalAssets = entries.length;
  let healthy = 0;
  let corrupt = 0;
  let missing = 0;
  let deadUrls = 0;
  let fallbacks = 0;

  console.log(`\nChecking ${totalAssets} manifest entries...`);

  for (const entry of entries) {
    const fullPath = join(ASSETS_BASE_DIR, entry.path);
    let isHealthy = true;

    // 1. Check existence
    if (!existsSync(fullPath)) {
      console.error(`❌ [MISSING] ${entry.path}`);
      missing++;
      continue;
    }

    // 2. Check integrity (checksum)
    try {
      const currentSHA256 = await generateSHA256(fullPath);
      if (currentSHA256 !== entry.sha256) {
        console.error(`❌ [CORRUPT] ${entry.path} (Checksum mismatch)`);
        isHealthy = false;
        corrupt++;
      }
    } catch (error) {
      console.error(`❌ [ERROR] Could not checksum ${entry.path}:`, (error as Error).message);
      isHealthy = false;
      corrupt++;
    }

    // 3. Check remote status (sampling or all)
    const statusCode = checkUrlWithCurl(entry.url);
    if (statusCode !== 200 && statusCode !== 304) {
      console.warn(`⚠️ [DEAD URL] ${entry.url} (Status: ${statusCode})`);
      deadUrls++;
      // Not necessarily unhealthy for the local file, but worth reporting
    }

    if (entry.isFallback) {
      fallbacks++;
    }

    if (isHealthy) {
      healthy++;
    }
  }

  // 4. Detect duplicates (by checksum)
  const checksumMap = new Map<string, string[]>();
  for (const entry of entries) {
    if (!checksumMap.has(entry.sha256)) {
      checksumMap.set(entry.sha256, []);
    }
    checksumMap.get(entry.sha256)!.push(entry.path);
  }

  let duplicates = 0;
  for (const [hash, paths] of checksumMap.entries()) {
    if (paths.length > 1) {
      console.warn(`⚠️ [DUPLICATE] Checksum ${hash.substring(0, 8)}... shared by:`);
      paths.forEach(p => console.warn(`   - ${p}`));
      duplicates += (paths.length - 1);
    }
  }

  // 5. Detect orphaned files
  const allPhysicalFiles = getAllFiles(ASSETS_BASE_DIR)
    .filter(f => !f.endsWith('.json') && !f.endsWith('.log')) // Ignore manifest and logs
    .map(f => relative(ASSETS_BASE_DIR, f).replace(/\\/g, '/'));
  
  const manifestPaths = new Set(entries.map(e => e.path));
  const orphanedFiles = allPhysicalFiles.filter(f => !manifestPaths.has(f));

  if (orphanedFiles.length > 0) {
    console.warn(`\n⚠️ Found ${orphanedFiles.length} orphaned files (not in manifest):`);
    orphanedFiles.forEach(f => console.warn(`   - ${f}`));
  }

  console.log('\n--- Health Check Summary ---');
  console.log(`✅ Healthy:   ${healthy}`);
  console.log(`❌ Corrupt:   ${corrupt}`);
  console.log(`⚠️ Missing:   ${missing}`);
  console.log(`💀 Dead URLs: ${deadUrls}`);
  console.log(`🛠️ Fallbacks: ${fallbacks}`);
  console.log(`👯 Duplicates: ${duplicates}`);
  console.log(`🧹 Orphaned:  ${orphanedFiles.length}`);
  console.log(`Total:        ${totalAssets}`);

  if (corrupt > 0 || missing > 0) {
    console.error('\n❌ Critical health issues detected!');
    process.exit(1);
  }

  console.log('\n✨ Asset health check complete.');
}

checkHealth().catch(err => {
  console.error('\nFatal error during health check:', err);
  process.exit(1);
});
