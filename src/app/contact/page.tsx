import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import Shell from "@/components/inner/Shell";
import PageHero from "@/components/inner/PageHero";
import { Section } from "@/components/inner/parts";
import Button from "@/components/home/Button";
import { buildMetadata } from "@/lib/metadata";
import { getBreadcrumbSchema, getContactPageSchema, buildGraphSchema } from "@/lib/schemas";
import { BRAND, DEFINITION } from "@/content/site";
import { getWhatsAppRedirectUrl } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Contact Suwenzo | Book a Clinic Software Demo",
  description: "Contact the Suwenzo team to book a 20-minute demo or message us on WhatsApp. We can demonstrate at your private clinic in Colombo.",
  path: "/contact",
  ogImage: "/og-default.png",
});

export default function ContactPage() {
  const demoUrl = getWhatsAppRedirectUrl("contact-page-demo", "demo");
  const inquiryUrl = getWhatsAppRedirectUrl("contact-page-inquiry", "inquiry");

  const graphSchema = buildGraphSchema([
    getBreadcrumbSchema([
      { name: "Home", item: "/" },
      { name: "Contact", item: "/contact" },
    ]),
    getContactPageSchema(),
  ]);

  return (
    <>
      <JsonLd data={graphSchema} />
      <Shell>
        <PageHero
          here="Contact"
          kicker="Get in Touch"
          title="Contact Suwenzo"
          lead={DEFINITION}
          meta={<>Last updated: {BRAND.lastUpdated} &bull; Clinical demonstrations and technical support in Sri Lanka</>}
        >
          Message us on WhatsApp or book a 20-minute demo. We can demonstrate at your private clinic in Colombo.
        </PageHero>

        <section className="hx-sec">
          <div className="ip-choice" data-glow="">
            <article className="hx-edge" data-glow-item="">
              <p className="ip-tag">Founding Clinic Demo</p>
              <h2>Book a 20-minute demo</h2>
              <p>Watch prescriptions reach the dispensary screen in real time and test thermal packet label printing. We can visit your clinic in Colombo in person.</p>
              <div className="ip-note">The first 10 founding clinics in Colombo get 3 months free with setup and training included.</div>
              <Button href={demoUrl}>Book demo on WhatsApp</Button>
            </article>
            <article className="hx-edge" data-glow-item="">
              <p className="ip-tag">Quick Questions</p>
              <h2>Message our team</h2>
              <p>Have a question about printer compatibility, medicine stock loading, multi-doctor logins, or WhatsApp reminder consent? Chat with us directly.</p>
              <div className="ip-note">We respond promptly on WhatsApp, which is the channel Sri Lankan clinic teams already use every day.</div>
              <Button href={inquiryUrl} ghost>
                Ask a question on WhatsApp
              </Button>
            </article>
          </div>
        </section>

        <Section title="We can demo at your clinic">
          <p className="ip-answer">
            For medical practices located in the Colombo district, our team can visit your clinic during your non-consultation hours. We bring a demonstration tablet and
            a portable thermal label printer so you can see the complete workflow in your own practice environment.
          </p>
        </Section>
      </Shell>
    </>
  );
}
