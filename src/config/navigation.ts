import { ROUTES, interestLink } from "./routes";

export interface NavLink {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href?: string;
  children?: NavLink[];
}

const link = (key: keyof typeof ROUTES): NavLink => ({ label: ROUTES[key].title, href: ROUTES[key].path });

/** Main navigation, following the tab structure in the content brief. */
export const MAIN_NAV: NavItem[] = [
  { label: "Home", href: ROUTES.home.path },
  { label: "About", href: ROUTES.about.path },
  {
    label: "Exhibition",
    children: [link("whyExhibit"), link("exhibitors"), link("exhibitorEnquiry")],
  },
  {
    label: "Conference",
    children: [link("conference"), link("speakers"), link("conferencePartners"), link("speakerEnquiry")],
  },
  {
    label: "Sponsors",
    children: [link("whySponsor"), link("sponsors"), link("sponsorshipEnquiry")],
  },
  { label: ROUTES.innerCircle.title, href: ROUTES.innerCircle.path },
  { label: ROUTES.gccConnect.title, href: ROUTES.gccConnect.path },
  {
    label: "Partners",
    children: [link("mediaPartners"), link("industryPartners")],
  },
  { label: "Get In Touch", href: ROUTES.contact.path },
];

/** Footer link columns. News & Insights lives here rather than in the main nav. */
export const FOOTER_COLUMNS: { title: string; links: NavLink[] }[] = [
  { title: "Exhibition", links: [link("whyExhibit"), link("exhibitors"), link("exhibitorEnquiry")] },
  { title: "Conference", links: [link("conference"), link("speakers"), link("conferencePartners"), link("speakerEnquiry")] },
  { title: "Sponsors", links: [link("whySponsor"), link("sponsors"), link("sponsorshipEnquiry")] },
  { title: "Explore", links: [link("about"), link("innerCircle"), link("gccConnect"), link("mediaPartners"), link("industryPartners"), link("news")] },
];

export const LEGAL_LINKS: NavLink[] = [link("privacy"), link("terms"), link("cookies")];

export const REGISTER_CTA: NavLink = { label: "Register", href: interestLink("delegate") };
