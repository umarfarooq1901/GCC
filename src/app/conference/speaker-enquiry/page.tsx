import { SPEAKER_ENQUIRY_PAGE } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/page-hero";
import { EnquiryLayout } from "@/components/shared/page-blocks";
import { EnquiryForm } from "@/components/forms/enquiry-form";

export const metadata = pageMetadata("speakerEnquiry");

export default function Page() {
  return (
    <>
      <PageHero routeKey="speakerEnquiry" heading={SPEAKER_ENQUIRY_PAGE.headline} description={null} />
      <EnquiryLayout
        paragraphs={SPEAKER_ENQUIRY_PAGE.description}
        form={<EnquiryForm kind="speaker" submitLabel={SPEAKER_ENQUIRY_PAGE.submitLabel} closingText={SPEAKER_ENQUIRY_PAGE.closingText} />}
      />
    </>
  );
}
