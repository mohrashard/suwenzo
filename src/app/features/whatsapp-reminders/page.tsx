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
  title: "WhatsApp Patient Reminders for Clinics | Suwenzo",
  description: "Send consent-based WhatsApp reminders when a medicine course ends, so patients return for follow-up. Built for private clinics in Sri Lanka.",
  path: "/features/whatsapp-reminders",
  ogImage: "/og-features.png",
});

export default function WhatsAppRemindersPage() {
  const whatsappUrl = getWhatsAppRedirectUrl("feature-whatsapp-reminders", "demo");
  const reminderFaqs = getFaqsByGroup("WhatsApp reminders");

  const graphSchema = buildGraphSchema([
    getBreadcrumbSchema([
      { name: "Home", item: "/" },
      { name: "Features", item: "/features" },
      { name: "WhatsApp Reminders", item: "/features/whatsapp-reminders" },
    ]),
    getFaqPageSchema(reminderFaqs.map((f) => ({ question: f.question, answer: f.answer }))),
  ]);

  return (
    <>
      <JsonLd data={graphSchema} />
      <Shell>
        <PageHero
          crumbs={[["/features", "Features"]]}
          here="WhatsApp Reminders"
          kicker="Patient Retention"
          title="WhatsApp patient reminders for clinics"
          lead={DEFINITION}
          demo={whatsappUrl}
          meta={<>Last updated: {BRAND.lastUpdated} &bull; Consent-based follow-up messaging for Sri Lankan practices</>}
          art={<Scene name="reminders" />}
        >
          Automated reminders guide patients to return on time when acute or chronic medicine courses conclude.
        </PageHero>

        <Section
          answer
          title="How do WhatsApp reminders work?"
          lead="WhatsApp reminders work by scheduling an automated follow-up message based on the duration of the prescribed medicine course. Suwenzo monitors prescription end dates and sends a polite message to consenting patients, inviting them to check in on their recovery or schedule their return visit without manual reception phone calls."
        >
          <Cards>
            <Card tag="Trigger" title="Prescription Duration">
              Messages calculate automatically from treatment length (e.g. 5 days, 30 days).
            </Card>
            <Card tag="Channel" title="WhatsApp Message">
              Sent through WhatsApp, where Sri Lankan patients communicate daily.
            </Card>
            <Card tag="Two-Way" title="Patient Replies">
              Patients reply directly to the clinic front desk to confirm appointments.
            </Card>
          </Cards>
        </Section>

        <Section
          wide
          title="How is patient consent captured?"
          lead="Patient privacy and compliance with communication ethics are paramount. Suwenzo captures consent seamlessly:"
        >
          <ul className="ip-points">
            <li>
              <strong>
                One-tap toggle<span className="sr-only">:</span>
              </strong>{" "}
              The doctor or front desk assistant records consent with a single tap during patient registration or consultation.
            </li>
            <li>
              <strong>
                Consent audit trail<span className="sr-only">:</span>
              </strong>{" "}
              Suwenzo logs the consent status on the patient dossier before any automated notification can be queued.
            </li>
            <li>
              <strong>
                Zero spam<span className="sr-only">:</span>
              </strong>{" "}
              If consent is not granted, no message is ever generated. Patients can opt out at any time by replying stop.
            </li>
          </ul>
        </Section>

        <Section title="What does a reminder look like?" lead="Reminders are polite, professional, and do not disclose sensitive clinical diagnoses:">
          <div className="ip-chat">
            <div>
              <div className="hx-row">
                <span>Sample reminder message</span>
                <span>Delivered via WhatsApp</span>
              </div>
              <p>
                Dear [Sample patient], hope you are recovering well. Your prescribed medicine course from [Clinic Name] concludes today. If your symptoms persist or you
                need your regular follow-up review, please reply to this message to book an appointment with Dr. [Doctor Name].
              </p>
              <small>10:30 AM &bull; Automated Follow-up</small>
            </div>
          </div>
          <p>Notice: All demo messages are labelled sample patient and customized with your clinic name.</p>
        </Section>

        <Section
          title="Why follow-up matters for clinic retention"
          lead="In outpatient care, many patients discontinue chronic therapy or forget essential review visits once initial acute discomfort eases."
        >
          <ul className="ip-points">
            <li>
              <strong>
                Care continuity<span className="sr-only">:</span>
              </strong>{" "}
              Patients managing blood pressure, cholesterol, or asthma receive timely reminders to review medication tolerance.
            </li>
            <li>
              <strong>
                Doctor-patient relationship<span className="sr-only">:</span>
              </strong>{" "}
              Proactive follow-up demonstrates that your clinic cares about long-term recovery, encouraging word-of-mouth recommendations.
            </li>
            <li>
              <strong>
                No administrative burden<span className="sr-only">:</span>
              </strong>{" "}
              Reception staff do not need to spend hours checking paper appointment books or making manual calls.
            </li>
          </ul>
        </Section>

        <Faq title="Frequently asked questions on WhatsApp reminders" items={reminderFaqs} />

        <Cta
          title="Test WhatsApp reminders in a 20-minute demo"
          href={whatsappUrl}
          links={[
            ["/features", "All Features"],
            ["/features/patient-records", "Patient Records"],
            ["/features/digital-prescriptions", "Digital Prescriptions"],
          ]}
        >
          Book an in-person or remote demo. We will show you how consent is captured in one tap and how follow-up messages are scheduled.
        </Cta>
      </Shell>
    </>
  );
}
