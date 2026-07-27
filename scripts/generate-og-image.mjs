import sharp from 'sharp';
import { existsSync } from 'fs';

const WIDTH = 1200;
const HEIGHT = 630;
const OUT = 'public/og-image.png';

const heroPath = existsSync('src/assets/hero-students.webp')
  ? 'src/assets/hero-students.webp'
  : 'src/assets/shiftedutech-logo.png';

const hero = await sharp(heroPath)
  .resize(WIDTH, HEIGHT, { fit: 'cover', position: 'centre' })
  .modulate({ brightness: 0.72, saturation: 0.9 })
  .toBuffer();

const logo = await sharp('src/assets/shiftedutech-logo.png')
  .resize({ width: 280, withoutEnlargement: true })
  .png()
  .toBuffer();

const { width: logoWidth = 280, height: logoHeight = 84 } = await sharp(logo).metadata();

const overlay = Buffer.from(`
<svg width="${WIDTH}" height="${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="scrim" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#111827" stop-opacity="0.82"/>
      <stop offset="55%" stop-color="#111827" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="#111827" stop-opacity="0.25"/>
    </linearGradient>
    <linearGradient id="accent" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#ea580c"/>
      <stop offset="100%" stop-color="#f97316"/>
    </linearGradient>
  </defs>
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#scrim)"/>
  <rect x="64" y="72" width="8" height="120" rx="4" fill="url(#accent)"/>
  <text x="92" y="210" font-family="Arial, Helvetica, sans-serif" font-size="54" font-weight="800" fill="#ffffff">
    Full Stack Java Course
  </text>
  <text x="92" y="275" font-family="Arial, Helvetica, sans-serif" font-size="46" font-weight="800" fill="#fdba74">
    with Placement in Hyderabad
  </text>
  <text x="92" y="340" font-family="Arial, Helvetica, sans-serif" font-size="26" font-weight="600" fill="#e5e7eb">
    Kondapur / KPHB &amp; Eluru  ·  3 Free Demo Classes
  </text>
  <rect x="92" y="390" width="220" height="48" rx="24" fill="url(#accent)"/>
  <text x="202" y="422" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="20" font-weight="700" fill="#ffffff">
    ShiftEduTech
  </text>
</svg>
`);

await sharp(hero)
  .composite([
    { input: overlay, top: 0, left: 0 },
    {
      input: logo,
      top: HEIGHT - logoHeight - 48,
      left: WIDTH - logoWidth - 56,
    },
  ])
  .png({ quality: 90, compressionLevel: 9 })
  .toFile(OUT);

const meta = await sharp(OUT).metadata();
console.log(`Wrote ${OUT} (${meta.width}x${meta.height}, ${meta.size ?? ''} bytes)`);
