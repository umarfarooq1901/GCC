/**
 * FAQs page copy, verbatim from the brief. Questions are numbered 1–22
 * continuously across the sections, in this order.
 */
export interface FaqItem {
  q: string;
  /** Answer paragraphs. */
  a: string[];
  /** Optional bulleted list shown after the answer paragraphs. */
  list?: string[];
}

export interface FaqSection {
  id: string;
  title: string;
  items: FaqItem[];
}

export const FAQ_PAGE = {
  headline: "FAQs",
} as const;

export const FAQ_SECTIONS: FaqSection[] = [
  {
    id: "general-information",
    title: "General Information",
    items: [
      {
        q: "What is India GCC Show 2027?",
        a: [
          "India GCC Show 2027 is a platform bringing together Global Capability Centre (GCC) leaders, global enterprises, technology providers, service companies and industry professionals. The event focuses on the evolving GCC ecosystem, business transformation, technology, innovation and strategic partnerships.",
        ],
      },
      {
        q: "When and where will India GCC Show 2027 take place?",
        a: ["India GCC Show 2027 will take place on 11–12 May 2027 in Bengaluru, India."],
      },
      {
        q: "Who should attend India GCC Show 2027?",
        a: [
          "The event is designed for GCC leaders, CXOs, business executives, technology professionals, IT service providers, consultants, investors, solution providers and organisations involved in the GCC ecosystem.",
        ],
      },
      {
        q: "What can attendees expect from India GCC Show 2027?",
        a: [
          "Attendees can expect industry discussions, expert-led sessions, networking opportunities, exhibition showcases, business meetings and interactions with leaders from across the global GCC ecosystem.",
        ],
      },
      {
        q: "What industries will be represented at the event?",
        a: ["The event will bring together professionals and organisations from various sectors, including:"],
        list: [
          "Banking, Financial Services and Insurance (BFSI).",
          "Healthcare and Life Sciences.",
          "Information Technology.",
          "Engineering and R&D.",
          "Semiconductors.",
          "Artificial Intelligence and Technology.",
          "Business and Professional Services.",
        ],
      },
    ],
  },
  {
    id: "delegate-registration",
    title: "Delegate Registration",
    items: [
      {
        q: "How can I register for India GCC Show 2027?",
        a: [
          "You can register for India GCC Show 2027 through the official event website. Visit the registration section, select the appropriate delegate pass and complete the registration process.",
        ],
      },
      {
        q: "Who can register as a delegate?",
        a: [
          "Industry professionals, GCC leaders, business executives, technology specialists, consultants, entrepreneurs and other individuals interested in the GCC ecosystem can register to attend.",
        ],
      },
      {
        q: "Why should I attend the India GCC Show 2027?",
        a: [
          "India GCC Show offers an opportunity to explore emerging industry trends, gain insights from experienced professionals, discover technology solutions, build business relationships and connect with stakeholders shaping the future of Global Capability Centres.",
        ],
      },
      {
        q: "Will I have opportunities to network with GCC leaders?",
        a: [
          "Yes. India GCC Show provides networking opportunities that bring together GCC decision-makers, industry leaders, technology providers and business professionals. The event also features GCC Connect, which facilitates pre-scheduled one-to-one meetings between sponsors and GCC decision-makers.",
        ],
      },
    ],
  },
  {
    id: "exhibition-and-sponsorship",
    title: "Exhibition and Sponsorship",
    items: [
      {
        q: "How can my organisation participate as an exhibitor?",
        a: [
          "Organisations interested in showcasing their products, services and solutions can explore exhibition opportunities through the official India GCC Show website. Visit the Exhibition section to submit an enquiry and learn more about participation packages.",
        ],
      },
      {
        q: "Who should consider exhibiting at India GCC Show?",
        a: [
          "Technology companies, IT service providers, consulting firms, enterprise solution providers, infrastructure companies and organisations offering products or services to the GCC ecosystem can explore exhibition opportunities.",
        ],
      },
      {
        q: "What are the benefits of exhibiting at India GCC Show?",
        a: [
          "Exhibitors can showcase their capabilities, increase brand visibility, connect with GCC decision-makers, explore business opportunities and build strategic partnerships within the GCC ecosystem.",
        ],
      },
      {
        q: "How can my organisation become a sponsor?",
        a: ["Organisations interested in sponsorship opportunities can visit the Sponsorship section of the official website and submit an enquiry to the event team."],
      },
      {
        q: "What are the benefits of sponsoring India GCC Show 2027?",
        a: [
          "Sponsorship offers organisations an opportunity to strengthen their industry presence, increase brand visibility, engage with relevant business audiences and establish meaningful connections with GCC leaders and decision-makers.",
        ],
      },
      {
        q: "Is there an early bird discount for exhibitors and sponsors?",
        a: [
          "Yes. India GCC Show 2027 offers an early bird discount of 15% on exhibition and sponsorship packages for eligible registrations completed by 2 January 2027. Please visit the official website for package details and applicable terms.",
        ],
      },
    ],
  },
  {
    id: "networking-and-special-experiences",
    title: "Networking and Special Experiences",
    items: [
      {
        q: "What is GCC Connect?",
        a: [
          "GCC Connect is a structured business networking initiative that facilitates pre-scheduled one-to-one meetings between sponsors and GCC decision-makers, helping participants explore potential collaborations and business opportunities.",
        ],
      },
      {
        q: "What is the GCC Inner Circle?",
        a: [
          "The GCC Inner Circle is an exclusive networking dinner designed to bring together selected industry leaders and stakeholders for meaningful interactions and relationship-building within the GCC ecosystem.",
        ],
      },
    ],
  },
  {
    id: "speakers-and-conference",
    title: "Speakers and Conference",
    items: [
      {
        q: "Who will be speaking at India GCC Show 2027?",
        a: [
          "India GCC Show 2027 will feature industry leaders, senior executives and subject matter experts from across the GCC ecosystem. Visit the Speakers section of the website for speaker announcements and updates.",
        ],
      },
      {
        q: "What topics will be discussed at the conference?",
        a: [
          "The conference will explore subjects related to GCC transformation, artificial intelligence, digital innovation, business strategy, leadership, workforce development, technology, engineering, R&D and the future of global business operations.",
        ],
      },
      {
        q: "How can I enquire about speaking opportunities?",
        a: ["Individuals interested in speaking or contributing to the conference can contact the India GCC Show organising team through the official website."],
      },
    ],
  },
  {
    id: "additional-information",
    title: "Additional Information",
    items: [
      {
        q: "Where can I find updates about India GCC Show 2027?",
        a: [
          "You can follow India GCC Show on its official social media channels and visit the website regularly for updates on speakers, participating organisations, conference sessions, exhibitors and event announcements.",
        ],
      },
      {
        q: "How can I contact the organising team?",
        a: [
          "For enquiries regarding delegate registration, exhibition, sponsorship, partnerships or general event information, please use the contact details provided on the official India GCC Show website.",
        ],
      },
    ],
  },
];
