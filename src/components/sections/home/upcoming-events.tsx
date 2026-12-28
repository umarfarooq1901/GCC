import { CalendarDays, MapPin } from "lucide-react";
import { HYDERABAD } from "@/content/hyderabad";
import { ROUTES } from "@/config/routes";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Ribbon } from "@/components/shared/ribbon";

/** Other India GCC Show editions, listed at the foot of the home page. */
const UPCOMING_EVENTS = [
  {
    city: "Hyderabad",
    name: HYDERABAD.title,
    summary: "One-day exhibition and conference for the Global Capability Centre ecosystem.",
    dates: "2027 · Date to be announced",
    location: "Hyderabad, India · Venue to be announced",
    href: ROUTES.hyderabad.path,
  },
] as const;

export function UpcomingEvents() {
  return (
    <section aria-labelledby="upcoming-events-title" className="bg-surface py-16 lg:py-24">
      <Container>
        <SectionHeading eyebrow="Upcoming Events" title={<span id="upcoming-events-title">Explore Our Upcoming Events</span>} align="center" />

        <RevealGroup className="mt-10 grid gap-6 lg:mt-12">
          {UPCOMING_EVENTS.map((e) => (
            <RevealItem
              key={e.href}
              className="group grid overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-[0_30px_70px_-45px_rgba(10,33,76,0.55)] lg:grid-cols-[1.05fr_1fr]"
            >
              {/* Event banner */}
              <div className="bg-navy-radial relative isolate flex min-h-64 flex-col justify-between overflow-hidden p-7 sm:min-h-72 sm:p-9">
                <span aria-hidden className="bg-tricolor absolute inset-x-0 top-0 h-1" />
                <Ribbon className="absolute right-0 bottom-0 -z-10 h-24 w-[90%] opacity-70" />
                <div aria-hidden className="absolute right-6 bottom-0 -z-10 flex items-end gap-2.5 opacity-90 transition-transform duration-700 ease-out group-hover:-translate-y-1 sm:right-10">
                  <span className="h-24 w-14 rounded-t-full border-2 border-b-0 border-saffron-400/50 sm:h-28 sm:w-16" />
                  <span className="h-36 w-16 rounded-t-full bg-gradient-to-b from-saffron-400 to-saffron-600 shadow-[0_-16px_50px_-16px_rgba(245,163,58,0.7)] sm:h-44 sm:w-20" />
                  <span className="h-24 w-14 rounded-t-full border-2 border-b-0 border-saffron-400/50 sm:h-28 sm:w-16" />
                </div>
                <p className="font-display text-xs font-bold tracking-[0.2em] text-saffron-400 uppercase">India GCC Show 2027</p>
                <p className="font-display text-4xl leading-none font-extrabold text-white sm:text-5xl">{e.city}</p>
              </div>

              {/* Details */}
              <div className="flex flex-col justify-center p-7 sm:p-9 lg:p-11">
                <h3 className="text-2xl leading-tight font-bold sm:text-[1.75rem]">{e.name}</h3>
                <p className="mt-3 leading-relaxed text-body">{e.summary}</p>
                <dl className="mt-6 space-y-3">
                  <div className="flex items-center gap-3">
                    <dt className="sr-only">Dates</dt>
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-mist text-navy">
                      <CalendarDays className="size-5" />
                    </span>
                    <dd className="font-medium text-ink">{e.dates}</dd>
                  </div>
                  <div className="flex items-center gap-3">
                    <dt className="sr-only">Location</dt>
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-mist text-navy">
                      <MapPin className="size-5" />
                    </span>
                    <dd className="font-medium text-ink">{e.location}</dd>
                  </div>
                </dl>
                <ButtonLink href={e.href} size="lg" className="mt-8 self-start">
                  Explore Event
                </ButtonLink>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
