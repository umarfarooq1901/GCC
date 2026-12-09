import { SUPPORTING_PARTNERS_PAGE } from "@/content/pages";
import { SUPPORTING_PARTNERS } from "@/content/partners";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/page-hero";
import { PartnerList } from "@/components/shared/page-blocks";

export const metadata = pageMetadata("supportingPartners");

export default function Page() {
  return (
    <>
      <PageHero routeKey="supportingPartners" heading={SUPPORTING_PARTNERS_PAGE.headline} description={null} />
      <PartnerList partners={SUPPORTING_PARTNERS} />
    </>
  );
}
