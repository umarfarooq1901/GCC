import Image from "next/image";
import { ArrowLeftRight, BadgeCheck, Building2, CalendarClock, Handshake, Search, UserRound, UserRoundCheck } from "lucide-react";
import { GCC_CONNECT_PAGE } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { PageHero } from "@/components/shared/page-hero";
import { BlockTitle, OverlapPanel } from "@/components/shared/page-blocks";
import { EnquiryForm } from "@/components/forms/enquiry-form";

export const metadata = pageMetadata("gccConnect");

const STEP_ICONS = [UserRoundCheck, Search, CalendarClock, Handshake];
const HOW_ID = "how-it-works";
const FORM_ID = "enquire";

export default function Page() {
  const [explore, enquire] = GCC_CONNECT_PAGE.ctas;
  return (
    <>
      <PageHero routeKey="gccConnect" eyebrow={GCC_CONNECT_PAGE.title} heading={GCC_CONNECT_PAGE.headline} description={GCC_CONNECT_PAGE.subheading}>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={`#${HOW_ID}`} size="lg">{explore}</ButtonLink>
          <ButtonLink href={`#${FORM_ID}`} variant="outline-light" size="lg" arrow={false}>{enquire}</ButtonLink>
        </div>
      </PageHero>

      {/* Intro + one-to-one meeting visual */}
      <OverlapPanel>
        <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <div className="space-y-4 text-[1.02rem] leading-relaxed">
            {GCC_CONNECT_PAGE.description.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
          <div className="relative">
            <div className="relative aspect-[16/11] overflow-hidden rounded-[1.25rem] rounded-bl-[3rem]">
              <Image src="/images/meetings.webp" alt="Two professionals in a one-to-one business meeting" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
            </div>
            {/* One-to-one meeting card */}
            <div className="relative mx-4 -mt-10 flex items-center justify-between gap-3 rounded-2xl border border-line bg-white p-4 shadow-[0_24px_50px_-24px_rgba(10,33,76,0.55)] sm:mx-8">
              <div className="flex items-center gap-2.5">
                <span className="bg-cta grid size-10 place-items-center rounded-full text-white">
                  <Building2 className="size-5" />
                </span>
                <span className="font-display text-sm font-bold text-navy">Sponsor</span>
              </div>
              <span className="flex flex-col items-center">
                <span className="font-display text-xs font-extrabold text-saffron-600">1:1</span>
                <ArrowLeftRight className="size-5 text-azure" />
              </span>
              <div className="flex items-center gap-2.5">
                <span className="font-display text-sm font-bold text-navy">GCC Leader</span>
                <span className="grid size-10 place-items-center rounded-full bg-navy text-white">
                  <UserRound className="size-5" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </OverlapPanel>

      {/* How it works: four-step flow */}
      <section id={HOW_ID} className="scroll-mt-40 pb-14 lg:pb-20">
        <Container>
          <BlockTitle title={GCC_CONNECT_PAGE.stepsTitle} />
          <RevealGroup className="relative mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <span aria-hidden className="bg-tricolor absolute top-7 right-[12.5%] left-[12.5%] hidden h-[3px] rounded-full opacity-60 lg:block" />
            {GCC_CONNECT_PAGE.steps.map((s, i) => {
              const Icon = STEP_ICONS[i];
              return (
                <RevealItem key={s.title} className="relative flex flex-col items-center text-center">
                  <span className="relative grid size-14 place-items-center rounded-full bg-navy text-white ring-8 ring-white">
                    <Icon className="size-6" strokeWidth={1.8} />
                    <span className="bg-cta absolute -top-1 -right-1 grid size-6 place-items-center rounded-full font-display text-xs font-bold text-white">{i + 1}</span>
                  </span>
                  <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
                  <p className="mt-1.5 max-w-64 text-[0.95rem] leading-relaxed">{s.body}</p>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </Container>
      </section>

      {/* Why participate */}
      <section className="bg-surface py-14 lg:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
            <Image src="/images/interview.webp" alt="Executives in a seated discussion" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </Reveal>
          <div>
            <BlockTitle title={GCC_CONNECT_PAGE.benefitsTitle} />
            <RevealGroup className="mt-6 space-y-3">
              {GCC_CONNECT_PAGE.benefits.map((b) => (
                <RevealItem key={b}>
                  <p className="flex items-center gap-3 rounded-xl border border-line bg-white px-4 py-3.5 font-medium text-ink">
                    <BadgeCheck className="size-5 shrink-0 text-saffron-600" />
                    {b}
                  </p>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </Container>
      </section>

      {/* Enquiry */}
      <section id={FORM_ID} className="scroll-mt-40 py-14 lg:py-20">
        <Container className="max-w-4xl">
          <BlockTitle title={enquire} align="center" />
          <Reveal delay={0.1} className="mt-8">
            <EnquiryForm kind="gcc-connect" submitLabel={enquire} />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
