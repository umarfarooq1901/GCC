/**
 * Confirmed 2027 speakers. Photos live in /public/assets/speakers.
 *
 * Shown on the home page ticker and the /conference/speakers page, and both
 * open the same profile modal. To add a speaker, drop their photo in the
 * folder and append an entry here. `bio` and `linkedin` are optional: the
 * modal shows them when present and a "profile coming soon" note when not.
 */
export interface Speaker {
  slug: string;
  name: string;
  role: string;
  company: string;
  image: string;
  /** CSS object-position for the portrait crop, when the face is off-centre. */
  focus?: string;
  bio?: string[];
  linkedin?: string;
}

const photo = (file: string) => `/assets/speakers/${file}`;

export const SPEAKERS: Speaker[] = [
  {
    slug: "pavan-sriram",
    name: "Pavan Sriram",
    role: "Vice President - Talent Management",
    company: "Movate",
    image: photo("Pavan Sriram.jpeg"),
  },
  {
    slug: "praveen-gs",
    name: "Praveen GS",
    role: "Global AI & Engineering Leader | Senior Director of Engineering",
    company: "Samsung Electronics",
    image: photo("Praveen.jpeg"),
  },
  {
    slug: "amey-patil",
    name: "Amey Patil",
    role: "Director of Engineering for YouTube and Site Lead for YouTube in Bangalore",
    company: "YouTube",
    image: photo("Amey Patil.png"),
  },
  {
    slug: "john-dawber",
    name: "John Dawber",
    role: "Vice President & Managing Director - Global Business Services",
    company: "Novo Nordisk",
    image: photo("John Dawber.jpeg"),
    focus: "50% 12%",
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
    slug: "sudhir-kumar-b",
    name: "Sudhir Kumar B",
    role: "Vice President & GCC Business Head",
    company: "UST",
    image: photo("Sudhir Kumar.jpeg"),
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
];
