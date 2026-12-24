import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Shell from "@/components/inner/Shell";
import PageHero from "@/components/inner/PageHero";
import { Card, Cards, Cta, Faq, Section, Steps } from "@/components/inner/parts";
import StepsPanel from "@/components/home/StepsPanel";
import { buildMetadata } from "@/lib/metadata";
import { getBreadcrumbSchema, getFaqPageSchema } from "@/lib/schemas";
import { BRAND, DEFINITION, getFaqsByGroup } from "@/content/site";
import { getWhatsAppRedirectUrl } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "How Suwenzo Works: Prescription to Follow-up",
  description: "See how a prescription moves from the doctor's tablet to the dispensary screen, prints a label, deducts stock and triggers a WhatsApp reminder.",
  path: "/how-it-works",
  ogImage: "/og-how-it-works.png",
});

export default function HowItWorksPage() {
  const whatsappUrl = getWhatsAppRedirectUrl("how-it-works-page", "demo");
  const setupFaqs = getFaqsByGroup("Hardware and setup").slice(0, 4);

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", item: "/" },
    { name: "How It Works", item: "/how-it-works" },
  ]);

  const faqSchema = getFaqPageSchema(setupFaqs.map((f) => ({ question: f.question, answer: f.answer })));

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />
      <Shell>
        <PageHero
          here="How It Works"
          kicker="From prescription to follow-up"
          title="How Suwenzo works in a Sri Lankan clinic"
          lead={DEFINITION}
          demo={whatsappUrl}
          meta={<>Last updated: {BRAND.lastUpdated} &bull; Verified outpatient workflow documentation</>}
        >
          From the moment a patient steps into the consultation room to their follow-up reminder, Suwenzo connects all clinical stations in one flow.
        </PageHero>

        <Section
          wide
          answer
          title="What happens during one consultation?"
          lead="During one consultation, Suwenzo displays the patient's past diagnoses and allergies on the doctor's tablet. The doctor prescribes medicines with live shelf stock visible beside each drug. Upon confirmation, the prescription appears on the dispensary screen within seconds, printing an automatic thermal packet label and deducting stock counts instantly."
        >
          <StepsPanel
            steps={[
              {
                title: "Doctor reviews history and prescribes",
                body: (
                  <>
                    The physician opens the patient dossier, checks past treatments and allergy flags, then selects medications from the clinic&apos;s loaded stock list.
                  </>
                ),
              },
              {
                title: "Dispensary receives and prints labels",
                body: "The dispensary screen refreshes within seconds. The assistant reviews clear digital dosages and the thermal printer automatically prints adhesive packet labels.",
              },
              {
                title: "Stock deducts and reminder schedules",
                body: (
                  <>
                    Quantities deduct from inventory balances in real time. If patient consent was captured, an{" "}
                    <Link href="/features/whatsapp-reminders" className="ip-inline">
                      automated WhatsApp reminder
                    </Link>{" "}
                    is queued for when the course concludes.
                  </>
                ),
              },
            ]}
          />
        </Section>

        <Section
          wide
          title="A typical evening session with Suwenzo"
          lead="Sri Lankan evening clinics operate with high patient volume. Suwenzo organizes consultations chronologically without administrative bottlenecks:"
        >
          <Steps
            items={[
              { tag: "5:00 PM", title: "Start", text: <>The dispensary logs in to view available shelf stock. The doctor opens the consultation screen on a tablet.</> },
              {
                tag: "5:15 PM",
                title: "Intake",
                text: <>A returning patient arrives. The assistant or doctor verifies their record by phone number in under 10 seconds.</>,
              },
              {
                tag: "7:00 PM",
                title: "Peak",
                text: (
                  <>
                    Consultations flow quickly. Prescriptions reach the dispensary screen instantly. There is no waiting for handwritten notes to be walked down the hall.
                  </>
                ),
              },
              {
                tag: "8:30 PM",
                title: "Closing",
                text: <>Session concludes. Stock balances are automatically reconciled without manual tallies, and tomorrow&apos;s reminders are scheduled.</>,
              },
            ]}
          />
        </Section>

        <Section title="How setup works: from demo to first patient" lead="Most clinics are ready within 48 hours of the demo. Setup is handled directly with your team:">
          <ul className="ip-points">
            <li>
              <strong>
                Stock list entered for you<span className="sr-only">:</span>
              </strong>{" "}
              You send us your existing formulary or stock register, and our team enters all items, strengths, and initial quantities.
            </li>
            <li>
              <strong>
                Printer connected and tested<span className="sr-only">:</span>
              </strong>{" "}
              We pair your thermal label printer with the dispensary browser and calibrate label margins.
            </li>
            <li>
              <strong>
                Dispenser trained<span className="sr-only">:</span>
              </strong>{" "}
              We conduct a practical walk-through with your dispenser until they are comfortable issuing labels and verifying batches.
            </li>
            <li>
              <strong>
                First session assisted<span className="sr-only">:</span>
              </strong>{" "}
              We remain available on WhatsApp during your first live clinical sessions to support your team.
            </li>
          </ul>
        </Section>

        <Section wide title="What you need to get started">
          <Cards>
            <Card title="Doctor Desk Hardware">Any modern tablet (iPad or Android tablet) or a desktop computer running a standard browser.</Card>
            <Card title="Dispensary Hardware">A tablet, laptop, or desktop computer, plus a compatible thermal label printer for packet stickers.</Card>
            <Card title="Internet Connectivity">A standard clinic 4G Wi-Fi router, fiber broadband, or smartphone hotspot. Active internet is required.</Card>
            <Card title="Connection Drop Behavior">
              If connection drops, prescriptions queue in the local browser buffer and resume upon signal reconnect. Not offline-capable.
            </Card>
          </Cards>
        </Section>

        <Faq title="Frequently asked questions about setup and workflow" items={setupFaqs} />

        <Cta
          title="See how Suwenzo runs in your clinic"
          href={whatsappUrl}
          links={[
            ["/features/digital-prescriptions", "Digital Prescriptions"],
            ["/features/stock-and-expiry", "Stock and Expiry"],
            ["/for/clinics-with-dispensary", "For Dispensary Clinics"],
          ]}
        >
          Book a 20-minute demonstration. We can test tablet prescribing and label printing directly at your clinic in Colombo.
        </Cta>
      </Shell>
    </>
  );
}
