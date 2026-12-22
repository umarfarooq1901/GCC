/**
 * Confirmed 2027 speakers, in display order. Photos live in /public/assets/speakers.
 *
 * Shown on the home page ticker and the /conference/speakers page, and both
 * open the same profile modal. To add a speaker, drop their photo in the
 * folder and add an entry here in the position it should appear. `bio` and
 * `linkedin` are optional: the modal shows them when present.
 */
export interface Speaker {
  slug: string;
  name: string;
  role: string;
  company: string;
  image: string;
  /** CSS object-position for the portrait crop, when the face is off-centre. */
  focus?: string;
  /**
   * Zoom into the photo (e.g. 2.5) for full-length shots, so the card shows
   * head and shoulders like the others. Zooms around `zoomOrigin`.
   */
  zoom?: number;
  zoomOrigin?: string;
  bio?: string[];
  linkedin?: string;
  /** Company website, shown as a link in the modal. */
  website?: string;
}

const photo = (file: string) => `/assets/speakers/${file}`;

export const SPEAKERS: Speaker[] = [
  {
    slug: "kamal-sharma",
    name: "Kamal Sharma",
    role: "GCC Leader (China, India & Mexico) & CDO AMEA",
    company: "Carrier",
    image: photo("Kamal Sharma carrier.jfif.jpeg"),
    focus: "45% 20%",
  },
  {
    slug: "sudish-lambodara-panicker",
    name: "Sudish Lambodara Panicker",
    role: "Managing Director | Global Head",
    company: "BNY",
    image: photo("Sudish Lambodara Panicker.jpeg"),
    focus: "55% 30%",
    zoom: 1.3,
    zoomOrigin: "50% 35%",
  },
  {
    slug: "mohit-kad",
    name: "Mohit Kad",
    role: "Global Head of AI and Emerging Technologies",
    company: "Viatris",
    image: photo("Mohit Kad Viatris.jfif.jpeg"),
  },
  {
    slug: "sudhir-kumar-b",
    name: "Sudhir Kumar B",
    role: "Vice President & GCC Business Head",
    company: "UST",
    image: photo("Sudhir Kumar.jpeg"),
  },
  {
    slug: "malahar-pinnelli",
    name: "Malahar Pinnelli",
    role: "VP & Country Leader",
    company: "7-Eleven",
    image: photo("Malahar Pinnelli.jpeg"),
    focus: "50% 30%",
    zoom: 1.5,
    zoomOrigin: "50% 34%",
  },
  {
    slug: "sivakumar-selva",
    name: "Sivakumar Selva",
    role: "VP - Software Engineering",
    company: "Johnson Controls",
    image: photo("Sivakumar Selva.jpeg"),
  },
  {
    slug: "vinay-veenabhadrappa",
    name: "Vinay Veenabhadrappa",
    role: "Head of Data, Digital & IT Transformation",
    company: "Merck Life Sciences",
    image: photo("Vinay Veenabhadrappa.jpeg"),
    focus: "56% 20%",
  },
  {
    slug: "amey-patil",
    name: "Amey Patil",
    role: "Director of Engineering for YouTube and Site Lead for YouTube in Bangalore",
    company: "YouTube",
    image: photo("Amey Patil.png"),
  },
  {
    slug: "pavan-sriram",
    name: "Pavan Sriram",
    role: "Vice President - Talent Management",
    company: "Movate",
    image: photo("Pavan Sriram.jpeg"),
  },
  {
    slug: "shivananda-koteshwar",
    name: "Shivananda R. Koteshwar",
    role: "SVP and MD, India Site Head",
    company: "Astera Labs",
    image: photo("Shivananda.jpeg"),
  },
  {
    slug: "prasanna-edara",
    name: "Prasanna Edara",
    role: "Head of Operations - GCC",
    company: "MISUMI Americas & Fictiv",
    image: photo("Prasanna Edara.jpeg"),
    focus: "57% 20%",
  },
  {
    slug: "praveen-gs",
    name: "Praveen GS",
    role: "Global AI & Engineering Leader | Senior Director of Engineering",
    company: "Samsung Electronics",
    image: photo("Praveen.jpeg"),
  },
  {
    slug: "swayta-murarka",
    name: "Swayta Murarka",
    role: "Managing Director",
    company: "HSBC",
    image: photo("Swayta Murarka.jpeg"),
    focus: "49% 0%",
    zoom: 2.6,
    zoomOrigin: "50% 26%",
  },
  {
    slug: "manjushree-dutta",
    name: "Manjushree Dutta",
    role: "Managing Director - Head of Business Strategy, Planning and Governance | India COO",
    company: "State Street",
    image: photo("Manjushree Dutta .jpeg"),
    focus: "50% 10%",
    zoom: 1.5,
    zoomOrigin: "50% 12%",
  },
  {
    slug: "mukta-arora",
    name: "Mukta Arora",
    role: "Managing Director",
    company: "Astellas",
    image: photo("Mukta Arora.jpeg"),
    focus: "57% 40%",
    zoom: 1.8,
    zoomOrigin: "57% 30%",
  },
  {
    slug: "arun-kohli",
    name: "Arun Kohli",
    role: "Managing Director, Head of Strategy, Country Operations & Enterprise Architecture - India GCC",
    company: "First Citizens India",
    image: photo("Arun Kohli.png"),
    focus: "47% 30%",
  },
  {
    slug: "swamya-swamy",
    name: "Swamya Swamy",
    role: "Vice President",
    company: "Wells Fargo India Solutions Private Limited",
    image: photo("Swamya  Swamy.jpeg"),
    focus: "52% 20%",
    zoom: 1.3,
    zoomOrigin: "52% 22%",
  },
  {
    slug: "sitesh-chandra-mohanty",
    name: "Sitesh Chandra Mohanty",
    role: "Vice President HR",
    company: "Wells Fargo",
    image: photo("sitesh chandra.jpg.jpeg"),
    focus: "48% 30%",
  },
  {
    slug: "nutan",
    name: "Nutan, PhD",
    role: "Senior Policy Advisor",
    company: "Netherlands Business Enterprise",
    image: photo("Nutan.jpeg"),
    focus: "45% 30%",
  },
  {
    slug: "nitin-srivastava",
    name: "Nitin Srivastava",
    role: "Global Head of Data & Analytics and India Site Leader",
    company: "Dr Martens",
    image: photo("Nitin Srivastava.jpeg"),
    focus: "50% 25%",
  },
  {
    slug: "sameer-baptiwale",
    name: "Sameer Baptiwale",
    role: "Head of Global Operations – S2P Ordering",
    company: "Bayer",
    image: photo("Sameer Baptiwale.jpeg"),
    focus: "45% 12%",
    zoom: 1.3,
    zoomOrigin: "42% 18%",
    bio: [
      "Sameer Baptiwale is an accomplished Global Business Services leader with over 22 years of experience in the Shared Services industry, having worked with leading multinational organizations including AXA, Maersk, and Bayer.",
      "Throughout his career, Sameer has held diverse leadership roles across Record to Report, Order to Cash, Source to Pay, Audit, Master Data Management, and Travel & Expense, bringing a broad, end-to-end perspective to business operations.",
      "Currently serving as Head of Global Operations – S2P Ordering at Bayer, he leads a global organization of over 300 professionals across multiple countries, driving operational excellence, transformation, and continuous improvement.",
      "Sameer has spearheaded large-scale business transformations, enterprise system implementations, process reengineering, and AI-driven initiatives, with a strong focus on leveraging technology, innovation, and people capabilities to deliver sustainable business outcomes.",
      "Beyond his operational responsibilities, he is a passionate advocate for building inclusive workplaces and actively sponsors several Diversity & Inclusion initiatives at Bayer's GBS center.",
      "Based in Bangalore, India, Sameer brings a unique blend of global operational leadership, transformation expertise, and a people-first approach to shaping the future of Global Business Services.",
    ],
  },
  {
    slug: "kunal-deore",
    name: "Kunal Deore",
    role: "Vice President, Control Governance and Risk Transformation",
    company: "Standard Chartered Bank",
    image: photo("Kunal Deore.jpeg"),
    focus: "52% 20%",
    bio: [
      "Kunal Deore is Vice President, Control Governance and Risk Transformation at Standard Chartered Bank, where he shapes group level risk governance and AI enabled transformation. He brings together executive decision intelligence, enterprise controls and applied AI to help organisations adopt new capabilities with clear accountability. Previously, he led data science and AI initiatives at Lam Research, taking complex engineering ideas into production. A speaker and writer on agentic AI governance, Kunal brings a practitioner’s perspective on the leadership choices and controls needed as AI systems gain greater autonomy.",
    ],
  },
  {
    slug: "jimmi-james",
    name: "Jimmi James",
    role: "Head – Global Capability Centre (GCC)",
    company: "Eisai",
    image: photo("Jimmi James eisai pharma.png"),
    focus: "55% 25%",
    bio: [
      "I build, scale and transform Global Capability Centers (GCCs) into Enterprise AI, Innovation and Value engines.",
      "Across ~20 years I have worked at the convergence of global-center leadership, enterprise AI transformation, venture building and P&L ownership, building centers from the ground up, scaling India-for-global capability, and moving enterprise AI from pilots into governed production.",
      "What's distinctive: I have worked both sides of enterprise AI adoption - building and running the centers that decide what gets adopted, and scaling and advising the firms and startups that sell into them.",
      "• Led the Innovation & Venture Capital charter for a Fortune-50 retailer's India GCC, repositioning it into an award-winning Global Innovation Center. Built the AI, co-innovation and corporate-VC engines: 30+ partnerships, multiple investments and $600M+ cumulative enterprise impact.",
      "• Founded and ran Lowe's Commerce Solutions (Meridius), a wholly-owned Fortune-50 technology-commercialization arm — from idea to operating company: entity/site setup, org design, hiring, finance/facilities operations, weekly finance cadence and full P&L. Commercialized AI-powered retail platforms battle-tested across 1,700+ stores.",
      "• As part of the executive leadership team, scaled the India Capability Center of a US-HQ, VC-funded hypergrowth AI firm (Quantiphi) to 3,000+ people and $100M+ revenue (foundation to $200M) - building global GTM, hyperscaler alliances and India-for-global delivery, and its first international AI Center of Excellence (Canada) from the ground up.",
      "• Earlier at TCS, operated on both the HQ/client and India sides - winning global enterprise mandates and building/scaling India Offshore Development Centers (ODCs) for Japanese, US and European clients, including one that grew from a few hundred to 2,000+ people (Pune, Bangalore) and others built ground-up to 500+ each.",
      "• Carried global P&L as President of a cybersecurity SaaS business and Global Business Head of an AI SaaS platform - operating resets, partner-led growth and NRR improvement.",
      "My operating thesis: the next chapter of the global center is not cost arbitrage or administration - it is HQ trust, ownership of outcomes, AI-led transformation, second-line leadership, governance and measurable value.",
      "I advise enterprises, GCCs, founders and investors on GCC build-out, enterprise AI strategy, GCC-to-GIC (Global Innovation Center) transformation, GTM and operating-model design.",
      "Selectively open to senior GCC / enterprise-AI leadership, board, advisory and keynote mandates.",
    ],
  },
  {
    slug: "ankit-jain",
    name: "Ankit Jain",
    role: "Trade Commissioner",
    company: "India-EU Trade Council",
    image: photo("ANKITT JAIN.png"),
    focus: "73% 20%",
    zoom: 2.2,
    zoomOrigin: "73% 26%",
    bio: [
      "• Global Head of Honorary Trade Commissioners, United Diplomatic Council (UDC), Florida, USA",
      "• Honorary Trade Commissioner for UAE, India GCC Trade Council. Appointed by the Indian Economic Trade Organization (IETO)",
      "Ankit Jain is an entrepreneur, investor and business leader with interests spanning international trade, manufacturing, sustainable energy and digital business platforms. As Trade Commissioner – India at the EU Trade Council, he is associated with fostering India–Europe trade relations, business engagement and cross-border collaboration.",
      "He is also associated with Paper Arizona, a venture focused on transforming the paper and packaging industry through technology-enabled B2B and B2C platforms, streamlined transactions and transparent supply-chain solutions. An MBA graduate from Cardiff University, he brings an entrepreneurial approach to business innovation and market development.",
      "Beyond the paper and packaging sector, his investment interests extend to URJA SATHI, focused on sustainable energy and solar technology, and Oopar.Club, a community-oriented platform centred on social engagement and enrichment.",
      "Through his diverse entrepreneurial and trade-related interests, Ankit Jain is engaged in advancing business opportunities, sustainable solutions and India–Europe economic collaboration.",
    ],
  },
  {
    slug: "sanjeev-rastogi",
    name: "Dr Sanjeev Rastogi",
    role: "CEO & MD | Group Head",
    company: "Adani Enterprise",
    image: photo("SR short PIC (1).jpg.jpeg"),
    focus: "50% 30%",
  },
];

/** Inline styles for a speaker portrait: crop position plus optional zoom. */
export function portraitStyle(s: Speaker) {
  return {
    objectPosition: s.focus ?? "50% 20%",
    ...(s.zoom ? { transform: `scale(${s.zoom})`, transformOrigin: s.zoomOrigin ?? "50% 25%" } : {}),
  };
}
