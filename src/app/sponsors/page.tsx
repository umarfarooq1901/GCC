import { Award } from "lucide-react";
import { SPONSORS_PAGE } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/page-hero";
import { ComingSoonPanel } from "@/components/shared/page-blocks";

export const metadata = pageMetadata("sponsors");

export default function Page() {
  return (
    <>
      <PageHero routeKey="sponsors" heading={SPONSORS_PAGE.headline} description={SPONSORS_PAGE.subheading} />
      <ComingSoonPanel icon={Award} title={SPONSORS_PAGE.title} body={SPONSORS_PAGE.body} />
    </>
  );
}
