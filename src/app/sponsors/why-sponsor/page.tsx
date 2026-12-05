import { Eye, Handshake, Mic2, Target, TrendingUp } from "lucide-react";
import { interestLink } from "@/config/routes";
import { WHY_SPONSOR_PAGE } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { PageHero } from "@/components/shared/page-hero";
import { BlockTitle, FeatureGrid, IntroWithImage } from "@/components/shared/page-blocks";

export const metadata = pageMetadata("whySponsor");

const ICONS = [Eye, Mic2, Handshake, Target, TrendingUp];

export default function Page() {
  const [primary, secondary] = WHY_SPONSOR_PAGE.ctas;
  return (
    <>
      <PageHero routeKey="whySponsor" heading={WHY_SPONSOR_PAGE.headline} description={null} />
      <IntroWithImage paragraphs={WHY_SPONSOR_PAGE.description} image="/images/panel.webp" imageAlt="Panellist speaking into a microphone during a discussion" />
      <section className="pb-14 lg:pb-20">
        <Container>
          <BlockTitle title={WHY_SPONSOR_PAGE.listTitle} />
          <FeatureGrid className="mt-7" columns={5} items={WHY_SPONSOR_PAGE.reasons.map((r, i) => ({ ...r, icon: ICONS[i] }))} />
          <Reveal className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={interestLink("sponsor")} size="lg">{primary}</ButtonLink>
            <ButtonLink href={interestLink("sponsor")} variant="outline" size="lg" arrow={false}>{secondary}</ButtonLink>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
