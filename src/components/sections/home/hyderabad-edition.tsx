import { CalendarClock, MapPin } from "lucide-react";
import { HYDERABAD } from "@/content/hyderabad";
import { ROUTES } from "@/config/routes";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

const HIGHLIGHTS = HYDERABAD.stats.filter((s) => ["Expected attendees", "Industry speakers", "Exhibition and conference"].includes(s.label));

/** Home page feature card linking to the Hyderabad edition page. */
export function HyderabadEdition() {
  return (
    <section aria-labelledby="hyderabad-title" className="py-12 lg:py-16">
      <Container>
        <Reveal className="bg-navy-radial relative grid items-center gap-10 overflow-hidden rounded-[2rem] p-7 text-white/80 sm:p-10 lg:grid-cols-[1.2fr_0.8fr] lg:p-14">
          <span aria-hidden className="bg-tricolor absolute inset-x-0 top-0 h-1" />
          <div aria-hidden className="absolute -top-24 -right-24 size-80 rounded-full bg-saffron/15 blur-3xl" />

          <div className="relative">
            <p className="inline-flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold text-saffron-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-4" /> Hyderabad, India · 2027
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CalendarClock className="size-4" /> Date and venue to be announced
              </span>
            </p>
            <h2 id="hyderabad-title" className="mt-4 text-3xl leading-tight font-extrabold text-white sm:text-4xl">
              {HYDERABAD.title}
            </h2>
            <p className="mt-4 max-w-xl text-lg">{HYDERABAD.intro}</p>
            <ButtonLink href={ROUTES.hyderabad.path} size="lg" className="mt-8">
              Explore the Hyderabad edition
            </ButtonLink>
          </div>

          <dl className="relative grid grid-cols-3 gap-3 lg:grid-cols-1">
            {HIGHLIGHTS.map((s) => (
              <div key={s.label} className="rounded-2xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur sm:p-5 lg:flex lg:items-baseline lg:gap-4">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-2xl font-extrabold text-white sm:text-3xl">{s.value}</dd>
                <dd className="mt-1 text-sm text-white/70 lg:mt-0">{s.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  );
}
