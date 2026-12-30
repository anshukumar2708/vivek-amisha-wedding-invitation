// Builds the web copies of the two couples' photographs.
//
//   npm run photos
//
// Reads from public/images/couple/:
//   pravin-triveni.jpeg  (4160x2777, holding a bouquet)
//   image1.jpeg          (960x1280, Vivek and Amisha on the sofa)
// and writes into public/images/couple/web/, for each person:
//
//   <name>-portrait.jpg  square headshot for the round couple-card portrait
//   <name>.jpg           3:4 solo crop for the showcase
//
// and public/og-image.jpg, the 1200x630 link-preview card.
//
// The boxes are in the original photos' pixels. If a photo is replaced,
// adjust them so each one still frames the right face.
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const PRAVIN_TRIVENI = "public/images/couple/pravin-triveni.jpeg";
const VIVEK_AMISHA = "public/images/couple/image1.jpeg";
const OUT = "public/images/couple/web";

const CROPS = [
  { src: PRAVIN_TRIVENI, out: "pravin-portrait.jpg", left: 1921, top: 230, width: 1098, height: 1098, size: [600, 600] },
  { src: PRAVIN_TRIVENI, out: "triveni-portrait.jpg", left: 797, top: 690, width: 1098, height: 1098, size: [600, 600] },
  { src: PRAVIN_TRIVENI, out: "pravin.jpg", left: 1913, top: 230, width: 1275, height: 1700, size: [900, 1200] },
  { src: PRAVIN_TRIVENI, out: "triveni.jpg", left: 744, top: 673, width: 1222, height: 1629, size: [900, 1200] },
  { src: VIVEK_AMISHA, out: "vivek-portrait.jpg", left: 280, top: 370, width: 300, height: 300, size: [600, 600] },
  { src: VIVEK_AMISHA, out: "amisha-portrait.jpg", left: 465, top: 385, width: 300, height: 300, size: [600, 600] },
  { src: VIVEK_AMISHA, out: "vivek.jpg", left: 150, top: 360, width: 390, height: 520, size: [900, 1200] },
  { src: VIVEK_AMISHA, out: "amisha.jpg", left: 440, top: 370, width: 390, height: 520, size: [900, 1200] },
];

await mkdir(OUT, { recursive: true });

for (const { src, out, size, ...box } of CROPS) {
  await sharp(src)
    .rotate()
    .extract(box)
    .resize(size[0], size[1], { fit: "fill", kernel: "lanczos3" })
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(`${OUT}/${out}`);
  console.log(`-> ${OUT}/${out}`);
}

// Link preview: the two couples side by side, faces in the upper part, with
// their names, the date and place over a maroon fade.
const OG_W = 1200;
const OG_H = 630;
const HALF = OG_W / 2;
const panel = (src, box) => sharp(src).rotate().extract(box).resize(HALF, OG_H).toBuffer();

const overlay = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="${OG_W}" height="${OG_H}">
  <defs>
    <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0.35" stop-color="#4a0a12" stop-opacity="0"/>
      <stop offset="1" stop-color="#4a0a12" stop-opacity="0.95"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#fade)"/>
  <rect x="${HALF - 2}" width="4" height="100%" fill="#e6be5a"/>
  <g text-anchor="middle" font-family="Georgia, 'Times New Roman', serif">
    <text x="${HALF / 2}" y="510" font-size="58" font-weight="bold" fill="#fdf6e3">Pravin &amp; Triveni</text>
    <text x="${HALF * 1.5}" y="510" font-size="58" font-weight="bold" fill="#fdf6e3">Vivek &amp; Amisha</text>
  </g>
  <rect y="545" width="100%" height="85" fill="#4a0a12"/>
  <text x="50%" y="598" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif"
        font-size="30" letter-spacing="4" fill="#fbbf24">WEDDING · 24 JANUARY 2027 · BHANSOJ, RAIPUR</text>
</svg>`);

await sharp({ create: { width: OG_W, height: OG_H, channels: 3, background: "#4a0a12" } })
  .composite([
    { input: await panel(PRAVIN_TRIVENI, { left: 845, top: 60, width: 2190, height: 2300 }), left: 0, top: 0 },
    { input: await panel(VIVEK_AMISHA, { left: 215, top: 310, width: 620, height: 651 }), left: HALF, top: 0 },
    { input: overlay },
  ])
  .jpeg({ quality: 84, progressive: false })
  .toFile("public/og-image.jpg");
console.log("-> public/og-image.jpg");
