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
  title: "Multi-Doctor Clinic Software in Sri Lanka | Suwenzo",
  description: "For shared centres and clinic groups: separate doctor logins, a shared dispensary queue, a central patient database and multi-branch setup.",
  path: "/for/multi-doctor-practices",
  ogImage: "/og-for.png",
});

export default function MultiDoctorPracticesPage() {
  const whatsappUrl = getWhatsAppRedirectUrl("multi-branch", "multi-branch");
  const multiFaqs = getFaqsByGroup("Practice types").filter((f) => f.id === "multi-doctor-setup" || f.id === "doctor-notes-sharing" || f.id === "change-practise-style");

  const graphSchema = buildGraphSchema([
    getBreadcrumbSchema([
      { name: "Home", item: "/" },
      { name: "Who It's For", item: "/for" },
      { name: "Multi-Doctor Centres", item: "/for/multi-doctor-practices" },
    ]),
    getFaqPageSchema(multiFaqs.map((f) => ({ question: f.question, answer: f.answer }))),
  ]);

  return (
    <>
      <JsonLd data={graphSchema} />
      <Shell>
        <PageHero
          crumbs={[["/for", "Who It's For"]]}
          here="Multi-Doctor &amp; Branches"
          kicker="Medical Centres and Groups"
          title="Multi-doctor and multi-branch clinic software"
          lead={DEFINITION}
          demo={whatsappUrl}
          meta={<>Last updated: {BRAND.lastUpdated} &bull; Practice coordination for group clinics and medical centres</>}
          art={<Scene name="multi" />}
        >
          Provides separate doctor credentials, a shared front desk and dispensary queue, and multi-branch group configuration across Sri Lanka.
        </PageHero>

        <Section
          answer
          title="How does Suwenzo work for several doctors?"
          lead="Suwenzo works for several doctors by providing independent logins with private clinical observation notes, while routing all orders into a shared dispensary queue. Doctors review unified patient histories recorded across previous shifts, and dispensary staff fulfill prescriptions with clear attribution to the issuing physician."
        >
          <Cards>
            <Card tag="Logins" title="Separate Doctor Logins">
              Each physician accesses their personal desk and consultation queue.
            </Card>
            <Card tag="Dispensary" title="Unified Queue">
              Prescriptions from all rooms route to a shared pharmacy counter.
            </Card>
            <Card tag="Patient History" title="Central Database">
              Patients registered once are accessible across all consulting rooms.
            </Card>
          </Cards>
        </Section>

        <Section
          wide
          title="Several branches: how we configure it"
          lead="For healthcare networks and clinic groups operating across multiple suburban or regional branches:"
        >
          <ul className="ip-points">
            <li>
              <strong>
                Configured per group<span className="sr-only">:</span>
              </strong>{" "}
              We set up branch-specific stock lists, separate dispensary counters, and group-wide patient identity mapping.
            </li>
            <li>
              <strong>
                Dedicated onboarding manager<span className="sr-only">:</span>
              </strong>{" "}
              An assigned Suwenzo onboarding specialist coordinates staff training and printer testing across all physical branches.
            </li>
            <li>
              <strong>
                Centralized reporting<span className="sr-only">:</span>
              </strong>{" "}
              Clinic directors monitor aggregate consultation volumes and inventory health across the network.
            </li>
          </ul>
        </Section>

        <Section
          title="Private notes and shared history"
          lead="Multi-doctor practices need a balance between collegial collaboration and doctor-patient confidentiality:"
        >
          <Cards>
            <Card title="Shared clinical facts">Allergies, chronic conditions, vital signs, and current prescription courses are shared to protect patient safety.</Card>
            <Card title="Private doctor notes">Physicians can mark specific consultation observations as private to their doctor profile.</Card>
          </Cards>
        </Section>

        <Faq title="Frequently asked questions on multi-doctor practices" items={multiFaqs} />

        <Cta
          title="Discuss multi-doctor or branch setup"
          href={whatsappUrl}
          button="Discuss multi-branch on WhatsApp"
          links={[
            ["/for", "All Practice Types"],
            ["/for/clinics-with-dispensary", "With Dispensary"],
            ["/for/solo-doctors", "Solo Practices"],
          ]}
        >
          Message our team directly on WhatsApp to plan separate doctor logins, shared dispensary routing, and multi-branch deployment.
        </Cta>
      </Shell>
    </>
  );
}
