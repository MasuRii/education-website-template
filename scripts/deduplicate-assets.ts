import { existsSync, unlinkSync } from 'fs';
import { readFile, writeFile } from 'fs/promises';
import { join } from 'path';

/**
 * scripts/deduplicate-assets.ts
 * 
 * Identifies and removes duplicate assets (identical checksums) from the manifest
 * and filesystem. Keeps the first occurrence and removes others.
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

async function deduplicateAssets() {
  console.log('🧹 Starting asset deduplication process...');

  if (!existsSync(MANIFEST_PATH)) {
    console.error('❌ Manifest file not found. Nothing to deduplicate.');
    return;
  }

  try {
    const content = await readFile(MANIFEST_PATH, 'utf-8');
    const manifest: Record<string, ManifestEntry> = JSON.parse(content);
    const entries = Object.values(manifest);

    const seenChecksums = new Map<string, string>(); // sha256 -> first path
    const duplicates: string[] = [];

    for (const entry of entries) {
      if (seenChecksums.has(entry.sha256)) {
        duplicates.push(entry.path);
        console.warn(`  ⚠️ Duplicate found: ${entry.path} is identical to ${seenChecksums.get(entry.sha256)}`);
      } else {
        seenChecksums.set(entry.sha256, entry.path);
      }
    }

    if (duplicates.length === 0) {
      console.log('✨ No duplicate assets found.');
      return;
    }

    console.log(`\nFound ${duplicates.length} duplicate assets. Cleaning up...`);

    for (const dupPath of duplicates) {
      const fullPath = join(ASSETS_BASE_DIR, dupPath);
      
      // Remove from manifest
      delete manifest[dupPath];
      
      // Remove from filesystem if it exists
      if (existsSync(fullPath)) {
        unlinkSync(fullPath);
        console.log(`  🗑️ Deleted ${dupPath}`);
      } else {
        console.log(`  ℹ️ ${dupPath} already missing from disk, removed from manifest.`);
      }
    }

    // Save updated manifest
    await writeFile(MANIFEST_PATH, JSON.stringify(manifest, null, 2));
    console.log('\n✅ Deduplication complete. Manifest updated.');

  } catch (error) {
    console.error('❌ Failed to deduplicate assets:', (error as Error).message);
  }
}

deduplicateAssets().catch(console.error);
