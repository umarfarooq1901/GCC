import Image from "next/image";
import { Plus } from "lucide-react";
import type { Speaker } from "@/content/speakers";
import { cn } from "@/lib/utils";

interface SpeakerCardProps {
  speaker: Speaker;
  onOpen: () => void;
  sizes: string;
  className?: string;
  tabIndex?: number;
}

/**
 * Portrait card: framed photo, tricolour rule that stretches on hover, then
 * name, role and company. The whole card is a button that opens the profile
 * modal, so it works with keyboard and touch as well as a mouse.
 */
export function SpeakerCard({ speaker, onOpen, sizes, className, tabIndex }: SpeakerCardProps) {
  return (
    <button
      type="button"
      onClick={onOpen}
      tabIndex={tabIndex}
      aria-haspopup="dialog"
      aria-label={`View profile: ${speaker.name}, ${speaker.role}, ${speaker.company}`}
      className={cn(
        "group flex h-full w-full cursor-pointer flex-col rounded-[1.5rem] bg-white p-2 text-left ring-1 ring-line transition-all duration-500 ease-out-soft hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(10,33,76,0.55)] hover:ring-saffron/40 sm:p-2.5",
        className,
      )}
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.1rem] bg-mist">
        <Image
          src={speaker.image}
          alt=""
          fill
          sizes={sizes}
          style={{ objectPosition: speaker.focus ?? "50% 20%" }}
          className="object-cover transition-transform duration-[1.1s] ease-out-soft group-hover:scale-[1.06]"
        />
        <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <span
          aria-hidden
          className="absolute right-3 bottom-3 grid size-10 translate-y-2 place-items-center rounded-full bg-cta text-white opacity-0 shadow-[0_10px_24px_-8px_rgba(232,134,20,0.9)] transition-all duration-500 ease-out-soft group-hover:translate-y-0 group-hover:rotate-90 group-hover:opacity-100"
        >
          <Plus className="size-5" strokeWidth={2.4} />
        </span>
      </div>

      <div className="flex flex-1 flex-col px-2 pt-4 pb-2 sm:px-2.5">
        <span aria-hidden className="bg-tricolor h-[3px] w-8 rounded-full transition-all duration-500 ease-out-soft group-hover:w-16" />
        <h3 className="mt-3 text-[0.95rem] leading-snug font-bold text-ink sm:text-lg">{speaker.name}</h3>
        <p className="mt-1.5 line-clamp-3 text-[0.8rem] leading-5 text-body sm:text-sm">{speaker.role}</p>
        <p className="mt-auto pt-3 font-display text-[0.7rem] font-bold tracking-[0.12em] text-saffron-600 uppercase sm:text-xs">
          {speaker.company}
        </p>
      </div>
    </button>
  );
}
