The site's images. Photographs are wired up from `src/data/wedding.ts` as
`/images/<file>`.

| File / folder | Used for |
| --- | --- |
| `couple/pravin-triveni.jpeg` | Pravin and Triveni: the banner, the showcase and their ceremony card |
| `couple/image1.jpeg` | Vivek and Amisha: the banner, the showcase and their ceremony card |
| `couple/web/` | Crops of both photos made by `npm run photos`: round portraits (`*-portrait.jpg`) and 3:4 solo frames for the showcase |
| `ceremonies/` | Stock photos for the shared ceremony cards, from Pexels (free licence) |
| `cards/pravin-triveni.jpeg`, `cards/vivek-amisha.jpeg` | The printed invitation cards: the source of the names, dates and places. Not shown on the site |
| `ganesh.png` | The Ganesha line drawing on the invitation card |
| `placeholder.svg` | Shown automatically if an image fails to load |

## Swapping a couple's photo

Replace the file in `couple/`, adjust the crop boxes in
`scripts/couple-photos.mjs` so each one frames the right face, and run
`npm run photos`. It also rebuilds `public/og-image.jpg`, the link preview.

Set a `focus` (a CSS `object-position`, e.g. `"50% 38%"`) next to a photo's
`src` so faces survive the crop. For the banner it decides which band of the
tall photo a wide screen shows.
