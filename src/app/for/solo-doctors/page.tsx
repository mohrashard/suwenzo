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
  title: "Software for Solo Doctors in Sri Lanka | Suwenzo",
  description: "Run a solo practice with patient history, digital prescriptions and WhatsApp follow-ups, without paper files or carbon copies.",
  path: "/for/solo-doctors",
  ogImage: "/og-for.png",
});

export default function SoloDoctorsPage() {
  const whatsappUrl = getWhatsAppRedirectUrl("for-solo-doctors", "demo");
  const soloFaqs = getFaqsByGroup("Practice types").filter((f) => f.id === "solo-doctor-fit" || f.id === "change-practise-style" || f.id === "switch-from-paper");

  const graphSchema = buildGraphSchema([
    getBreadcrumbSchema([
      { name: "Home", item: "/" },
      { name: "Who It's For", item: "/for" },
      { name: "Solo Doctors", item: "/for/solo-doctors" },
    ]),
    getFaqPageSchema(soloFaqs.map((f) => ({ question: f.question, answer: f.answer }))),
  ]);

  return (
    <>
      <JsonLd data={graphSchema} />
      <Shell>
        <PageHero
          crumbs={[["/for", "Who It's For"]]}
          here="Solo Doctors"
          kicker="Solo General Practice"
          title="Clinic software for solo doctors in Sri Lanka"
          lead={DEFINITION}
          demo={whatsappUrl}
          meta={<>Last updated: {BRAND.lastUpdated} &bull; Clinical workflow for independent medical practitioners</>}
          art={<Scene name="solo" />}
        >
          Designed for solo general practitioners managing evening surgeries without administrative staff or physical paper file cabinets.
        </PageHero>

        <Section
          answer
          title="Is Suwenzo right for a solo practice?"
          lead="Suwenzo is right for a solo practice if you want fast tablet prescribing, instant patient visit history by phone number, and automated WhatsApp follow-ups without managing paper files. It is not designed for hospital inpatient wards, surgical theatres, or large multi-department laboratory operations."
        >
          <h3>Who it fits:</h3>
          <ul className="ip-points">
            <li>Solo GPs running evening surgeries (30-50 patients in 3 hours)</li>
            <li>Practices with or without an attached dispensary counter</li>
            <li>Doctors wanting continuous patient records without paper clutter</li>
          </ul>
          <h3>Who it does not fit:</h3>
          <ul className="ip-points is-no">
            <li>Multi-floor hospitals with inpatient ward management</li>
            <li>Clinics requiring offline mode without internet</li>
            <li>Retail pharmacies selling front-of-house consumer goods</li>
          </ul>
        </Section>

        <Section
          wide
          title="A solo doctor's session with Suwenzo"
          lead="During a busy 3-hour evening session, every second saved on administration is time returned to patient examination:"
        >
          <Cards>
            <Card title="Lookup in 5 seconds">Search the patient by mobile number. Past visit notes, allergies, and previous medications appear immediately.</Card>
            <Card title="Prescribe with shelf stock on screen">
              Choose medicines with shelf quantities visible. If you run your own dispensary, the label printer prints packet stickers automatically.
            </Card>
            <Card title="Automated follow-up">With one-tap consent, WhatsApp reminders are scheduled automatically when the prescribed course ends.</Card>
          </Cards>
        </Section>

        <Section title="What a solo doctor needs to start">
          <ul className="ip-points">
            <li>
              <strong>
                A tablet or computer<span className="sr-only">:</span>
              </strong>{" "}
              Prescribe from an iPad, an Android tablet, or your existing laptop.
            </li>
            <li>
              <strong>
                An internet connection<span className="sr-only">:</span>
              </strong>{" "}
              Use a clinic 4G Wi-Fi router or phone mobile hotspot.
            </li>
            <li>
              <strong>
                Optional thermal label printer<span className="sr-only">:</span>
              </strong>{" "}
              If you dispense medicines, we provide the list of compatible label printers.
            </li>
          </ul>
          <div className="ip-note">
            <strong>We set it up for you:</strong> Most solo clinics are ready within 48 hours of the demo. We load your medicine list and configure printer settings
            before your first session.
          </div>
        </Section>

        <Faq title="Frequently asked questions for solo doctors" items={soloFaqs} />

        <Cta
          title="See how Suwenzo runs in a solo practice"
          href={whatsappUrl}
          links={[
            ["/for", "All Practice Types"],
            ["/for/clinics-with-dispensary", "With Dispensary"],
            ["/for/consulting-only-practices", "Consulting Only"],
          ]}
        >
          Book an in-person or remote 20-minute demo. The first 10 founding clinics in Colombo receive 3 months free with setup and training included.
        </Cta>
      </Shell>
    </>
  );
}
