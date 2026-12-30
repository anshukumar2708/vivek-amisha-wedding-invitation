import type { Couple, WeddingEvent } from "@/types/wedding";

/** "Pravin & Triveni" */
export const coupleName = ({ groom, bride }: Couple) => `${groom.shortName} & ${bride.shortName}`;

/** "Pravin weds Triveni" */
export const wedsName = ({ groom, bride }: Couple) =>
  `${groom.shortName} weds ${bride.shortName}`;

/** "Pravin & Triveni and Vivek & Amisha" */
export const allCouples = (couples: Couple[], name = coupleName) => couples.map(name).join(" and ");

/** The couples a ceremony belongs to: one, or all of them when it is shared. */
export const eventCouples = (event: WeddingEvent, couples: Couple[]) =>
  event.couple ? couples.filter(({ id }) => id === event.couple) : couples;
