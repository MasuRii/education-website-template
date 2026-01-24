const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

async function generate() {
  const publicDir = path.join(__dirname, '..', 'public');
  const imagesDir = path.join(publicDir, 'images');

  if (!fs.existsSync(imagesDir)) {
    fs.mkdirSync(imagesDir, { recursive: true });
  }

  // Generate favicon.ico (as a PNG internally)
  const faviconSvg = `
    <svg width="32" height="32" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#0047AB" />
      <text x="50%" y="55%" font-family="Arial" font-size="20" font-weight="bold" fill="white" text-anchor="middle" dominant-baseline="middle">E</text>
    </svg>
  `;
  await sharp(Buffer.from(faviconSvg))
    .png()
    .toFile(path.join(publicDir, 'favicon.ico'));

  // Generate og-image.webp
  const ogSvg = `
    <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#0047AB" />
      <text x="50%" y="45%" font-family="Arial" font-size="80" font-weight="bold" fill="white" text-anchor="middle" dominant-baseline="middle">EduPlatform</text>
      <text x="50%" y="58%" font-family="Arial" font-size="40" fill="white" text-anchor="middle" dominant-baseline="middle">Modern Education Template</text>
    </svg>
  `;
  await sharp(Buffer.from(ogSvg))
    .webp()
    .toFile(path.join(imagesDir, 'og-image.webp'));

  console.log('Site assets generated successfully.');
}

generate().catch(console.error);
