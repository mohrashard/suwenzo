import Link from "next/link";
import SectionTag from "@/components/home/SectionTag";

const STOCK = [
  { h: 46, low: false },
  { h: 70, low: false },
  { h: 58, low: false },
  { h: 88, low: false },
  { h: 30, low: true },
  { h: 64, low: false },
  { h: 96, low: false },
];

const DAYS = [
  { d: "M", n: 5, on: true },
  { d: "T", n: 6, on: true },
  { d: "W", n: 7, on: true },
  { d: "T", n: 8, today: true },
  { d: "F", n: 9, next: true },
  { d: "S", n: 10 },
  { d: "S", n: 11 },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-[#F4F7FB] px-4 sm:px-6 pt-10 sm:pt-16 pb-20 sm:pb-28 scroll-mt-24">
      <div className="mx-auto max-w-[1180px]">
        {/* Header row */}
        <div className="grid grid-cols-1 lg:grid-cols-[220px_minmax(0,1fr)] gap-6 lg:gap-10 border-t border-slate-200 pt-10 sm:pt-14">
          <div>
            <SectionTag>How it works</SectionTag>
          </div>
          <div>
            <h2 className="text-[34px] sm:text-[46px] lg:text-[54px] font-medium tracking-[-0.035em] leading-[1.05] text-[#071535] max-w-[860px]">
              How Suwenzo works: from prescription to follow-up
            </h2>
            <div className="mt-6 max-w-[720px]">
              <h3 className="text-[15px] font-semibold text-[#071535] mb-1.5">What is Suwenzo?</h3>
              <p className="text-[15.5px] leading-[1.65] text-[#475569]">
                Suwenzo replaces paper prescriptions, handwritten labels and the drawer of phone numbers. The doctor sees the patient&apos;s history and live stock, prescribes on a tablet, and the dispensary screen receives it within seconds. A label prints, and with consent a WhatsApp reminder goes out when the course ends.
              </p>
            </div>
          </div>
        </div>

        {/* Bento */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* A: Doctor's desk, tall */}
          <article className="lg:row-span-2 rounded-[22px] bg-white border border-slate-200/80 p-6 sm:p-7 flex flex-col min-h-[380px]">
            <div className="text-[12px] font-medium text-[#1D4ED8] mb-2">01 &middot; Doctor&apos;s desk</div>
            <h3 className="text-[19px] font-semibold tracking-[-0.01em] text-[#071535]">Doctor reviews history, then prescribes</h3>
            <p className="mt-2 text-[14px] leading-[1.6] text-[#475569]">
              Open the patient&apos;s past visits and allergy flags, then choose medicines from your stock list with shelf counts beside each.
            </p>
            <div className="mt-auto pt-10">
              <div className="relative flex items-end gap-2 h-[170px]" aria-hidden="true">
                <div className="absolute left-0 right-0 bottom-[38%] border-t border-dashed border-[#1D4ED8]/50" />
                <span className="absolute right-0 bottom-[38%] -translate-y-1.5 z-10 rounded-md bg-[#071535] text-white text-[10.5px] px-2 py-0.5">
                  Reorder level
                </span>
                {STOCK.map((s, i) => (
                  <div key={i} className="flex-1 flex flex-col justify-end h-full">
                    <div
                      className={`rounded-t-md ${s.low ? "bg-[#FBBF24]" : i % 2 ? "bg-[#1D4ED8]" : "bg-[#BFD7FF]"}`}
                      style={{ height: `${s.h}%` }}
                    />
                  </div>
                ))}
              </div>
              <div className="mt-3 text-[11.5px] text-slate-500">Live shelf stock per medicine, visible while prescribing</div>
            </div>
          </article>

          {/* B: Evening sessions */}
          <article className="rounded-[22px] bg-white border border-slate-200/80 p-6 sm:p-7">
            <h3 className="text-[17px] font-semibold text-[#071535]">Built for the evening session</h3>
            <p className="mt-1 text-[13px] text-slate-500">Thirty to fifty patients, one connected flow</p>
            <div className="mt-6 grid grid-cols-7 gap-1.5 text-center" aria-hidden="true">
              {DAYS.map((x, i) => (
                <div key={i} className="flex flex-col items-center gap-2">
                  <span className="text-[10.5px] text-slate-400">{x.d}</span>
                  <span
                    className={`w-8 h-8 rounded-lg grid place-items-center text-[12px] font-medium ${
                      x.today
                        ? "bg-[#071535] text-white"
                        : x.on
                        ? "bg-[#1D4ED8] text-white"
                        : x.next
                        ? "border border-[#071535] text-[#071535]"
                        : "text-slate-300"
                    }`}
                  >
                    {x.n}
                  </span>
                </div>
              ))}
            </div>
          </article>

          {/* D: Navy dispensary card, tall on the right */}
          <article className="md:row-span-2 relative overflow-hidden rounded-[22px] bg-[linear-gradient(165deg,#0B2A6B_0%,#0A2259_60%,#071535_100%)] text-white p-6 sm:p-7 flex flex-col min-h-[380px]">
            <div className="sw-waves absolute inset-0 pointer-events-none" aria-hidden="true" />
            <div className="relative">
              <div className="text-[64px] sm:text-[80px] font-medium tracking-[-0.05em] leading-none">Rx&rarr;</div>
              <ol className="mt-8 space-y-5 border-l border-white/20 pl-5 text-[13px]">
                <li className="relative">
                  <span className="absolute -left-[25px] top-1 w-2.5 h-2.5 rounded-full bg-white" />
                  <div className="text-white/55 text-[11.5px]">18:42:05</div>
                  <div className="font-medium">Prescription confirmed on the tablet</div>
                </li>
                <li className="relative">
                  <span className="absolute -left-[25px] top-1 w-2.5 h-2.5 rounded-full bg-white" />
                  <div className="text-white/55 text-[11.5px]">18:42:08</div>
                  <div className="font-medium">On the dispensary screen</div>
                </li>
                <li className="relative">
                  <span className="absolute -left-[25px] top-1 w-2.5 h-2.5 rounded-full bg-[#7DD3FC]" />
                  <div className="text-white/55 text-[11.5px]">18:42:20</div>
                  <div className="font-medium">Packet label printed</div>
                </li>
              </ol>
            </div>
            <div className="relative mt-auto pt-10">
              <div className="text-[12px] text-[#9CC5FF] mb-1">02 &middot; Dispensary</div>
              <h3 className="text-[19px] font-semibold">Dispensary receives and prints label</h3>
              <p className="mt-2 text-[13.5px] leading-[1.6] text-white/70">
                The prescription arrives on the dispensary screen within seconds. The thermal printer produces clear dosage stickers automatically.
              </p>
            </div>
          </article>

          {/* C: 60-day number */}
          <article className="rounded-[22px] bg-white border border-slate-200/80 p-6 sm:p-7">
            <h3 className="text-[17px] font-semibold text-[#071535]">Expiry warnings</h3>
            <p className="mt-1 text-[13px] text-slate-500">Before a batch reaches the shelf limit</p>
            <div className="mt-5 flex items-baseline gap-2">
              <span className="text-[64px] sm:text-[72px] font-medium tracking-[-0.05em] leading-none text-[#071535]">60</span>
              <span className="text-[22px] text-[#071535]">days</span>
            </div>
            <p className="mt-3 text-[13px] leading-[1.6] text-[#475569]">
              Stock deducts as you prescribe, so there are no manual register tallies at closing.
            </p>
          </article>

          {/* E: wide consent card */}
          <article className="md:col-span-2 lg:col-span-3 rounded-[22px] bg-white border border-slate-200/80 p-6 sm:p-7 flex flex-col md:flex-row md:items-center gap-5 md:gap-10">
            <div className="md:flex-1">
              <div className="text-[12px] font-medium text-[#1D4ED8] mb-1.5">03 &middot; Follow-up</div>
              <h3 className="text-[17px] font-semibold text-[#071535]">Stock deducts and reminder queues</h3>
              <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#475569] max-w-[560px]">
                Inventory deducts in real time without manual tallies. With one-tap consent, a WhatsApp reminder goes out when the medicine course concludes.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-[13px]">
              <span className="rounded-lg bg-[#F4F7FB] border border-slate-200 px-3 py-2 text-[#071535]">Patient consents</span>
              <span className="text-slate-400" aria-hidden="true">+</span>
              <span className="rounded-lg bg-[#F4F7FB] border border-slate-200 px-3 py-2 text-[#071535]">Course ends</span>
              <span className="text-slate-400" aria-hidden="true">=</span>
              <span className="rounded-lg bg-[#071535] px-3 py-2 font-medium text-white">WhatsApp reminder</span>
            </div>
          </article>
        </div>

        <div className="mt-8">
          <Link
            href="/how-it-works"
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[#071535] hover:text-[#1D4ED8] transition-colors"
          >
            See the full walkthrough <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
