import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Shell from "@/components/inner/Shell";
import PageHero from "@/components/inner/PageHero";
import { Article } from "@/components/inner/parts";
import { buildMetadata } from "@/lib/metadata";
import { getBreadcrumbSchema } from "@/lib/schemas";
import { getWhatsAppRedirectUrl } from "@/lib/site";
import { GA_ID } from "@/lib/analytics";
import { BRAND, DEFINITION } from "@/content/site";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy | Suwenzo Clinic Software",
  description: "Plain and truthful privacy policy for Suwenzo clinic software in Sri Lanka, explaining outpatient data handling and explicit WhatsApp reminder consent.",
  path: "/privacy",
});

export default function PrivacyPage() {
  const whatsappUrl = getWhatsAppRedirectUrl("privacy", "inquiry");
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", item: "/" },
    { name: "Privacy Policy", item: "/privacy" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <Shell>
        <PageHero
          here="Privacy Policy"
          kicker="Legal Documentation"
          title="Privacy Policy"
          long
          meta={<>Last updated: {BRAND.lastUpdated} &bull; General privacy information for clinics and patients</>}
        />

        <Article
          toc={[
            ["information-we-collect", "1. Information We Collect"],
            ["whatsapp-reminder-consent-handling", "2. WhatsApp Reminder Consent Handling"],
            ["role-as-data-processor", "3. Role as Data Processor"],
            ["data-sharing-and-third-parties", "4. Data Sharing and Third Parties"],
            ["data-controller-contact", "5. Data Controller Contact"],
          ]}
          intro={
            <>
              <p>Summary of Our Data Philosophy</p>
              <p>{DEFINITION}</p>
            </>
          }
        >
          <section id="information-we-collect">
            <h2>1. Information We Collect</h2>
            <p>Suwenzo provides software used by licensed private healthcare practices in Sri Lanka. Information processed on behalf of subscribing clinics includes:</p>
            <ul>
              <li>Patient demographic data (name, contact phone number, age, gender) entered by the clinic front desk or doctor.</li>
              <li>Clinical encounter notes (diagnoses, vital signs, allergy warnings, and prescribed medications).</li>
              <li>Dispensary transaction logs (batch numbers, dispensed quantities, and thermal label timestamps).</li>
              <li>Clinic account credentials and administrative audit trails.</li>
            </ul>
          </section>
          <section id="whatsapp-reminder-consent-handling">
            <h2>2. WhatsApp Reminder Consent Handling</h2>
            <p>Patient communication via WhatsApp is strictly consent-based. Suwenzo enforces this protocol through our interface:</p>
            <ul>
              <li>Consent must be explicitly recorded with a single tap by the doctor or clinic assistant during consultation or check-in.</li>
              <li>Automated reminders are queued and dispatched only when an active consent record is confirmed.</li>
              <li>Patients may revoke consent or request message cessation at any time by replying directly to the WhatsApp message or notifying their clinic.</li>
              <li>Reminder messages contain only necessary care follow-up information and never reveal confidential diagnostic history in preview text.</li>
            </ul>
          </section>
          <section id="role-as-data-processor">
            <h2>3. Role as Data Processor</h2>
            <p>
              In the context of the Personal Data Protection Act (PDPA), No. 9 of 2022 of Sri Lanka, the private medical practice operates as the Data Controller
              responsible for lawful collection and consent. Suwenzo operates as a Data Processor acting solely on the written instruction and operational configuration
              of the subscribing practice.
            </p>
          </section>
          <section id="data-sharing-and-third-parties">
            <h2>4. Data Sharing and Third Parties</h2>
            <p>
              Suwenzo does not sell, rent, or monetize patient records or clinic operational data. Data is shared exclusively with technical infrastructure providers
              required to operate the service (such as telecommunications APIs for approved WhatsApp notifications) under confidentiality agreements.
            </p>
            {GA_ID && (
              <p>
                This public website uses Google Analytics to count page visits and clicks on our WhatsApp buttons. It sets cookies in your browser and sends usage data to
                Google. Advertising features are switched off. You can stop it by blocking cookies for this site.
              </p>
            )}
          </section>
          <section id="data-controller-contact">
            <h2>5. Data Controller Contact</h2>
            <p>
              For questions regarding personal data processing, patient rights requests under the Personal Data Protection Act (PDPA), No. 9 of 2022, or outpatient record
              deletion, clinics may reach our Data Controller contact:
            </p>
            <ul>
              <li>
                Direct messaging:{" "}
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  Contact via WhatsApp
                </a>
              </li>
              <li>
                Web contact form: <Link href="/contact">Submit an inquiry via our contact form</Link>
              </li>
              <li>Email: info@suwenzo.com</li>
            </ul>
          </section>
        </Article>
      </Shell>
    </>
  );
}
