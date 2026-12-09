import { GROW_BUSINESS_PAGE } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/page-hero";
import { EnquiryLayout } from "@/components/shared/page-blocks";
import { BusinessEnquiryForm } from "@/components/forms/business-enquiry-form";

export const metadata = pageMetadata("growBusiness");

/** Grow Your Business: sponsorship and exhibition enquiries. */
export default function Page() {
  return (
    <>
      <PageHero routeKey="growBusiness" heading={GROW_BUSINESS_PAGE.headline} description={null} />
      <EnquiryLayout
        paragraphs={GROW_BUSINESS_PAGE.paragraphs}
        form={<BusinessEnquiryForm submitLabel={GROW_BUSINESS_PAGE.submit} confirmation={GROW_BUSINESS_PAGE.confirmation} />}
      />
    </>
  );
}
