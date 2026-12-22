import { Hero } from "@/components/sections/home/hero";
import { Speakers } from "@/components/sections/home/speakers";
import { Participants } from "@/components/sections/home/participants";
import { HyderabadEdition } from "@/components/sections/home/hyderabad-edition";
import { AboutIntro } from "@/components/sections/home/about-intro";
import { Highlights } from "@/components/sections/home/highlights";
import { FocusSectors } from "@/components/sections/home/focus-sectors";
import { Audience } from "@/components/sections/home/audience";
import { WhyBengaluru } from "@/components/sections/home/why-bengaluru";
import { EventJsonLd } from "@/components/shared/event-json-ld";

export default function HomePage() {
  return (
    <>
      <EventJsonLd />
      <Hero />
      <Speakers />
      <Participants />
      <HyderabadEdition />
      <AboutIntro />
      <Highlights />
      <FocusSectors />
      <Audience />
      <WhyBengaluru />
    </>
  );
}
