import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import HomeFaqAccordion from "@/components/HomeFaqAccordion";
import Words from "@/components/home/Words";
import { getFaqPageSchema, buildGraphSchema } from "@/lib/schemas";
import { getWhatsAppRedirectUrl } from "@/lib/site";
import { getHomepageFaqs } from "@/content/site";

export default function FaqSection() {
  const faqs = getHomepageFaqs().map(({ question, answer }) => ({ question, answer }));

  return (
    <section id="faq" className="hx-sec is-tint">
      <JsonLd data={buildGraphSchema([getFaqPageSchema(faqs)])} />
      <div className="hx-faq">
        <div className="hx-faq-copy" data-reveal="">
          <h2><Words text="Clinic software FAQ for Sri Lankan doctors" from={0.45} /></h2>
          <p>Clear, honest answers about clinic hardware, stock setup, patient records and day-to-day dispensary workflow.</p>
          <div className="hx-actions">
            <Link href="/faq" className="hx-btn hx-btn-ghost">See all questions</Link>
            <a href={getWhatsAppRedirectUrl("faq-section", "question")} rel="nofollow noopener" className="hx-link">Ask us on WhatsApp</a>
          </div>
        </div>
        <HomeFaqAccordion items={faqs} />
      </div>
    </section>
  );
}
