const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const outputDir = 'src/assets/images/courses';

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

async function createPlaceholder(filename, text, width = 1600, height = 900) {
  const filePath = path.join(outputDir, filename);
  const svg = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#e2e8f0" />
      <text x="50%" y="50%" font-family="Arial" font-size="48" fill="#475569" text-anchor="middle" dominant-baseline="middle">
        ${text}
      </text>
      <text x="50%" y="60%" font-family="Arial" font-size="24" fill="#64748b" text-anchor="middle" dominant-baseline="middle">
        ${width}x${height}
      </text>
    </svg>
  `;

  await sharp(Buffer.from(svg)).webp().toFile(filePath);
  console.log(`Created ${filePath}`);
}

async function main() {
  const courses = [
    { id: '1', name: 'Introduction to Computer Science' },
    { id: '2', name: 'Advanced Web Development' },
    { id: '3', name: 'Data Structures and Algorithms' },
    { id: '4', name: 'Machine Learning Fundamentals' },
  ];

  for (const course of courses) {
    await createPlaceholder(`course-${course.id}.webp`, course.name);
  }
}

main().catch(console.error);
