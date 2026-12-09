import { CalendarDays, Check, Crown, MapPin } from "lucide-react";
import { EVENT } from "@/config/site";
import { BOOK_PASS_PAGE, VIP_PASS } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/page-hero";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

export const metadata = pageMetadata("bookPass");

/** Book Your Pass: VIP Delegate Pass landing page, built around a premium ticket-style card. */
export default function Page() {
  return (
    <>
      <PageHero routeKey="bookPass" heading={BOOK_PASS_PAGE.headline} description={BOOK_PASS_PAGE.description} />

      <section className="relative -mt-12 pb-16 lg:pb-24">
        <Container className="max-w-5xl">
          <Reveal>
            <article
              aria-labelledby="vip-pass-title"
              className="relative grid overflow-hidden rounded-[2rem] bg-navy-950 text-white shadow-[0_50px_100px_-40px_rgba(10,33,76,0.85)] ring-1 ring-gold/40 lg:grid-cols-[0.85fr_1.15fr]"
            >
              {/* atmosphere */}
              <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_0%_0%,rgba(201,164,92,0.28),transparent_65%),radial-gradient(50%_60%_at_100%_100%,rgba(0,127,232,0.22),transparent_70%)]" />
              <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:repeating-linear-gradient(135deg,#fff_0_1px,transparent_1px_14px)]" />
              <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />

              {/* Stub: pass name, price, CTA */}
              <div className="relative flex flex-col items-center justify-center px-7 pt-10 pb-12 text-center sm:px-10 lg:py-14">
                <span className="bg-gold-gradient grid size-16 place-items-center rounded-2xl text-navy-950 shadow-[0_18px_40px_-14px_rgba(201,164,92,0.9)]">
                  <Crown className="size-8" strokeWidth={1.8} />
                </span>
                <h2 id="vip-pass-title" className="mt-6 font-display text-sm font-bold tracking-[0.3em] text-gold-400 uppercase">
                  {VIP_PASS.name}
                </h2>
                <p className="mt-3 font-display leading-none">
                  <span className="text-gradient-gold text-7xl font-extrabold sm:text-8xl">{VIP_PASS.price}</span>
                </p>
                <ul className="mt-6 flex flex-wrap items-center justify-center gap-2 text-sm text-white/75">
                  <li className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5">
                    <CalendarDays className="size-4 text-gold" /> {EVENT.dates}
                  </li>
                  <li className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5">
                    <MapPin className="size-4 text-gold" /> {EVENT.city}
                  </li>
                </ul>
                <ButtonLink href={VIP_PASS.bookingUrl} variant="gold" size="lg" arrow className="mt-8 w-full sm:w-auto">
                  {VIP_PASS.cta}
                </ButtonLink>
              </div>

              {/* Perforation between stub and benefits */}
              <div aria-hidden className="relative h-0 lg:absolute lg:inset-y-0 lg:left-[42.5%] lg:h-auto lg:w-0">
                <span className="absolute inset-x-8 top-0 border-t-2 border-dashed border-white/20 lg:inset-x-auto lg:inset-y-8 lg:left-0 lg:border-t-0 lg:border-l-2" />
                <span className="absolute top-0 -left-4 size-8 -translate-y-1/2 rounded-full bg-white lg:hidden" />
                <span className="absolute top-0 -right-4 size-8 -translate-y-1/2 rounded-full bg-white lg:top-auto lg:right-auto lg:-bottom-4 lg:left-0 lg:-translate-x-1/2 lg:translate-y-0" />
              </div>

              {/* Benefits */}
              <div className="relative px-7 pt-10 pb-10 sm:px-10 lg:py-14 lg:pl-14">
                <h3 className="font-display text-xl font-bold text-white sm:text-2xl">{VIP_PASS.benefitsTitle}</h3>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  {VIP_PASS.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-[0.95rem] leading-snug text-white/85">
                      <span className="bg-gold-gradient mt-0.5 grid size-5 shrink-0 place-items-center rounded-full text-navy-950">
                        <Check className="size-3.5" strokeWidth={3} />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
