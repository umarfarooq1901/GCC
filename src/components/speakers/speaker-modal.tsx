"use client";

import Image from "next/image";
import { useEffect, useRef, type KeyboardEvent, type MouseEvent } from "react";
import { Building2, CalendarDays, ChevronLeft, ChevronRight, Globe, MapPin, X } from "lucide-react";
import { portraitStyle, type Speaker } from "@/content/speakers";
import { EVENT } from "@/config/site";
import { interestLink } from "@/config/routes";
import { ButtonLink } from "@/components/ui/button";
import { SocialIcon } from "@/components/shared/social-icons";

interface SpeakerModalProps {
  speakers: Speaker[];
  /** Index of the open speaker, or null when closed. */
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Full speaker profile in a native <dialog>: focus trapping, Esc to close and
 * returning focus to the card all come from the browser. Click the backdrop
 * to close; use the arrows (or arrow keys) to step through speakers.
 */
export function SpeakerModal({ speakers, index, onClose, onNavigate }: SpeakerModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const open = index !== null;
  const speaker = open ? speakers[index] : null;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // Stop the page behind from scrolling while the profile is open.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, [open]);

  const step = (delta: number) => {
    if (index === null) return;
    onNavigate((index + delta + speakers.length) % speakers.length);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDialogElement>) => {
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  };

  // Clicks on the ::backdrop are reported on the dialog element itself.
  const onBackdropClick = (e: MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={onBackdropClick}
      onKeyDown={onKeyDown}
      aria-labelledby="speaker-modal-name"
      className="m-auto max-h-[calc(100dvh-2rem)] w-[min(60rem,calc(100%-2rem))] overflow-hidden rounded-[1.75rem] border-0 bg-transparent p-0 text-body backdrop:bg-navy-950/75 backdrop:backdrop-blur-sm open:backdrop:animate-fade-in"
    >
      {speaker && index !== null && (
        <div
          key={speaker.slug}
          className="animate-pop-in relative grid max-h-[calc(100dvh-2rem)] overflow-y-auto bg-white md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:overflow-hidden"
        >
          <span aria-hidden className="bg-tricolor absolute inset-x-0 top-0 z-20 h-1" />

          {/* Portrait */}
          <div className="relative aspect-[4/4] overflow-hidden bg-navy md:aspect-auto md:min-h-[34rem]">
            <Image
              src={speaker.image}
              alt={`Portrait of ${speaker.name}`}
              fill
              sizes={speaker.zoom ? "1200px" : "(min-width: 768px) 440px, 100vw"}
              style={portraitStyle(speaker)}
              className="object-cover"
            />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
              <p className="font-display text-sm font-semibold text-white/80">
                <span className="text-2xl font-extrabold text-white">{pad(index + 1)}</span> / {pad(speakers.length)}
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous speaker"
                  className="grid size-11 cursor-pointer place-items-center rounded-full border border-white/40 text-white backdrop-blur-sm transition hover:border-white hover:bg-white hover:text-navy"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next speaker"
                  className="grid size-11 cursor-pointer place-items-center rounded-full border border-white/40 text-white backdrop-blur-sm transition hover:border-white hover:bg-white hover:text-navy"
                >
                  <ChevronRight className="size-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="flex flex-col p-6 sm:p-9 md:max-h-[calc(100dvh-2rem)] md:overflow-y-auto">
            <p className="inline-flex items-center gap-2.5 font-display text-xs font-bold tracking-[0.2em] text-saffron-600 uppercase">
              <span aria-hidden className="bg-tricolor h-[3px] w-8 rounded-full" />
              2027 Speaker
            </p>
            <h2 id="speaker-modal-name" className="mt-4 pr-10 text-3xl leading-tight font-extrabold sm:text-[2.2rem]">
              {speaker.name}
            </h2>
            <p className="mt-3 text-lg leading-snug font-medium text-ink">{speaker.role}</p>
            <p className="mt-4 inline-flex items-center gap-2.5 self-start rounded-full bg-mist px-4 py-2 font-display text-sm font-bold text-navy">
              <Building2 className="size-4 text-azure" />
              {speaker.company}
            </p>

            <div className="mt-7 border-t border-line pt-6">
              {speaker.bio?.length ? (
                <div className="space-y-4 leading-relaxed">
                  {groupBio(speaker.bio).map((block) =>
                    Array.isArray(block) ? (
                      <ul key={block[0].slice(0, 32)} className="space-y-2.5">
                        {block.map((item) => (
                          <li key={item.slice(0, 32)} className="flex gap-3">
                            <span aria-hidden className="bg-tricolor mt-[0.7em] h-[3px] w-3 shrink-0 rounded-full" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p key={block.slice(0, 32)}>{block}</p>
                    ),
                  )}
                </div>
              ) : (
                <p className="leading-relaxed">
                  Confirmed speaker at India GCC Show 2027. Session topic and full profile will be published with the
                  conference agenda.
                </p>
              )}
            </div>

            <ul className="mt-6 flex flex-wrap gap-2.5 text-sm">
              <li className="inline-flex items-center gap-2 rounded-xl bg-surface px-3.5 py-2 font-medium text-navy">
                <CalendarDays className="size-4 text-saffron-600" /> {EVENT.dates}
              </li>
              <li className="inline-flex items-center gap-2 rounded-xl bg-surface px-3.5 py-2 font-medium text-navy">
                <MapPin className="size-4 text-saffron-600" /> {EVENT.city}
              </li>
            </ul>

            <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
              <ButtonLink href={interestLink("delegate")} onClick={onClose}>
                Book Your Pass
              </ButtonLink>
              {speaker.linkedin && (
                <a
                  href={speaker.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${speaker.name} on LinkedIn`}
                  className="grid size-12 place-items-center rounded-xl border-2 border-line text-navy transition hover:border-navy hover:bg-navy hover:text-white"
                >
                  <SocialIcon network="linkedin" className="size-5" />
                </a>
              )}
              {speaker.website && (
                <a
                  href={speaker.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-xl border-2 border-line px-4 text-sm font-semibold text-navy transition hover:border-navy hover:bg-navy hover:text-white"
                >
                  <Globe className="size-4" />
                  {speaker.website.replace(/^https?:\/\//, "")}
                </a>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            autoFocus
            aria-label="Close profile"
            className="absolute top-4 right-4 z-30 grid size-10 cursor-pointer place-items-center rounded-full bg-white/95 text-navy shadow-[0_8px_20px_-8px_rgba(10,33,76,0.5)] ring-1 ring-line transition hover:rotate-90 hover:bg-navy hover:text-white"
          >
            <X className="size-5" />
          </button>
        </div>
      )}
    </dialog>
  );
}

/** Bio lines starting with "• " become bullet lists; consecutive bullets are grouped. */
function groupBio(lines: readonly string[]): (string | string[])[] {
  const blocks: (string | string[])[] = [];
  for (const line of lines) {
    if (line.startsWith("• ")) {
      const item = line.slice(2);
      const last = blocks.at(-1);
      if (Array.isArray(last)) last.push(item);
      else blocks.push([item]);
    } else blocks.push(line);
  }
  return blocks;
}
