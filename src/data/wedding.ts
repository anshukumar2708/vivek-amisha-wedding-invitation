import type { WeddingData } from "@/types/wedding";

/**
 * Every piece of copy, name and image on the site comes from this file.
 * To personalise the invitation, edit here only - no component hardcodes wedding content.
 *
 * ---------------------------------------------------------------------------
 * SOURCE
 * ---------------------------------------------------------------------------
 * All names, dates and places are taken from the printed card,
 * `public/images/cards/cards.jpeg` ("मंगल परिणय").
 *
 * The card prints no clock times - only the day, the tithi and, for the
 * Panigrahan, "गो.धु.बेला" (Godhuli bela, around sunset). The ISO `start` /
 * `end` times below are therefore approximate and only feed the countdown and
 * the "Add to calendar" files. Correct them if the family gives exact times.
 *
 * ---------------------------------------------------------------------------
 * PHOTOGRAPHS
 * ---------------------------------------------------------------------------
 * Photographs live in `public/images/` and are referenced through `photo()`:
 *   couple/image1.jpeg - the couple's photograph (banner and gallery);
 *   couple/web/        - solo crops of it made by `npm run photos`
 *   ceremonies/        - one stock photograph per ceremony card (`events`),
 *                        free photos from Pexels (pexels.com/license).
 *
 * `focus` is a CSS `object-position` deciding which slice of a photo survives
 * a crop - it keeps faces inside the visible band.
 */

/** A photograph from `public/images/`. */
const photo = (name: string) => `/images/${name}`;

/** Used wherever no real photograph exists yet. */
const PLACEHOLDER = photo("placeholder.svg");

/** The couple's photograph: Vivek and Amisha seated together on a sofa. */
const COUPLE = photo("couple/image1.jpeg");

// "विवाह स्थल ग्राम - भानसोज (आरंग) जिला - रायपुर (छ.ग.)" - every ceremony.
const VENUE_NAME = "Village Bhansoj";
const VENUE_ADDRESS = "Arang, Dist. Raipur, Chhattisgarh";
const VENUE_MAP_QUERY = "Bhansoj, Arang, Raipur, Chhattisgarh";
const VENUE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Bhansoj+Arang+Raipur+Chhattisgarh";

export const weddingData: WeddingData = {
  hashtag: "#VivekWedsAmisha",
  dateRange: "24 January 2027",
  // Barat Prasthan & Panigrahan at Godhuli bela, 24 January 2027.
  countdownTarget: "2027-01-24T17:30:00+05:30",

  invitationMessage:
    // `\n` splits it over two lines on the invitation card.
    "invite you and your family to their son's wedding\nYou all are cordially invited",
  finalInvitationMessage:
    "By the boundless grace of the Almighty and the blessings of our ancestors, Vivek and Amisha begin their new life together. Please grace the occasion and bless the newlyweds.",

  groom: {
    name: "Vivek Chandrakar",
    shortName: "Vivek",
    title: "The Groom",
    father: "Salik Ram Chandrakar",
    mother: "Indrani Chandrakar",
    // "स्व." on the printed card is rendered as "Late".
    grandparents: "Late Shri Sohanlal Chandrakar",
    address: "Village Nara (Bhansoj), Dist. Raipur, Chhattisgarh",
    bio: "Vivek, son of the Chandrakar family of Nara (Bhansoj), is the pride of his parents and the joy of his whole family.",
    image: photo("couple/web/groom-portrait.jpg"),
    alt: "Portrait of Vivek Chandrakar in a black shirt",
    focus: "50% 40%",
    gallery: [
      {
        src: photo("couple/web/groom.jpg"),
        alt: "Vivek Chandrakar in a black shirt, smiling",
        caption: "The Groom",
        focus: "60% 30%",
      },
      {
        src: COUPLE,
        alt: "Vivek and Amisha seated together on a sofa",
        caption: "Side by Side",
        focus: "50% 50%",
      },
    ],
  },

  bride: {
    name: "Amisha Chandrakar",
    shortName: "Amisha",
    title: "The Bride",
    father: "Dinesh Chandrakar",
    // The card names only the bride's father.
    grandparents: "Late Shri Ramdhan Chandrakar",
    address: "Village Ghuchapali, Bagbahara, Dist. Mahasamund, Chhattisgarh",
    bio: "Amisha, daughter of the Chandrakar family of Ghuchapali, brings her warm smile and gentle grace into her new home.",
    image: photo("couple/web/bride-portrait.jpg"),
    alt: "Portrait of Amisha Chandrakar in a teal saree",
    focus: "50% 40%",
    gallery: [
      {
        src: photo("couple/web/bride.jpg"),
        alt: "Amisha Chandrakar in a teal saree and pearl necklace",
        caption: "The Bride",
        focus: "40% 30%",
      },
      {
        src: COUPLE,
        alt: "Amisha and Vivek seated together on a sofa",
        caption: "Together",
        focus: "50% 50%",
      },
    ],
  },

  // In the order printed on the card ("मंगल परिणय"). `theme` only picks the
  // card's colour scheme from the five the design has.
  events: [
    {
      id: "haldi-mayan",
      name: "Haridralepan, Tel, Mandapachhadan & Mayan",
      date: "23 January 2027",
      start: "2027-01-23T10:00:00+05:30",
      end: "2027-01-23T18:00:00+05:30",
      time: "Saturday · Magh Krishna Paksha 1",
      venue: VENUE_NAME,
      address: VENUE_ADDRESS,
      mapQuery: VENUE_MAP_QUERY,
      description:
        "Haldi and tel are applied to the groom, the wedding mandap is raised and the Mayan rituals are performed with songs and blessings.",
      theme: "haldi",
      icon: "🌼",
      image: photo("ceremonies/sakdi-rakhi.jpg"),
      alt: "Women of the family in yellow sarees celebrating a pre-wedding ritual together",
      focus: "50% 50%",
      calendar: true,
    },
    {
      id: "barat-panigrahan",
      name: "Barat Prasthan & Panigrahan",
      date: "24 January 2027",
      start: "2027-01-24T17:30:00+05:30",
      end: "2027-01-24T22:00:00+05:30",
      time: "Sunday · Godhuli Bela · Magh Krishna Paksha 2",
      // The barat sets out from Nara to the bride's village, Ghuchapali.
      venue: "Village Ghuchapali",
      address: "Bagbahara, Dist. Mahasamund, Chhattisgarh",
      mapQuery: "Ghuchapali, Bagbahara, Mahasamund, Chhattisgarh",
      description:
        "The barat sets out from Nara to Ghuchapali, Bagbahara (Mahasamund), and at the sacred hour of Godhuli Vivek and Amisha are joined in Panigrahan.",
      theme: "barat",
      icon: "🔥",
      image: photo("ceremonies/shubh-vivah.jpg"),
      alt: "A bride and groom seated together during their Hindu wedding rituals, blessed by their families",
      focus: "50% 45%",
      calendar: true,
    },
    {
      id: "ashirwad-samaroh",
      name: "Ashirwad Samaroh",
      date: "25 January 2027",
      start: "2027-01-25T11:00:00+05:30",
      end: "2027-01-25T16:00:00+05:30",
      time: "Monday · Magh Krishna Paksha 3",
      venue: VENUE_NAME,
      address: VENUE_ADDRESS,
      mapQuery: VENUE_MAP_QUERY,
      description: "Bless the newlyweds as they begin their new life together.",
      theme: "reception",
      icon: "🪔",
      image: photo("ceremonies/bhaat.jpg"),
      alt: "Hands holding an aarti thali with lit diyas, ready to welcome the guests",
      focus: "50% 50%",
      calendar: true,
    },
  ],

  story: [
    {
      id: "families",
      title: "Two Families Meet",
      date: "2026",
      description:
        "With the blessings of our elders, the Chandrakar families of Nara and Ghuchapali came together.",
      icon: "🏡",
      image: COUPLE,
      alt: "Vivek and Amisha seated together on a sofa",
      focus: "50% 45%",
    },
    {
      id: "wedding",
      title: "The Wedding Day",
      date: "24 January 2027",
      description:
        "At the sacred hour of Godhuli, they set out on a new life together. And you are invited.",
      icon: "🪔",
    },
  ],

  groomFamily: {
    title: "Groom's Family",
    subtitle: "The Chandrakar family of Nara (Bhansoj) welcomes you with folded hands",
    parents: [
      {
        name: "Salik Ram Chandrakar",
        role: "Father of the Groom",
        image: PLACEHOLDER,
        alt: "Portrait of Salik Ram Chandrakar, father of the groom",
      },
      {
        name: "Indrani Chandrakar",
        role: "Mother of the Groom",
        image: PLACEHOLDER,
        alt: "Portrait of Indrani Chandrakar, mother of the groom",
      },
    ],
    // The printed card lists no other relatives.
    members: [],
  },

  brideFamily: {
    title: "Bride's Family",
    subtitle: "The Chandrakar family of Ghuchapali (Bagbahara) awaits you with open hearts",
    parents: [
      {
        name: "Dinesh Chandrakar",
        role: "Father of the Bride",
        image: PLACEHOLDER,
        alt: "Portrait of Dinesh Chandrakar, father of the bride",
      },
      {
        name: "Late Shri Ramdhan Chandrakar",
        role: "Grandfather of the Bride",
        image: PLACEHOLDER,
        alt: "Portrait of Late Shri Ramdhan Chandrakar, grandfather of the bride",
      },
    ],
    members: [],
  },

  // The banner fills the whole screen width on every device. The photo is
  // portrait (3:4), so wide screens show a band of it: `focus` keeps both
  // faces in that band.
  banner: [
    {
      src: COUPLE,
      alt: "Vivek Chandrakar and Amisha Chandrakar seated together on a sofa",
      focus: "50% 38%",
    },
  ],

  gallery: [
    {
      src: COUPLE,
      alt: "Vivek and Amisha seated together on a sofa",
      caption: "Side by Side",
      tall: true,
      focus: "50% 45%",
    },
    {
      src: photo("couple/web/groom.jpg"),
      alt: "Vivek Chandrakar in a black shirt, smiling",
      caption: "The Groom",
      focus: "60% 30%",
    },
    {
      src: photo("couple/web/bride.jpg"),
      alt: "Amisha Chandrakar in a teal saree",
      caption: "The Bride",
      focus: "40% 30%",
    },
  ],

  venue: {
    label: "Wedding",
    icon: "🛕",
    name: VENUE_NAME,
    address: "Arang, Dist. Raipur, Chhattisgarh, India",
    city: "Bhansoj, Raipur, Chhattisgarh, India",
    description: "Every ceremony, from the Haldi and Mayan to the Ashirwad Samaroh, is held here.",
    photos: [{ src: PLACEHOLDER, alt: "Village Bhansoj", caption: "Village Bhansoj" }],
    date: "23 – 25 January 2027",
    time: "Panigrahan at Godhuli Bela, 24 January",
    mapsUrl: VENUE_MAPS_URL,
  },

  receptionVenue: {
    label: "Ashirwad Samaroh",
    icon: "🪔",
    name: VENUE_NAME,
    address: "Arang, Dist. Raipur, Chhattisgarh, India",
    city: "Bhansoj, Raipur, Chhattisgarh, India",
    description: "Blessings for the newlyweds.",
    photos: [{ src: PLACEHOLDER, alt: "Village Bhansoj", caption: "Village Bhansoj" }],
    date: "25 January 2027",
    time: "Monday",
    mapsUrl: VENUE_MAPS_URL,
  },

  nav: [
    { label: "Home", href: "#home" },
    { label: "Countdown", href: "#countdown" },
    { label: "Invitation", href: "#invitation" },
    { label: "Events", href: "#events" },
    { label: "Blessings", href: "#blessings" },
  ],

  music: {
    // Drop the track at /public/music/wedding-theme.m4a — see the README in
    // that folder. It starts softly on open and loops.
    src: "/music/wedding-theme.m4a",
    title: "Traditional Wedding Shehnai",
  },

  // Shown in the footer under "For any questions". Not printed on the card.
  contact: [
    { label: "Call Nitish Chandrakar", value: "+91 98278 51968", href: "tel:+919827851968" },
  ],
};

export default weddingData;
