import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Shell from "@/components/inner/Shell";
import PageHero from "@/components/inner/PageHero";
import { Cta, Faq, Section, TableScroll } from "@/components/inner/parts";
import SpotCard from "@/components/home/SpotCard";
import { buildMetadata } from "@/lib/metadata";
import { getBreadcrumbSchema, getCollectionPageSchema, getFaqPageSchema, buildGraphSchema } from "@/lib/schemas";
import { BRAND, DEFINITION, PRACTICE_TYPES, getFaqsByGroup } from "@/content/site";
import { getWhatsAppRedirectUrl } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Software for Private Clinics in Sri Lanka | Suwenzo",
  description: "Suwenzo fits solo doctors, clinics with a dispensary, consulting-only practices and multi-doctor centres across Sri Lanka.",
  path: "/for",
  ogImage: "/og-for.png",
});

export default function ForClinicsHubPage() {
  const whatsappUrl = getWhatsAppRedirectUrl("for-hub", "demo");
  const practiceFaqs = getFaqsByGroup("Practice types").slice(0, 4);

  const graphSchema = buildGraphSchema([
    getBreadcrumbSchema([
      { name: "Home", item: "/" },
      { name: "Who It's For", item: "/for" },
    ]),
    getCollectionPageSchema({
      name: "Software for Private Clinics in Sri Lanka",
      description: "Suwenzo fits solo doctors, clinics with a dispensary, consulting-only practices and multi-doctor centres across Sri Lanka.",
      url: "/for",
    }),
    getFaqPageSchema(practiceFaqs.map((f) => ({ question: f.question, answer: f.answer }))),
  ]);

  return (
    <>
      <JsonLd data={graphSchema} />
      <Shell>
        <PageHero
          here="Who It's For"
          kicker="Who it is for"
          title="Clinic software for every kind of private practice"
          lead={DEFINITION}
          demo={whatsappUrl}
          meta={<>Last updated: {BRAND.lastUpdated} &bull; Practice fit assessment for Sri Lankan doctors</>}
        >
          Whether your practice operates an attached dispensary or generates printed slips for external retail pharmacies, Suwenzo adapts without requiring you to remodel
          your consultation flow.
        </PageHero>

        <Section
          wide
          answer
          title="Which Suwenzo setup fits my practice?"
          lead="The right Suwenzo setup depends on whether your clinic dispenses medicines in-house and how many doctors share the facility. Practices with a dispensary use live stock tracking and thermal packet stickers, while consulting-only doctors use the pre-loaded Sri Lankan drug directory to generate printed or WhatsApp prescriptions."
        >
          <TableScroll label="Suwenzo setup by practice type">
            <table>
              <thead>
                <tr>
                  <th scope="col">Practice Archetype</th>
                  <th scope="col">Dispensary</th>
                  <th scope="col">Doctors</th>
                  <th scope="col">What is Used</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">
                    <Link href="/for/solo-doctors">Solo Practices</Link>
                  </th>
                  <td>Optional (Yes/No)</td>
                  <td>1 Doctor</td>
                  <td>Patient records, rapid tablet prescribing, WhatsApp reminders</td>
                </tr>
                <tr>
                  <th scope="row">
                    <Link href="/for/clinics-with-dispensary">Clinics with Dispensary</Link>
                  </th>
                  <td>Yes (In-house)</td>
                  <td>1 to 5+ Doctors</td>
                  <td>Live shelf stock deduction, thermal packet labels, expiry warnings</td>
                </tr>
                <tr>
                  <th scope="row">
                    <Link href="/for/consulting-only-practices">Consulting-Only Practices</Link>
                  </th>
                  <td>No</td>
                  <td>1 or more</td>
                  <td>National drug list, printed/WhatsApp prescriptions, patient history</td>
                </tr>
                <tr>
                  <th scope="row">
                    <Link href="/for/multi-doctor-practices">Multi-Doctor Centres and Branches</Link>
                  </th>
                  <td>Yes (Shared queue)</td>
                  <td>Multiple &amp; branches</td>
                  <td>Individual doctor logins, central patient DB, unified dispensary queue</td>
                </tr>
              </tbody>
            </table>
          </TableScroll>
          <div className="hx-spot" data-glow="">
            {PRACTICE_TYPES.map((pt) => (
              <SpotCard key={pt.id} id={pt.id} tag={pt.badge} title={pt.name} text={pt.shortDescription} href={pt.path} link="Read practice workflow">
                <p className="ip-fits">
                  <strong>Who this fits:</strong> {pt.whoItFits}
                </p>
              </SpotCard>
            ))}
          </div>
        </Section>

        <Faq title="Frequently asked questions on practice types" items={practiceFaqs} />

        <Cta
          title="Find out how Suwenzo fits your practice"
          href={whatsappUrl}
          links={[
            ["/how-it-works", "How It Works"],
            ["/features", "All Features"],
          ]}
        >
          Book an in-person or remote 20-minute demonstration. We can test tablet prescribing and label printing directly at your clinic in Colombo.
        </Cta>
      </Shell>
    </>
  );
}
