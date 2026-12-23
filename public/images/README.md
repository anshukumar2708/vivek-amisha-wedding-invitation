The site's images. Photographs are wired up from `src/data/wedding.ts` as
`/images/<file>`.

| File / folder | Used for |
| --- | --- |
| `couple/image1.jpeg` | The couple's photograph: the banner and the showcase |
| `couple/web/` | Crops of `image1.jpeg` made by `npm run photos`: round portraits (`*-portrait.jpg`) and 3:4 solo frames for the showcase |
| `ceremonies/` | One stock photo per ceremony card, from Pexels (free licence) |
| `cards/cards.jpeg` | The printed invitation card: the source of every name, date and place. Not shown on the site |
| `ganesh.png` | The Ganesha line drawing on the invitation card |
| `placeholder.svg` | Shown automatically if an image fails to load |

## Swapping the couple photo

Replace `couple/image1.jpeg`, adjust the crop boxes in
`scripts/couple-photos.mjs` so each one frames the right face, and run
`npm run photos`. It also rebuilds `public/og-image.jpg`, the link preview.

Set a `focus` (a CSS `object-position`, e.g. `"50% 38%"`) next to a photo's
`src` so faces survive the crop. For the banner it decides which band of the
tall photo a wide screen shows.
