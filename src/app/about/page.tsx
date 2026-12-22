import Link from "next/link";
import { ArrowRight, BrainCircuit, Landmark, Lightbulb, Pill, Users } from "lucide-react";
import { ROUTES } from "@/config/routes";
import { HYDERABAD } from "@/content/hyderabad";
import { Reveal } from "@/components/motion/reveal";
import { ABOUT_PAGE } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/shared/page-hero";
import { BlockTitle, FeatureGrid, IntroWithImage } from "@/components/shared/page-blocks";

export const metadata = pageMetadata("about");

const ICONS = [BrainCircuit, Landmark, Pill, Lightbulb, Users];

export default function Page() {
  return (
    <>
      <PageHero routeKey="about" eyebrow={ABOUT_PAGE.eyebrow} heading={ABOUT_PAGE.headline} description={null} />
      <IntroWithImage paragraphs={ABOUT_PAGE.description} image="/images/about-audience.webp" imageAlt="Delegates listening to a session at a business conference" />
      <section className="pb-14 lg:pb-20">
        <Container>
          <BlockTitle title={ABOUT_PAGE.focusTitle} />
          <FeatureGrid className="mt-7" columns={5} items={ABOUT_PAGE.focusAreas.map((title, i) => ({ title, icon: ICONS[i] }))} />
        </Container>
      </section>

      {/* Hyderabad edition: short link strip */}
      <section className="pb-14 lg:pb-20">
        <Container>
          <Reveal>
            <Link
              href={ROUTES.hyderabad.path}
              className="group relative flex flex-col gap-5 overflow-hidden rounded-[1.5rem] border border-saffron/30 bg-cream p-6 transition-all duration-500 ease-out-soft hover:border-saffron/60 hover:shadow-[0_30px_60px_-40px_rgba(232,134,20,0.6)] sm:flex-row sm:items-center sm:p-7"
            >
              <span aria-hidden className="flex shrink-0 items-end gap-1.5">
                <span className="h-8 w-5 rounded-t-full border-2 border-b-0 border-saffron/60" />
                <span className="bg-cta h-12 w-6 rounded-t-full" />
                <span className="h-8 w-5 rounded-t-full border-2 border-b-0 border-saffron/60" />
              </span>
              <span className="flex-1">
                <span className="block font-display text-xs font-bold tracking-[0.18em] text-saffron-600 uppercase">{HYDERABAD.eyebrow}</span>
                <span className="mt-1.5 block font-display text-xl font-extrabold text-ink sm:text-2xl">{HYDERABAD.title}</span>
              </span>
              <span className="inline-flex size-12 shrink-0 items-center justify-center self-start rounded-full bg-navy text-white transition-transform duration-300 group-hover:translate-x-1 sm:self-auto">
                <ArrowRight className="size-5" />
              </span>
            </Link>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
