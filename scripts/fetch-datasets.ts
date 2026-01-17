import axios from 'axios';
import { createWriteStream } from 'fs';
import { mkdir, writeFile } from 'fs/promises';
import { join } from 'path';
import { finished } from 'stream/promises';

/**
 * scripts/fetch-datasets.ts
 * 
 * This script handles fetching raw datasets from identified sources.
 * Due to authentication requirements for some platforms (like Kaggle),
 * this script focuses on direct URLs and providing a structure for manual data placement.
 * 
 * Refs: 2.3.1, 2.3.3, 2.3.5, 2.3.6
 */

const RAW_DATA_DIR = join(process.cwd(), 'scripts', 'data', 'raw');

interface DatasetSource {
  id: string;
  name: string;
  url: string;
  type: 'csv' | 'json';
}

const SOURCES: DatasetSource[] = [
  {
    id: 'udemy-courses',
    name: 'Udemy Courses (Top 15k)',
    url: 'https://raw.githubusercontent.com/MasuRii/education-website-template/main/docs/research/placeholders/udemy.csv', // Placeholder until direct link identified
    type: 'csv',
  },
  {
    id: 'mooc-lectures',
    name: 'MOOC Lecture Dataset',
    url: 'https://raw.githubusercontent.com/MasuRii/education-website-template/main/docs/research/placeholders/mooc.csv',
    type: 'csv',
  },
];

async function downloadFile(url: string, outputPath: string): Promise<void> {
  const response = await axios({
    method: 'get',
    url: url,
    responseType: 'stream',
    timeout: 30000,
  });

  const writer = createWriteStream(outputPath);
  response.data.pipe(writer);
  await finished(writer);
}

async function main() {
  console.log('🚀 Starting dataset fetch process...');

  try {
    await mkdir(RAW_DATA_DIR, { recursive: true });
    console.log(`📁 Created raw data directory: ${RAW_DATA_DIR}`);

    for (const source of SOURCES) {
      const fileName = `${source.id}.${source.type}`;
      const outputPath = join(RAW_DATA_DIR, fileName);

      console.log(`📥 Fetching ${source.name}...`);
      
      try {
        // In a real scenario, we'd use the actual URL. 
        // For this template, we'll try to download if URL is likely valid,
        // otherwise we create a placeholder.
        if (source.url.includes('placeholders')) {
          await writeFile(outputPath, `placeholder data for ${source.id}`);
        } else {
          await downloadFile(source.url, outputPath);
        }
        console.log(`✅ Saved to ${fileName}`);

      } catch (error) {
        console.error(`❌ Failed to fetch ${source.name}:`, (error as Error).message);
      }
    }

    console.log('✨ Dataset fetch process completed.');
  } catch (error) {
    console.error('💥 Fatal error:', error);
    process.exit(1);
  }
}

main();
