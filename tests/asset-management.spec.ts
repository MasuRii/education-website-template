import { expect,test } from '@playwright/test';
import { execSync } from 'child_process';
import { existsSync, mkdirSync, readFileSync, renameSync, unlinkSync,writeFileSync } from 'fs';
import { join } from 'path';

/**
 * tests/asset-management.spec.ts
 * 
 * Integration tests for asset management scripts.
 * Verifies downloading, manifest generation, checksum validation,
 * and health checks.
 * 
 * Refs: TASK-11.6
 */

const ASSETS_BASE_DIR = join(process.cwd(), 'apps', 'astro-web', 'public', 'assets');
const MANIFEST_PATH = join(ASSETS_BASE_DIR, 'asset-manifest.json');

interface ManifestEntry {
  url: string;
  path: string;
  sha256: string;
  md5: string;
  lastUpdated: string;
  isFallback?: boolean;
}

test.describe('Asset Management Integration', () => {
  // Ensure tests run sequentially as they share the same manifest and assets directory
  test.describe.configure({ mode: 'serial' });

  // Increase timeout as downloading assets can take time
  test.setTimeout(180000);

  test.beforeAll(async () => {
    // Ensure the assets directory exists
    if (!existsSync(ASSETS_BASE_DIR)) {
      mkdirSync(ASSETS_BASE_DIR, { recursive: true });
    }
  });

  test('should download assets and generate a valid manifest', async () => {
    console.log('Running assets:download...');
    const output = execSync('bun run assets:download').toString();
    
    expect(output).toContain('Asset management complete');
    expect(existsSync(MANIFEST_PATH)).toBe(true);
    
    const manifest = JSON.parse(readFileSync(MANIFEST_PATH, 'utf-8')) as Record<string, ManifestEntry>;
    expect(Object.keys(manifest).length).toBeGreaterThan(0);
    
    // Verify structure of a manifest entry
    const firstEntry = Object.values(manifest)[0];
    expect(firstEntry).toHaveProperty('url');
    expect(firstEntry).toHaveProperty('path');
    expect(firstEntry).toHaveProperty('sha256');
    expect(firstEntry).toHaveProperty('md5');
    expect(firstEntry).toHaveProperty('lastUpdated');
    
    // Verify file actually exists on disk
    expect(existsSync(join(ASSETS_BASE_DIR, firstEntry.path))).toBe(true);
  });

  test('should verify checksums and detect corruption', async () => {
    // 1. Run verification on clean state
    console.log('Running assets:verify (clean state)...');
    const cleanOutput = execSync('bun run assets:verify').toString();
    expect(cleanOutput).toContain('All assets verified successfully');
    
    // 2. Corrupt a file
    const manifest = JSON.parse(readFileSync(MANIFEST_PATH, 'utf-8')) as Record<string, ManifestEntry>;
    const firstPath = Object.keys(manifest)[0];
    const fullPath = join(ASSETS_BASE_DIR, firstPath);
    
    const originalContent = readFileSync(fullPath);
    writeFileSync(fullPath, 'corrupted content at ' + Date.now());
    
    // 3. Run verification (should fail)
    console.log('Running assets:verify (corrupted state)...');
    try {
      execSync('bun run assets:verify 2>&1');
      throw new Error('Verification should have failed for corrupted file');
    } catch (error: unknown) {
      const output = (error as { stdout?: Buffer }).stdout?.toString() || '';
      expect(output).toContain('[CORRUPT]');
    } finally {
      // Restore original content
      writeFileSync(fullPath, originalContent);
    }
  });

  test('should detect missing files', async () => {
    const manifest = JSON.parse(readFileSync(MANIFEST_PATH, 'utf-8')) as Record<string, ManifestEntry>;
    const firstPath = Object.keys(manifest)[0];
    const fullPath = join(ASSETS_BASE_DIR, firstPath);
    
    // Temporarily "remove" file (rename it)
    const tempPath = fullPath + '.bak';
    renameSync(fullPath, tempPath);
    
    try {
      console.log('Running assets:verify (missing file state)...');
      execSync('bun run assets:verify 2>&1');
      throw new Error('Verification should have failed for missing file');
    } catch (error: unknown) {
      const output = (error as { stdout?: Buffer }).stdout?.toString() || '';
      expect(output).toContain('[MISSING]');
    } finally {
      // Restore
      renameSync(tempPath, fullPath);
    }
  });

  test('should handle duplicate detection in download script', async () => {
    console.log('Running assets:download again to test duplicate detection...');
    const output = execSync('bun run assets:download').toString();
    
    // It should report skipped assets
    expect(output).toContain('skipped');
    expect(output).toContain('Asset management complete');
  });

  test('should run asset health check successfully', async () => {
    console.log('Running assets:health...');
    const output = execSync('bun run assets:health').toString();
    
    expect(output).toContain('Asset health check complete');
    expect(output).toContain('Healthy:');
  });

  test('should detect orphaned files in health check', async () => {
    const orphanPath = join(ASSETS_BASE_DIR, 'orphaned-file-test.txt');
    writeFileSync(orphanPath, 'I am an orphan');
    
    try {
      console.log('Running assets:health (with orphan)...');
      const output = execSync('bun run assets:health 2>&1').toString();
      expect(output).toContain('orphaned files');
      expect(output).toContain('orphaned-file-test.txt');
    } finally {
      if (existsSync(orphanPath)) {
        unlinkSync(orphanPath);
      }
    }
  });

  test('should deduplicate assets', async () => {
    const manifest = JSON.parse(readFileSync(MANIFEST_PATH, 'utf-8')) as Record<string, ManifestEntry>;
    const keys = Object.keys(manifest);
    if (keys.length < 1) return;

    const firstKey = keys[0];
    const firstEntry = manifest[firstKey];
    
    // Manually add a duplicate entry to manifest
    const dupKey = 'test/duplicate-asset.jpg';
    const dupFullPath = join(ASSETS_BASE_DIR, dupKey);
    const dupDir = join(ASSETS_BASE_DIR, 'test');
    
    if (!existsSync(dupDir)) {
      mkdirSync(dupDir, { recursive: true });
    }
    
    // Copy the file
    writeFileSync(dupFullPath, readFileSync(join(ASSETS_BASE_DIR, firstEntry.path)));
    
    // Add to manifest
    manifest[dupKey] = {
      ...firstEntry,
      path: dupKey,
      url: 'https://example.com/duplicate'
    };
    writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2));
    
    try {
      console.log('Running assets:deduplicate...');
      const output = execSync('bun run assets:deduplicate 2>&1').toString();
      expect(output).toContain('Duplicate found');
      expect(output).toContain('Deduplication complete');
      
      // Verify file is gone and manifest updated
      expect(existsSync(dupFullPath)).toBe(false);
      const updatedManifest = JSON.parse(readFileSync(MANIFEST_PATH, 'utf-8')) as Record<string, ManifestEntry>;
      expect(updatedManifest).not.toHaveProperty(dupKey);
    } finally {
      if (existsSync(dupFullPath)) {
        unlinkSync(dupFullPath);
      }
    }
  });
});
