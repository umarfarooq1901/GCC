import { PARTICIPANTS_INTRO } from "@/content/home";
import { PARTICIPANTS } from "@/content/participants";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { ParticipantMarquee } from "@/components/participants/participant-logos";

/** Home page logo wall, under the speakers: two rows scrolling in opposite directions. */
export function Participants() {
  return (
    <section aria-labelledby="participants-title" className="relative overflow-hidden bg-surface py-12 lg:py-16">
      <div aria-hidden className="absolute -top-32 left-1/2 size-[40rem] -translate-x-1/2 rounded-full bg-azure/5 blur-3xl" />
      <Container className="relative">
        <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-2.5 font-display text-xs font-bold tracking-[0.2em] text-saffron-600 uppercase">
              <span aria-hidden className="bg-tricolor h-[3px] w-8 rounded-full" />
              {PARTICIPANTS_INTRO.eyebrow}
            </p>
            <h2 id="participants-title" className="text-gradient mt-3 text-3xl leading-tight font-extrabold sm:text-4xl">
              {PARTICIPANTS_INTRO.title}
            </h2>
          </div>
          <ButtonLink href={PARTICIPANTS_INTRO.cta.href} variant="outline" size="md" className="self-start sm:self-auto">
            {PARTICIPANTS_INTRO.cta.label}
          </ButtonLink>
        </Reveal>
      </Container>

      <Reveal className="relative mt-8">
        <ParticipantMarquee participants={PARTICIPANTS} />
      </Reveal>
    </section>
  );
}
