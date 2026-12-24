import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import Shell from "@/components/inner/Shell";
import PageHero from "@/components/inner/PageHero";
import Scene from "@/components/inner/Scene";
import { Card, Cards, Cta, Faq, Section } from "@/components/inner/parts";
import { buildMetadata } from "@/lib/metadata";
import { getBreadcrumbSchema, getFaqPageSchema, buildGraphSchema } from "@/lib/schemas";
import { BRAND, DEFINITION, getFaqsByGroup } from "@/content/site";
import { getWhatsAppRedirectUrl } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Software for Consulting-Only Doctors | Suwenzo",
  description: "No dispensary? Prescribe from the Sri Lankan medicine list, keep visit history on file and give a printed or WhatsApp prescription.",
  path: "/for/consulting-only-practices",
  ogImage: "/og-for.png",
});

export default function ConsultingOnlyPracticesPage() {
  const whatsappUrl = getWhatsAppRedirectUrl("for-consulting-only", "demo");
  const consultingFaqs = getFaqsByGroup("Practice types").filter(
    (f) => f.id === "consulting-practice-fit" || f.id === "change-practise-style" || f.id === "online-consultations",
  );

  const graphSchema = buildGraphSchema([
    getBreadcrumbSchema([
      { name: "Home", item: "/" },
      { name: "Who It's For", item: "/for" },
      { name: "Consulting Only", item: "/for/consulting-only-practices" },
    ]),
    getFaqPageSchema(consultingFaqs.map((f) => ({ question: f.question, answer: f.answer }))),
  ]);

  return (
    <>
      <JsonLd data={graphSchema} />
      <Shell>
        <PageHero
          crumbs={[["/for", "Who It's For"]]}
          here="Consulting Only"
          kicker="Pure Consultation"
          title="Clinic software for consulting-only practices"
          lead={DEFINITION}
          demo={whatsappUrl}
          meta={<>Last updated: {BRAND.lastUpdated} &bull; Practice workflow for doctors without an in-house dispensary</>}
          art={<Scene name="consulting" />}
        >
          Designed for specialist and general practices that diagnose and prescribe without maintaining physical medicine inventory on the premises.
        </PageHero>

        <Section
          answer
          title="Does Suwenzo work without a dispensary?"
          lead="Yes, Suwenzo works completely without a dispensary. When dispensary mode is turned off, Suwenzo removes all inventory features and gives the doctor access to the pre-loaded Sri Lankan medicine directory. The doctor records visits, reviews patient history, and generates clean printed or WhatsApp prescriptions for external retail pharmacies."
        >
          <Cards>
            <Card tag="Drug Directory" title="Sri Lankan Medicine List">
              Pre-loaded generics and common brands available across local pharmacies.
            </Card>
            <Card tag="Patient History" title="Complete Electronic File">
              Diagnoses, allergy warnings, and past notes stored securely on file.
            </Card>
            <Card tag="Output Format" title="Printed or WhatsApp">
              Give patients a printed prescription slip or send it to their phone.
            </Card>
          </Cards>
        </Section>

        <Section
          wide
          title="Prescribing from the Sri Lankan medicine list"
          lead="Consulting doctors do not need to build a drug database from scratch. Suwenzo comes configured with local market medications:"
        >
          <ul className="ip-points">
            <li>
              <strong>
                Instant search by generic or brand<span className="sr-only">:</span>
              </strong>{" "}
              Search for paracetamol or popular brand names in fewer keystrokes.
            </li>
            <li>
              <strong>
                Standard clinical strengths<span className="sr-only">:</span>
              </strong>{" "}
              Dosage strengths and administration routes match commercial pharmaceutical availability in Sri Lanka.
            </li>
            <li>
              <strong>
                Favorites list<span className="sr-only">:</span>
              </strong>{" "}
              Save your most common clinical treatment protocols for single-tap prescribing during busy consultation hours.
            </li>
          </ul>
        </Section>

        <Section
          title="Printed or WhatsApp prescriptions"
          lead="Provide patients with unambiguous prescriptions that any retail pharmacy can fill without handwriting guesswork:"
        >
          <Cards>
            <Card title="Printed Prescription Slips">
              Print directly to standard office paper or thermal receipt rolls with your clinic header, doctor registration, and date.
            </Card>
            <Card title="WhatsApp Digital Prescriptions">
              Send a formatted prescription summary directly to the patient&apos;s phone via WhatsApp for convenience and paperless filing.
            </Card>
          </Cards>
        </Section>

        <Faq title="Frequently asked questions for consulting practices" items={consultingFaqs} />

        <Cta
          title="See consulting-only mode in 20 minutes"
          href={whatsappUrl}
          links={[
            ["/for", "All Practice Types"],
            ["/for/solo-doctors", "Solo Practices"],
            ["/for/clinics-with-dispensary", "With Dispensary"],
          ]}
        >
          Book an in-person or remote demo. We will show you electronic patient filing, national medicine prescribing, and digital prescription dispatch.
        </Cta>
      </Shell>
    </>
  );
}
