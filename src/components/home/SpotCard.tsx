import Link from "next/link";

type Look = { hue: string; tone: string; tag?: string; art: React.ReactNode };
const BLUE = { hue: "37 99 235", tone: "#1d4ed8" };
const SKY = { hue: "14 165 233", tone: "#0369a1" };

// Colour carries meaning here: amber only for stock warnings, green only for WhatsApp
const LOOK: Record<string, Look> = {
  "patient-records": {
    ...BLUE,
    tag: "Find by name, phone or NIC",
    art: <path d="M150 40h90l40 40v140H150ZM240 40v40h40M175 115h80M175 145h80M175 175h50" />,
  },
  "digital-prescriptions": {
    ...SKY,
    tag: "Tablet to dispensary in seconds",
    art: <path d="M160 200V60h55a38 38 0 0 1 0 76h-55M205 136l75 84M280 136l-75 84" />,
  },
  "stock-and-expiry": {
    hue: "245 158 11",
    tone: "#92400e",
    tag: "60-day expiry warning",
    art: <path d="M215 45a85 85 0 1 0 0 170 85 85 0 0 0 0-170ZM215 80v52l36 24M215 45V30M300 130h15M115 130h15M215 215v15" />,
  },
  "whatsapp-reminders": {
    hue: "37 211 102",
    tone: "#166534",
    tag: "Sent only with consent",
    art: <path d="M130 215l14-48a80 80 0 1 1 30 32ZM180 128l24 24 48-50" />,
  },
  "clinics-with-dispensary": { ...BLUE, art: <path d="M140 60h150v150H140ZM140 110h150M140 160h150M165 85v25M190 80v30M235 85v25M170 135v25M215 130v30M250 135v25M180 185v25M230 180v30" /> },
  "consulting-only-practices": { ...SKY, art: <path d="M165 40h100v180l-17-12-17 12-16-12-17 12-16-12-17 12ZM185 80h60M185 110h60M185 140h35" /> },
  "solo-doctors": { ...SKY, art: <path d="M215 50a36 36 0 1 0 0 72 36 36 0 0 0 0-72ZM145 215c0-46 30-70 70-70s70 24 70 70M190 148v26a20 20 0 0 0 40 0v-26" /> },
  "multi-doctor-practices": { ...BLUE, art: <path d="M215 50a24 24 0 1 0 0 48 24 24 0 0 0 0-48ZM150 172a24 24 0 1 0 0 48 24 24 0 0 0 0-48ZM280 172a24 24 0 1 0 0 48 24 24 0 0 0 0-48ZM215 98v42M215 140l-50 36M215 140l50 36" /> },
};

type Props = { id: string; tag?: string; title: string; text: string; href: string; link: string; children?: React.ReactNode };

/** Feature or practice card with a line drawing and a pointer-lit edge. Needs a data-glow parent. */
export default function SpotCard({ id, tag, title, text, href, link, children }: Props) {
  const look = LOOK[id];
  return (
    <article className="hx-spot-card hx-edge" data-glow-item="" style={{ "--hue": look.hue, "--tone": look.tone } as React.CSSProperties}>
      <svg className="hx-spot-art" viewBox="0 0 340 260" fill="none" aria-hidden="true">
        <path className="is-trace" d="M0 70h60l26 26h40M0 130h110M0 190h52l28-28h40M340 40h-30l-20 20M340 170h-40" />
        {look.art}
      </svg>
      <p className="hx-spot-tag">{tag ?? look.tag}</p>
      <h3>{title}</h3>
      <p>{text}</p>
      {children}
      <Link href={href} className="hx-spot-link">
        {link}<span className="sr-only"> about {title.toLowerCase()}</span>
      </Link>
    </article>
  );
}
