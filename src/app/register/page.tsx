import { CheckCircle2 } from "lucide-react";
import { REGISTER } from "@/content/home";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/page-hero";
import { EnquiryLayout } from "@/components/shared/page-blocks";
import { RegisterInterestForm } from "@/components/forms/register-interest-form";

export const metadata = pageMetadata("register");

export default function Page() {
  return (
    <>
      <PageHero routeKey="register" heading={REGISTER.title} description={null} />
      <EnquiryLayout
        paragraphs={[REGISTER.body]}
        aside={
          <ul className="mt-6 space-y-3">
            {REGISTER.promises.map((p) => (
              <li key={p} className="flex items-center gap-3 text-ink">
                <CheckCircle2 className="size-5 shrink-0 text-saffron-600" />
                {p}
              </li>
            ))}
          </ul>
        }
        form={<RegisterInterestForm />}
      />
    </>
  );
}
