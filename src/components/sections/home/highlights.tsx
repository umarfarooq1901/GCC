import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HIGHLIGHTS, type Highlight } from "@/content/home";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

const TINTS: Record<Highlight["tint"], string> = {
  navy: "from-navy via-navy/85",
  saffron: "from-saffron-600 via-saffron/85",
  azure: "from-[#0062b8] via-azure/85",
  leaf: "from-[#0b6e17] via-leaf/85",
};

/** Photo cards with a colour wash rising from the base (reference: both sites' "Event Highlights"). */
export function Highlights() {
  return (
    <section aria-labelledby="highlights-title" className="py-14 lg:py-20">
      <Container>
        <SectionHeading align="center" eyebrow="The experience" title={<span id="highlights-title">What&apos;s on at India GCC Show</span>} />

        <RevealGroup className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {HIGHLIGHTS.map((h) => (
            <RevealItem key={h.title}>
              <article className="group relative flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-[1.5rem] shadow-[0_30px_60px_-35px_rgba(10,33,76,0.6)]">
                <Image
                  src={h.image}
                  alt={h.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[1.2s] ease-out-soft group-hover:scale-110"
                />
                <div aria-hidden className={cn("absolute inset-0 bg-gradient-to-t to-transparent to-75%", TINTS[h.tint])} />
                <div className="relative p-5 sm:p-6">
                  <h3 className="text-xl leading-tight font-bold text-white">{h.title}</h3>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-white/90">{h.body}</p>
                  <Link
                    href={h.cta.href}
                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-display text-sm font-semibold text-navy transition-all duration-300 hover:gap-3 hover:bg-mist"
                  >
                    {h.cta.label}
                    <ArrowRight className="size-4" />
                  </Link>
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
