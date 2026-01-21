import { existsSync } from 'fs';
import { readFile } from 'fs/promises';
import { join } from 'path';

/**
 * scripts/list-assets.ts
 * 
 * Displays all managed assets tracked in the manifest, including their paths,
 * URLs, and checksums.
 * 
 * Refs: TASK-10.2
 */

interface ManifestEntry {
  url: string;
  path: string;
  sha256: string;
  md5: string;
  lastUpdated: string;
}

const ASSETS_BASE_DIR = join(process.cwd(), 'apps', 'astro-web', 'public', 'assets');
const MANIFEST_PATH = join(ASSETS_BASE_DIR, 'asset-manifest.json');

async function listAssets() {
  console.log('📋 Listing managed assets...\n');

  if (!existsSync(MANIFEST_PATH)) {
    console.error('❌ Manifest file not found. Run "bun run assets:download" first.');
    return;
  }

  try {
    const content = await readFile(MANIFEST_PATH, 'utf-8');
    const manifest: Record<string, ManifestEntry> = JSON.parse(content);
    const entries = Object.values(manifest);

    if (entries.length === 0) {
      console.log('No assets tracked in manifest.');
      return;
    }

    console.log(`Found ${entries.length} tracked assets:\n`);
    
    // Print header
    console.log(`${'PATH'.padEnd(50)} | ${'SHA256 (prefix)'.padEnd(16)} | ${'LAST UPDATED'}`);
    console.log('-'.repeat(90));

    entries.forEach(entry => {
      const shaPrefix = entry.sha256.substring(0, 12);
      console.log(`${entry.path.padEnd(50)} | ${shaPrefix.padEnd(16)} | ${entry.lastUpdated}`);
    });

    console.log('\n✨ Use "bun run assets:verify" to check file integrity.');
  } catch (error) {
    console.error('❌ Failed to read or parse manifest:', (error as Error).message);
  }
}

listAssets().catch(console.error);
