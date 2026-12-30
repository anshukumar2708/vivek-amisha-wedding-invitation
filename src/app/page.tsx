import weddingData from "@/data/wedding";
import { siteUrl } from "@/lib/site";
import { eventToCalendarInput } from "@/lib/calendar";
import { allCouples, coupleName, eventCouples, wedsName } from "@/lib/couples";

import PhotoBanner from "@/components/wedding/PhotoBanner";
import InvitationSection from "@/components/wedding/InvitationSection";
import Countdown from "@/components/wedding/Countdown";
import CoupleSection from "@/components/wedding/CoupleSection";
import WeddingEvents from "@/components/wedding/WeddingEvents";
import CoupleShowcase from "@/components/wedding/CoupleShowcase";
import BlessingsSection from "@/components/wedding/BlessingsSection";
import Footer from "@/components/wedding/Footer";
import MusicPlayer from "@/components/wedding/MusicPlayer";
import AutoScroll from "@/components/ui/AutoScroll";
import ScrollToTop from "@/components/ui/ScrollToTop";
import ScrollConfetti from "@/components/ui/ScrollConfetti";
import WelcomeGate from "@/components/wedding/WelcomeGate";

/**
 * The complete one-page wedding invitation.
 * All content comes from `src/data/wedding.ts` — nothing is hardcoded here.
 */
export default function Home() {
  const {
    couples,
    events,
    venue,
    music,
    countdownTarget,
    dateRange,
  } = weddingData;

  const coupleNames = allCouples(couples);
  const names = couples.map(({ groom, bride }) => ({
    groomName: groom.shortName,
    brideName: bride.shortName,
  }));

  // Structured data, so search engines can show the wedding as a real event
  // (date, venue, address) rather than just a page title.
  // schema.org wants ISO 8601. Our copy carries human dates ("23 November
  // 2026"), so convert — and drop the field rather than emit an invalid one.
  // Parsed AS UTC and read back in UTC: anchoring to a local zone instead would
  // shift every date a day earlier once it round-tripped through toISOString.
  const isoDate = (human: string) => {
    const parsed = new Date(`${human} UTC`);
    return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString().slice(0, 10);
  };

  const eventId = `${siteUrl}/#wedding`;
  const person = (id: string, name: string, spouseId: string) => ({
    "@type": "Person",
    "@id": id,
    name,
    spouse: { "@id": spouseId },
    homeLocation: { "@type": "Place", name: venue.city },
  });

  const people = couples.flatMap(({ id, groom, bride }) => {
    const groomId = `${siteUrl}/#${id}-groom`;
    const brideId = `${siteUrl}/#${id}-bride`;
    return [person(groomId, groom.name, brideId), person(brideId, bride.name, groomId)];
  });
  const peopleRefs = people.map((entry) => ({ "@id": entry["@id"] }));

  const eventSchema = {
    "@type": "Event",
    "@id": eventId,
    url: siteUrl,
    name: `${coupleNames} — Wedding`,
    description: `The weddings of ${coupleNames}, ${dateRange}, at ${venue.name}.`,
    startDate: countdownTarget,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    image: [`${siteUrl}/og-image.jpg?v=6`],
    location: {
      "@type": "Place",
      name: venue.name,
      address: {
        "@type": "PostalAddress",
        streetAddress: venue.address,
        addressLocality: venue.city,
        addressCountry: "IN",
      },
      ...(venue.mapsUrl ? { hasMap: venue.mapsUrl } : {}),
    },
    organizer: peopleRefs,
    performer: peopleRefs,
    isAccessibleForFree: true,
    inLanguage: "en-IN",
    subEvent: events.map((event) => ({
      "@type": "Event",
      name: `${allCouples(eventCouples(event, couples))} · ${event.name}`,
      ...(isoDate(event.date) ? { startDate: isoDate(event.date) } : {}),
      description: event.description,
      location: {
        "@type": "Place",
        name: event.venue,
        address: { "@type": "PostalAddress", streetAddress: event.address },
      },
    })),
  };

  // One linked graph: the site, this page, the couples and their wedding, so a
  // search for either name can be tied to this invitation.
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: `${coupleNames} — Wedding Invitation`,
        alternateName: [
          ...couples.flatMap((couple) => [
            `${coupleName(couple)} Wedding`,
            `${couple.groom.name} weds ${couple.bride.name}`,
            couple.hashtag,
          ]),
        ],
        inLanguage: "en-IN",
      },
      {
        "@type": "WebPage",
        "@id": `${siteUrl}/#webpage`,
        url: siteUrl,
        name: `Wedding Invitation of ${coupleNames}❤️`,
        description: `Wedding invitation of ${coupleNames}, ${dateRange}, ${venue.name}, ${venue.city}.`,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: [{ "@id": eventId }, ...peopleRefs],
        mainEntity: { "@id": eventId },
        primaryImageOfPage: `${siteUrl}/og-image.jpg?v=6`,
        inLanguage: "en-IN",
      },
      ...people,
      eventSchema,
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        // The payload is built here from our own data — never user input.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <main id="main">

        <PhotoBanner
          slides={couples.map((couple, i) => ({ ...couple.photo, ...names[i] }))}
          heading={`${coupleNames} — Wedding Invitation`}
        />


        {/* Countdown — "Counting every moment" */}
        <Countdown
          target={countdownTarget}
          targetLabel={dateRange}
          coupleName={coupleNames}
          calendarEvents={events.map((event) =>
            eventToCalendarInput(event, allCouples(eventCouples(event, couples), wedsName), siteUrl),
          )}
          calendarLabels={events.map((event) =>
            event.couple ? `${event.name} (${allCouples(eventCouples(event, couples))})` : event.name,
          )}
          calendarFile="chandrakar-weddings"
        />

        {/* 3 — Invitation message */}
        <InvitationSection data={weddingData} />

        {/* 5 — Bride & groom introduction */}
        <CoupleSection couples={couples} />

        {/* 6 — Wedding events */}
        <WeddingEvents events={events} couples={couples} />

        {/* 13 — Couple photo showcase */}
        <CoupleShowcase couples={couples} />

        {/* Blessings wall — guests' wishes, stored on the server */}
        <BlessingsSection coupleName={coupleNames} />

      </main>

      {/* 18 — Footer */}
      <Footer data={weddingData} />

      <MusicPlayer src={music.src} title={music.title} />
      <ScrollToTop />
      {/* After the banner's last photo, glide section by section every 10s,
          touched or not; a touch only pauses it for another 10s. */}
      <AutoScroll />
      {/* Party poppers on opening, and as each section first scrolls into view. */}
      <ScrollConfetti />
      {/* Welcome cover: its "Open Invitation" tap is what lets the music play. */}
      <WelcomeGate couples={names} dateLabel={dateRange} />
    </>
  );
}
