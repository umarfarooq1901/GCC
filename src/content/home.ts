/**
 * Home page copy. Source: "India GCC Show 2027 Landing Page" brief (PDF),
 * trimmed per the "GCC SHOW" change list (shorter text, compact layout).
 * Keep facts in sync with config/site.ts.
 */
import {
  Briefcase,
  Building2,
  Code2,
  Cpu,
  Factory,
  Gavel,
  GraduationCap,
  HandCoins,
  HeartPulse,
  Landmark,
  Leaf,
  Lightbulb,
  Network,
  Rocket,
  ServerCog,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Users,
  Wallet,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { interestLink, ROUTES } from "@/config/routes";
import { ABOUT_PAGE, SPEAKERS_PAGE } from "@/content/pages";

/* ------------------------------------------------------------------ Hero */
export const HERO = {
  kicker: "India GCC Show 2027",
  title: "Where India's Global Capability Centres meet their partners",
  tagline: "From support to ownership. From cost to capability.",
  ctas: [
    { label: "Book Your Pass", href: interestLink("delegate"), variant: "cta" },
    { label: "Exhibit", href: interestLink("exhibitor"), variant: "white" },
    { label: "Sponsor", href: interestLink("sponsor"), variant: "outline-light" },
  ],
} as const;

/* -------------------------------------------------------------- Speakers */
export const SPEAKERS_INTRO = {
  eyebrow: "Speakers",
  title: SPEAKERS_PAGE.headline,
  body: SPEAKERS_PAGE.subheading,
  cta: { label: "View all speakers", href: ROUTES.speakers.path },
} as const;

/* ----------------------------------------------------------- Participants */
export const PARTICIPANTS_INTRO = {
  eyebrow: "Participants",
  title: "Participating Organisations",
  cta: { label: "View all participants", href: ROUTES.participants.path },
} as const;

/* ------------------------------------------------------------ About intro */
export const ABOUT_INTRO = {
  eyebrow: "About the show",
  titleLead: "Connecting the",
  titleHighlight: "Global GCC Ecosystem",
  paragraphs: [ABOUT_PAGE.description[0], ABOUT_PAGE.description[1]],
  cta: { label: "Know more", href: ROUTES.about.path },
} as const;

/* ------------------------------------------------------ Event highlights */
export interface Highlight {
  title: string;
  body: string;
  image: string;
  imageAlt: string;
  cta: { label: string; href: string };
  tint: "navy" | "saffron" | "azure" | "leaf";
}

export const HIGHLIGHTS: Highlight[] = [
  {
    title: "Expert-led keynotes",
    body: "Focused talks from the leaders shaping how GCCs are built and scaled.",
    image: "/images/keynote.webp",
    imageAlt: "Speaker on stage addressing a large audience",
    cta: { label: "Apply to speak", href: interestLink("speaker") },
    tint: "navy",
  },
  {
    title: "CXO panel discussions",
    body: "Senior leaders debate strategy, AI, talent and growth.",
    image: "/images/panel.webp",
    imageAlt: "Panellist speaking into a microphone during a discussion",
    cta: { label: "About the conference", href: ROUTES.conference.path },
    tint: "saffron",
  },
  {
    title: "Executive interviews",
    body: "One-to-one conversations with GCC heads on how their centres grew.",
    image: "/images/interview.webp",
    imageAlt: "Two people in a seated on-stage interview",
    cta: { label: "Meet the speakers", href: ROUTES.speakers.path },
    tint: "azure",
  },
  {
    title: "Expo floor",
    body: "Setup advisors, technology, talent and workspace providers under one roof.",
    image: "/images/expo.webp",
    imageAlt: "Exhibition hall with rows of stands",
    cta: { label: "Book your stand", href: interestLink("exhibitor") },
    tint: "leaf",
  },
  {
    title: "The GCC Inner Circle",
    body: "An exclusive networking dinner on the first day of the show.",
    image: "/images/dinner.webp",
    imageAlt: "Guests raising a toast at an evening dinner",
    cta: { label: "Request an Invitation", href: ROUTES.innerCircle.path },
    tint: "saffron",
  },
  {
    title: "GCC Connect",
    body: "Pre-scheduled one-to-one meetings between sponsors and GCC decision-makers.",
    image: "/images/meetings.webp",
    imageAlt: "Two professionals reviewing documents together",
    cta: { label: "Explore GCC Connect", href: ROUTES.gccConnect.path },
    tint: "navy",
  },
];

/* --------------------------------------------------------- Focus sectors */
export interface Sector {
  title: string;
  body: string;
  icon: LucideIcon;
}

export const SECTORS: Sector[] = [
  { title: "BFSI", body: "Banks, insurers and fintechs.", icon: Landmark },
  { title: "Healthcare and Life Sciences", body: "Pharma, medtech and healthcare data.", icon: HeartPulse },
  { title: "Engineering and R&D", body: "Automotive, semiconductor and aerospace.", icon: Wrench },
  { title: "Technology and Software", body: "Cloud, AI, platform and product engineering.", icon: Code2 },
  { title: "Retail and CPG", body: "Digital commerce, supply chain and analytics.", icon: ShoppingBag },
  { title: "Manufacturing and Energy", body: "Industrial operations and smart manufacturing.", icon: Factory },
  { title: "Real Estate", body: "Asset management, analytics and technology.", icon: Building2 },
  { title: "Data Centres and Digital Infrastructure", body: "AI-ready capacity in India.", icon: ServerCog },
];

export const THEMES = [
  "AI and emerging technology",
  "Talent and workforce",
  "Policy and compliance",
  "Setting up and scaling",
  "Cyber and data governance",
] as const;

/* ------------------------------------------------------------ Who attends */
export interface AudienceGroup {
  eyebrow: string;
  title: string;
  roles: string[];
  icon: LucideIcon;
}

export const AUDIENCE: AudienceGroup[] = [
  { eyebrow: "Core decision makers", title: "GCC leadership", icon: Briefcase, roles: ["GCC heads and managing directors", "Strategy and transformation leaders", "Shared services and operations heads"] },
  { eyebrow: "Digital leaders", title: "Technology and AI", icon: Cpu, roles: ["CIOs, CTOs and CDOs", "Heads of AI, data and analytics", "Cloud, platform and security architects"] },
  { eyebrow: "People leaders", title: "Talent and people", icon: Users, roles: ["CHROs and global HR heads", "Talent acquisition and skilling leaders", "Leadership development heads"] },
  { eyebrow: "Continuity owners", title: "Risk and operations", icon: ShieldCheck, roles: ["COOs and delivery heads", "Risk, compliance and continuity leaders", "Location strategy and expansion heads"] },
  { eyebrow: "Builders", title: "Product and innovation", icon: Lightbulb, roles: ["Chief product officers and product heads", "Engineering and platform leaders", "Innovation and startup partnership heads"] },
  { eyebrow: "Responsible growth", title: "Workplace and sustainability", icon: Leaf, roles: ["Facilities and workplace heads", "Real estate and campus leaders", "ESG and green IT leaders"] },
];

/** "Who should exhibit or sponsor", shown as a moving pill ticker. */
export const EXHIBITOR_PROFILE: { label: string; icon: LucideIcon }[] = [
  { label: "GCC setup and advisory", icon: Rocket },
  { label: "Real estate and managed workspace", icon: Building2 },
  { label: "Talent and HR technology", icon: GraduationCap },
  { label: "Technology, AI and cloud", icon: Sparkles },
  { label: "Cybersecurity, legal and compliance", icon: Gavel },
  { label: "Banks and professional services", icon: Landmark },
  { label: "Fintech and payments", icon: Wallet },
  { label: "Payroll and employer of record", icon: HandCoins },
  { label: "Facility management and workplace services", icon: Network },
];

/* -------------------------------------------------------- Why Bengaluru */
export const BENGALURU = {
  eyebrow: "The destination",
  title: "Why Bengaluru",
  lead: "Where India's GCC story started to scale.",
  points: [
    { title: "India's largest GCC hub", body: "The biggest concentration of GCCs in the country." },
    { title: "Deep talent pools", body: "Engineering, AI and product talent at depth." },
    { title: "A mature ecosystem", body: "Startups, universities and service partners." },
    { title: "Active state support", body: "A state government that backs GCC growth." },
  ],
} as const;

/* ------------------------------------------------------- Register (page) */
export const REGISTER = {
  eyebrow: "Get involved",
  title: "Register your interest",
  body: "Tell us who you are and how you'd like to take part. Our team will get back to you with next steps.",
  promises: ["Early access when passes open", "First look at the speaker line-up", "Help choosing the right way to take part"],
} as const;

/** Scrolling early bird banner above the header on the home page. */
export const EARLY_BIRD_BANNER = {
  label: "EARLY BIRD OFFER IS LIVE!",
  before: "Get",
  highlight: "15% OFF",
  after: "on Exhibition & Sponsorship Packages at India GCC Show 2027. Offer ends 2 January 2027. Secure your package today!",
} as const;
