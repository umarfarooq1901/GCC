import { Mic2 } from "lucide-react";
import { interestLink } from "@/config/routes";
import { SPEAKERS } from "@/content/speakers";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { PageHero } from "@/components/shared/page-hero";
import { SpeakerGrid } from "@/components/speakers/speaker-showcase";

export const metadata = pageMetadata("speakers");

export default function Page() {
  return (
    <>
      <PageHero routeKey="speakers" />

      <section className="relative -mt-14 pb-20 lg:pb-28">
        <Container>
          <Reveal className="relative flex flex-col gap-4 overflow-hidden rounded-[1.75rem] border border-line bg-white px-6 py-6 shadow-[0_40px_90px_-50px_rgba(10,33,76,0.6)] sm:flex-row sm:items-center sm:justify-between sm:px-9">
            <span aria-hidden className="bg-tricolor absolute inset-x-0 top-0 h-1" />
            <div className="flex items-center gap-4">
              <span className="bg-cta grid size-12 shrink-0 place-items-center rounded-2xl text-white">
                <Mic2 className="size-6" />
              </span>
              <div>
                <p className="font-display text-lg font-bold text-ink">
                  {SPEAKERS.length} speakers confirmed
                </p>
                <p className="text-sm text-muted">More are added regularly. Select a speaker to view the full profile.</p>
              </div>
            </div>
            <ButtonLink href={interestLink("speaker")} variant="outline" arrow={false}>
              Nominate a speaker
            </ButtonLink>
          </Reveal>

          <div className="mt-12 lg:mt-14">
            <SpeakerGrid speakers={SPEAKERS} />
          </div>
        </Container>
      </section>
    </>
  );
}
