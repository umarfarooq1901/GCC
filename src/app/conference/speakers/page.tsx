import { SPEAKERS } from "@/content/speakers";
import { SPEAKERS_PAGE } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";
import { PageHero } from "@/components/shared/page-hero";
import { SpeakerGrid } from "@/components/speakers/speaker-showcase";

export const metadata = pageMetadata("speakers");

export default function Page() {
  return (
    <>
      <PageHero routeKey="speakers" heading={SPEAKERS_PAGE.headline} description={SPEAKERS_PAGE.subheading} />

      <section className="relative -mt-12 pb-14 lg:pb-20">
        <Container>
          <SpeakerGrid speakers={SPEAKERS} />

          <Reveal className="mt-10 text-center">
            <p className="font-display text-lg font-bold text-ink">{SPEAKERS_PAGE.footer[0]}</p>
            <p className="mt-1 text-muted">{SPEAKERS_PAGE.footer[1]}</p>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
