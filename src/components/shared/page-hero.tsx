import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight, Home } from "lucide-react";
import { ROUTES, type RouteKey } from "@/config/routes";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";
import { Ribbon } from "@/components/shared/ribbon";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  routeKey: RouteKey;
  /** Small label above the headline. */
  eyebrow?: string;
  /** Page headline. Defaults to the route title (which the breadcrumb always shows). */
  heading?: string;
  /** Intro under the headline. Defaults to the route description; pass null to hide it. */
  description?: ReactNode | null;
  children?: ReactNode;
}

/**
 * Navy page banner with breadcrumb, headline and intro. Leaves room at the
 * bottom so the first content panel can overlap it (`-mt-12`).
 */
export function PageHero({ routeKey, eyebrow, heading, description, children }: PageHeroProps) {
  const route = ROUTES[routeKey];
  const section = "section" in route ? route.section : undefined;
  const title = heading ?? route.title;
  const intro = description === undefined ? route.description : description;

  return (
    <section className="bg-navy-radial relative overflow-hidden pt-12 pb-20 sm:pt-14 sm:pb-24">
      <Ribbon className="absolute right-0 bottom-0 h-32 w-[75%] opacity-70" />
      <Container className="relative">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/70">
            <li>
              <Link href="/" className="inline-flex items-center gap-1.5 hover:text-white">
                <Home className="size-4" /> Home
              </Link>
            </li>
            {section && (
              <li className="inline-flex items-center gap-1.5">
                <ChevronRight className="size-3.5" /> {section}
              </li>
            )}
            <li className="inline-flex items-center gap-1.5 text-saffron-400">
              <ChevronRight className="size-3.5" /> {route.title}
            </li>
          </ol>
        </nav>
        <Reveal>
          {eyebrow && (
            <p className="mt-7 inline-flex items-center gap-2.5 font-display text-xs font-bold tracking-[0.2em] text-saffron-400 uppercase">
              <span aria-hidden className="bg-tricolor h-[3px] w-8 rounded-full" />
              {eyebrow}
            </p>
          )}
          <h1
            className={cn(
              "max-w-4xl leading-[1.1] font-extrabold text-white",
              eyebrow ? "mt-3" : "mt-7",
              title.length > 45 ? "text-3xl sm:text-4xl lg:text-[2.75rem]" : "text-4xl sm:text-5xl",
            )}
          >
            {title}
          </h1>
          {intro && <p className="mt-4 max-w-2xl text-lg text-white/75">{intro}</p>}
          {children}
        </Reveal>
      </Container>
    </section>
  );
}
