import Image from "next/image";
import Link from "next/link";
import { CalendarDays, ChevronRight, Crown, Home, MapPin, ShieldCheck, Wine } from "lucide-react";
import { INNER_CIRCLE } from "@/config/site";
import { INNER_CIRCLE_PAGE } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { CountUp } from "@/components/motion/count-up";
import { EnquiryForm } from "@/components/forms/enquiry-form";

export const metadata = pageMetadata("innerCircle");

const FORM_ID = "request-invitation";

/** The GCC Inner Circle: premium dark and gold page for the Day 1 networking dinner. */
export default function Page() {
  const { capacity, remaining } = INNER_CIRCLE;
  const reservedPct = Math.round(((capacity - remaining) / capacity) * 100);

  return (
    <div className="bg-navy-950 text-white/80">
      {/* Hero */}
      <section className="relative isolate overflow-hidden pt-12 pb-16 sm:pt-14 lg:pb-24">
        <Image src="/images/dinner.webp" alt="" fill preload sizes="100vw" className="-z-20 object-cover opacity-40" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-950/70 via-navy-950/85 to-navy-950" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_80%_10%,rgba(201,164,92,0.22),transparent_70%)]" />
        <span aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />

        <Container className="relative">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/60">
              <li>
                <Link href="/" className="inline-flex items-center gap-1.5 hover:text-white">
                  <Home className="size-4" /> Home
                </Link>
              </li>
              <li className="inline-flex items-center gap-1.5 text-gold-400">
                <ChevronRight className="size-3.5" /> {INNER_CIRCLE_PAGE.title}
              </li>
            </ol>
          </nav>

          <Reveal className="mt-10 max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 font-display text-xs font-semibold tracking-wide text-gold-400">
              <Crown className="size-3.5" /> {INNER_CIRCLE_PAGE.badge}
            </p>
            <h1 className="text-gradient-gold mt-6 font-display text-4xl leading-[1.05] font-extrabold sm:text-6xl">{INNER_CIRCLE_PAGE.title}</h1>
            <p className="mt-4 font-display text-xl font-semibold text-white sm:text-2xl">{INNER_CIRCLE_PAGE.subtitle}</p>
            <p className="mt-2 text-sm font-medium tracking-[0.18em] text-white/55 uppercase">{INNER_CIRCLE_PAGE.presentedBy}</p>

            <dl className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
                <CalendarDays className="size-5 text-gold" />
                <div>
                  <dt className="text-[0.7rem] tracking-[0.16em] text-white/50 uppercase">Date</dt>
                  <dd className="font-display text-sm font-semibold text-white">
                    {INNER_CIRCLE.date} | {INNER_CIRCLE.dayLabel}
                  </dd>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
                <MapPin className="size-5 text-gold" />
                <div>
                  <dt className="text-[0.7rem] tracking-[0.16em] text-white/50 uppercase">Location</dt>
                  <dd className="font-display text-sm font-semibold text-white">{INNER_CIRCLE.location}</dd>
                </div>
              </div>
            </dl>

            <ButtonLink href={`#${FORM_ID}`} variant="gold" size="lg" className="mt-9">
              {INNER_CIRCLE_PAGE.cta}
            </ButtonLink>
          </Reveal>
        </Container>
      </section>

      {/* About the dinner + seat counter */}
      <section className="py-14 lg:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <Reveal>
            <div className="space-y-4 text-[1.05rem] leading-relaxed">
              {INNER_CIRCLE_PAGE.description.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>

            <div className="mt-9 rounded-[1.5rem] border border-gold/30 bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-6 sm:p-7">
              <h2 className="font-display text-xl font-bold text-white sm:text-2xl">{INNER_CIRCLE_PAGE.seatingTitle}</h2>
              <div className="mt-5 flex items-end justify-between gap-4">
                <p className="font-display leading-none text-white">
                  <span className="text-gradient-gold text-5xl font-extrabold sm:text-6xl">
                    <CountUp value={remaining} />
                  </span>
                  <span className="ml-1 text-2xl font-bold text-white/50">/ {capacity}</span>
                </p>
                <p className="pb-1 text-right font-display text-sm font-semibold tracking-wide text-gold-400 uppercase">Spots Remaining</p>
              </div>
              <div
                role="meter"
                aria-label="Seats reserved"
                aria-valuemin={0}
                aria-valuemax={capacity}
                aria-valuenow={capacity - remaining}
                className="mt-5 h-2.5 overflow-hidden rounded-full bg-white/10"
              >
                <div className="bg-gold-gradient h-full rounded-full" style={{ width: `${reservedPct}%` }} />
              </div>
              <p className="mt-3 flex items-center gap-2 text-sm text-white/55">
                <Wine className="size-4 text-gold" /> {capacity} guests
              </p>
            </div>
          </Reveal>

          <Reveal direction="left" className="relative">
            <div aria-hidden className="absolute -inset-3 rounded-[2rem] border border-gold/25" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] sm:aspect-[4/4] lg:aspect-[4/5]">
              <Image src="/images/banquet.webp" alt="Guests at an elegant evening dinner" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Invitation request */}
      <section id={FORM_ID} className="relative scroll-mt-40 overflow-hidden pb-16 lg:pb-24">
        <div aria-hidden className="absolute -bottom-40 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-gold/10 blur-3xl" />
        <Container className="relative max-w-4xl">
          <Reveal className="text-center">
            <h2 className="text-gradient-gold font-display text-3xl font-extrabold sm:text-4xl">{INNER_CIRCLE_PAGE.cta}</h2>
            <p className="mt-3 inline-flex items-center gap-2 text-white/65">
              <ShieldCheck className="size-4 text-gold" /> {INNER_CIRCLE_PAGE.confirmationNote}
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-8">
            <EnquiryForm
              kind="inner-circle"
              variant="dark"
              submitLabel={INNER_CIRCLE_PAGE.cta}
              closingText={INNER_CIRCLE_PAGE.confirmationNote}
              guestCategories={INNER_CIRCLE_PAGE.guestCategories}
            />
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
