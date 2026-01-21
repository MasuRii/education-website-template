import { existsSync, readdirSync, statSync, unlinkSync } from 'fs';
import { readFile } from 'fs/promises';
import { join, relative } from 'path';

/**
 * scripts/clean-assets.ts
 * 
 * Maintenance script to remove orphaned files from the assets directory.
 * An orphaned file is any file in public/assets/ that is not tracked 
 * in the asset-manifest.json.
 * 
 * Refs: TASK-10.4
 */

const ASSETS_BASE_DIR = join(process.cwd(), 'apps', 'astro-web', 'public', 'assets');
const MANIFEST_PATH = join(ASSETS_BASE_DIR, 'asset-manifest.json');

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

async function cleanAssets() {
  console.log('🧹 Starting asset cleanup process...');

  if (!existsSync(MANIFEST_PATH)) {
    console.error('❌ Manifest file not found. Nothing to clean.');
    return;
  }

  try {
    const content = await readFile(MANIFEST_PATH, 'utf-8');
    const manifest = JSON.parse(content);
    const manifestPaths = new Set(Object.keys(manifest));

    const allPhysicalFiles = getAllFiles(ASSETS_BASE_DIR)
      .filter(f => !f.endsWith('.json') && !f.endsWith('.log')) // Keep manifest and logs
      .map(f => relative(ASSETS_BASE_DIR, f).replace(/\\/g, '/'));

    const orphanedFiles = allPhysicalFiles.filter(f => !manifestPaths.has(f));

    if (orphanedFiles.length === 0) {
      console.log('✨ No orphaned assets found. Everything is tidy.');
      return;
    }

    console.log(`\nFound ${orphanedFiles.length} orphaned files. Cleaning up...`);

    let deletedCount = 0;
    for (const orphanedPath of orphanedFiles) {
      const fullPath = join(ASSETS_BASE_DIR, orphanedPath);
      try {
        if (existsSync(fullPath)) {
          unlinkSync(fullPath);
          console.log(`  🗑️ Deleted: ${orphanedPath}`);
          deletedCount++;
        }
      } catch (error) {
        console.error(`  ❌ Failed to delete ${orphanedPath}:`, (error as Error).message);
      }
    }

    console.log(`\n✅ Cleanup complete. ${deletedCount} files removed.`);

  } catch (error) {
    console.error('❌ Failed to clean assets:', (error as Error).message);
    process.exit(1);
  }
}

cleanAssets().catch(err => {
  console.error('\nFatal error during cleanup:', err);
  process.exit(1);
});
