import { INDUSTRY_PARTNERS_PAGE } from "@/content/pages";
import { INDUSTRY_PARTNERS } from "@/content/partners";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/page-hero";
import { PartnerList } from "@/components/shared/page-blocks";

export const metadata = pageMetadata("industryPartners");

export default function Page() {
  return (
    <>
      <PageHero routeKey="industryPartners" heading={INDUSTRY_PARTNERS_PAGE.headline} description={null} />
      <PartnerList partners={INDUSTRY_PARTNERS} />
    </>
  );
}
