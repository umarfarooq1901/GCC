/**
 * Participating organisations, shown on the home page and /conference/participants.
 * Logos live in /public/assets/participants as WebP. To add one, drop a
 * `.webp` logo in that folder and add an entry here (alphabetical order).
 */
export interface Participant {
  name: string;
  logo: string;
}

const logo = (file: string) => `/assets/participants/${file}.webp`;

export const PARTICIPANTS: Participant[] = [
  { name: "Astellas", logo: logo("astellas") },
  { name: "Astera Labs", logo: logo("astera-labs") },
  { name: "Bangalore Chamber of Industries & Commerce (BCIC)", logo: logo("bcic") },
  { name: "Bharat CXO", logo: logo("bharat-cxo") },
  { name: "BNY", logo: logo("bny") },
  { name: "Carrier", logo: logo("carrier") },
  { name: "Dr. Martens", logo: logo("dr-martens") },
  { name: "Dazeinfo", logo: logo("dazeinfo") },
  { name: "Emerging Manufacturing Insights", logo: logo("emerging-manufacturing-insights") },
  { name: "First Citizens India", logo: logo("first-citizens-india") },
  { name: "HSBC", logo: logo("hsbc") },
  { name: "Johnson Controls", logo: logo("johnson-controls") },
  { name: "JPMorganChase", logo: logo("jpmorganchase") },
  { name: "Merck", logo: logo("merck") },
  { name: "MISUMI & Fictiv", logo: logo("misumi-fictiv") },
  { name: "Morgan Stanley", logo: logo("morgan-stanley") },
  { name: "Movate", logo: logo("movate") },
  { name: "Netherlands Enterprise Agency", logo: logo("netherlands-enterprise-agency") },
  { name: "Pharma-Post", logo: logo("pharma-post") },
  { name: "Samsung", logo: logo("samsung") },
  { name: "Schneider Electric", logo: logo("schneider-electric") },
  { name: "siliconindia", logo: logo("siliconindia") },
  { name: "State Street", logo: logo("state-street") },
  { name: "The Sound of Money", logo: logo("the-sound-of-money") },
  { name: "UST", logo: logo("ust") },
  { name: "Viatris", logo: logo("viatris") },
  { name: "Wells Fargo", logo: logo("wells-fargo") },
  { name: "YouTube", logo: logo("youtube") },
];
