import { SPEAKERS_INTRO } from "@/content/home";
import { SPEAKERS } from "@/content/speakers";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { SpeakerMarquee } from "@/components/speakers/speaker-showcase";

/**
 * Home page speaker strip, directly under the hero: a full-width,
 * auto-scrolling row of compact speaker cards. Hover pauses it; selecting a
 * card opens the profile modal.
 */
export function Speakers() {
  return (
    <section aria-labelledby="speakers-title" className="relative overflow-hidden bg-navy-radial py-12 lg:py-16">
      <div aria-hidden className="absolute inset-0 bg-[url('/images/banquet.webp')] bg-cover bg-center opacity-[0.07] mix-blend-luminosity" />
      <Container className="relative">
        <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-2.5 font-display text-xs font-bold tracking-[0.2em] text-saffron-400 uppercase">
              <span aria-hidden className="bg-tricolor h-[3px] w-8 rounded-full" />
              {SPEAKERS_INTRO.eyebrow}
            </p>
            <h2 id="speakers-title" className="mt-3 text-3xl leading-tight font-extrabold text-white sm:text-4xl">
              {SPEAKERS_INTRO.title}
            </h2>
            <p className="mt-2 text-white/75">{SPEAKERS_INTRO.body}</p>
          </div>
          <ButtonLink href={SPEAKERS_INTRO.cta.href} variant="outline-light" size="md" className="self-start sm:self-auto">
            {SPEAKERS_INTRO.cta.label}
          </ButtonLink>
        </Reveal>
      </Container>

      <Reveal className="relative mt-6">
        <SpeakerMarquee speakers={SPEAKERS} />
      </Reveal>
    </section>
  );
}
