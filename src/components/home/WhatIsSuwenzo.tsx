import Words from "@/components/home/Words";

const FACTS = [
  { n: 48, unit: "h", label: "Most clinics are ready within 48 hours of the demo" },
  { n: 60, unit: "days", label: "Warning before a medicine batch expires" },
  { n: 20, unit: "min", label: "Demo, at your clinic in Colombo if you prefer" },
  { n: 3, unit: "months", label: "Free for the first 10 founding clinics in Colombo" },
];

/** The definition, beside four facts whose edges light up under the pointer */
export default function WhatIsSuwenzo() {
  return (
    <section className="hx-sec hx-what">
      <div className="hx-what-copy" data-reveal="">
        <h2><Words text="What is Suwenzo?" from={0.5} /></h2>
        <p>
          Suwenzo replaces paper prescriptions, handwritten labels and the drawer of phone numbers. The doctor sees the patient&apos;s history and live stock, prescribes on a tablet, and the dispensary screen receives it within seconds.
        </p>
        <p className="is-strong">
          A label prints, and with consent a WhatsApp reminder goes out when the course ends.
        </p>
      </div>
      <ul className="hx-facts" data-glow="" data-reveal="">
        {FACTS.map((f) => (
          <li key={f.label} className="hx-edge" data-glow-item="">
            <strong>
              <span data-count={f.n}>{f.n}</span>
              <em>{f.unit}</em>
            </strong>
            <span>{f.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
