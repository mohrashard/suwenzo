import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import Shell from "@/components/inner/Shell";
import PageHero from "@/components/inner/PageHero";
import Scene from "@/components/inner/Scene";
import { Cta, Faq, Section, Steps } from "@/components/inner/parts";
import { buildMetadata } from "@/lib/metadata";
import { getBreadcrumbSchema, getFaqPageSchema, buildGraphSchema } from "@/lib/schemas";
import { BRAND, DEFINITION, getFaqsByGroup } from "@/content/site";
import { getWhatsAppRedirectUrl } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Digital Prescription Software for Sri Lankan Clinics",
  description: "Prescribe on a tablet with live stock beside each medicine. The prescription reaches the dispensary screen within seconds and the label prints.",
  path: "/features/digital-prescriptions",
  ogImage: "/og-features.png",
});

export default function DigitalPrescriptionsPage() {
  const whatsappUrl = getWhatsAppRedirectUrl("feature-digital-prescriptions", "demo");
  const prescriptionFaqs = getFaqsByGroup("Prescriptions and dispensary").slice(0, 4);

  const graphSchema = buildGraphSchema([
    getBreadcrumbSchema([
      { name: "Home", item: "/" },
      { name: "Features", item: "/features" },
      { name: "Digital Prescriptions", item: "/features/digital-prescriptions" },
    ]),
    getFaqPageSchema(prescriptionFaqs.map((f) => ({ question: f.question, answer: f.answer }))),
  ]);

  return (
    <>
      <JsonLd data={graphSchema} />
      <Shell>
        <PageHero
          crumbs={[["/features", "Features"]]}
          here="Digital Prescriptions"
          kicker="Connected Dispensary"
          title="Digital prescription software for Sri Lankan clinics"
          lead={DEFINITION}
          demo={whatsappUrl}
          meta={<>Last updated: {BRAND.lastUpdated} &bull; Prescription-to-dispensary workflow for private medical clinics</>}
          art={<Scene name="prescriptions" />}
        >
          Eliminate rushed handwriting and manual transcription. Prescriptions reach the dispensary counter in real time.
        </PageHero>

        <Section
          wide
          answer
          title="How does a prescription reach the dispensary?"
          lead="A prescription reaches the dispensary through real-time web synchronization the instant the doctor confirms it on their tablet. Suwenzo displays the complete order on the dispensary counter screen within seconds, eliminating paper slips and ensuring the assistant dispenses verified medications with exact dosage instructions."
        >
          <Steps
            items={[
              { title: "Doctor taps confirm", text: "The order is instantly validated against available shelf stock and allergy alerts." },
              { title: "Dispensary screen alerts", text: "The order appears at the top of the dispensary queue with patient details and doctor attribution." },
              { title: "Assistant prepares packets", text: "With clear digital font on screen, there is zero handwriting ambiguity." },
            ]}
          />
        </Section>

        <Section
          wide
          title="Prescribing with live stock beside every medicine"
          lead="Doctors frequently prescribe medicines only to hear later from the dispensary that stock ran out. Suwenzo solves this directly on the consultation screen:"
        >
          <ul className="ip-points">
            <li>
              <strong>
                Real-time shelf counts<span className="sr-only">:</span>
              </strong>{" "}
              Each drug item displays current shelf quantities (for example: &quot;120 on shelf&quot;) right next to the search result.
            </li>
            <li>
              <strong>
                No interrupted consultations<span className="sr-only">:</span>
              </strong>{" "}
              You never have to pause a patient visit to ask your dispensary assistant if a brand is in stock.
            </li>
            <li>
              <strong>
                Automatic deduction<span className="sr-only">:</span>
              </strong>{" "}
              As soon as medicines are dispensed, balances update across the entire practice.
            </li>
          </ul>
        </Section>

        <Section
          title="Labels that print automatically"
          lead="Handwriting instructions on paper drug envelopes takes valuable time and leads to patient confusion. Suwenzo pairs with standard thermal label printers:"
        >
          <ul className="ip-points">
            <li>Patient full name and sample identification clearly printed</li>
            <li>Drug generic name, brand, and exact strength</li>
            <li>Formatted timing instructions (e.g., &quot;1 tablet after meals three times daily&quot;)</li>
            <li>Duration of treatment and clinic contact details</li>
          </ul>
          <p>Labels print on durable, smudge-resistant thermal adhesive paper sized for standard medicine envelopes.</p>
        </Section>

        <Section title="No dispensary? Printed and WhatsApp prescriptions" lead="For consulting-only physicians whose patients fill prescriptions at retail pharmacies:">
          <ul className="ip-points">
            <li>
              <strong>
                Sri Lankan medicine list<span className="sr-only">:</span>
              </strong>{" "}
              Prescribe from the comprehensive national directory of approved generics and brands.
            </li>
            <li>
              <strong>
                Printed slips<span className="sr-only">:</span>
              </strong>{" "}
              Print clean, legible prescription slips with your doctor header and registration details.
            </li>
            <li>
              <strong>
                WhatsApp dispatch<span className="sr-only">:</span>
              </strong>{" "}
              Send digital prescription summaries directly to the patient&apos;s phone via WhatsApp.
            </li>
          </ul>
        </Section>

        <Faq title="Frequently asked questions on digital prescribing" items={prescriptionFaqs} />

        <Cta
          title="See digital prescriptions live in 20 minutes"
          href={whatsappUrl}
          links={[
            ["/features", "All Features"],
            ["/features/patient-records", "Patient Records"],
            ["/features/stock-and-expiry", "Stock and Expiry"],
          ]}
        >
          Book an in-person or remote demo. We can test tablet prescribing and automatic label printing directly at your clinic in Colombo.
        </Cta>
      </Shell>
    </>
  );
}
