import { Newspaper } from "lucide-react";
import { MEDIA_PARTNERS_PAGE } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/page-hero";
import { ComingSoonPanel } from "@/components/shared/page-blocks";

export const metadata = pageMetadata("mediaPartners");

export default function Page() {
  return (
    <>
      <PageHero routeKey="mediaPartners" heading={MEDIA_PARTNERS_PAGE.headline} description={null} />
      <ComingSoonPanel icon={Newspaper} title={MEDIA_PARTNERS_PAGE.title} body={MEDIA_PARTNERS_PAGE.body} />
    </>
  );
}
