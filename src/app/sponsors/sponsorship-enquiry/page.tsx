import { SPONSORSHIP_ENQUIRY_PAGE } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/page-hero";
import { EnquiryLayout } from "@/components/shared/page-blocks";
import { EnquiryForm } from "@/components/forms/enquiry-form";

export const metadata = pageMetadata("sponsorshipEnquiry");

export default function Page() {
  return (
    <>
      <PageHero routeKey="sponsorshipEnquiry" heading={SPONSORSHIP_ENQUIRY_PAGE.headline} description={null} />
      <EnquiryLayout
        paragraphs={SPONSORSHIP_ENQUIRY_PAGE.description}
        form={<EnquiryForm kind="sponsor" submitLabel={SPONSORSHIP_ENQUIRY_PAGE.submitLabel} closingText={SPONSORSHIP_ENQUIRY_PAGE.closingText} />}
      />
    </>
  );
}
