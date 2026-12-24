import Button from "@/components/home/Button";
import Words from "@/components/home/Words";
import { getWhatsAppRedirectUrl } from "@/lib/site";

const STEPS = [
  { when: "20 minutes", title: "A short demo", body: "We watch a prescription reach the dispensary screen, then the label print. We can demo at your clinic." },
  { when: "After the demo", title: "Your medicine list and stock", body: "We load your medicines and opening stock, and set up doctor and dispensary logins." },
  { when: "Before go-live", title: "Training for your staff", body: "Setup and training are included, for the doctor and the dispensary staff, before your first live session." },
  { when: "Within 48 hours", title: "Your first digital patient", body: "Most clinics are ready within 48 hours of the demo. Works in any browser, nothing to install." },
];

/** Four steps on one line, then the founding offer */
export default function Onboarding() {
  return (
    <section className="hx-sec">
      <div className="hx-head" data-reveal="">
        <h2><Words text="From a 20-minute demo to your first digital patient" from={0.45} /></h2>
      </div>
      <ol className="hx-line" data-reveal="">
        {STEPS.map((s, i) => (
          <li key={s.title} style={{ "--i": i } as React.CSSProperties}>
            <small>{s.when}</small>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
          </li>
        ))}
      </ol>
      <div className="hx-offer">
        <p className="hx-offer-big">3 months free</p>
        <div>
          <h3>We are onboarding 10 founding clinics in Colombo</h3>
          <p>For founding clinics, with setup, training and direct engineering support included.</p>
          <div className="hx-actions">
            <Button href={getWhatsAppRedirectUrl("home-founding", "demo")}>Claim a founding place</Button>
            <Button href="/facts" ghost>Read the facts</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
