import { BrainCircuit, Landmark, Lightbulb, Pill, Users } from "lucide-react";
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
    </>
  );
}
