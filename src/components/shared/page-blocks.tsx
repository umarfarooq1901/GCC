import Image from "next/image";
import type { ReactNode } from "react";
import { CheckCircle2, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { cn, pad2 } from "@/lib/utils";

/**
 * Building blocks for the inner pages, so every page shares one compact,
 * consistent layout: an intro panel that overlaps the hero, feature grids,
 * a "coming soon" panel and a two-column enquiry layout.
 */

/** White panel that overlaps the bottom of the PageHero. */
export function OverlapPanel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <section className="relative -mt-12 pb-12 lg:pb-16">
      <Container>
        <Reveal
          className={cn(
            "relative overflow-hidden rounded-[1.5rem] border border-line bg-white p-6 shadow-[0_40px_90px_-50px_rgba(10,33,76,0.6)] sm:p-9 lg:p-10",
            className,
          )}
        >
          <span aria-hidden className="bg-tricolor absolute inset-x-0 top-0 h-1" />
          {children}
        </Reveal>
      </Container>
    </section>
  );
}

/** Paragraphs beside a photo, inside an OverlapPanel. */
export function IntroWithImage({ paragraphs, image, imageAlt, children }: { paragraphs: readonly string[]; image: string; imageAlt: string; children?: ReactNode }) {
  return (
    <OverlapPanel>
      <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        <div>
          <div className="space-y-4 text-[1.02rem] leading-relaxed">
            {paragraphs.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
          {children}
        </div>
        <div className="relative aspect-[16/11] overflow-hidden rounded-[1.25rem] rounded-bl-[3rem]">
          <Image src={image} alt={imageAlt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-tr from-navy/35 via-transparent to-transparent" />
        </div>
      </div>
    </OverlapPanel>
  );
}

/** Small section title used inside pages. */
export function BlockTitle({ eyebrow, title, align = "left", className }: { eyebrow?: string; title: string; align?: "left" | "center"; className?: string }) {
  return (
    <Reveal className={cn(align === "center" && "text-center", className)}>
      {eyebrow && (
        <p className={cn("mb-3 inline-flex items-center gap-2.5 font-display text-xs font-bold tracking-[0.2em] text-saffron-600 uppercase")}>
          <span aria-hidden className="bg-tricolor h-[3px] w-8 rounded-full" />
          {eyebrow}
        </p>
      )}
      <h2 className="text-gradient text-2xl leading-tight font-bold sm:text-3xl">{title}</h2>
    </Reveal>
  );
}

export interface FeatureItem {
  title: string;
  body?: string;
  icon?: LucideIcon;
}

/** Grid of numbered or icon cards for focus areas, themes and reasons. */
export function FeatureGrid({ items, columns = 3, className }: { items: readonly FeatureItem[]; columns?: 2 | 3 | 5; className?: string }) {
  return (
    <RevealGroup
      className={cn(
        "grid gap-4 sm:grid-cols-2",
        columns === 3 && "lg:grid-cols-3",
        columns === 5 && "lg:grid-cols-5",
        className,
      )}
    >
      {items.map((item, i) => {
        const Icon = item.icon;
        return (
          <RevealItem key={item.title}>
            <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-line bg-white p-5 transition-all duration-500 ease-out-soft hover:-translate-y-1 hover:border-saffron/40 hover:shadow-[0_24px_50px_-30px_rgba(10,33,76,0.55)]">
              <span aria-hidden className="bg-tricolor absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100" />
              <div className="flex items-start justify-between gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-mist text-navy transition-colors duration-300 group-hover:bg-navy group-hover:text-saffron-400">
                  {Icon ? <Icon className="size-5" strokeWidth={1.8} /> : <CheckCircle2 className="size-5" strokeWidth={1.8} />}
                </span>
                <span className="font-display text-2xl font-extrabold text-line">{pad2(i + 1)}</span>
              </div>
              <h3 className="mt-4 text-base leading-snug font-bold sm:text-[1.05rem]">{item.title}</h3>
              {item.body && <p className="mt-1.5 text-[0.93rem] leading-relaxed">{item.body}</p>}
            </article>
          </RevealItem>
        );
      })}
    </RevealGroup>
  );
}

/** "Stay Tuned!" / "Updates Coming Soon!" placeholder for lists that are not announced yet. */
export function ComingSoonPanel({ icon: Icon, title, body, children }: { icon: LucideIcon; title: string; body: string; children?: ReactNode }) {
  return (
    <OverlapPanel className="text-center">
      <span className="bg-cta animate-float mx-auto grid size-20 place-items-center rounded-[1.5rem] text-white shadow-[0_24px_50px_-20px_rgba(232,134,20,0.8)]">
        <Icon className="size-9" strokeWidth={1.6} />
      </span>
      <h2 className="mt-6 text-2xl font-bold sm:text-3xl">{title}</h2>
      <p className="mx-auto mt-3 max-w-2xl text-[1.02rem] leading-relaxed">{body}</p>
      {children}
    </OverlapPanel>
  );
}

/** Partner logos with their bios, one row per partner, inside an OverlapPanel. */
export function PartnerList({ partners }: { partners: readonly { name: string; logo: string; bio?: readonly string[]; label?: string }[] }) {
  return (
    <OverlapPanel>
      <RevealGroup className="divide-y divide-line">
        {partners.map((p) => (
          <RevealItem key={p.name} className="grid items-center gap-6 py-8 first:pt-0 last:pb-0 md:grid-cols-[15rem_1fr] md:gap-10 lg:grid-cols-[17rem_1fr]">
            <figure className="group relative mx-auto aspect-square w-56 overflow-hidden rounded-[1.25rem] border border-line bg-white transition-all duration-500 ease-out-soft hover:-translate-y-1 hover:border-saffron/40 hover:shadow-[0_24px_50px_-30px_rgba(10,33,76,0.55)] md:w-full">
              <span aria-hidden className="bg-tricolor absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100" />
              <Image src={p.logo} alt={p.name} fill sizes="(min-width: 1024px) 272px, 240px" className="object-contain p-5 sm:p-6" />
            </figure>
            {p.label && (
              <div className="text-center md:text-left">
                <h2 className="text-2xl leading-tight font-bold sm:text-3xl">{p.name}</h2>
                <p className="mt-3 inline-flex items-center gap-2.5 rounded-full bg-mist px-4 py-1.5 font-display text-sm font-semibold tracking-wide text-saffron-600 uppercase">
                  <span aria-hidden className="bg-tricolor h-[3px] w-6 rounded-full" />
                  {p.label}
                </p>
              </div>
            )}
            {p.bio && (
              <div className="space-y-4 text-[1.02rem] leading-relaxed">
                {p.bio.map((para) => (
                  <p key={para.slice(0, 40)}>{para}</p>
                ))}
              </div>
            )}
          </RevealItem>
        ))}
      </RevealGroup>
    </OverlapPanel>
  );
}

/** Two columns: intro copy on the left, a form on the right. */
export function EnquiryLayout({ paragraphs, aside, form }: { paragraphs: readonly string[]; aside?: ReactNode; form: ReactNode }) {
  return (
    <section className="relative -mt-12 pb-12 lg:pb-16">
      <Container className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
        <Reveal className="relative overflow-hidden rounded-[1.5rem] border border-line bg-white p-6 shadow-[0_40px_90px_-50px_rgba(10,33,76,0.6)] sm:p-8">
          <span aria-hidden className="bg-tricolor absolute inset-x-0 top-0 h-1" />
          <div className="space-y-4 text-[1.02rem] leading-relaxed">
            {paragraphs.map((p, i) => (
              <p key={p.slice(0, 40)} className={cn(i === 0 && "font-display text-lg font-semibold text-ink")}>
                {p}
              </p>
            ))}
          </div>
          {aside}
        </Reveal>
        <Reveal delay={0.1}>{form}</Reveal>
      </Container>
    </section>
  );
}
