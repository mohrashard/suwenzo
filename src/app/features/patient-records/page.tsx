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
  title: "Patient Records Software for Clinics in Sri Lanka",
  description: "Keep every visit, diagnosis, allergy and prescription in one patient record, so no consultation starts from zero. Built for Sri Lankan clinics.",
  path: "/features/patient-records",
  ogImage: "/og-features.png",
});

export default function PatientRecordsPage() {
  const whatsappUrl = getWhatsAppRedirectUrl("feature-patient-records", "demo");
  const recordFaqs = getFaqsByGroup("Patient records").slice(0, 4);

  const graphSchema = buildGraphSchema([
    getBreadcrumbSchema([
      { name: "Home", item: "/" },
      { name: "Features", item: "/features" },
      { name: "Patient Records", item: "/features/patient-records" },
    ]),
    getFaqPageSchema(recordFaqs.map((f) => ({ question: f.question, answer: f.answer }))),
  ]);

  return (
    <>
      <JsonLd data={graphSchema} />
      <Shell>
        <PageHero
          crumbs={[["/features", "Features"]]}
          here="Patient Records"
          kicker="Records First"
          title="Patient records software for clinics in Sri Lanka"
          lead={DEFINITION}
          demo={whatsappUrl}
          meta={<>Last updated: {BRAND.lastUpdated} &bull; Clinical record workflow for private practices</>}
          art={<Scene name="records" />}
        >
          Every visit, diagnosis, allergy and prescription stays in one secure patient file so no consultation starts from zero.
        </PageHero>

        <Section
          answer
          title="What is a patient record in Suwenzo?"
          lead="A patient record in Suwenzo is a single digital dossier that stores every clinical interaction between a patient and your practice. Suwenzo organizes past diagnoses, prescribed medications, dosages, doctor notes, vital signs, and allergy safety alerts into one chronological timeline accessible across consultations and doctor shifts."
        >
          <Cards>
            <Card tag="Diagnoses" title="Chronic and Acute">
              Tracks ongoing conditions like diabetes and hypertension across visits.
            </Card>
            <Card tag="Safety" title="Allergy Flag Alerts" warn>
              Highlights drug contraindications prominently before prescribing.
            </Card>
            <Card tag="Timeline" title="Prescription History">
              Complete record of every drug, dosage, and duration issued.
            </Card>
          </Cards>
        </Section>

        <Section
          wide
          title="What the doctor sees before every consultation"
          lead="When a patient enters the room, typing their name, phone number, or national identity card number brings up their summary immediately:"
        >
          <ul className="ip-points">
            <li>
              <strong>
                Previous visit notes<span className="sr-only">:</span>
              </strong>{" "}
              Review exactly what was observed, diagnosed, and prescribed during the last session.
            </li>
            <li>
              <strong>
                Allergy alerts in red<span className="sr-only">:</span>
              </strong>{" "}
              Instant warnings if the patient has recorded sensitivities to penicillin, sulfa drugs, or NSAIDs.
            </li>
            <li>
              <strong>
                Vital signs trend<span className="sr-only">:</span>
              </strong>{" "}
              Blood pressure, blood glucose, weight, and temperature recorded over previous visits.
            </li>
            <li>
              <strong>
                Treatment response<span className="sr-only">:</span>
              </strong>{" "}
              Quick notation on whether previous antibiotic or antihypertensive regimens succeeded.
            </li>
          </ul>

          <div className="ip-note">
            <strong>Sample dossier:</strong> Sample patient data remains clearly labelled as sample during demonstrations to maintain clinical compliance.
          </div>
        </Section>

        <Section
          title="How records work with more than one doctor"
          lead="In shared centres or multi-doctor surgeries, Suwenzo ensures patient continuity while maintaining doctor confidentiality:"
        >
          <Cards>
            <Card title="Central patient database">
              Patients are registered once. Any practicing doctor in the clinic can retrieve their past medical summary without paper folders.
            </Card>
            <Card title="Private consultation notes">
              Individual logins allow physicians to record private notes and observation logs associated with their doctor profile.
            </Card>
            <Card title="Shared dispensary queue">
              Prescriptions from all doctor desks route into a single coordinated dispensary queue with clear doctor attribution.
            </Card>
          </Cards>
        </Section>

        <Faq title="Frequently asked questions on patient records" items={recordFaqs} />

        <Cta
          title="See patient records in a 20-minute demo"
          href={whatsappUrl}
          links={[
            ["/features", "All Features"],
            ["/features/digital-prescriptions", "Digital Prescriptions"],
            ["/features/stock-and-expiry", "Stock and Expiry"],
            ["/features/whatsapp-reminders", "WhatsApp Reminders"],
          ]}
        >
          Schedule an in-person or remote walk-through. Test record lookups and tablet prescribing for your Sri Lankan clinic.
        </Cta>
      </Shell>
    </>
  );
}
