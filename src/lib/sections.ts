export interface SectionCrossing {
  id: string;
  isIntersecting: boolean;
}

/**
 * The navbar watches a thin band just above mid-screen. Only a section entering that band changes
 * the active link, so a section leaving it never clears the highlight between two sections.
 */
export const pickActiveSection = (entries: SectionCrossing[], current: string | null): string | null => {
  const crossing = entries.filter((entry) => entry.isIntersecting);
  return crossing.length > 0 ? crossing[crossing.length - 1].id : current;
};

/** The hero has no nav link; watching it clears the highlight while it is on screen. */
const HERO_ID = "top";

export const watchedSectionIds = (linkedIds: string[]): string[] => [HERO_ID, ...linkedIds];

export const sectionIdFromHref = (href: string): string => href.replace(/^#/, "");
