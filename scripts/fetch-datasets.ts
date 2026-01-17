import axios from 'axios';
import { parse } from 'csv-parse/sync';
import { createWriteStream, readFileSync } from 'fs';
import { mkdir, writeFile } from 'fs/promises';
import { join } from 'path';
import { finished } from 'stream/promises';

/**
 * scripts/fetch-datasets.ts
 * 
 * This script handles fetching raw datasets from identified sources and parsing them.
 * Due to authentication requirements for some platforms (like Kaggle),
 * this script focuses on direct URLs and providing a structure for manual data placement.
 * 
 * Refs: 2.3.1, 2.3.3, 2.3.4, 2.3.5, 2.3.6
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

async function downloadFile(url: string, outputPath: string, retries = 3, backoff = 1000): Promise<void> {
  try {
    const response = await axios({
      method: 'get',
      url: url,
      responseType: 'stream',
      timeout: 30000,
    });

    const writer = createWriteStream(outputPath);
    response.data.pipe(writer);
    await finished(writer);
  } catch (error) {
    if (retries > 0) {
      const isRetryable = axios.isAxiosError(error) && 
        (error.response?.status === 429 || error.response?.status === 503 || !error.response);
      
      if (isRetryable) {
        console.warn(`⚠️ Retrying download for ${url} (${retries} attempts left) after ${backoff}ms...`);
        await new Promise(resolve => setTimeout(resolve, backoff));
        return downloadFile(url, outputPath, retries - 1, backoff * 2);
      }
    }
    throw error;
  }
}

/**
 * Parses a dataset file based on its type.
 */
function parseDataset(filePath: string, type: 'csv' | 'json'): any[] {
  const content = readFileSync(filePath, 'utf-8');
  
  if (type === 'json') {
    return JSON.parse(content);
  }
  
  // CSV parsing with headers
  return parse(content, {
    columns: true,
    skip_empty_lines: true,
    cast: true,
  });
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
          // Create valid placeholder data for parsing test
          const placeholderData = source.type === 'csv' 
            ? 'id,name\n1,Placeholder 1\n2,Placeholder 2' 
            : '[{"id":1,"name":"Placeholder 1"}]';
          await writeFile(outputPath, placeholderData);
        } else {
          await downloadFile(source.url, outputPath);
        }
        console.log(`✅ Saved to ${fileName}`);

        // Demonstrate parsing
        const records = parseDataset(outputPath, source.type);
        console.log(`📊 Parsed ${records.length} records from ${fileName}`);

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
