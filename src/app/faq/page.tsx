import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import Shell from "@/components/inner/Shell";
import PageHero from "@/components/inner/PageHero";
import FaqDirectoryClient from "@/components/FaqDirectoryClient";
import { buildMetadata } from "@/lib/metadata";
import { getBreadcrumbSchema, getFaqPageSchema, getCollectionPageSchema, buildGraphSchema } from "@/lib/schemas";
import { BRAND, DEFINITION, FAQ_ITEMS } from "@/content/site";

export const metadata: Metadata = buildMetadata({
  title: "Suwenzo FAQ: Setup, Hardware and WhatsApp Reminders",
  description: "Answers on setup time, hardware, internet, patient records, stock tracking and WhatsApp consent for Sri Lankan clinics using Suwenzo.",
  path: "/faq",
  ogImage: "/og-faq.png",
});

export default function FaqPage() {
  const graphSchema = buildGraphSchema([
    getBreadcrumbSchema([
      { name: "Home", item: "/" },
      { name: "FAQ", item: "/faq" },
    ]),
    getCollectionPageSchema({
      name: "Suwenzo FAQ",
      description: "Answers on setup time, hardware, internet, patient records, stock tracking and WhatsApp consent for Sri Lankan clinics using Suwenzo.",
      url: "/faq",
    }),
    getFaqPageSchema(FAQ_ITEMS.map((f) => ({ question: f.question, answer: f.answer }))),
  ]);

  return (
    <>
      <JsonLd data={graphSchema} />
      <Shell>
        <PageHero
          here="FAQ"
          kicker="Knowledge Base"
          title="Suwenzo FAQ"
          lead={DEFINITION}
          meta={<>Last updated: {BRAND.lastUpdated} &bull; Maintained by the Suwenzo team</>}
        >
          Verified answers on setup time, clinic hardware, internet connectivity, patient records, and WhatsApp consent for Sri Lankan clinics. Use the search bar below
          or browse by category to find specific guidance for your clinic desk and dispensary.
        </PageHero>

        <FaqDirectoryClient faqs={FAQ_ITEMS} />
      </Shell>
    </>
  );
}
