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
}

const photo = (file: string) => `/assets/speakers/${file}`;

export const SPEAKERS: Speaker[] = [
  {
    slug: "john-dawber",
    name: "John Dawber",
    role: "Vice President & Managing Director - Global Business Services",
    company: "Novo Nordisk",
    image: photo("John Dawber.jpeg"),
    focus: "50% 12%",
  },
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
];

/** Inline styles for a speaker portrait: crop position plus optional zoom. */
export function portraitStyle(s: Speaker) {
  return {
    objectPosition: s.focus ?? "50% 20%",
    ...(s.zoom ? { transform: `scale(${s.zoom})`, transformOrigin: s.zoomOrigin ?? "50% 25%" } : {}),
  };
}
