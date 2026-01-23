import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// SVG template for the icon
const createIconSvg = (size) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#3b82f6"/>
      <stop offset="50%" style="stop-color:#8b5cf6"/>
      <stop offset="100%" style="stop-color:#6366f1"/>
    </linearGradient>
  </defs>
  <rect width="512" height="512" rx="96" fill="url(#bg)"/>
  <path d="M160 128 L160 384 L200 384 L200 280 L300 384 L360 384 L240 256 L350 128 L290 128 L200 232 L200 128 Z" fill="white"/>
  <path d="M280 200 C280 170 310 150 350 150 C390 150 420 170 420 200 C420 230 390 250 350 260 C310 270 280 290 280 320 C280 350 310 370 350 370 C390 370 420 350 420 320"
        fill="none" stroke="white" stroke-width="30" stroke-linecap="round"/>
</svg>`;

const sizes = [72, 96, 128, 144, 152, 192, 384, 512];
const iconsDir = path.join(__dirname, '../apps/web/public/icons');

// Ensure icons directory exists
if (!fs.existsSync(iconsDir)) {
  fs.mkdirSync(iconsDir, { recursive: true });
}

// For now, we'll save SVG files with size info in filename
// In production, you'd use sharp or canvas to convert to PNG
sizes.forEach(size => {
  const svgContent = createIconSvg(size);
  const filename = `icon-${size}x${size}.svg`;
  fs.writeFileSync(path.join(iconsDir, filename), svgContent);
  console.log(`Generated ${filename}`);
});

// Also create search and bookmark shortcut icons
const searchIconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96">
  <rect width="96" height="96" rx="16" fill="#3b82f6"/>
  <circle cx="40" cy="40" r="20" fill="none" stroke="white" stroke-width="6"/>
  <line x1="55" y1="55" x2="75" y2="75" stroke="white" stroke-width="6" stroke-linecap="round"/>
</svg>`;

const bookmarkIconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96">
  <rect width="96" height="96" rx="16" fill="#3b82f6"/>
  <path d="M24 16 L24 80 L48 64 L72 80 L72 16 Z" fill="white"/>
</svg>`;

fs.writeFileSync(path.join(iconsDir, 'search.svg'), searchIconSvg);
fs.writeFileSync(path.join(iconsDir, 'bookmark.svg'), bookmarkIconSvg);

console.log('Generated search.svg');
console.log('Generated bookmark.svg');
console.log('\\nNote: For production, convert SVG to PNG using sharp or online tools.');
console.log('Icons directory:', iconsDir);
