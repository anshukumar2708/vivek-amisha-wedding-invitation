/**
 * Domain types for the wedding invitation.
 * Everything the site renders is described here and filled in from `src/data/wedding.ts`.
 */

export interface Partner {
  name: string;
  shortName: string;
  /** Pet name printed in brackets on the card, e.g. "Bhola". Omit if none. */
  nickname?: string;
  /** "Groom" | "Bride" — used for headings and aria labels. */
  title: string;
  father: string;
  /** Omit when the card does not name her; the line then shows the father only. */
  mother?: string;
  /**
   * Grandparents as printed on the invitation card, honorifics included
   * (e.g. "Late Smt. … & Late Shri …"). Omit to leave the line out.
   */
  grandparents?: string;
  bio: string;
  /** Home village, shown on the invitation card. Omit to leave the row out. */
  village?: string;
  /** Home address, shown on the couple card. Omit to leave the row out. */
  address?: string;
  image: string;
  alt: string;
  /**
   * CSS `object-position` for the crop, e.g. "50% 32%".
   * Real photographs are mostly tall, and the layout crops them to circles
   * and cards — this keeps faces inside the crop. Omit for `50% 50%`.
   */
  focus?: string;
  /** Portraits for the couple showcase: the first is the large frame. */
  gallery: GalleryImage[];
}

/** One bride and groom. The invitation carries one entry per brother. */
export interface Couple {
  id: string;
  /** Which wedding this is, e.g. "Elder Brother's Wedding". */
  label: string;
  groom: Partner;
  bride: Partner;
  hashtag: string;
  /** The couple together: their banner slide. */
  photo: { src: string; alt: string; focus?: string };
}

export type EventTheme = "haldi" | "barat" | "reception";

export interface WeddingEvent {
  id: string;
  name: string;
  /** `Couple.id` when the ceremony is one couple's own. Omit when it is shared. */
  couple?: string;
  /** Human readable date, e.g. "23 November 2026". */
  date: string;
  /** ISO start used for calendar links. */
  start: string;
  /** ISO end used for calendar links. */
  end: string;
  time: string;
  venue: string;
  address: string;
  /**
   * What "Get Directions" searches Google Maps for. Omit to use
   * `venue, address`; set it when the venue name is not a findable place.
   */
  mapQuery?: string;
  description: string;
  /** Picks the card's colour scheme. */
  theme: EventTheme;
  image: string;
  alt: string;
  /** CSS `object-position` for the crop. Omit for the centre. */
  focus?: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  /** CSS `object-position` for the crop, e.g. "50% 32%". Omit for the centre. */
  focus?: string;
}

/** Where the wedding is held: used by the invitation card, metadata and search data. */
export interface Venue {
  name: string;
  address: string;
  city: string;
  mapsUrl: string;
}

export interface BannerSlide {
  /** The photo. It always fills the banner's full width, cropped to fit. */
  src: string;
  alt: string;
  /** The couple in the photo, whose names are the slide's title. */
  groomName: string;
  brideName: string;
  /** CSS `object-position` for the crop, keeping faces in view. Omit for the centre. */
  focus?: string;
}

export interface NavItem {
  label: string;
  href: `#${string}`;
}

export interface WeddingData {
  /** In the order they are shown: the elder brother first. */
  couples: Couple[];
  invitationMessage: string;
  dateRange: string;
  /** ISO timestamp the countdown targets (the Panigrahan). */
  countdownTarget: string;
  events: WeddingEvent[];
  venue: Venue;
  /** Links in the footer. */
  nav: NavItem[];
  music: { src: string; title: string };
  contact: { label: string; value: string; href: string }[];
}
