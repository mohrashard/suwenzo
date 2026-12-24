import Image from "next/image";
import Button from "@/components/home/Button";
import Words from "@/components/home/Words";
import { getWhatsAppRedirectUrl } from "@/lib/site";

export default function FinalCta() {
  return (
    <section id="demo" className="hx-sec hx-final">
      <div className="hx-head" data-reveal="">
        <span className="hx-key">
          <Image src="/icon-192.png" alt="" width={48} height={48} />
        </span>
        <h2><Words text="See it in your clinic in 20 minutes" from={0.5} /></h2>
        <p>
          Book a short demo and watch a prescription reach the dispensary screen, then the label print. No commitment. The first 10 founding clinics in Colombo get 3 months free.
        </p>
        <div className="hx-actions">
          <Button href={getWhatsAppRedirectUrl("final-cta", "demo")}>Book a 20-minute demo</Button>
          <Button href={getWhatsAppRedirectUrl("final-cta-secondary", "question")} ghost>Message us on WhatsApp</Button>
        </div>
      </div>
    </section>
  );
}
