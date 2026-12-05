/**
 * Single source of truth for event facts and contact details.
 * Anything marked `null` is still to be confirmed by the organisers; the UI
 * shows a friendly "to be announced" state instead of an empty value.
 */
export const SITE = {
  name: "India GCC Show",
  shortName: "IGCCS",
  edition: "2027",
  copyrightYear: 2026,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "India GCC Show 2027 is a two-day conference and expo in Bengaluru for Global Capability Centre leaders, parent-company executives and the partners who help them grow.",
  keywords: [
    "India GCC Show",
    "Global Capability Centres",
    "GCC conference India",
    "GCC expo Bengaluru",
    "GCC leadership summit 2027",
  ],
} as const;

export const EVENT = {
  /** ISO start used by the countdown. Local Bengaluru time (IST, UTC+05:30). */
  startsAt: "2027-05-11T09:00:00+05:30",
  /** Calendar dates for structured data (schema.org). */
  startDate: "2027-05-11",
  endDate: "2027-05-12",
  dates: "11–12 May 2027",
  datesLong: "11–12 May 2027",
  city: "Bengaluru, India",
  /** Footer shows the location only (no venue) for now. */
  location: "Bengaluru",
  venue: null as string | null, // TODO: confirm venue name
  format: "Conference, expo and VIP networking dinner",
} as const;

/** "Get in touch" contacts, shown in the footer on every page and on the contact page. */
export const CONTACTS: { label: string; email: string; phone?: string }[] = [
  { label: "For Sponsor enquiry", email: "Mohammed@aayera.com", phone: "7006705249" },
  { label: "For speaking & delegate enquiry", email: "Obair@aayera.com" },
  { label: "For exhibiting enquiry", email: "Samir@aayera.com", phone: "7006394629" },
];

/**
 * The GCC Inner Circle dinner. Update `remaining` as reservations are
 * confirmed: the seat counter on the Inner Circle page reads from here.
 */
export const INNER_CIRCLE = {
  date: "11 May 2027",
  dayLabel: "First Day of the Show",
  location: "Bengaluru",
  capacity: 120,
  remaining: 93,
} as const;

/** Social profiles. Leave href empty to hide a network everywhere it is rendered. */
export const SOCIAL_LINKS: { network: "linkedin" | "x" | "instagram" | "youtube" | "facebook"; label: string; href: string }[] = [
  { network: "linkedin", label: "LinkedIn", href: "" },
  { network: "x", label: "X (Twitter)", href: "" },
  { network: "instagram", label: "Instagram", href: "" },
  { network: "youtube", label: "YouTube", href: "" },
];

/**
 * Logos shown in the header strip next to the main logo (like "Hosted By" /
 * "Title Sponsor" on the reference site). While this is empty the header shows
 * event details instead. Drop logos in /public/partners and list them here.
 */
export const HEADER_PARTNERS: { label: string; logos: { src: string; alt: string; width: number; height: number }[] }[] = [];

/** Headline numbers. These are targets for 2027, so the UI labels them as "expected". */
export const STATS = [
  { value: 1800, suffix: "+", label: "Industry professionals" },
  { value: 800, suffix: "+", label: "GCCs represented" },
  { value: 60, suffix: "", label: "Exhibitors and sponsors" },
  { value: 60, suffix: "+", label: "Industry leaders speaking" },
] as const;
