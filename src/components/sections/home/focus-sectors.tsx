import { SECTORS, THEMES } from "@/content/home";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";

/** Compact sector cards plus the cross-sector themes. */
export function FocusSectors() {
  return (
    <section aria-labelledby="sectors-title" className="relative bg-surface py-14 lg:py-20">
      <Container>
        <SectionHeading eyebrow="Key focus sectors" title={<span id="sectors-title">Sectors where India&apos;s GCCs are shaping global business</span>} />

        <RevealGroup className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SECTORS.map((s) => {
            const Icon = s.icon;
            return (
              <RevealItem key={s.title}>
                <article className="group relative flex h-full items-start gap-4 overflow-hidden rounded-[1.25rem] border border-line bg-white p-5 transition-all duration-500 ease-out-soft hover:-translate-y-1 hover:border-transparent hover:bg-navy hover:shadow-[0_24px_50px_-30px_rgba(10,33,76,0.7)]">
                  <span aria-hidden className="bg-tricolor absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100" />
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-mist text-navy transition-colors duration-500 group-hover:bg-white/10 group-hover:text-saffron-400">
                    <Icon className="size-5" strokeWidth={1.7} />
                  </span>
                  <div>
                    <h3 className="text-base leading-snug font-bold transition-colors duration-500 group-hover:text-white">{s.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed transition-colors duration-500 group-hover:text-white/75">{s.body}</p>
                  </div>
                </article>
              </RevealItem>
            );
          })}
        </RevealGroup>

        <Reveal className="mt-8 flex flex-col gap-3 rounded-[1.25rem] border border-line bg-white p-5 sm:flex-row sm:items-center sm:gap-5">
          <h3 className="shrink-0 font-display text-sm font-bold text-navy">Themes across every sector</h3>
          <ul className="flex flex-wrap gap-2">
            {THEMES.map((t) => (
              <li key={t} className="rounded-full border border-azure/20 bg-mist px-3.5 py-1.5 text-sm font-medium text-navy">
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
