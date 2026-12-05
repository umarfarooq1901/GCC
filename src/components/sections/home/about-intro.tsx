import Image from "next/image";
import { ABOUT_INTRO } from "@/content/home";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { Ribbon } from "@/components/shared/ribbon";

/** Split intro: copy on the left, photo on the right. */
export function AboutIntro() {
  return (
    <section aria-labelledby="about-title" className="relative overflow-hidden py-14 lg:py-20">
      <Ribbon className="absolute right-0 bottom-0 h-40 w-[70%] opacity-80 sm:h-52" />

      <Container className="relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div>
          <Reveal>
            <p className="mb-3 inline-flex items-center gap-2.5 font-display text-xs font-bold tracking-[0.2em] text-saffron-600 uppercase">
              <span aria-hidden className="bg-tricolor h-[3px] w-8 rounded-full" />
              {ABOUT_INTRO.eyebrow}
            </p>
            <h2 id="about-title" className="text-3xl leading-[1.1] font-extrabold sm:text-4xl lg:text-[2.6rem]">
              <span className="text-ink">{ABOUT_INTRO.titleLead} </span>
              <span className="text-gradient-warm">{ABOUT_INTRO.titleHighlight}</span>
            </h2>
          </Reveal>
          <div className="mt-6 max-w-xl space-y-4 leading-relaxed">
            {ABOUT_INTRO.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.08 * (i + 1)}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.25} className="mt-8">
            <ButtonLink href={ABOUT_INTRO.cta.href}>{ABOUT_INTRO.cta.label}</ButtonLink>
          </Reveal>
        </div>

        <Reveal direction="left">
          <div className="relative aspect-[16/11] overflow-hidden rounded-[1.75rem] rounded-bl-[4rem] shadow-[0_40px_80px_-40px_rgba(10,33,76,0.55)]">
            <Image
              src="/images/about-audience.webp"
              alt="Delegates listening to a session at a business conference"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-tr from-navy/40 via-transparent to-transparent" />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
