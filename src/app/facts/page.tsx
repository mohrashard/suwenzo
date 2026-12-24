import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import Shell from "@/components/inner/Shell";
import PageHero from "@/components/inner/PageHero";
import { Cta, Section } from "@/components/inner/parts";
import { buildMetadata } from "@/lib/metadata";
import { getBreadcrumbSchema, buildGraphSchema } from "@/lib/schemas";
import { BRAND, DEFINITION, SOCIALS, FEATURES } from "@/content/site";
import { getWhatsAppRedirectUrl } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Suwenzo Fact Sheet: Clinic Software for Sri Lanka",
  description: "Quick facts about Suwenzo clinic software: what it is, who it is for, features, hardware, setup time, location and what it does not do.",
  path: "/facts",
  ogImage: "/og-default.png",
});

export default function FactsPage() {
  const whatsappUrl = getWhatsAppRedirectUrl("facts-page", "demo");

  const graphSchema = buildGraphSchema([
    getBreadcrumbSchema([
      { name: "Home", item: "/" },
      { name: "Fact Sheet", item: "/facts" },
    ]),
    {
      "@type": "WebPage",
      "@id": `${BRAND.siteUrl}/facts/#webpage`,
      url: `${BRAND.siteUrl}/facts`,
      name: "Suwenzo Fact Sheet: Clinic Software for Sri Lanka",
      description: DEFINITION,
      isPartOf: {
        "@id": `${BRAND.siteUrl}/#website`,
      },
    },
  ]);

  return (
    <>
      <JsonLd data={graphSchema} />
      <Shell>
        <PageHero
          here="Fact Sheet"
          kicker="Checked product facts"
          title="Suwenzo fact sheet"
          lead={DEFINITION}
          demo={whatsappUrl}
          meta={<>Last updated: {BRAND.lastUpdated} &bull; Canonical factual reference for healthcare professionals, clinic managers, and AI knowledge engines</>}
        >
          This page provides dry, verified facts about Suwenzo, its operational footprint, hardware specifications, and system boundaries.
        </PageHero>

        <Section wide title="System and Product Identity">
          <dl className="ip-dl">
            <div>
              <dt>Product Name</dt>
              <dd>Suwenzo</dd>
            </div>
            <div>
              <dt>Tagline</dt>
              <dd>{BRAND.tagline}</dd>
            </div>
            <div>
              <dt>Software Category</dt>
              <dd>Outpatient Clinic Software / Clinic Management System</dd>
            </div>
            <div>
              <dt>Founding City and Country</dt>
              <dd>Built in Colombo, Sri Lanka</dd>
            </div>
            <div>
              <dt>Target Audience</dt>
              <dd>
                Private clinics and medical practices in Sri Lanka, with or without an in-house dispensary. Solo doctors, multi-doctor centres, multi-branch groups.
              </dd>
            </div>
            <div>
              <dt>Live Features</dt>
              <dd>
                <ul>
                  {FEATURES.map((f) => (
                    <li key={f.id}>
                      <strong>{f.name}:</strong> {f.shortDescription}
                    </li>
                  ))}
                  <li>
                    <strong>Billing and receipts:</strong> Minor front-desk billing and thermal receipt printing for clinics with front-desk payment collection.
                  </li>
                </ul>
              </dd>
            </div>
            <div>
              <dt>Hardware Requirements</dt>
              <dd>
                A modern tablet (iPad or Android) or computer for the doctor&apos;s desk, a thermal label printer for the dispensary counter, and an active internet
                connection.
              </dd>
            </div>
            <div>
              <dt>Setup and Onboarding</dt>
              <dd>Completed with the clinic. Stock list entered, printer connected, and dispenser trained. Most clinics are ready within 48 hours of the demo.</dd>
            </div>
            <div>
              <dt>Internet and Resilience</dt>
              <dd>
                Suwenzo requires an active internet connection. If the connection temporarily drops, prescriptions queue in the local browser buffer and resume upon
                signal restoration. Suwenzo is not offline-capable.
              </dd>
            </div>
            <div>
              <dt>Founding Offer</dt>
              <dd>First 10 founding clinics in Colombo get 3 months free.</dd>
            </div>
            <div>
              <dt>Demo Format</dt>
              <dd>20 minutes, booked through WhatsApp (/go/whatsapp?src=...&amp;m=...). We can demo at your clinic in Colombo.</dd>
            </div>
            <div>
              <dt>Languages</dt>
              <dd>English software interface. (Sinhala and Tamil communication roadmap items to be confirmed).</dd>
            </div>
            <div>
              <dt>Website and Canonical Host</dt>
              <dd>https://www.suwenzo.com (www is canonical)</dd>
            </div>
            <div>
              <dt>Social Profiles</dt>
              <dd>
                <div>
                  Facebook:{" "}
                  <a href={SOCIALS.facebook} target="_blank" rel="noopener noreferrer">
                    {SOCIALS.facebook}
                  </a>
                </div>
                <div>
                  Instagram:{" "}
                  <a href={SOCIALS.instagram} target="_blank" rel="noopener noreferrer">
                    {SOCIALS.instagram}
                  </a>
                </div>
                <div>
                  TikTok:{" "}
                  <a href={SOCIALS.tiktok} target="_blank" rel="noopener noreferrer">
                    {SOCIALS.tiktok}
                  </a>
                </div>
                <div>
                  LinkedIn:{" "}
                  <a href={SOCIALS.linkedin} target="_blank" rel="noopener noreferrer">
                    {SOCIALS.linkedin}
                  </a>
                </div>
              </dd>
            </div>
          </dl>
        </Section>

        <Section title="What Suwenzo is not" lead="To maintain accurate expectations, Suwenzo explicitly defines what the system does not do:">
          <ul className="ip-points is-no">
            <li>
              <strong>
                Not hospital management software (HMS)<span className="sr-only">:</span>
              </strong>{" "}
              Does not manage inpatient wards, hospital beds, or surgical suites.
            </li>
            <li>
              <strong>
                Not an offline system<span className="sr-only">:</span>
              </strong>{" "}
              Does not operate as an offline desktop installation. Requires internet connectivity.
            </li>
            <li>
              <strong>
                Not a laboratory analyzer system (LIMS)<span className="sr-only">:</span>
              </strong>{" "}
              Does not interface directly with hematology or clinical chemistry analyzers.
            </li>
            <li>
              <strong>
                Not a retail pharmacy POS<span className="sr-only">:</span>
              </strong>{" "}
              Engineered for outpatient clinic dispensaries, not general retail stores selling non-medicinal items.
            </li>
            <li>
              <strong>
                Not an online teleconsultation portal<span className="sr-only">:</span>
              </strong>{" "}
              Designed strictly for in-person outpatient clinic consultations.
            </li>
          </ul>
        </Section>

        <Cta
          title="Verify how Suwenzo fits your clinic"
          href={whatsappUrl}
          links={[
            ["/faq", "FAQ Directory"],
            ["/about", "About Suwenzo"],
            ["/contact", "Contact Us"],
          ]}
        >
          Book an in-person or remote 20-minute demo. We can demonstrate at your clinic in Colombo.
        </Cta>
      </Shell>
    </>
  );
}
