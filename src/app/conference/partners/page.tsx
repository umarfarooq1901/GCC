import { Handshake } from "lucide-react";
import { CONFERENCE_PARTNERS_PAGE } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/page-hero";
import { OverlapPanel } from "@/components/shared/page-blocks";

export const metadata = pageMetadata("conferencePartners");

export default function Page() {
  return (
    <>
      <PageHero routeKey="conferencePartners" heading={CONFERENCE_PARTNERS_PAGE.headline} description={CONFERENCE_PARTNERS_PAGE.subheading} />
      <OverlapPanel>
        <div className="grid items-center gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:gap-12">
          <div className="space-y-4 text-[1.02rem] leading-relaxed">
            {CONFERENCE_PARTNERS_PAGE.description.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
          <div className="flex flex-col items-center rounded-[1.25rem] bg-mist p-7 text-center">
            <span className="bg-cta animate-float grid size-16 place-items-center rounded-2xl text-white shadow-[0_20px_40px_-18px_rgba(232,134,20,0.8)]">
              <Handshake className="size-8" strokeWidth={1.6} />
            </span>
            <p className="mt-5 font-display text-xl font-bold text-navy">{CONFERENCE_PARTNERS_PAGE.footer}</p>
          </div>
        </div>
      </OverlapPanel>
    </>
  );
}
