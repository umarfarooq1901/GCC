import Image from "next/image";
import { Plus } from "lucide-react";
import { portraitStyle, type Speaker } from "@/content/speakers";
import { cn } from "@/lib/utils";

interface SpeakerCardProps {
  speaker: Speaker;
  onOpen: () => void;
  sizes: string;
  /** "sm" is the compact card used in the home page ticker. */
  size?: "sm" | "md";
  className?: string;
  tabIndex?: number;
}

/**
 * Portrait card: framed photo, tricolour rule that stretches on hover, then
 * name, role and company. The whole card is a button that opens the profile
 * modal, so it works with keyboard and touch as well as a mouse.
 */
export function SpeakerCard({ speaker, onOpen, sizes, size = "md", className, tabIndex }: SpeakerCardProps) {
  const sm = size === "sm";
  return (
    <button
      type="button"
      onClick={onOpen}
      tabIndex={tabIndex}
      aria-haspopup="dialog"
      aria-label={`View profile: ${speaker.name}, ${speaker.role}, ${speaker.company}`}
      className={cn(
        "group flex h-full w-full cursor-pointer flex-col bg-white text-left ring-1 ring-line transition-all duration-500 ease-out-soft hover:-translate-y-1 hover:shadow-[0_24px_50px_-28px_rgba(10,33,76,0.55)] hover:ring-saffron/40",
        sm ? "rounded-[1.1rem] p-1.5" : "rounded-[1.4rem] p-2",
        className,
      )}
    >
      <div className={cn("relative aspect-[4/5] w-full overflow-hidden bg-mist", sm ? "rounded-[0.8rem]" : "rounded-[1rem]")}>
        <Image
          src={speaker.image}
          alt=""
          fill
          sizes={speaker.zoom ? "640px" : sizes}
          style={portraitStyle(speaker)}
          className="object-cover transition-transform duration-[1.1s] ease-out-soft group-hover:scale-[1.06]"
        />
        <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <span
          aria-hidden
          className={cn(
            "absolute right-2.5 bottom-2.5 grid translate-y-2 place-items-center rounded-full bg-cta text-white opacity-0 shadow-[0_10px_24px_-8px_rgba(232,134,20,0.9)] transition-all duration-500 ease-out-soft group-hover:translate-y-0 group-hover:rotate-90 group-hover:opacity-100",
            sm ? "size-8" : "size-9",
          )}
        >
          <Plus className={sm ? "size-4" : "size-5"} strokeWidth={2.4} />
        </span>
      </div>

      <div className={cn("flex flex-1 flex-col", sm ? "px-1.5 pt-2.5 pb-1.5" : "px-2 pt-3.5 pb-2")}>
        <span aria-hidden className="bg-tricolor h-[3px] w-7 rounded-full transition-all duration-500 ease-out-soft group-hover:w-14" />
        <h3 className={cn("leading-snug font-bold text-ink", sm ? "mt-2 text-sm" : "mt-2.5 text-[0.95rem] sm:text-base")}>{speaker.name}</h3>
        <p className={cn("mt-1 text-body", sm ? "line-clamp-2 text-xs leading-4" : "line-clamp-3 text-[0.8rem] leading-5")}>{speaker.role}</p>
        <p className={cn("mt-auto font-display font-bold tracking-[0.1em] text-saffron-600 uppercase", sm ? "pt-2 text-[0.62rem]" : "pt-2.5 text-[0.68rem]")}>
          {speaker.company}
        </p>
      </div>
    </button>
  );
}
