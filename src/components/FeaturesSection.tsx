import Link from "next/link";
import SectionTag from "@/components/home/SectionTag";
import { FEATURES } from "@/content/site";

const DETAILS: Record<string, { stat: string; statLabel: string; rows: [string, string][] }> = {
  "patient-records": {
    stat: "0",
    statLabel: "visits that start from zero",
    rows: [
      ["Shows", "Visits, diagnoses, allergies"],
      ["Find by", "Name, phone or NIC"],
    ],
  },
  "digital-prescriptions": {
    stat: "Secs",
    statLabel: "from tablet to dispensary",
    rows: [
      ["Written on", "Tablet"],
      ["Label", "Printed automatically"],
    ],
  },
  "stock-and-expiry": {
    stat: "60",
    statLabel: "day expiry warning",
    rows: [
      ["Stock", "Deducts as you prescribe"],
      ["Visible", "Beside each medicine"],
    ],
  },
  "whatsapp-reminders": {
    stat: "1 tap",
    statLabel: "to record consent",
    rows: [
      ["Sent", "When the course ends"],
      ["Channel", "WhatsApp"],
    ],
  },
};

export default function FeaturesSection() {
  return (
    <section id="features" className="bg-white px-4 sm:px-6 py-20 sm:py-28 scroll-mt-24">
      <div className="mx-auto max-w-[1180px]">
        <div className="text-center max-w-[820px] mx-auto">
          <SectionTag>Features</SectionTag>
          <h2 className="mt-5 text-[32px] sm:text-[44px] lg:text-[50px] font-medium tracking-[-0.035em] leading-[1.06] text-[#071535]">
            Clinic software features: records, prescriptions, stock and reminders
          </h2>
          <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.6] text-[#475569] max-w-[600px] mx-auto">
            Start with the connected core. Every consultation, prescription and packet in one system.
          </p>
        </div>

        <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FEATURES.map((f, i) => {
            const det = DETAILS[f.id];
            return (
              <article key={f.id} className="group rounded-[22px] bg-[#F4F7FB] border border-slate-200/70 p-2 flex flex-col">
                {/* Gradient visual block */}
                <div className="relative h-[150px] rounded-[16px] overflow-hidden bg-[linear-gradient(160deg,#0B2A6B_0%,#1D4ED8_55%,#6FA8FF_100%)] p-4 flex flex-col justify-end">
                  <div className="sw-dots-soft absolute inset-0 opacity-60" aria-hidden="true" />
                  <span className="absolute top-3.5 left-4 text-[11.5px] text-white/70">0{i + 1}</span>
                  <div className="relative text-white">
                    <div className="text-[40px] font-medium tracking-[-0.04em] leading-none">{det?.stat}</div>
                    <div className="mt-1.5 text-[12px] text-white/75">{det?.statLabel}</div>
                  </div>
                </div>

                <div className="px-4 pt-5 pb-4 flex flex-col flex-1">
                  <h3 className="text-[16.5px] font-semibold leading-snug tracking-[-0.01em] text-[#071535]">{f.name}</h3>
                  <p className="mt-2 text-[13.5px] leading-[1.6] text-[#475569]">{f.shortDescription}</p>
                  <dl className="mt-5 text-[12.5px]">
                    {det?.rows.map(([k, v]) => (
                      <div key={k} className="flex items-center justify-between gap-3 border-t border-slate-200 py-2.5">
                        <dt className="text-slate-500">{k}</dt>
                        <dd className="text-[#071535] font-medium text-right">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <Link
                    href={f.path}
                    className="mt-auto pt-3 inline-flex items-center gap-1 text-[13px] font-medium text-[#1D4ED8] hover:underline"
                  >
                    Learn more<span className="sr-only"> about {f.name.toLowerCase()}</span> <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-[18px] border border-slate-200 px-5 py-4">
          <p className="text-[13.5px] text-[#475569]">
            <strong className="font-semibold text-[#071535]">Billing and receipts:</strong> For practices that need front-desk payment collection, Suwenzo includes simple billing calculations and printed thermal receipts.
          </p>
          <Link
            href="/features"
            className="shrink-0 inline-flex items-center justify-center h-10 px-4 rounded-xl bg-[#071535] hover:bg-[#0B2A6B] text-white text-[13.5px] font-medium transition-colors"
          >
            Compare all features
          </Link>
        </div>
      </div>
    </section>
  );
}
