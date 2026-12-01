import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight, Home } from "lucide-react";
import { ROUTES, type RouteKey } from "@/config/routes";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";
import { Ribbon } from "@/components/shared/ribbon";

interface PageHeroProps {
  routeKey: RouteKey;
  /** Defaults to the route's description. */
  description?: ReactNode;
  children?: ReactNode;
}

/**
 * Navy page banner with breadcrumb, title and intro. Leaves extra room at the
 * bottom so the first content panel can overlap it (`-mt-14`).
 */
export function PageHero({ routeKey, description, children }: PageHeroProps) {
  const route = ROUTES[routeKey];
  const section = "section" in route ? route.section : undefined;

  return (
    <section className="bg-navy-radial relative overflow-hidden pt-16 pb-24 sm:pt-20 sm:pb-32">
      <Ribbon className="absolute right-0 bottom-0 h-40 w-[75%] opacity-70" />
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
          <h1 className="mt-8 max-w-3xl text-4xl font-extrabold text-white sm:text-5xl lg:text-6xl">{route.title}</h1>
          <p className="mt-5 max-w-2xl text-lg text-white/75">{description ?? route.description}</p>
          {children}
        </Reveal>
      </Container>
    </section>
  );
}
