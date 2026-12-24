import { getWhatsAppRedirectUrl } from "@/lib/site";
import { DEFINITION } from "@/content/site";
import Button from "@/components/home/Button";
import Words from "@/components/home/Words";
import Dashboard from "@/components/home/Dashboard";

// Dosage shorthand a doctor writes all evening, floating around the headline
const NOTES = [
  { t: "500 mg", x: 9, y: 190, r: -4, d: 0 },
  { t: "1+1+1", x: 5, y: 350, r: 5, d: 1.2 },
  { t: "Rx", x: 12, y: 500, r: -12, d: 0.5, box: true },
  { t: "TDS", x: 86, y: 180, r: 8, d: 0.9, box: true },
  { t: "120/80", x: 90, y: 340, r: -3, d: 0.2 },
  { t: "x 5 days", x: 83, y: 490, r: 4, d: 1.6 },
];

const POINTS = ["Patient records", "Digital prescriptions", "Live stock", "WhatsApp reminders"];

export default function Hero() {
  return (
    <section id="home" className="hx-hero">
      <div className="hx-hero-bg" aria-hidden="true">
        <div className="hx-grid" />
        <i /><i /><i /><i />
      </div>
      <div className="hx-notes" aria-hidden="true">
        {NOTES.map((n) => (
          <span key={n.t} className={n.box ? "is-box" : undefined} style={{ left: `${n.x}%`, top: n.y, rotate: `${n.r}deg`, animationDelay: `${-n.d * 3}s` }}>
            {n.t}
          </span>
        ))}
      </div>

      <div className="hx-hero-body">
        <h1>
          <span className="hx-hero-kicker eyebrow">Clinic software for Sri Lanka:</span>{" "}
          <span className="hx-hero-line"><Words text="Prescribe once." from={0.6} /></span>{" "}
          <span className="hx-hero-line"><Words text="Remember every patient." from={0.15} /></span>
        </h1>
        <p className="hx-hero-sub">{DEFINITION}</p>
        <div className="hx-actions">
          <Button href={getWhatsAppRedirectUrl("hero", "demo")}>Book a 20-minute demo</Button>
          <Button href="#how-it-works" ghost>See how it works</Button>
        </div>
        <ul className="hx-points">
          {POINTS.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>
      <Dashboard />
    </section>
  );
}
