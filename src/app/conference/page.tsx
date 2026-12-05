import { ArrowUpRight, BrainCircuit, Cpu, Landmark, Pill, Users } from "lucide-react";
import { CONFERENCE_PAGE } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/shared/page-hero";
import { BlockTitle, FeatureGrid, IntroWithImage } from "@/components/shared/page-blocks";

export const metadata = pageMetadata("conference");

const ICONS = [BrainCircuit, Landmark, Pill, ArrowUpRight, Users, Cpu];

export default function Page() {
  return (
    <>
      <PageHero routeKey="conference" heading={CONFERENCE_PAGE.headline} description={null} />
      <IntroWithImage paragraphs={CONFERENCE_PAGE.description} image="/images/keynote.webp" imageAlt="Speaker on stage addressing a large audience" />
      <section className="pb-14 lg:pb-20">
        <Container>
          <BlockTitle title={CONFERENCE_PAGE.themesTitle} />
          <FeatureGrid className="mt-7" items={CONFERENCE_PAGE.themes.map((title, i) => ({ title, icon: ICONS[i] }))} />
        </Container>
      </section>
    </>
  );
}
