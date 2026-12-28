/**
 * Route registry. Every page in the site is declared here once, and both the
 * navigation and the page metadata read from it, so a title or path is never
 * duplicated. `status: "building"` pages render the shared Under Construction
 * screen until their real content is ready.
 */
export type RouteStatus = "live" | "building";

export interface RouteEntry {
  path: string;
  title: string;
  description: string;
  /** Section label used for breadcrumbs, e.g. "Conference". */
  section?: string;
  status: RouteStatus;
}

export const ROUTES = {
  home: { path: "/", title: "Home", description: "India GCC Show 2027, Bengaluru.", status: "live" },
  about: { path: "/about", title: "About", description: "Connecting the Global GCC Ecosystem.", status: "live" },

  // Exhibition
  whyExhibit: { path: "/exhibition/why-exhibit", title: "Why Exhibit", section: "Exhibition", description: "Showcase your solutions, connect with GCC leaders and create business opportunities.", status: "live" },
  exhibitors: { path: "/exhibition/exhibitors", title: "Exhibitors", section: "Exhibition", description: "Organisations participating at India GCC Show 2027.", status: "live" },
  exhibitorEnquiry: { path: "/exhibition/exhibitor-enquiry", title: "Exhibitor Enquiry", section: "Exhibition", description: "Become an exhibitor at India GCC Show 2027.", status: "live" },

  // Conference
  conference: { path: "/conference", title: "About the Conference", section: "Conference", description: "Where GCC leaders discuss the future of global business.", status: "live" },
  speakers: { path: "/conference/speakers", title: "Speakers", section: "Conference", description: "Voices shaping the future of Global Capability Centres.", status: "live" },
  participants: { path: "/conference/participants", title: "Participants", section: "Conference", description: "Organisations participating at India GCC Show 2027.", status: "live" },
  conferencePartners: { path: "/conference/partners", title: "Partners", section: "Conference", description: "Building stronger connections. Driving industry collaboration.", status: "live" },
  speakerEnquiry: { path: "/conference/speaker-enquiry", title: "Speaker Inquiry", section: "Conference", description: "Share your expertise. Shape the conversation.", status: "live" },

  // Sponsors
  whySponsor: { path: "/sponsors/why-sponsor", title: "Why Sponsor", section: "Sponsors", description: "Put your brand at the centre of the GCC ecosystem.", status: "live" },
  sponsors: { path: "/sponsors", title: "Sponsors", section: "Sponsors", description: "Recognising the organisations driving the GCC ecosystem.", status: "live" },
  sponsorshipEnquiry: { path: "/sponsors/sponsorship-enquiry", title: "Sponsorship Enquiry", section: "Sponsors", description: "Become a sponsor at India GCC Show 2027.", status: "live" },

  // Programmes
  innerCircle: { path: "/gcc-inner-circle", title: "The GCC Inner Circle", description: "An exclusive first-day networking dinner presented by India GCC Show 2027.", status: "live" },
  gccConnect: { path: "/gcc-connect", title: "GCC Connect", description: "A dedicated hosted buyer and business matchmaking programme.", status: "live" },

  // Partners
  mediaPartners: { path: "/partners/media-partners", title: "Media Partners", section: "Partners", description: "Media partners supporting India GCC Show 2027.", status: "live" },
  supportingPartners: { path: "/partners/supporting-partners", title: "Supporting Partners", section: "Partners", description: "Supporting partners of India GCC Show 2027.", status: "live" },
  industryPartners: { path: "/partners/industry-partners", title: "Industrial Partner", section: "Partners", description: "Industrial partner of India GCC Show 2027.", status: "live" },

  // Editions
  hyderabad: { path: "/hyderabad", title: "India GCC Show 2027 – Hyderabad", description: "One-day exhibition and conference for the Global Capability Centre ecosystem. Date and venue to be announced.", status: "live" },

  // Registration
  bookPass: { path: "/book-your-pass", title: "Book Your Pass", description: "Secure your VIP Delegate Pass for India GCC Show 2027.", status: "live" },
  growBusiness: { path: "/grow-your-business", title: "Grow Your Business", description: "Sponsorship and exhibition enquiries for India GCC Show 2027.", status: "live" },

  // Standalone
  news: { path: "/news", title: "News & Blogs", description: "Stay ahead of the GCC conversation.", status: "live" },
  industryInsights: { path: "/industry-insights", title: "Industry Insights", description: "Industry insights from the GCC ecosystem.", status: "building" },
  faq: { path: "/faq", title: "FAQ", description: "Frequently asked questions about India GCC Show 2027.", status: "live" },
  contact: { path: "/contact", title: "Get In Touch", description: "Contact the India GCC Show team.", status: "live" },
  /** Temporary target of "Book Your VIP Pass" until the delegate payment form is ready (see VIP_PASS.bookingUrl). */
  register: { path: "/register", title: "Register", description: "Register for India GCC Show 2027.", status: "live" },

  // Legal
  privacy: { path: "/privacy-policy", title: "Privacy Policy", section: "Information", description: "How we handle your data.", status: "building" },
  terms: { path: "/terms-and-conditions", title: "Terms & Conditions", section: "Information", description: "Terms for using this site and attending.", status: "building" },
  cookies: { path: "/cookie-policy", title: "Cookie Policy", section: "Information", description: "How this site uses cookies.", status: "building" },
} as const satisfies Record<string, RouteEntry>;

export type RouteKey = keyof typeof ROUTES;

/** Where each "get involved" call to action leads. */
export const interestLink = (role: "delegate" | "exhibitor" | "sponsor" | "speaker") =>
  ({
    delegate: ROUTES.bookPass.path,
    exhibitor: ROUTES.exhibitorEnquiry.path,
    sponsor: ROUTES.sponsorshipEnquiry.path,
    speaker: ROUTES.speakerEnquiry.path,
  })[role];
