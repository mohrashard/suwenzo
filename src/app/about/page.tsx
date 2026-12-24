import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Shell from "@/components/inner/Shell";
import PageHero from "@/components/inner/PageHero";
import { Card, Cards, Cta, Section } from "@/components/inner/parts";
import { buildMetadata } from "@/lib/metadata";
import { getBreadcrumbSchema, getAboutPageSchema, buildGraphSchema } from "@/lib/schemas";
import { BRAND, DEFINITION } from "@/content/site";
import { getWhatsAppRedirectUrl } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "About Suwenzo | Clinic Software Built in Colombo",
  description: "Why Suwenzo exists: one connected system for private clinics in Sri Lanka, built in Colombo to replace paper, carbon copies and lost records.",
  path: "/about",
  ogImage: "/og-about.png",
});

export default function AboutPage() {
  const whatsappUrl = getWhatsAppRedirectUrl("about", "demo");

  const graphSchema = buildGraphSchema([
    getBreadcrumbSchema([
      { name: "Home", item: "/" },
      { name: "About", item: "/about" },
    ]),
    getAboutPageSchema(),
  ]);

  return (
    <>
      <JsonLd data={graphSchema} />
      <Shell>
        <PageHero
          here="About"
          kicker="About Us"
          title="About Suwenzo"
          lead={DEFINITION}
          demo={whatsappUrl}
          meta={<>Last updated: {BRAND.lastUpdated} &bull; Built in Colombo for private medical practices</>}
        >
          Based in Colombo, Sri Lanka, Suwenzo was created specifically for the workflow of local private medical practices, replacing handwriting fatigue and lost paper
          charts with a fast, modern web platform.
        </PageHero>

        <Section title="Why we built Suwenzo">
          <div className="ip-story">
            <p>
              In private medical practices across Sri Lanka, evening consultation sessions are intense. A doctor routinely sees thirty to fifty patients in three hours.
              Every minute spent searching a drawer for a past prescription or scribbling notes is a minute stolen from diagnosis and patient care.
            </p>
            <p>
              Meanwhile, at the dispensary counter, a dedicated assistant is left squinting at rushed cursive handwriting, manually rewriting dosages onto paper
              envelopes, and hoping the patient does not return confused. And when regular patients come back three months later, nobody knows which antibiotic or
              antihypertensive worked best, because the consultation starts from scratch.
            </p>
            <p>
              Paper was not failing because doctors or dispensers were careless. It was failing because three separate people were forced to operate from disconnected
              fragments of information. We built Suwenzo to give private clinics one calm, connected system.
            </p>
          </div>
        </Section>

        <Section wide title="The three problems Suwenzo resolves">
          <Cards>
            <Card tag="Problem 1" title="Prescriptions Written Twice">
              Doctors write on paper, then dispensers rewrite dosages on envelopes. Suwenzo prints thermal labels directly from the tablet order.
            </Card>
            <Card tag="Problem 2" title="Prescribing Without Seeing Stock">
              Doctors prescribe blindly, only to find out the shelf is empty. Suwenzo shows shelf balances beside each medicine on screen.
            </Card>
            <Card tag="Problem 3" title="Every Visit Starts from Zero">
              Past treatments and allergy reactions get lost in old drawers. Suwenzo maintains an instant patient visit history by phone number.
            </Card>
          </Cards>
        </Section>

        <Section
          title="How we work with founding clinics"
          lead="We work directly with the first 10 founding clinics in Colombo. The offer includes 3 months free of licensing charges, direct engineering support, and full onboarding setup:"
        >
          <ul className="ip-points">
            <li>We enter your entire clinic stock list and batch expiries before day one.</li>
            <li>We connect and test your dispensary thermal label printer.</li>
            <li>We train your dispenser in person until they are confident with the screen.</li>
            <li>We stay available on WhatsApp during your live evening sessions.</li>
          </ul>
          <p>Team: The Suwenzo team &bull; Colombo, Sri Lanka</p>
          <p>
            <Link href="/contact" className="hx-link">
              Contact our team
            </Link>
          </p>
        </Section>

        <Cta
          title="Meet with the Suwenzo team"
          href={whatsappUrl}
          links={[
            ["/facts", "Fact Sheet"],
            ["/faq", "FAQ"],
            ["/contact", "Contact Us"],
          ]}
        >
          Book a 20-minute demonstration. We can demo directly at your clinic in Colombo.
        </Cta>
      </Shell>
    </>
  );
}
