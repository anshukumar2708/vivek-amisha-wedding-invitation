// Builds the web copies of the couple's photograph.
//
//   npm run photos
//
// Reads public/images/couple/image1.jpeg (960x1280, Vivek and Amisha on the
// sofa) and writes into public/images/couple/web/:
//
//   groom-portrait.jpg / bride-portrait.jpg  square headshots for the round
//                                            portraits on the couple cards
//   groom.jpg / bride.jpg                    3:4 solo crops for the showcase
//
// and public/og-image.jpg, the 1200x630 link-preview card.
//
// The boxes are in the original photo's pixels. If the photo is replaced,
// adjust them so each one still frames the right face.
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const SRC = "public/images/couple/image1.jpeg";
const OUT = "public/images/couple/web";

const CROPS = [
  { out: "groom-portrait.jpg", left: 280, top: 370, width: 300, height: 300, size: [600, 600] },
  { out: "bride-portrait.jpg", left: 465, top: 385, width: 300, height: 300, size: [600, 600] },
  { out: "groom.jpg", left: 150, top: 360, width: 390, height: 520, size: [900, 1200] },
  { out: "bride.jpg", left: 440, top: 370, width: 390, height: 520, size: [900, 1200] },
];

await mkdir(OUT, { recursive: true });

for (const { out, size, ...box } of CROPS) {
  await sharp(SRC)
    .rotate()
    .extract(box)
    .resize(size[0], size[1], { fit: "fill", kernel: "lanczos3" })
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(`${OUT}/${out}`);
  console.log(`-> ${OUT}/${out}`);
}

// Link preview: a 1200x630 band of the photo, faces in the upper part, with
// the names, dates and place over a maroon fade.
const OG_W = 1200;
const OG_H = 630;
const overlay = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="${OG_W}" height="${OG_H}">
  <defs>
    <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0.35" stop-color="#4a0a12" stop-opacity="0"/>
      <stop offset="1" stop-color="#4a0a12" stop-opacity="0.95"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#fade)"/>
  <text x="50%" y="520" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif"
        font-size="76" font-weight="bold" fill="#fdf6e3">Vivek &amp; Amisha</text>
  <text x="50%" y="585" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif"
        font-size="30" letter-spacing="4" fill="#fbbf24">WEDDING · 24 JANUARY 2027 · BHANSOJ, RAIPUR</text>
</svg>`);

await sharp(SRC)
  .rotate()
  .extract({ left: 0, top: 300, width: 960, height: 504 })
  .resize(OG_W, OG_H)
  .composite([{ input: overlay }])
  .jpeg({ quality: 84, progressive: false })
  .toFile("public/og-image.jpg");
console.log("-> public/og-image.jpg");
