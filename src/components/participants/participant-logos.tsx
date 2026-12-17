import Image from "next/image";
import type { Participant } from "@/content/participants";
import { Marquee } from "@/components/ui/marquee";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

/** White logo tile with a tricolour hover accent. */
function LogoCard({ participant, className, sizes }: { participant: Participant; className?: string; sizes: string }) {
  return (
    <figure
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-line bg-white transition-all duration-500 ease-out-soft hover:-translate-y-1 hover:border-saffron/40 hover:shadow-[0_24px_50px_-30px_rgba(10,33,76,0.55)]",
        className,
      )}
    >
      <span aria-hidden className="bg-tricolor absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100" />
      <Image src={participant.logo} alt={participant.name} fill sizes={sizes} className="object-contain p-4 transition-transform duration-500 group-hover:scale-105 sm:p-5" />
    </figure>
  );
}

/** Two rows of logos scrolling in opposite directions (home page). */
export function ParticipantMarquee({ participants }: { participants: readonly Participant[] }) {
  const half = Math.ceil(participants.length / 2);
  const rows = [participants.slice(0, half), participants.slice(half)];
  return (
    <div className="space-y-4">
      {rows.map((row, i) => (
        <Marquee key={i} reverse={i === 1} duration={row.length * 3.5} className="py-1" itemsClassName="items-stretch gap-4 pr-4">
          {(isClone) =>
            row.map((p) => (
              <LogoCard
                key={p.name}
                participant={isClone ? { ...p, name: "" } : p}
                sizes="208px"
                className="h-24 w-44 shrink-0 sm:h-28 sm:w-52"
              />
            ))
          }
        </Marquee>
      ))}
    </div>
  );
}

/** Responsive grid of every participant (participants page). */
export function ParticipantGrid({ participants }: { participants: readonly Participant[] }) {
  return (
    // Flex-wrap rather than grid so a short last row is centred.
    <RevealGroup className="flex flex-wrap justify-center gap-4 sm:gap-5">
      {participants.map((p) => (
        <RevealItem key={p.name} className="w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-0.834rem)] lg:w-[calc(25%-0.9375rem)] xl:w-[calc(20%-1rem)]">
          <LogoCard participant={p} sizes="(min-width: 1280px) 240px, (min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw" className="aspect-[3/2]" />
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
