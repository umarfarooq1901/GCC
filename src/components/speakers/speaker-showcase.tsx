"use client";

import { useState } from "react";
import type { Speaker } from "@/content/speakers";
import { Marquee } from "@/components/ui/marquee";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { SpeakerCard } from "./speaker-card";
import { SpeakerModal } from "./speaker-modal";

/** Full speaker grid for the speakers page. */
export function SpeakerGrid({ speakers }: { speakers: Speaker[] }) {
  const [active, setActive] = useState<number | null>(null);
  return (
    <>
      {/* Flex-wrap rather than grid so an incomplete last row sits centred. */}
      <RevealGroup className="flex flex-wrap justify-center gap-4 sm:gap-5">
        {speakers.map((s, i) => (
          <RevealItem
            key={s.slug}
            className="w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-0.834rem)] lg:w-[calc(25%-0.9375rem)] xl:w-[calc(20%-1rem)]"
          >
            <SpeakerCard speaker={s} onOpen={() => setActive(i)} sizes="(min-width: 1280px) 240px, (min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw" />
          </RevealItem>
        ))}
      </RevealGroup>
      <SpeakerModal speakers={speakers} index={active} onClose={() => setActive(null)} onNavigate={setActive} />
    </>
  );
}

/** Auto-scrolling compact speaker strip for the home page. Pauses on hover. */
export function SpeakerMarquee({ speakers }: { speakers: Speaker[] }) {
  const [active, setActive] = useState<number | null>(null);
  return (
    <>
      <Marquee duration={speakers.length * 5} className="py-4" itemsClassName="items-stretch gap-4 pr-4">
        {(isClone) =>
          speakers.map((s, i) => (
            <SpeakerCard
              key={s.slug}
              speaker={s}
              size="sm"
              onOpen={() => setActive(i)}
              sizes="192px"
              tabIndex={isClone ? -1 : undefined}
              className="w-40 shrink-0 sm:w-48"
            />
          ))
        }
      </Marquee>
      <SpeakerModal speakers={speakers} index={active} onClose={() => setActive(null)} onNavigate={setActive} />
    </>
  );
}
