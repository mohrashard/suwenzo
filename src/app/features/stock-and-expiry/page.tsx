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
  title: "Clinic Stock and Expiry Tracking Software | Suwenzo",
  description: "See shelf stock before you prescribe and get 60-day expiry warnings. Medicine stock tracking built for clinics with an in-house dispensary.",
  path: "/features/stock-and-expiry",
  ogImage: "/og-features.png",
});

export default function StockAndExpiryPage() {
  const whatsappUrl = getWhatsAppRedirectUrl("feature-stock-and-expiry", "demo");
  const stockFaqs = getFaqsByGroup("Stock and expiry").slice(0, 4);

  const graphSchema = buildGraphSchema([
    getBreadcrumbSchema([
      { name: "Home", item: "/" },
      { name: "Features", item: "/features" },
      { name: "Stock and Expiry", item: "/features/stock-and-expiry" },
    ]),
    getFaqPageSchema(stockFaqs.map((f) => ({ question: f.question, answer: f.answer }))),
  ]);

  return (
    <>
      <JsonLd data={graphSchema} />
      <Shell>
        <PageHero
          crumbs={[["/features", "Features"]]}
          here="Stock and Expiry"
          kicker="Dispensary Inventory"
          title="Medicine stock and expiry tracking for clinics"
          lead={DEFINITION}
          demo={whatsappUrl}
          meta={<>Last updated: {BRAND.lastUpdated} &bull; Dispensary inventory management for Sri Lankan medical clinics</>}
          art={<Scene name="stock" />}
        >
          Real-time shelf inventory prevents prescribing out-of-stock drugs and eliminates expired medicine waste.
        </PageHero>

        <Section
          answer
          title="How does live stock tracking work?"
          lead="Live stock tracking works by maintaining real-time quantity balances between the doctor's prescribing screen and the dispensary shelf. Suwenzo displays exact pill counts beside each medicine while prescribing. When the dispensary fulfills the order, stock levels deduct automatically, eliminating manual paper register tallies and stock discrepancies."
        >
          <Cards>
            <Card tag="Prescribing View" title="Pill Counts on Screen">
              Doctors see current physical shelf stock before confirming each item.
            </Card>
            <Card tag="Fulfillment" title="Instant Deduction">
              Dispensary confirmations immediately deduct batch quantities.
            </Card>
            <Card tag="Audit" title="Zero Manual Registers">
              No evening notebook reconciliations or lost prescription counterfoils.
            </Card>
          </Cards>
        </Section>

        <Section
          wide
          title="How do 60-day expiry warnings work?"
          lead="Expired medicine is a direct financial loss for clinics and a patient safety risk. Suwenzo continuously audits batch dates:"
        >
          <ul className="ip-points">
            <li>
              <strong>
                60-day alert window<span className="sr-only">:</span>
              </strong>{" "}
              Batches reaching expiry within 60 days are highlighted on the dispensary dashboard.
            </li>
            <li>
              <strong>
                Color-coded urgency<span className="sr-only">:</span>
              </strong>{" "}
              Yellow badges indicate batches expiring within 60 days; red flags indicate critical near-expiry.
            </li>
            <li>
              <strong>
                First-expiry rotation<span className="sr-only">:</span>
              </strong>{" "}
              The system automatically suggests dispensing older batches first (FEFO method).
            </li>
            <li>
              <strong>
                Supplier returns<span className="sr-only">:</span>
              </strong>{" "}
              Clinics can pull near-expiry batches early for credit returns to pharmaceutical distributors.
            </li>
          </ul>
        </Section>

        <Section
          title="Who loads the stock list? We do"
          lead="The biggest hurdle in switching clinic software is manual data entry. With Suwenzo, you never start with an empty screen:"
        >
          <div className="ip-note">
            <p>
              <strong>Our team enters your full inventory:</strong> Hand us your existing stock register, drug list, or supplier invoices. Our onboarding specialists
              enter your brands, strengths, pack sizes, and batch dates.
            </p>
            <p>Most clinics are ready within 48 hours of the demo, with their own physical shelf stock verified before opening the first digital patient consultation.</p>
          </div>
        </Section>

        <Faq title="Frequently asked questions on clinic stock tracking" items={stockFaqs} />

        <Cta
          title="See live stock tracking in a 20-minute demo"
          href={whatsappUrl}
          links={[
            ["/features", "All Features"],
            ["/features/digital-prescriptions", "Digital Prescriptions"],
            ["/features/whatsapp-reminders", "WhatsApp Reminders"],
          ]}
        >
          Book an in-person or remote demo. We will show you shelf count visibility, automatic deduction, and expiry alert reports.
        </Cta>
      </Shell>
    </>
  );
}
