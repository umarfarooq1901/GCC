import { PARTICIPANTS } from "@/content/participants";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/shared/page-hero";
import { ParticipantGrid } from "@/components/participants/participant-logos";

export const metadata = pageMetadata("participants");

export default function Page() {
  return (
    <>
      <PageHero routeKey="participants" heading="Participating Organisations" description={null} />
      <section className="relative -mt-12 pb-14 lg:pb-20">
        <Container>
          <ParticipantGrid participants={PARTICIPANTS} />
        </Container>
      </section>
    </>
  );
}
