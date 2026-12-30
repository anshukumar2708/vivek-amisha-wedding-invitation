import type { WeddingData } from "@/types/wedding";

/**
 * Every piece of copy, name and image on the site comes from this file.
 * To personalise the invitation, edit here only - no component hardcodes wedding content.
 *
 * ---------------------------------------------------------------------------
 * SOURCE
 * ---------------------------------------------------------------------------
 * All names, dates and places are taken from the printed card,
 * `public/images/cards/pravin-triveni.jpeg` and `cards/vivek-amisha.jpeg`
 * ("मंगल परिणय"). The brothers share the same dates and venue.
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
 *   couple/pravin-triveni.jpeg, couple/image1.jpeg (Vivek and Amisha)
 *                 - the couples' photographs (banner, gallery, wedding cards);
 *   couple/web/   - solo crops of them made by `npm run photos`
 *   ceremonies/   - stock photographs for the shared ceremonies (`events`),
 *                   free photos from Pexels (pexels.com/license).
 *
 * `focus` is a CSS `object-position` deciding which slice of a photo survives
 * a crop - it keeps faces inside the visible band.
 */

/** A photograph from `public/images/`. */
const photo = (name: string) => `/images/${name}`;

/** Pravin and Triveni holding a bouquet together. */
const PRAVIN_TRIVENI = photo("couple/pravin-triveni.jpeg");
/** Vivek and Amisha seated together on a sofa. */
const VIVEK_AMISHA = photo("couple/image1.jpeg");

// "विवाह स्थल ग्राम - भानसोज (आरंग) जिला - रायपुर (छ.ग.)" - every ceremony.
const VENUE_NAME = "Village Bhansoj";
const VENUE_ADDRESS = "Arang, Dist. Raipur, Chhattisgarh";
const VENUE_MAP_QUERY = "Bhansoj, Arang, Raipur, Chhattisgarh";
const VENUE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Bhansoj+Arang+Raipur+Chhattisgarh";

const weddingData: WeddingData = {
  dateRange: "24 January 2027",
  // Barat Prasthan & Panigrahan at Godhuli bela, 24 January 2027.
  countdownTarget: "2027-01-24T17:30:00+05:30",

  invitationMessage:
    // `\n` splits it over two lines on the invitation card.
    "invite you and your family to the weddings of their two sons\nYou all are cordially invited",

  couples: [
    {
      id: "pravin-triveni",
      label: "Elder Brother's Wedding",
      hashtag: "#PravinWedsTriveni",
      photo: {
        src: PRAVIN_TRIVENI,
        alt: "Pravin Chandrakar and Triveni Chandrakar holding a bouquet together",
        focus: "43% 15%",
      },

      groom: {
        name: "Pravin Chandrakar",
        shortName: "Pravin",
        nickname: "Bhola",
        title: "The Groom",
        father: "Salik Ram Chandrakar",
        mother: "Indrani Chandrakar",
        grandparents: "Late Shri Sohanlal Chandrakar",
        address: "Village Nara (Bhansoj), Dist. Raipur, Chhattisgarh",
        bio: "Pravin, the elder son of the Chandrakar family of Nara (Bhansoj), is the pride of his parents and a loving big brother to Vivek.",
        image: photo("couple/web/pravin-portrait.jpg"),
        alt: "Portrait of Pravin Chandrakar in a white sherwani",
        focus: "50% 40%",
        gallery: [
          {
            src: photo("couple/web/pravin.jpg"),
            alt: "Pravin Chandrakar in a white sherwani, smiling",
            caption: "The Groom",
            focus: "50% 30%",
          },
          {
            src: PRAVIN_TRIVENI,
            alt: "Pravin and Triveni holding a bouquet together",
            caption: "Side by Side",
            focus: "43% 50%",
          },
        ],
      },

      bride: {
        name: "Triveni Chandrakar",
        shortName: "Triveni",
        nickname: "Sapna",
        title: "The Bride",
        father: "Komal Chandrakar",
        mother: "Khileshwari Chandrakar",
        grandparents: "Late Shri Romlal Chandrakar",
        address: "Village Kelabadi, Dist. Durg, Chhattisgarh",
        bio: "Triveni, daughter of the Chandrakar family of Kelabadi (Durg), brings her quiet grace and warmth into her new home.",
        image: photo("couple/web/triveni-portrait.jpg"),
        alt: "Portrait of Triveni Chandrakar in a lavender saree",
        focus: "50% 40%",
        gallery: [
          {
            src: photo("couple/web/triveni.jpg"),
            alt: "Triveni Chandrakar in an embroidered lavender saree",
            caption: "The Bride",
            focus: "50% 30%",
          },
          {
            src: PRAVIN_TRIVENI,
            alt: "Triveni and Pravin holding a bouquet together",
            caption: "Together",
            focus: "43% 50%",
          },
        ],
      },
    },
    {
      id: "vivek-amisha",
      label: "Younger Brother's Wedding",
      hashtag: "#VivekWedsAmisha",
      photo: {
        src: VIVEK_AMISHA,
        alt: "Vivek Chandrakar and Amisha Chandrakar seated together on a sofa",
        // The photo is portrait (3:4), so wide screens show a band of it.
        focus: "50% 38%",
      },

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
        image: photo("couple/web/vivek-portrait.jpg"),
        alt: "Portrait of Vivek Chandrakar in a black shirt",
        focus: "50% 40%",
        gallery: [
          {
            src: photo("couple/web/vivek.jpg"),
            alt: "Vivek Chandrakar in a black shirt, smiling",
            caption: "The Groom",
            focus: "60% 30%",
          },
          {
            src: VIVEK_AMISHA,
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
        image: photo("couple/web/amisha-portrait.jpg"),
        alt: "Portrait of Amisha Chandrakar in a teal saree",
        focus: "50% 40%",
        gallery: [
          {
            src: photo("couple/web/amisha.jpg"),
            alt: "Amisha Chandrakar in a teal saree and pearl necklace",
            caption: "The Bride",
            focus: "40% 30%",
          },
          {
            src: VIVEK_AMISHA,
            alt: "Amisha and Vivek seated together on a sofa",
            caption: "Together",
            focus: "50% 50%",
          },
        ],
      },
    },
  ],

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
        "Haldi and tel are applied to the grooms, the wedding mandap is raised and the Mayan rituals are performed with songs and blessings.",
      theme: "haldi",
      icon: "🌼",
      image: photo("ceremonies/sakdi-rakhi.jpg"),
      alt: "Women of the family in yellow sarees celebrating a pre-wedding ritual together",
    },
    {
      id: "barat-panigrahan-pravin",
      couple: "pravin-triveni",
      name: "Barat Prasthan & Panigrahan",
      date: "24 January 2027",
      start: "2027-01-24T17:30:00+05:30",
      end: "2027-01-24T22:00:00+05:30",
      time: "Sunday · Godhuli Bela · Magh Krishna Paksha 2",
      // The venue printed on the card.
      venue: VENUE_NAME,
      address: VENUE_ADDRESS,
      mapQuery: VENUE_MAP_QUERY,
      description:
        "The barat sets out with music and dance, and at the sacred hour of Godhuli Pravin and Triveni are joined in Panigrahan.",
      theme: "barat",
      icon: "🔥",
      image: PRAVIN_TRIVENI,
      alt: "Pravin and Triveni holding a bouquet together",
      focus: "43% 0%",
    },
    {
      id: "barat-panigrahan",
      couple: "vivek-amisha",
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
      image: VIVEK_AMISHA,
      alt: "Vivek and Amisha seated together on a sofa",
      focus: "50% 55%",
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
      description: "Bless both newlywed couples as they begin their new lives together.",
      theme: "reception",
      icon: "🪔",
      image: photo("ceremonies/bhaat.jpg"),
      alt: "Hands holding an aarti thali with lit diyas, ready to welcome the guests",
    },
  ],

  venue: {
    name: VENUE_NAME,
    address: "Arang, Dist. Raipur, Chhattisgarh, India",
    city: "Bhansoj, Raipur, Chhattisgarh, India",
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
