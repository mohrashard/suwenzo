import { getWhatsAppRedirectUrl } from "@/lib/site";
import { DEFINITION } from "@/content/site";

const WEEK = [
  { d: "Mon", v: 31 },
  { d: "Tue", v: 24 },
  { d: "Wed", v: 28 },
  { d: "Thu", v: 22 },
  { d: "Fri", v: 34 },
  { d: "Sat", v: 41 },
  { d: "Sun", v: 6 },
];

function WeekChart() {
  const w = 560;
  const h = 170;
  const max = 45;
  const step = w / (WEEK.length - 1);
  const pts = WEEK.map((p, i) => [i * step, h - (p.v / max) * h] as const);
  // Smooth curve via cardinal-ish midpoints
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const mx = (x0 + x1) / 2;
    d += ` C ${mx} ${y0}, ${mx} ${y1}, ${x1} ${y1}`;
  }
  const area = `${d} L ${w} ${h} L 0 ${h} Z`;
  const [tx, ty] = pts[3];
  const [px, py] = pts[5];

  return (
    <svg viewBox={`0 0 ${w} ${h + 26}`} className="w-full h-auto overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id="hero-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9CC5FF" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#9CC5FF" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((f) => (
        <line key={f} x1="0" x2={w} y1={h * f} y2={h * f} stroke="rgba(255,255,255,0.08)" strokeDasharray="3 5" />
      ))}
      <path d={area} fill="url(#hero-area)" />
      <path d={d} fill="none" stroke="#CFE2FF" strokeWidth="2" />
      <line x1={tx} x2={tx} y1={ty} y2={h} stroke="rgba(255,255,255,0.35)" strokeDasharray="2 4" />
      <circle cx={tx} cy={ty} r="5" fill="#fff" />
      <circle cx={px} cy={py} r="9" fill="#7DD3FC" opacity="0.3" />
      <circle cx={px} cy={py} r="5" fill="#7DD3FC" />
      {WEEK.map((p, i) => (
        <text key={p.d} x={i * step} y={h + 20} fill="rgba(255,255,255,0.45)" fontSize="11" textAnchor={i === 0 ? "start" : i === WEEK.length - 1 ? "end" : "middle"}>
          {p.d}
        </text>
      ))}
    </svg>
  );
}

export default function Hero() {
  const whatsappUrl = getWhatsAppRedirectUrl("hero", "demo");

  return (
    <section
      id="home"
      className="relative w-full overflow-hidden scroll-mt-24 bg-[linear-gradient(180deg,#071535_0%,#0B2A6B_22%,#1D4ED8_48%,#6FA8FF_72%,#DCEBFF_90%,#F4F7FB_100%)]"
    >
      {/* Halftone dot field */}
      <div className="sw-dots absolute inset-0 pointer-events-none" aria-hidden="true" />
      {/* Lime spark, top right */}
      <div
        className="absolute right-[8%] top-[46%] w-28 h-28 rounded-full pointer-events-none opacity-70 hidden md:block"
        style={{
          backgroundImage: "radial-gradient(#BAE6FD 1.4px, transparent 1.9px)",
          backgroundSize: "9px 9px",
          WebkitMaskImage: "radial-gradient(circle, #000 20%, transparent 70%)",
          maskImage: "radial-gradient(circle, #000 20%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1180px] px-4 sm:px-6 pt-[128px] md:pt-[150px] text-center flex flex-col items-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 backdrop-blur-md px-3 py-1 text-[12.5px] font-medium text-white/90">
          <span className="w-1.5 h-1.5 rounded-full bg-[#7DD3FC]" />
          Onboarding 10 founding clinics in Colombo
        </div>

        <h1 className="mt-6 text-white font-medium tracking-[-0.035em] leading-[1.02] text-[42px] sm:text-[60px] md:text-[74px] lg:text-[82px] max-w-[980px]">
          <span className="eyebrow block text-[12px] md:text-[13px] font-semibold tracking-[0.14em] uppercase text-[#9CC5FF] mb-4">
            Clinic software for Sri Lanka:
          </span>
          Prescribe once. <br className="hidden sm:inline" />
          Remember every patient.
        </h1>

        <p className="mt-6 max-w-[640px] text-[16px] sm:text-[17.5px] leading-[1.6] text-white/80">
          {DEFINITION}
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
          <a
            href={whatsappUrl}
            rel="nofollow noopener"
            className="group inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-white hover:bg-[#EAF2FF] text-[#071535] text-[15px] font-semibold shadow-[0_10px_30px_-10px_rgba(7,21,53,0.6)] transition-colors"
          >
            Book a 20-minute demo
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">&rarr;</span>
          </a>
          <a
            href="#how-it-works"
            className="inline-flex items-center justify-center h-12 px-6 rounded-xl border border-white/35 bg-white/5 hover:bg-white/10 text-white text-[15px] font-medium backdrop-blur-sm transition-colors"
          >
            See how it works
          </a>
        </div>

        <p className="mt-5 text-[13px] text-white/65 max-w-[620px]">
          For private clinics, with or without an in-house dispensary. Setup and training included. 3 months free for founding clinics.
        </p>

        {/* Dashboard card */}
        <div className="sw-tilt relative mt-14 md:mt-20 w-full max-w-[1060px] text-left">
          <div className="relative rounded-[22px] sm:rounded-[26px] mb-10 sm:mb-14 overflow-hidden border border-white/15 bg-[linear-gradient(160deg,#0B2A6B_0%,#0A2259_55%,#081B48_100%)] shadow-[0_40px_90px_-30px_rgba(7,21,53,0.75)]">
            <div className="sw-dots-soft absolute inset-0 opacity-[0.18] pointer-events-none" aria-hidden="true" />
            <div className="relative grid grid-cols-1 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)]">
              {/* Left: totals */}
              <div className="p-6 sm:p-8 lg:border-r border-white/10 flex flex-col">
                <div className="text-[11.5px] text-white/50">Patients seen this week</div>
                <div className="mt-2 text-[46px] sm:text-[56px] font-medium tracking-[-0.04em] text-white leading-none">186</div>
                <div className="mt-3 inline-flex self-start items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[11.5px] text-white/85">
                  <span className="text-[#7DD3FC]" aria-hidden="true">&#8599;</span>
                  41 returned after a WhatsApp reminder
                </div>
                <dl className="mt-8 lg:mt-auto pt-6 space-y-3 text-[13px]">
                  {[
                    ["Waiting at the dispensary", "3"],
                    ["Batches expiring within 60 days", "4"],
                    ["Prescription to dispensary", "Seconds"],
                  ].map(([k, v]) => (
                    <div key={k} className="flex items-center justify-between border-t border-white/10 pt-3">
                      <dt className="text-white/55">{k}</dt>
                      <dd className="text-white font-medium">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Right: chart */}
              <div className="p-6 sm:p-8">
                <div className="flex items-center justify-between gap-3 mb-6">
                  <div className="text-[11.5px] text-white/50">Demo clinic &middot; illustrative figures</div>
                  <div className="flex items-center gap-1 rounded-full bg-white/10 p-0.5 text-[11px]" aria-hidden="true">
                    <span className="px-2.5 py-0.5 text-white/55">Day</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-white text-[#071535] font-semibold">Week</span>
                    <span className="px-2.5 py-0.5 text-white/55">Month</span>
                  </div>
                </div>
                <div className="relative">
                  <WeekChart />
                  <div className="absolute left-[44%] top-[34%] hidden sm:block rounded-lg bg-white px-3 py-2 text-[11px] leading-tight text-[#071535] shadow-lg">
                    <div className="text-slate-500">Thu, evening session</div>
                    <div className="font-semibold">12 reminders sent</div>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[11.5px] text-white/60">
                  <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#CFE2FF]" />Consultations</span>
                  <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#7DD3FC]" />Busiest session</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
