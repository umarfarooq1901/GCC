import { MEDIA_PARTNERS_PAGE } from "@/content/pages";
import { MEDIA_PARTNERS } from "@/content/partners";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/page-hero";
import { PartnerList } from "@/components/shared/page-blocks";

export const metadata = pageMetadata("mediaPartners");

export default function Page() {
  return (
    <>
      <PageHero routeKey="mediaPartners" heading={MEDIA_PARTNERS_PAGE.headline} description={null} />
      <PartnerList partners={MEDIA_PARTNERS} />
    </>
  );
}
