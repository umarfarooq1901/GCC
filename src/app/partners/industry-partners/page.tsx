import { Building2 } from "lucide-react";
import { INDUSTRY_PARTNERS_PAGE } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/page-hero";
import { ComingSoonPanel } from "@/components/shared/page-blocks";

export const metadata = pageMetadata("industryPartners");

export default function Page() {
  return (
    <>
      <PageHero routeKey="industryPartners" heading={INDUSTRY_PARTNERS_PAGE.headline} description={null} />
      <ComingSoonPanel icon={Building2} title={INDUSTRY_PARTNERS_PAGE.title} body={INDUSTRY_PARTNERS_PAGE.body} />
    </>
  );
}
