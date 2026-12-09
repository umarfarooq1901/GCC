/** Partners shown on the Partners pages. Add a logo file and an entry here. */
export interface Partner {
  name: string;
  logo: string;
  bio?: readonly string[];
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
