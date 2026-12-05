import { Store } from "lucide-react";
import { EXHIBITORS_PAGE } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/page-hero";
import { ComingSoonPanel } from "@/components/shared/page-blocks";

export const metadata = pageMetadata("exhibitors");

export default function Page() {
  return (
    <>
      <PageHero routeKey="exhibitors" heading={EXHIBITORS_PAGE.headline} description={null} />
      <ComingSoonPanel icon={Store} title={EXHIBITORS_PAGE.title} body={EXHIBITORS_PAGE.body} />
    </>
  );
}
