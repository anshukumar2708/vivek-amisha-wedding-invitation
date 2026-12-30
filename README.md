# Pravin & Triveni and Vivek & Amisha — Wedding Invitation

A one-page online invitation to the weddings of two brothers, built with **Next.js 16**, **React 19**,
**TypeScript** and **Tailwind CSS v4**.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build
npm run start      # serve the production build
npm run lint       # eslint
npm run typecheck  # tsc --noEmit
npm run photos     # rebuild the photo crops and public/og-image.jpg
```

## Editing the content

**Everything on the page comes from one file: [`src/data/wedding.ts`](src/data/wedding.ts).**
Its shape is documented in [`src/types/wedding.ts`](src/types/wedding.ts). The
details are taken from the two printed cards in `public/images/cards/`.

| Key | What it controls |
| --- | --- |
| `couples` | One entry per brother, elder first: `groom` and `bride` (names, parents, grandparents, address, photos), the couple's `photo` (banner slide), `label` and `hashtag` |
| `events` | The ceremony cards: date, time, venue, description, photo, colour theme. `couple` marks a ceremony as one couple's own |
| `venue` | The address under the invitation card, and the page's search metadata |
| `dateRange`, `countdownTarget` | The date shown everywhere, and the moment the countdown targets |
| `nav` | The links in the footer |
| `music` | The background track |
| `contact` | The phone numbers in the footer |

## Page sections

In order, as composed in [`src/app/page.tsx`](src/app/page.tsx):

1. **Welcome cover** (`WelcomeGate`): the opening card; tapping it starts the music
2. **Photo banner** (`PhotoBanner`)
3. **Save the Date** countdown (`Countdown`)
4. **Invitation card** (`InvitationSection`)
5. **The Bride & Groom** (`CoupleSection`)
6. **Ceremonies** (`WeddingEvents`), with Add to Calendar and directions
7. **Photo showcase** (`CoupleShowcase`)
8. **Blessings wall** (`BlessingsSection`): guests' wishes, stored in MongoDB (`wedding.blessings_pravin_vivek`); needs `MONGODB_URI`, see `.env.example`
9. **Footer** (`Footer`)

## Photographs

See [`public/images/README.md`](public/images/README.md). The link preview
for WhatsApp and Facebook is `public/og-image.jpg`. When it changes, bump its
`?v=` in `src/app/layout.tsx` and `src/app/page.tsx`, because those apps cache
previews by URL.

## Project structure

```
src/
  app/            layout (fonts, metadata), page, globals.css, blessings API route
  components/
    wedding/      the page sections listed above, plus MusicPlayer, DeveloperCredit
    decorations/  FloralDivider, FlowerCorner, HangingFlowers, Mandala, MarigoldBorder
    ui/           Reveal, SectionHeading, ScriptName, WeddingImage, buttons and scroll helpers
  hooks/          useCountdown
  lib/            calendar links, confetti, blessings storage, site URL, smooth scrolling
  types/          wedding.ts
  data/           wedding.ts  ← edit this
scripts/          couple-photos.mjs (npm run photos)
```

Colours, fonts and animations are Tailwind v4 theme tokens in
`src/app/globals.css` under `@theme`. Every animation is turned off under
`prefers-reduced-motion: reduce`.
