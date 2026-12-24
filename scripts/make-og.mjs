// Builds the 1200x630 social share image from the hero photograph.
import sharp from "sharp";

const W = 1200;
const H = 630;

const base = await sharp("public/images/hero.jpg")
  .resize(W, H, { fit: "cover", position: "centre" })
  .modulate({ brightness: 0.78, saturation: 0.95 })
  .toBuffer();

const overlay = Buffer.from(`
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0c0a08" stop-opacity="0.55"/>
      <stop offset="0.55" stop-color="#0c0a08" stop-opacity="0.62"/>
      <stop offset="1" stop-color="#0c0a08" stop-opacity="0.95"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <rect x="0" y="180" width="${W}" height="280" fill="#0c0a08" opacity="0.34"/>
  <rect x="34" y="34" width="${W - 68}" height="${H - 68}" fill="none" stroke="#c9a35c" stroke-opacity="0.65" stroke-width="1.5"/>
  <text x="600" y="86" text-anchor="middle" font-family="Georgia, serif" font-size="20" letter-spacing="7" fill="#e4c68a">MARYLEBONE · LONDON</text>
  <text x="600" y="300" text-anchor="middle" font-family="Georgia, serif" font-size="112" letter-spacing="2" fill="#f4eee3">MAISON SOLÈNE</text>
  <line x1="500" y1="348" x2="700" y2="348" stroke="#c9a35c" stroke-width="1.5"/>
  <text x="600" y="410" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="36" fill="#e4c68a">Seasonal European cooking over open flame</text>
  <text x="600" y="562" text-anchor="middle" font-family="Georgia, serif" font-size="21" letter-spacing="5" fill="#f4eee3" fill-opacity="0.82">SEVEN-COURSE TASTING · FORTY SEATS · CELLAR OF SMALL GROWERS</text>
</svg>`);

await sharp(base)
  .composite([{ input: overlay }])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile("public/og.jpg");

console.log("OG image written to public/og.jpg");
