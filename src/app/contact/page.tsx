import { CONTACT_PAGE } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";
import { PageHero } from "@/components/shared/page-hero";
import { ContactList } from "@/components/shared/contact-list";

export const metadata = pageMetadata("contact");

export default function Page() {
  return (
    <>
      <PageHero routeKey="contact" heading={CONTACT_PAGE.headline} description={null} />
      <section className="relative -mt-12 pb-14 lg:pb-20">
        <Container>
          <Reveal>
            <ContactList variant="cards" />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
