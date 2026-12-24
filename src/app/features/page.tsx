import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import Shell from "@/components/inner/Shell";
import PageHero from "@/components/inner/PageHero";
import { Cta, Faq, Section, Steps } from "@/components/inner/parts";
import SpotCard from "@/components/home/SpotCard";
import { buildMetadata } from "@/lib/metadata";
import { getBreadcrumbSchema, getSoftwareApplicationSchema, getCollectionPageSchema, getFaqPageSchema, buildGraphSchema } from "@/lib/schemas";
import { BRAND, DEFINITION, FEATURES, PRACTICE_TYPES, FAQ_ITEMS } from "@/content/site";
import { getWhatsAppRedirectUrl } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Clinic Management Software Features | Suwenzo",
  description: "Patient records, digital prescriptions, live stock and expiry alerts, and WhatsApp reminders: every Suwenzo feature for Sri Lankan clinics.",
  path: "/features",
  ogImage: "/og-features.png",
});

export default function FeaturesHubPage() {
  const whatsappUrl = getWhatsAppRedirectUrl("features-hub", "demo");

  const featureFaqs = [
    FAQ_ITEMS.find((f) => f.id === "patient-records-stored")!,
    FAQ_ITEMS.find((f) => f.id === "prescription-delivery-speed")!,
    FAQ_ITEMS.find((f) => f.id === "live-stock-visibility")!,
    FAQ_ITEMS.find((f) => f.id === "whatsapp-reminders-consent")!,
    FAQ_ITEMS.find((f) => f.id === "billing-receipts")!,
  ];

  const graphSchema = buildGraphSchema([
    getBreadcrumbSchema([
      { name: "Home", item: "/" },
      { name: "Features", item: "/features" },
    ]),
    getSoftwareApplicationSchema(),
    getCollectionPageSchema({
      name: "Clinic Management Software Features",
      description: "Patient records, digital prescriptions, live stock and expiry alerts, and WhatsApp reminders: every Suwenzo feature for Sri Lankan clinics.",
      url: "/features",
    }),
    getFaqPageSchema(featureFaqs.map((f) => ({ question: f.question, answer: f.answer }))),
  ]);

  return (
    <>
      <JsonLd data={graphSchema} />
      <Shell>
        <PageHero
          here="Features"
          kicker="Four connected modules"
          title="Clinic management software features"
          lead={DEFINITION}
          demo={whatsappUrl}
          meta={<>Last updated: {BRAND.lastUpdated} &bull; Verified outpatient capabilities for private medical practices</>}
        >
          Every feature in Suwenzo is engineered around the physical realities of Sri Lankan outpatient care: rapid tablet prescribing, accurate dispensary stock, and
          automated patient follow-ups.
        </PageHero>

        <Section
          wide
          answer
          title="What does Suwenzo include?"
          lead="Suwenzo includes four live outpatient features: patient records with visit history and allergy flags, digital prescriptions sent instantly to the dispensary with thermal packet labels, live shelf stock tracking with 60-day expiry warnings, and consent-based WhatsApp reminders when medicine courses conclude."
        >
          <div className="hx-spot" data-glow="">
            {FEATURES.map((f) => (
              <SpotCard key={f.id} id={f.id} title={f.name} text={f.shortDescription} href={f.path} link="Learn more">
                <ul className="ip-bullets">
                  {f.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </SpotCard>
            ))}
          </div>
        </Section>

        <Section wide title="How the features work together" lead="In a typical practice, these modules operate as one continuous loop rather than disconnected tools:">
          <Steps
            items={[
              { tag: "Station 1", title: "Doctor Desk", text: "Review past visits and prescribe with live shelf balances on screen." },
              { tag: "Station 2", title: "Dispensary", text: "Prescription arrives within seconds. Auto-prints thermal dosage labels." },
              { tag: "Station 3", title: "Inventory", text: "Deducts stock counts automatically and tracks 60-day expiry dates." },
              { tag: "Station 4", title: "Reminders", text: "Consent-based WhatsApp follow-up triggers when the course ends." },
            ]}
          />
          <p className="hx-billing">
            <strong>Front-desk billing:</strong> For clinics that collect consultation and medicine charges together, Suwenzo also includes simple billing and thermal
            receipt printing.
          </p>
        </Section>

        <Section wide title="Which features does my practice need?" lead="Your clinic only activates the modules relevant to your clinical setup:">
          <div className="hx-spot" data-glow="">
            {PRACTICE_TYPES.map((pt) => (
              <SpotCard key={pt.id} id={pt.id} tag={pt.badge} title={pt.name} text={pt.shortDescription} href={pt.path} link="Read workflow guide" />
            ))}
          </div>
        </Section>

        <Faq title="Frequently asked questions about Suwenzo features" items={featureFaqs} />

        <Cta
          title="Test all features in a 20-minute demo"
          href={whatsappUrl}
          links={[
            ["/how-it-works", "How It Works"],
            ["/facts", "Fact Sheet"],
          ]}
        >
          Schedule an in-person or remote walk-through. The first 10 founding clinics in Colombo receive 3 months free with setup and training included.
        </Cta>
      </Shell>
    </>
  );
}
