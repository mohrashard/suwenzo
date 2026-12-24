"use client";

import { useEffect, useRef, useState } from "react";

type Step = { title: string; body: React.ReactNode };

const STEPS: Step[] = [
  {
    title: "Doctor reviews history, then prescribes",
    body: "Open the patient's past visits and allergy flags, then choose medicines from your stock list with shelf counts beside each.",
  },
  {
    title: "Dispensary receives and prints label",
    body: "The prescription arrives on the dispensary screen within seconds. The thermal printer produces clear dosage stickers automatically.",
  },
  {
    title: "Stock deducts and reminder queues",
    body: "Inventory deducts in real time without manual tallies. With one-tap consent, a WhatsApp reminder goes out when the medicine course concludes.",
  },
];

/** Silk folds: many thin lines whose offsets drift apart */
const SILK = Array.from({ length: 18 }, (_, i) => {
  const k = i / 17;
  const y = (v: number) => v.toFixed(1);
  return `M-20 ${y(20 + k * 70)} C 160 ${y(250 - k * 60)}, 300 ${y(200 + k * 40)}, 440 ${y(120 + k * 55)} S 700 ${y(60 + k * 190)}, 820 ${y(230 + k * 70)} S 960 ${y(330 + k * 30)}, 1040 ${y(400 - k * 10)}`;
});

export default function StepsPanel({ steps = STEPS }: { steps?: Step[] }) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [seen, setSeen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="hx-steps" data-active={active} data-running={auto && seen ? "" : undefined}>
      <div className="hx-stage" aria-hidden="true">
        <svg className="hx-silk" viewBox="0 0 1000 400" preserveAspectRatio="none" fill="none">
          {SILK.map((d, i) => (
            <path key={i} d={d} opacity={0.12 + (i / 17) * 0.4} />
          ))}
        </svg>

        <div className="hx-vis hx-vis-deck" data-on={active === 0 ? "" : undefined}>
          {["Vitals", "Allergies", "Past visits"].map((t) => (
            <div key={t} className="hx-deck-card"><span>{t}</span></div>
          ))}
          <div className="hx-deck-card is-front">
            <div className="hx-row"><b>Sample patient</b><small>Visit 6</small></div>
            <div className="hx-row"><span>Allergy</span><em className="is-warn">Penicillin</em></div>
            <div className="hx-row"><span>Cetirizine 10mg</span><em>410 on shelf</em></div>
            <div className="hx-deck-btn">Prescribe</div>
          </div>
        </div>

        <div className="hx-vis hx-vis-queue" data-on={active === 1 ? "" : undefined}>
          <div className="hx-window">
            <div className="hx-row"><b>Dispensary queue</b><small>3 waiting</small></div>
            <ol>
              <li><small>18:42:05</small>Prescription confirmed on the tablet</li>
              <li><small>18:42:08</small>On the dispensary screen</li>
              <li><small>18:42:20</small>Packet label printed</li>
            </ol>
          </div>
          <div className="hx-flip">
            <div>
              <div className="hx-face">
                <div className="hx-row"><b className="hx-rx">Rx</b><small>Sample</small></div>
                <p>Cetirizine 10mg<br />Nocte x 7d</p>
              </div>
              <div className="hx-face is-back">
                <b>Cetirizine 10mg</b>
                <p>1 tablet at night, 7 days</p>
                <div className="hx-bars" />
              </div>
            </div>
          </div>
        </div>

        <div className="hx-vis hx-vis-phone" data-on={active === 2 ? "" : undefined}>
          <div className="hx-phone">
            <div className="hx-row"><b>Your clinic</b><small>WhatsApp</small></div>
            <p>Hello, your medicine course ends today. Would you like to book a follow-up visit?</p>
            <p className="is-reply">Yes please, tomorrow evening</p>
            <div className="hx-row hx-phone-stock"><span>Cetirizine 10mg</span><em>410 to 403</em></div>
          </div>
        </div>
      </div>

      <ol className="hx-step-list">
        {steps.map((s, i) => (
          <li key={s.title} data-on={active === i ? "" : undefined}>
            <button
              type="button"
              aria-pressed={active === i}
              onClick={() => {
                setActive(i);
                setAuto(false);
              }}
            >
              <i
                onAnimationEnd={() => {
                  if (auto) setActive((active + 1) % steps.length);
                }}
              />
              Step {i + 1}
            </button>
            <div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
