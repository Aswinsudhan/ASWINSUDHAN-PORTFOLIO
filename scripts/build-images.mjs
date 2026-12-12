// Builds optimized responsive WebP portraits and Open Graph preview from the processed studio portrait.
// pic1.jpeg = unchanged original selected photo; pic.png = studio-graded transparent RGBA portrait.
// Preserves pic.png's processed RGB lighting and clean alpha mask directly without re-extracting or degrading it.
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const OUT = 'public/assets';
mkdirSync(OUT, { recursive: true });

const processed = sharp('pic.png');
const { width } = await processed.metadata();

for (const w of [1100, 720, 420]) {
  const targetWidth = Math.min(w, width || w);
  await sharp('pic.png')
    .resize({ width: targetWidth, kernel: 'lanczos3' })
    .webp({ quality: 92, alphaQuality: 98 })
    .toFile(`${OUT}/portrait-${w}.webp`);
}

// Social share image (1200x630) on a dark crimson-lit obsidian backdrop
const portrait = await sharp('pic.png').resize({ height: 610, kernel: 'lanczos3' }).png().toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 4, background: '#07070a' } })
  .composite([
    {
      input: Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
        <defs><radialGradient id="g" cx="78%" cy="45%" r="48%"><stop offset="0" stop-color="#e5132b" stop-opacity="0.48"/><stop offset="1" stop-color="#e5132b" stop-opacity="0"/></radialGradient></defs>
        <rect width="1200" height="630" fill="url(#g)"/>
      </svg>`),
    },
    { input: portrait, gravity: 'southeast' },
    {
      input: Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
        <text x="64" y="290" font-family="Impact, 'Arial Narrow', sans-serif" font-size="108" fill="#f4f1ec" letter-spacing="3">ASWINSUDHAN K</text>
        <text x="68" y="344" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="24" fill="#ff3d5a" letter-spacing="15">THE SERIES</text>
        <text x="68" y="410" font-family="Helvetica, Arial, sans-serif" font-weight="600" font-size="18" fill="#a7a6ad" letter-spacing="4">B.TECH CSBS • SOFTWARE • ARTIFICIAL INTELLIGENCE</text>
      </svg>`),
    },
  ])
  .jpeg({ quality: 88 })
  .toFile(`${OUT}/og-image.jpg`);

console.log('images built');
