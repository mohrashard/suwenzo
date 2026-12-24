import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import Shell from "@/components/inner/Shell";
import PageHero from "@/components/inner/PageHero";
import Scene from "@/components/inner/Scene";
import { Card, Cards, Cta, Faq, Section, Steps } from "@/components/inner/parts";
import { buildMetadata } from "@/lib/metadata";
import { getBreadcrumbSchema, getFaqPageSchema, buildGraphSchema } from "@/lib/schemas";
import { BRAND, DEFINITION, getFaqsByGroup } from "@/content/site";
import { getWhatsAppRedirectUrl } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Clinic and Dispensary Software, Sri Lanka | Suwenzo",
  description: "For clinics that dispense their own medicines: digital prescriptions, auto-printed labels, live stock deduction and expiry alerts.",
  path: "/for/clinics-with-dispensary",
  ogImage: "/og-for.png",
});

export default function ClinicsWithDispensaryPage() {
  const whatsappUrl = getWhatsAppRedirectUrl("for-clinics-with-dispensary", "demo");
  const dispensaryFaqs = getFaqsByGroup("Prescriptions and dispensary").slice(0, 4);

  const graphSchema = buildGraphSchema([
    getBreadcrumbSchema([
      { name: "Home", item: "/" },
      { name: "Who It's For", item: "/for" },
      { name: "Clinics with Dispensary", item: "/for/clinics-with-dispensary" },
    ]),
    getFaqPageSchema(dispensaryFaqs.map((f) => ({ question: f.question, answer: f.answer }))),
  ]);

  return (
    <>
      <JsonLd data={graphSchema} />
      <Shell>
        <PageHero
          crumbs={[["/for", "Who It's For"]]}
          here="With Dispensary"
          kicker="In-House Dispensary"
          title="Clinic and dispensary software for Sri Lanka"
          lead={DEFINITION}
          demo={whatsappUrl}
          meta={<>Last updated: {BRAND.lastUpdated} &bull; Closed-loop prescription-to-dispensary system</>}
          art={<Scene name="dispensary" />}
        >
          Designed specifically for practices that stock and dispense their own medicines, eliminating handwriting bottlenecks between consultation desk and dispensary
          counter.
        </PageHero>

        <Section
          answer
          title="How does Suwenzo work for a clinic with a dispensary?"
          lead="Suwenzo works for a clinic with a dispensary by connecting the doctor's prescribing tablet directly to the dispensary fulfillment screen in real time. The doctor prescribes with shelf stock visible, the dispensary screen updates within seconds, an auto-printed thermal label produces packet instructions, and inventory balances deduct automatically."
        >
          <Cards>
            <Card tag="Prescribing" title="Stock on Screen">
              Doctors see physical shelf stock before confirming each medication.
            </Card>
            <Card tag="Fulfillment" title="Thermal Packet Labels">
              Clear thermal adhesive stickers print automatically without handwriting.
            </Card>
            <Card tag="Control" title="60-Day Expiry Alerts">
              Highlights near-expiry medicine batches for timely rotation.
            </Card>
          </Cards>
        </Section>

        <Section
          wide
          title="From the doctor's tablet to the packet label"
          lead="In traditional clinics, patients carry paper slips to the dispensary, where assistants squint at rushed cursive writing. With Suwenzo:"
        >
          <Steps
            items={[
              { text: "The doctor selects the drug, dosage frequency, and duration on a tablet." },
              { text: "The dispensary counter screen refreshes within seconds with complete patient and drug details." },
              { text: "The assistant verifies the physical medication on the shelf." },
              { text: "The thermal label printer prints an adhesive label with exact timing instructions." },
              { text: "The patient receives clearly labelled packets that protect safety and prevent confusion." },
            ]}
          />
        </Section>

        <Section
          title="Stock and expiry at the dispensary counter"
          lead="Managing dispensary inventory with notebooks and physical tallies results in stockouts and expired medicine write-offs. Suwenzo maintains automated ledger control:"
        >
          <ul className="ip-points">
            <li>
              <strong>
                Automatic stock deduction<span className="sr-only">:</span>
              </strong>{" "}
              Every dispensed tablet or bottle immediately deducts from available inventory.
            </li>
            <li>
              <strong>
                60-day expiry warning<span className="sr-only">:</span>
              </strong>{" "}
              Batches approaching expiration are highlighted in yellow and red on the dispenser&apos;s dashboard.
            </li>
            <li>
              <strong>
                Onboarding included<span className="sr-only">:</span>
              </strong>{" "}
              Our team enters your stock list, strengths, and initial quantities before your first session.
            </li>
          </ul>
        </Section>

        <Faq title="Frequently asked questions for dispensary clinics" items={dispensaryFaqs} />

        <Cta
          title="See the dispensary flow live in 20 minutes"
          href={whatsappUrl}
          links={[
            ["/for", "All Practice Types"],
            ["/for/solo-doctors", "Solo Practices"],
            ["/for/multi-doctor-practices", "Multi-Doctor Centres"],
          ]}
        >
          Book an in-person or remote demo. We will show you tablet prescribing, live dispensary queueing, and thermal packet printing.
        </Cta>
      </Shell>
    </>
  );
}
