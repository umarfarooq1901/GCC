/** Partners shown on the Partners pages. Add a logo file and an entry here. */
export interface Partner {
  name: string;
  logo: string;
  bio?: readonly string[];
  /** Shown with the name as a heading, e.g. "Industrial Partner". */
  label?: string;
}

export const MEDIA_PARTNERS: Partner[] = [
  {
    name: "Pharma-Post",
    logo: "/assets/media partners/pharmapost.jpeg",
    bio: [
      "Pharma-Post is a B2B pharmaceutical technology and industry discovery platform connecting pharmaceutical and life sciences organizations with global suppliers, technology providers, and service partners.",
      "Founded in 2026 by Dr. Priyanka Shrivastava, Pharma-Post is committed to enhancing industry visibility, simplifying discovery, and fostering strategic connections that drive collaboration, innovation, and business growth.",
      "Pharma-Post — Connecting Pharma Organizations with Technology and Service Providers.",
    ],
  },
  {
    name: "siliconindia",
    logo: "/assets/media partners/Siliconindia-logo.png",
    bio: [
      "siliconindia publishes exclusive and authentic content through stories of burgeoning entrepreneurs, outstanding technologists, and accomplished CXOs, along with business analysis, leading technology trends, and opinions. Having procured the wisdom and augmented the insights on various verticals, besides technology, siliconindia over the years has branched into sectors ranging from Enterprise Services to Healthcare, Education, Consultants, Real Estate, Lifestyle, and Startups.",
    ],
  },
  {
    name: "Bharat CXO",
    logo: "/assets/media partners/bharatcxo_logo.jpg.jpeg",
    bio: [
      "Bharat CXO is India’s leading platform for personal branding of senior corporate leaders, CIOs, CFOs, COOs, CHROs, CISOs, and other CXOs who shape the economy. Our tagline says it all: “From Boardroom to Brand We Make CXOs Shine.”",
      "We specialize in transforming influential professionals into impactful personal brands through strategic media, storytelling, and leadership positioning. From creating compelling digital presence to curating thought leadership, our mission is to elevate CXOs beyond titles and into the public spotlight.",
    ],
  },
  {
    name: "Dazeinfo",
    logo: "/assets/media partners/dazeinfo.webp",
    bio: [
      "Dazeinfo is an AI-powered market intelligence and research platform built for people who make high-stakes decisions.",
      "We help entrepreneurs, investors, and CXOs cut through noise and identify the signals that actually drive growth - using data, deep research, and continuous market tracking. From uncovering emerging trends to enabling sharper due diligence and competitive intelligence, Dazeinfo turns complex data into clear, actionable insight.",
      "Beyond intelligence, we help growth-stage startups shape perception and build authority. Through data-backed research reports and thought leadership positioning, we enable founders to stand out in crowded markets, earn credibility with investors and customers, and move from being “one of many” to being category-relevant. The outcome is tangible - stronger investor interest, faster trust, and easier conversations around fundraising and enterprise sales.",
      "A curated community of 50,000+ entrepreneurs, investors, and CXOs who rely on insight, not intuition, to stay ahead of the curve.",
    ],
  },
  {
    name: "The Sound of Money",
    logo: "/assets/media partners/the-sound-of-money.webp",
    bio: [
      "Santosh Sirur is an accomplished banking professional, broadcaster, communication coach and podcast host with over 25 years of experience spanning private banking, financial services and broadcasting.",
      "He holds a Master's degree in Marketing Management from the Jamnalal Bajaj Institute of Management Studies (JBIMS), Mumbai.",
      "Throughout his banking career, he has worked with leading multinational financial institutions, including Credit Suisse, Standard Chartered Private Bank, Barclays and ICICI Bank, undertaking leadership responsibilities across private banking operations, client lifecycle management, governance, due diligence and financial crime compliance.",
      "Alongside his corporate career, Santosh has been associated with All India Radio for over 25 years as a radio broadcaster and presenter, hosting programmes covering business, finance, current affairs, music and quizzes.",
    ],
  },
];

export const SUPPORTING_PARTNERS: Partner[] = [
  {
    name: "GCC Village",
    logo: "/assets/supporting partners/GCC village.jpeg",
    bio: [
      "GCCVillage is a GCC ecosystem orchestration platform that connects Global Capability Centers with the right partners, capabilities and opportunities across talent, technology, innovation, workplace, academia, culture, city ecosystem and specialised business services. Built on the philosophy of “GCC at the Centre,” GCCVillage brings together GCC leaders, enterprises, startups, specialist partners, institutions and innovation ecosystems to enable meaningful collaboration and business outcomes. Its mission is simple: help GCCs access the power of an entire ecosystem through trusted connections, strategic partnerships and orchestration.",
    ],
  },
];

export const INDUSTRY_PARTNERS: Partner[] = [
  {
    name: "Bangalore Chamber of Industries & Commerce",
    logo: "/assets/industry partners/bcic.webp",
    label: "Industrial Partner",
  },
];
