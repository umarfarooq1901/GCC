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
      <RevealGroup className="flex flex-wrap justify-center gap-4 sm:gap-6 lg:gap-7">
        {speakers.map((s, i) => (
          <RevealItem
            key={s.slug}
            className="w-[calc(50%-0.5rem)] sm:w-[calc(50%-0.75rem)] md:w-[calc(33.333%-1rem)] lg:w-[calc(25%-1.3125rem)]"
          >
            <SpeakerCard speaker={s} onOpen={() => setActive(i)} sizes="(min-width: 1024px) 300px, (min-width: 768px) 33vw, 50vw" />
          </RevealItem>
        ))}
      </RevealGroup>
      <SpeakerModal speakers={speakers} index={active} onClose={() => setActive(null)} onNavigate={setActive} />
    </>
  );
}

/** Auto-scrolling speaker strip for the home page. Pauses on hover. */
export function SpeakerMarquee({ speakers }: { speakers: Speaker[] }) {
  const [active, setActive] = useState<number | null>(null);
  return (
    <>
      <Marquee duration={speakers.length * 6} className="py-6" itemsClassName="items-stretch gap-6 pr-6">
        {(isClone) =>
          speakers.map((s, i) => (
            <SpeakerCard
              key={s.slug}
              speaker={s}
              onOpen={() => setActive(i)}
              sizes="288px"
              tabIndex={isClone ? -1 : undefined}
              className="w-60 shrink-0 sm:w-72"
            />
          ))
        }
      </Marquee>
      <SpeakerModal speakers={speakers} index={active} onClose={() => setActive(null)} onNavigate={setActive} />
    </>
  );
}
