import Image from "next/image";

const WEEK = [
  { d: "Mon", v: 31 },
  { d: "Tue", v: 24 },
  { d: "Wed", v: 28 },
  { d: "Thu", v: 22 },
  { d: "Fri", v: 34 },
  { d: "Sat", v: 41 },
  { d: "Sun", v: 6 },
];

const QUEUE = [
  ["Token 14", "Room 1", "Label printed"],
  ["Token 15", "Room 2", "Preparing"],
  ["Token 16", "Room 1", "Just arrived"],
];

const EXPIRY = [
  ["Omeprazole 20mg", "58 days"],
  ["Amoxicillin syrup", "41 days"],
  ["Salbutamol inhaler", "33 days"],
];

function WeekChart() {
  const w = 560;
  const h = 128;
  const step = w / (WEEK.length - 1);
  const pts = WEEK.map((p, i) => [i * step, h - (p.v / 45) * h] as const);
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const mx = (pts[i - 1][0] + pts[i][0]) / 2;
    d += ` C ${mx} ${pts[i - 1][1]}, ${mx} ${pts[i][1]}, ${pts[i][0]} ${pts[i][1]}`;
  }
  return (
    <svg viewBox={`-6 -6 ${w + 12} ${h + 34}`}>
      <defs>
        <linearGradient id="hx-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((f) => (
        <line key={f} x1="0" x2={w} y1={h * f} y2={h * f} stroke="#E3ECF9" />
      ))}
      <path d={`${d} L ${w} ${h} L 0 ${h} Z`} fill="url(#hx-area)" />
      <path d={d} fill="none" stroke="#2563EB" strokeWidth="2.5" />
      <circle cx={pts[5][0]} cy={pts[5][1]} r="5" fill="#fff" stroke="#2563EB" strokeWidth="2.5" />
      {WEEK.map((p, i) => (
        <text key={p.d} x={i * step} y={h + 24} fill="#52627D" fontSize="13" textAnchor={i === 0 ? "start" : i === 6 ? "end" : "middle"}>
          {p.d}
        </text>
      ))}
    </svg>
  );
}

/** Product preview. It lies back a little and straightens as you scroll (CSS only). */
export default function Dashboard() {
  return (
    <div className="hx-dash-stage">
      <div className="hx-dash" role="img" aria-label="Example Suwenzo dashboard with weekly consultations, dispensary queue and expiry warnings, using illustrative figures">
        <div className="hx-dash-bar">
          <Image src="/icon-192.png" alt="" width={28} height={28} loading="eager" />
          <b>Dashboard</b><span>Patients</span><span>Dispensary</span><span>Stock</span>
          <small>Demo clinic, illustrative figures</small>
        </div>
        <div className="hx-dash-grid">
          <div className="hx-tile is-chart">
            <div className="hx-row"><span>Patients seen this week</span><em>Week</em></div>
            <strong>186</strong>
            <WeekChart />
          </div>
          <div className="hx-tile is-blue">
            <span>Returned after a WhatsApp reminder</span>
            <strong>41</strong>
            <small>12 reminders sent this evening</small>
          </div>
          <div className="hx-tile is-queue">
            <span>Dispensary queue</span>
            <ul>
              {QUEUE.map(([a, b, c]) => (
                <li key={a}><b>{a}</b><span>{b}</span><em>{c}</em></li>
              ))}
            </ul>
          </div>
          <div className="hx-tile is-expiry">
            <span>Expiring within 60 days</span>
            <ul>
              {EXPIRY.map(([a, b]) => (
                <li key={a}><b>{a}</b><em className="is-warn">{b}</em></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
