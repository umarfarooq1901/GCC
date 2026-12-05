import { Handshake, Megaphone, Presentation, Target, Users } from "lucide-react";
import { interestLink } from "@/config/routes";
import { WHY_EXHIBIT_PAGE } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { PageHero } from "@/components/shared/page-hero";
import { BlockTitle, FeatureGrid, IntroWithImage } from "@/components/shared/page-blocks";

export const metadata = pageMetadata("whyExhibit");

const ICONS = [Users, Presentation, Target, Handshake, Megaphone];

export default function Page() {
  const [primary, secondary] = WHY_EXHIBIT_PAGE.ctas;
  return (
    <>
      <PageHero routeKey="whyExhibit" heading={WHY_EXHIBIT_PAGE.headline} description={null} />
      <IntroWithImage paragraphs={WHY_EXHIBIT_PAGE.description} image="/images/expo.webp" imageAlt="Exhibition hall with rows of stands" />
      <section className="pb-14 lg:pb-20">
        <Container>
          <BlockTitle title={WHY_EXHIBIT_PAGE.listTitle} />
          <FeatureGrid className="mt-7" columns={5} items={WHY_EXHIBIT_PAGE.reasons.map((title, i) => ({ title, icon: ICONS[i] }))} />
          <Reveal className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={interestLink("exhibitor")} size="lg">{primary}</ButtonLink>
            <ButtonLink href={interestLink("exhibitor")} variant="outline" size="lg" arrow={false}>{secondary}</ButtonLink>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
