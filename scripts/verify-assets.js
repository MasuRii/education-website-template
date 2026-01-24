const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const sharp = require('sharp');

const IMAGE_DIR = path.join(process.cwd(), 'public/images');
const LOG_FILE = path.join(process.cwd(), 'asset-audit.log');

const results = {
  scanned: 0,
  duplicates: [],
  corrupted: [],
  undersized: [],
  hashes: new Map(), // hash -> [filepaths]
};

function getFileHash(filePath) {
  const content = fs.readFileSync(filePath);
  return crypto.createHash('sha256').update(content).digest('hex');
}

async function checkImageMetadata(fullPath, relativePath) {
  if (fullPath.endsWith('.svg')) return;

  try {
    const metadata = await sharp(fullPath).metadata();
    if (metadata.width < 800 || metadata.height < 600) {
      results.undersized.push(
        `${relativePath}: ${metadata.width}x${metadata.height}`
      );
    }
  } catch (err) {
    results.corrupted.push(
      `${relativePath}: Sharp failed to read - ${err.message}`
    );
  }
}

async function processFile(fullPath) {
  results.scanned++;
  const relativePath = path.relative(IMAGE_DIR, fullPath);

  try {
    const hash = getFileHash(fullPath);
    const existing = results.hashes.get(hash) || [];
    results.hashes.set(hash, [...existing, relativePath]);
  } catch (err) {
    results.corrupted.push(
      `${relativePath}: Failed to read/hash - ${err.message}`
    );
  }

  await checkImageMetadata(fullPath, relativePath);
}

async function scanDirectory(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await scanDirectory(fullPath);
    } else if (
      entry.isFile() &&
      /\.(webp|jpg|jpeg|png|svg)$/i.test(entry.name)
    ) {
      await processFile(fullPath);
    }
  }
}

function generateReport() {
  for (const [hash, paths] of results.hashes.entries()) {
    if (paths.length > 1) {
      results.duplicates.push(paths);
    }
  }

  let report = `Asset Audit Report - ${new Date().toISOString()}\n`;
  report += `Total files scanned: ${results.scanned}\n\n`;

  report += `--- Duplicates (${results.duplicates.length}) ---\n`;
  results.duplicates.forEach((group) => {
    report += `Group: ${group.join(', ')}\n`;
  });

  report += `\n--- Corrupted/Invalid (${results.corrupted.length}) ---\n`;
  results.corrupted.forEach((err) => {
    report += `${err}\n`;
  });

  report += `\n--- Undersized (<800x600) (${results.undersized.length}) ---\n`;
  results.undersized.forEach((msg) => {
    report += `${msg}\n`;
  });

  return report;
}

async function run() {
  console.log(`Scanning ${IMAGE_DIR}...`);
  if (!fs.existsSync(IMAGE_DIR)) {
    console.error('Images directory not found!');
    process.exit(1);
  }

  await scanDirectory(IMAGE_DIR);
  const logContent = generateReport();

  fs.writeFileSync(LOG_FILE, logContent);
  console.log(`Audit complete. Results written to ${LOG_FILE}`);

  if (
    results.duplicates.length > 0 ||
    results.corrupted.length > 0 ||
    results.undersized.length > 0
  ) {
    console.warn('Issues found. Check asset-audit.log for details.');
  } else {
    console.log('No issues found!');
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
