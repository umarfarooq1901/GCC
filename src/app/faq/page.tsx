import { FAQ_PAGE, FAQ_SECTIONS } from "@/content/faq";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/shared/page-hero";
import { FaqList } from "@/components/faq/faq-list";

export const metadata = pageMetadata("faq");

export default function Page() {
  return (
    <>
      <PageHero routeKey="faq" heading={FAQ_PAGE.headline} description={null} />
      <section className="bg-surface py-14 lg:py-20">
        <Container>
          <FaqList sections={FAQ_SECTIONS} />
        </Container>
      </section>
    </>
  );
}
