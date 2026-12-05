import { Check } from "lucide-react";
import { AUDIENCE, EXHIBITOR_PROFILE } from "@/content/home";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Marquee } from "@/components/ui/marquee";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";

/** Who attends (six leadership groups) + who exhibits as a moving pill ticker. */
export function Audience() {
  return (
    <section aria-labelledby="audience-title" className="overflow-hidden py-14 lg:py-20">
      <Container>
        <SectionHeading align="center" eyebrow="Who attends" title={<span id="audience-title">Senior decision makers from six leadership groups</span>} />

        <RevealGroup className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {AUDIENCE.map((g) => {
            const Icon = g.icon;
            return (
              <RevealItem key={g.title}>
                <article className="group h-full rounded-[1.25rem] border border-line bg-white p-5 shadow-[0_20px_50px_-40px_rgba(10,33,76,0.6)] transition-all duration-300 hover:-translate-y-1 hover:border-saffron/40">
                  <div className="flex items-center gap-3.5">
                    <span className="bg-cta grid size-10 shrink-0 place-items-center rounded-xl text-white shadow-md">
                      <Icon className="size-5" strokeWidth={1.8} />
                    </span>
                    <div>
                      <p className="text-[0.65rem] font-bold tracking-[0.16em] text-saffron-600 uppercase">{g.eyebrow}</p>
                      <h3 className="text-lg font-bold">{g.title}</h3>
                    </div>
                  </div>
                  <ul className="mt-4 space-y-1.5">
                    {g.roles.map((r) => (
                      <li key={r} className="flex items-start gap-2 text-sm">
                        <Check className="mt-0.5 size-4 shrink-0 text-leaf" strokeWidth={2.5} />
                        {r}
                      </li>
                    ))}
                  </ul>
                </article>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </Container>

      <Reveal className="mt-12">
        <h3 className="px-4 text-center font-display text-xl font-bold sm:text-2xl">
          <span className="text-gradient">Who should exhibit or sponsor</span>
        </h3>
        <Marquee duration={50} className="mt-6">
          {EXHIBITOR_PROFILE.map(({ label, icon: Icon }) => (
            <span
              key={label}
              className="inline-flex items-center gap-2.5 rounded-full border border-saffron/20 bg-saffron/[0.08] px-5 py-2.5 font-display text-sm font-semibold whitespace-nowrap text-navy"
            >
              <Icon className="size-4 text-saffron-600" strokeWidth={1.8} />
              {label}
            </span>
          ))}
        </Marquee>
      </Reveal>
    </section>
  );
}
