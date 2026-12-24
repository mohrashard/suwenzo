import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Shell from "@/components/inner/Shell";
import PageHero from "@/components/inner/PageHero";
import { Article } from "@/components/inner/parts";
import { buildMetadata } from "@/lib/metadata";
import { getBreadcrumbSchema } from "@/lib/schemas";
import { getWhatsAppRedirectUrl } from "@/lib/site";
import { BRAND, DEFINITION } from "@/content/site";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Service | Suwenzo Clinic Software",
  description: "Plain and truthful terms of service governing software access, hardware requirements, and practice subscriptions for Suwenzo in Sri Lanka.",
  path: "/terms",
});

export default function TermsPage() {
  const whatsappUrl = getWhatsAppRedirectUrl("terms", "inquiry");
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", item: "/" },
    { name: "Terms of Service", item: "/terms" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <Shell>
        <PageHero
          here="Terms of Service"
          kicker="Legal Documentation"
          title="Terms of Service"
          long
          meta={<>Last updated: {BRAND.lastUpdated} &bull; General terms for private practices and healthcare providers</>}
        />

        <Article
          toc={[
            ["service-scope-and-intended-use", "1. Service Scope and Intended Use"],
            ["clinical-responsibility", "2. Clinical Responsibility"],
            ["hardware-and-network-requirements", "3. Hardware and Network Requirements"],
            ["founding-clinic-offer-and-subscriptions", "4. Founding Clinic Offer and Subscriptions"],
            ["data-controller-contact-and-inquiries", "5. Data Controller Contact and Inquiries"],
          ]}
          intro={
            <>
              <p>About Suwenzo Services</p>
              <p>{DEFINITION}</p>
            </>
          }
        >
          <section id="service-scope-and-intended-use">
            <h2>1. Service Scope and Intended Use</h2>
            <p>
              Suwenzo is licensed solely for professional administrative and clinical management use by registered medical doctors and healthcare staff in outpatient
              private practices within Sri Lanka. Suwenzo is not designed for hospital inpatient management or life-critical emergency room tracking.
            </p>
          </section>
          <section id="clinical-responsibility">
            <h2>2. Clinical Responsibility</h2>
            <p>
              Suwenzo provides digital organization, prescription recording, and inventory visibility. The practicing physician retains sole legal and professional
              responsibility for all clinical decisions, diagnoses, drug selections, and dosage recommendations. Suwenzo does not substitute for qualified medical
              judgment.
            </p>
          </section>
          <section id="hardware-and-network-requirements">
            <h2>3. Hardware and Network Requirements</h2>
            <p>
              The subscribing clinic is responsible for providing functional hardware (tablets, computers, and compatible thermal label printers) and maintaining an
              active internet connection. If the connection temporarily drops, prescriptions queue locally in the browser buffer and resume upon signal restoration.
              Suwenzo is not an offline software system.
            </p>
          </section>
          <section id="founding-clinic-offer-and-subscriptions">
            <h2>4. Founding Clinic Offer and Subscriptions</h2>
            <p>
              The first 10 founding clinics in Colombo receive 3 months of access free of software licensing charges. Setup, drug list loading, and printer pairing are
              included. Ongoing subscription terms and pricing are provided during the demonstration. Subscriptions may be cancelled by the clinic with 30 days written
              notice.
            </p>
          </section>
          <section id="data-controller-contact-and-inquiries">
            <h2>5. Data Controller Contact and Inquiries</h2>
            <p>For terms inquiries, onboarding agreements, practice subscription questions, or data governance queries, clinics may reach our Data Controller contact:</p>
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
