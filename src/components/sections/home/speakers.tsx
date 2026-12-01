import { SPEAKERS_INTRO } from "@/content/home";
import { SPEAKERS } from "@/content/speakers";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { SpeakerMarquee } from "@/components/speakers/speaker-showcase";

/**
 * Home page speaker strip: a full-width, auto-scrolling row of confirmed
 * speakers. Hovering pauses it; selecting a card opens the profile modal.
 */
export function Speakers() {
  return (
    <section aria-labelledby="speakers-title" className="relative overflow-hidden bg-navy-radial py-20 lg:py-28">
      <div aria-hidden className="absolute inset-0 bg-[url('/images/banquet.webp')] bg-cover bg-center opacity-[0.07] mix-blend-luminosity" />
      <Container className="relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="font-display text-base font-semibold text-saffron-400">{SPEAKERS_INTRO.eyebrow}</p>
          <h2 id="speakers-title" className="mt-4 text-3xl leading-tight font-extrabold text-white sm:text-4xl lg:text-5xl">
            {SPEAKERS_INTRO.title}
          </h2>
          <p className="mt-5 text-lg text-white/75">{SPEAKERS_INTRO.body}</p>
        </Reveal>
      </Container>

      <Reveal className="relative mt-10 lg:mt-12">
        <SpeakerMarquee speakers={SPEAKERS} />
      </Reveal>

      <Container className="relative">
        <Reveal className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:mt-10">
          {SPEAKERS_INTRO.ctas.map((c) => (
            <ButtonLink key={c.label} href={c.href} variant={c.variant} size="lg">
              {c.label}
            </ButtonLink>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
