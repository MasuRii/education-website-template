const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const dirs = [
  'public/images/faculty',
  'public/images/courses',
  'public/images/blog',
  'public/images/site',
];

dirs.forEach((dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

async function createPlaceholder(filePath, text) {
  const svg = `
    <svg width="800" height="600" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#cccccc" />
      <text x="50%" y="50%" font-family="Arial" font-size="24" fill="#333333" text-anchor="middle" dominant-baseline="middle">
        ${text}
      </text>
    </svg>
  `;

  await sharp(Buffer.from(svg)).webp().toFile(filePath);
}

const faculty = [
  'fac001',
  'fac002',
  'fac003',
  'fac004',
  'fac005',
  'fac006',
  'fac007',
  'fac008',
  'fac009',
  'fac010',
  'fac011',
  'fac012',
  'fac013',
  'fac014',
  'fac015',
];

const courses = [
  'cs101',
  'cs201',
  'cs305',
  'cs320',
  'cs450',
  'cs480',
  'cs220',
  'bus101',
  'bus202',
  'bus230',
  'bus303',
  'bus350',
  'bus404',
  'art101',
  'art110',
  'art120',
  'art202',
  'art303',
  'art404',
  'eco101',
];

const blogs = [
  '5-study-techniques',
  'balancing-work-life-code',
  'how-to-land-internship',
  'art-of-note-taking',
  'financial-wellness-101',
  'ai-in-classroom',
  'micro-credentials-rise',
  'interdisciplinary-learning',
  'sustainability-on-campus',
  'vr-labs-science-edu',
  'meet-dr-rodriguez',
  'canvas-to-code',
  'business-ethics-2026',
  'apps-for-social-good',
  'alumni-stories',
];

const site = [
  { id: 'campus-hero', text: 'Campus Hero' },
  { id: 'library', text: 'Library' },
  { id: 'lecture-hall', text: 'Lecture Hall' },
  { id: 'student-group-1', text: 'Student Group 1' },
  { id: 'lab-1', text: 'Lab 1' },
];

async function main() {
  for (const f of faculty) {
    await createPlaceholder(`public/images/faculty/${f}.webp`, `Faculty ${f}`);
  }
  for (const c of courses) {
    await createPlaceholder(
      `public/images/courses/${c}.webp`,
      `Course ${c.toUpperCase()}`
    );
  }
  for (const b of blogs) {
    await createPlaceholder(`public/images/blog/${b}.webp`, `Blog: ${b}`);
  }
  for (const s of site) {
    await createPlaceholder(`public/images/site/${s.id}.webp`, s.text);
  }
  console.log('Placeholders created.');
}

main().catch(console.error);
