const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const facultyDir = 'src/assets/images/profiles/faculty';
const studentDir = 'src/assets/images/profiles/students';

[facultyDir, studentDir].forEach((dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

async function createPlaceholder(
  dir,
  filename,
  text,
  width = 400,
  height = 400
) {
  const filePath = path.join(dir, filename);
  const svg = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#f1f5f9" />
      <circle cx="50%" cy="40%" r="20%" fill="#cbd5e1" />
      <path d="M 20% 90% Q 50% 60% 80% 90%" fill="#cbd5e1" />
      <text x="50%" y="85%" font-family="Arial" font-size="24" fill="#64748b" text-anchor="middle" dominant-baseline="middle">
        ${text}
      </text>
    </svg>
  `;

  await sharp(Buffer.from(svg)).webp().toFile(filePath);
  console.log(`Created ${filePath}`);
}

async function main() {
  const faculty = [
    { id: '1', name: 'Dr. Sarah Wilson' },
    { id: '2', name: 'Prof. Michael Chen' },
    { id: '3', name: 'Dr. Emily Brown' },
  ];

  const students = [
    { id: '1', name: 'Alex Johnson' },
    { id: '2', name: 'Maria Garcia' },
    { id: '3', name: 'James Smith' },
  ];

  for (const person of faculty) {
    await createPlaceholder(
      facultyDir,
      `faculty-${person.id}.webp`,
      person.name
    );
  }

  for (const person of students) {
    await createPlaceholder(
      studentDir,
      `student-${person.id}.webp`,
      person.name
    );
  }
}

main().catch(console.error);
