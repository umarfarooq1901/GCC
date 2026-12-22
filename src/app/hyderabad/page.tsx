import Link from "next/link";
import { Check, ChevronRight, Home, Wine } from "lucide-react";
import { HYDERABAD } from "@/content/hyderabad";
import { ROUTES } from "@/config/routes";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Ribbon } from "@/components/shared/ribbon";
import { BlockTitle } from "@/components/shared/page-blocks";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata("hyderabad");

/**
 * Where each "take part" button leads. Hyderabad registration is not open
 * yet, so these use the site's existing delegate, exhibitor and sponsorship
 * forms (which email the team) until dedicated Hyderabad forms exist.
 */
const TAKE_PART_LINKS = {
  delegate: ROUTES.register.path,
  exhibitor: ROUTES.exhibitorEnquiry.path,
  sponsor: ROUTES.sponsorshipEnquiry.path,
} as const;

const { ctas } = HYDERABAD;

/** India GCC Show 2027 – Hyderabad: single-page microsite. */
export default function Page() {
  return (
    <>
      <Hero />
      <SectionNav />
      <Stats />
      <About />
      <WhyCity />
      <Audience />
      <Exhibition />
      <Conference />
      <Connect />
      <TakePart />
    </>
  );
}

function Hero() {
  return (
    <section className="bg-navy-radial relative overflow-hidden pt-12 pb-16 sm:pt-14 lg:pb-0">
      <Ribbon className="absolute right-0 bottom-0 h-32 w-[75%] opacity-60" />
      <Container className="relative grid items-end gap-10 lg:grid-cols-[1fr_auto]">
        <div className="lg:pb-20">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/70">
              <li>
                <Link href="/" className="inline-flex items-center gap-1.5 hover:text-white">
                  <Home className="size-4" /> Home
                </Link>
              </li>
              <li className="inline-flex items-center gap-1.5 text-saffron-400">
                <ChevronRight className="size-3.5" /> {HYDERABAD.title}
              </li>
            </ol>
          </nav>
          <Reveal>
            <p className="mt-8 inline-flex items-center gap-2.5 font-display text-xs font-bold tracking-[0.18em] text-saffron-400 uppercase sm:text-sm">
              <span aria-hidden className="bg-tricolor h-[3px] w-8 shrink-0 rounded-full" />
              {HYDERABAD.eyebrow}
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl leading-[1.08] font-extrabold text-white sm:text-5xl lg:text-[3.4rem]">{HYDERABAD.headline}</h1>
            <p className="mt-5 max-w-2xl text-lg text-white/80">{HYDERABAD.intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href={TAKE_PART_LINKS.delegate} size="lg">
                {ctas.delegate}
              </ButtonLink>
              <ButtonLink href={TAKE_PART_LINKS.exhibitor} variant="outline-light" size="lg">
                {ctas.exhibitor}
              </ButtonLink>
              <ButtonLink href={TAKE_PART_LINKS.sponsor} variant="outline-light" size="lg">
                {ctas.sponsor}
              </ButtonLink>
            </div>
          </Reveal>
        </div>

        {/* Arches: the "1 day" format */}
        <Reveal direction="up" delay={0.15} className="hidden items-end justify-center gap-4 lg:flex" aria-hidden>
          <span className="h-40 w-24 rounded-t-full border-2 border-b-0 border-saffron-400/60" />
          <span className="grid h-64 w-28 place-items-center rounded-t-full bg-gradient-to-b from-saffron-400 to-saffron-600 font-display text-2xl font-extrabold text-navy-950 shadow-[0_-20px_60px_-20px_rgba(245,163,58,0.7)]">
            1 day
          </span>
          <span className="h-40 w-24 rounded-t-full border-2 border-b-0 border-saffron-400/60" />
        </Reveal>
      </Container>
    </section>
  );
}

function SectionNav() {
  return (
    <nav aria-label={`${HYDERABAD.title} sections`} className="border-b border-line bg-white">
      <Container>
        <ul className="-mx-2 flex gap-1 overflow-x-auto py-2 text-sm font-semibold whitespace-nowrap text-navy">
          {HYDERABAD.sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="inline-flex h-10 items-center rounded-lg px-3 transition-colors hover:bg-mist hover:text-saffron-600">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </nav>
  );
}

function Stats() {
  return (
    <section className="bg-surface py-12 lg:py-14">
      <Container>
        <RevealGroup className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {HYDERABAD.stats.map((s) => (
            <RevealItem key={s.label} className="relative overflow-hidden rounded-2xl border border-line bg-white p-5">
              <span aria-hidden className="bg-tricolor absolute inset-x-0 top-0 h-[3px]" />
              <p className="text-gradient font-display text-3xl leading-none font-extrabold">{s.value}</p>
              <p className="mt-2 text-sm leading-snug text-body">{s.label}</p>
            </RevealItem>
          ))}
        </RevealGroup>
        <p className="mt-4 text-sm text-muted">{HYDERABAD.statsNote}</p>
      </Container>
    </section>
  );
}

function About() {
  const { about } = HYDERABAD;
  return (
    <section id="about" className="scroll-mt-40 py-14 lg:py-20">
      <Container className="grid gap-8 lg:grid-cols-2 lg:gap-14">
        <Reveal>
          <BlockTitle title={about.title} />
          <div className="mt-5 space-y-4 text-[1.02rem] leading-relaxed">
            {about.paragraphs.slice(0, 2).map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.1} className="space-y-4 text-[1.02rem] leading-relaxed lg:pt-16">
          {about.paragraphs.slice(2).map((p) => (
            <p key={p.slice(0, 40)}>{p}</p>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}

function WhyCity() {
  const { whyCity } = HYDERABAD;
  return (
    <section className="pb-14 lg:pb-20">
      <Container>
        <Reveal className="bg-navy-radial relative grid gap-6 overflow-hidden rounded-[1.75rem] p-7 text-white/80 sm:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12 lg:p-12">
          <span aria-hidden className="bg-tricolor absolute inset-x-0 top-0 h-1" />
          <h2 className="text-3xl leading-tight font-extrabold text-white sm:text-4xl">{whyCity.title}</h2>
          <div className="space-y-4 text-[1.02rem] leading-relaxed">
            {whyCity.paragraphs.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

function Audience() {
  const { audience } = HYDERABAD;
  return (
    <section id="who-attends" className="scroll-mt-40 bg-surface py-14 lg:py-20">
      <Container>
        <BlockTitle title={audience.title} />
        <p className="mt-3 text-body">{audience.intro}</p>
        <RevealGroup className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {audience.groups.map((g) => (
            <RevealItem key={g.title} className="rounded-[1.25rem] border border-line border-t-4 border-t-navy bg-white p-6">
              <h3 className="text-lg font-bold">{g.title}</h3>
              <ul className="mt-3 space-y-2 text-[0.95rem]">
                {g.items.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-saffron" />
                    {item}
                  </li>
                ))}
              </ul>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}

function Exhibition() {
  const { exhibition } = HYDERABAD;
  return (
    <section id="exhibition" className="scroll-mt-40 py-14 lg:py-20">
      <Container>
        <BlockTitle title={exhibition.title} />
        <p className="mt-3 max-w-2xl text-body">{exhibition.intro}</p>
        <RevealGroup className="mt-8 flex flex-wrap gap-3">
          {exhibition.categories.map((c) => (
            <RevealItem key={c} className="rounded-full border border-line bg-white px-4 py-2.5 text-[0.95rem] font-medium text-ink transition-colors hover:border-saffron/50 hover:bg-mist">
              {c}
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}

function Conference() {
  const { conference } = HYDERABAD;
  return (
    <section id="conference" className="scroll-mt-40 bg-surface py-14 lg:py-20">
      <Container className="grid gap-10 lg:grid-cols-2 lg:gap-14">
        <Reveal>
          <BlockTitle title={conference.title} />
          <p className="mt-4 text-[1.02rem] leading-relaxed">{conference.intro}</p>

          <h3 className="mt-9 text-lg font-bold">{conference.dayTitle}</h3>
          <p className="mt-1 text-sm text-muted">{conference.dayNote}</p>
          <ol className="relative mt-6 space-y-6 border-l-2 border-saffron/40 pl-8">
            {conference.day.map((step, i) => (
              <li key={step.title} className="relative">
                <span className="bg-cta absolute top-0 -left-[2.95rem] grid size-8 place-items-center rounded-full font-display text-sm font-bold text-white ring-4 ring-surface">
                  {i + 1}
                </span>
                <p className="font-display font-bold text-ink">{step.title}</p>
                <p className="mt-0.5 text-[0.95rem]">{step.body}</p>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal delay={0.1} className="rounded-[1.5rem] border border-line bg-white p-6 sm:p-8">
          <h3 className="text-xl font-bold">{conference.themesTitle}</h3>
          <ul className="mt-5 divide-y divide-line">
            {conference.themes.map((t, i) => (
              <li key={t} className="flex gap-4 py-3.5">
                <span className="font-display text-sm font-extrabold text-saffron-600">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[0.97rem] text-ink">{t}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}

function Connect() {
  const { connect } = HYDERABAD;
  return (
    <section id="gcc-connect" className="scroll-mt-40 py-14 lg:py-20">
      <Container className="grid gap-10 lg:grid-cols-2 lg:gap-14">
        <Reveal>
          <BlockTitle title={connect.title} />
          <div className="mt-5 space-y-4 text-[1.02rem] leading-relaxed">
            {connect.paragraphs.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
          <h3 className="mt-8 text-lg font-bold">{connect.includedTitle}</h3>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {connect.included.map((item) => (
              <li key={item} className="flex gap-2.5 text-[0.95rem]">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-leaf/10 text-leaf">
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="relative self-start overflow-hidden rounded-[1.75rem] bg-navy-950 p-7 text-white/75 ring-1 ring-gold/40 sm:p-9">
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_70%_at_100%_0%,rgba(201,164,92,0.28),transparent_65%)]" />
          <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />
          <span className="bg-gold-gradient relative grid size-12 place-items-center rounded-xl text-navy-950">
            <Wine className="size-6" />
          </span>
          <h3 className="text-gradient-gold relative mt-5 text-2xl font-extrabold">{connect.dinnerTitle}</h3>
          <p className="relative mt-3 leading-relaxed">{connect.dinner}</p>
        </Reveal>
      </Container>
    </section>
  );
}

function TakePart() {
  const { takePart } = HYDERABAD;
  return (
    <section id="take-part" className="scroll-mt-40 bg-surface py-14 lg:py-20">
      <Container>
        <BlockTitle title={takePart.title} />
        <p className="mt-3 max-w-2xl text-body">{takePart.intro}</p>
        <RevealGroup className="mt-8 grid gap-4 md:grid-cols-3">
          {takePart.options.map((o, i) => (
            <RevealItem key={o.title} className={cn("flex flex-col rounded-[1.5rem] border bg-white p-6 sm:p-7", i === 0 ? "border-saffron/50 shadow-[0_30px_60px_-40px_rgba(232,134,20,0.6)]" : "border-line")}>
              <h3 className="text-xl font-bold">{o.title}</h3>
              <p className="mt-2 flex-1 text-[0.97rem] leading-relaxed">{o.body}</p>
              <ButtonLink href={TAKE_PART_LINKS[o.role]} variant={i === 0 ? "cta" : "navy"} className="mt-6 self-start">
                {o.cta}
              </ButtonLink>
            </RevealItem>
          ))}
        </RevealGroup>
        <p className="mt-6 text-sm text-muted">{takePart.note}</p>
      </Container>
    </section>
  );
}
