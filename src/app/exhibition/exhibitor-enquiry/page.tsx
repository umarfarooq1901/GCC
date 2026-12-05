import { EXHIBITOR_ENQUIRY_PAGE, WHY_EXHIBIT_PAGE } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/page-hero";
import { EnquiryLayout } from "@/components/shared/page-blocks";
import { EnquiryForm } from "@/components/forms/enquiry-form";

export const metadata = pageMetadata("exhibitorEnquiry");

export default function Page() {
  return (
    <>
      <PageHero routeKey="exhibitorEnquiry" heading={EXHIBITOR_ENQUIRY_PAGE.headline} description={null} />
      <EnquiryLayout
        paragraphs={EXHIBITOR_ENQUIRY_PAGE.description}
        form={<EnquiryForm kind="exhibitor" submitLabel={WHY_EXHIBIT_PAGE.ctas[1]} />}
      />
    </>
  );
}
