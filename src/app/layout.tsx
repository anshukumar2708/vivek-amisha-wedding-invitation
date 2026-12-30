import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Marcellus, Great_Vibes, Mukta } from "next/font/google";
import weddingData from "@/data/wedding";
import { allCouples } from "@/lib/couples";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const marcellus = Marcellus({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-marcellus",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-great-vibes",
  display: "swap",
});

const mukta = Mukta({
  subsets: ["latin", "devanagari"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-mukta",
  display: "swap",
});

const { couples, dateRange, venue } = weddingData;
const coupleNames = allCouples(couples);
const familyName = `${couples[0].groom.name.split(" ").at(-1)} Family`;

// No description is set anywhere (meta, Open Graph or Twitter): chat apps like
// WhatsApp fall back from og:description to the meta one, and the couples want
// shared links to preview with the title and photo only.
const title = `Wedding Invitation of ${coupleNames}❤️`;
// Link previews (WhatsApp, Facebook, X) use the same title.
const shareTitle = title;

/**
 * Search Console ownership tags, read from the environment so no code change
 * is needed once the site is live. Unset ones are simply left out.
 */
const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
const bingVerification = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION?.trim();

/**
 * The share card: both couples' banner photos side by side with their names,
 * the date and place over a maroon fade, so a pasted link previews as the invitation itself.
 * `public/og-image.jpg` is 1200x630, saved as a baseline (not progressive) JPEG
 * under 300 KB - the format every chat app previews reliably. When it changes,
 * bump `?v=` here and in page.tsx - WhatsApp,
 * Facebook and others cache previews by image URL.
 */
const SHARE_IMAGE_PATH = "/og-image.jpg?v=6";

const shareImage = {
  url: SHARE_IMAGE_PATH,
  width: 1200,
  height: 630,
  alt: `${coupleNames} — wedding invitation for ${dateRange}`,
  type: "image/jpeg",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s · ${coupleNames}`,
  },
  applicationName: `${coupleNames} Wedding`,
  authors: couples.flatMap(({ groom, bride }) => [{ name: groom.name }, { name: bride.name }]),
  creator: familyName,
  publisher: familyName,
  category: "Wedding",
  keywords: [
    ...couples.flatMap(({ groom, bride, hashtag }) => [
      groom.name,
      bride.name,
      `${groom.name} weds ${bride.name}`,
      `${groom.name} ${bride.name} wedding`,
      `${groom.name} ${bride.name} marriage`,
      `${groom.shortName} and ${bride.shortName}`,
      `${groom.shortName} ${bride.shortName} wedding`,
      `${groom.shortName} weds ${bride.shortName}`,
      hashtag.replace("#", ""),
    ]),
    "wedding invitation",
    "marriage invitation",
    "wedding card",
    "online wedding invitation",
    "digital wedding invitation",
    "e-invite",
    "shaadi card",
    "shaadi invitation",
    "vivah nimantran",
    "Indian wedding",
    "Hindu wedding",
    "Chhattisgarh wedding",
    "shubh vivah",
    "haldi",
    "mayan",
    "panigrahan",
    "ashirwad samaroh",
    "प्रवीण चन्द्राकर",
    "त्रिवेणी चन्द्राकर",
    "विवेक चन्द्राकर",
    "अमिषा चन्द्राकर",
    "मंगल परिणय",
    "परिणयोत्सव",
    "शादी का निमंत्रण",
    "विवाह निमंत्रण",
    "शुभ विवाह",
    venue.name,
    venue.city,
    `wedding in ${venue.city}`,
    dateRange,
  ],
  alternates: { canonical: "/" },
  // Where the wedding is, for "wedding in Bhansoj"-style local searches.
  other: { "geo.region": "IN-CT", "geo.placename": venue.city.split(",")[0] },
  ...(googleVerification || bingVerification
    ? {
      verification: {
        ...(googleVerification ? { google: googleVerification } : {}),
        ...(bingVerification ? { other: { "msvalidate.01": bingVerification } } : {}),
      },
    }
    : {}),
  openGraph: {
    type: "website",
    // No og:url on purpose: it would tie every share (even `/?v=2`) to the
    // root URL, and Meta/WhatsApp would keep serving the old cached preview.
    siteName: `${coupleNames} — Wedding Invitation`,
    title: shareTitle,
    locale: "en_IN",
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: shareTitle,
    images: [{ url: shareImage.url, alt: shareImage.alt }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: { telephone: true, address: true, email: true },
  appleWebApp: {
    capable: true,
    title: familyName + " Weddings",
    statusBarStyle: "black-translucent",
  },
};

export const viewport: Viewport = {
  themeColor: "#6b0f1a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // `suppressHydrationWarning` guards against browser extensions that stamp
    // their own attributes onto <html> and <body> before React hydrates —
    // QuillBot's `data-qb-installed`, Grammarly's `data-gr-ext-installed`, and
    // friends. The server can never have rendered those, so React reports a
    // hydration mismatch that no application change can fix. It only suppresses
    // warnings for these two elements' own attributes, one level deep, so real
    // mismatches inside the page are still reported.
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cormorant.variable} ${marcellus.variable} ${greatVibes.variable} ${mukta.variable}`}
    >
      <body suppressHydrationWarning className="antialiased">
        {children}
      </body>
    </html>
  );
}
