import Link from "next/link";
import Image from "next/image";
import SectionTag from "@/components/home/SectionTag";
import { getWhatsAppRedirectUrl } from "@/lib/site";

function Panel({ title, value, children }: { title: string; value: string; children: React.ReactNode }) {
  return (
    <div className="rounded-[14px] bg-[#F4F7FB] border border-slate-200/70 p-4 h-[150px] flex flex-col" aria-hidden="true">
      <div className="flex items-center justify-between text-[11.5px]">
        <span className="text-slate-500">{title}</span>
        <span className="font-semibold text-[#071535]">{value}</span>
      </div>
      <div className="mt-auto">{children}</div>
    </div>
  );
}

const visuals = {
  dispensary: (
    <Panel title="Paracetamol 500mg" value="1,240 left">
      <div className="flex items-end gap-2 h-[72px]">
        {[100, 82, 66, 48, 30, 18].map((h, i) => (
          <div key={i} className={`flex-1 rounded-t ${i < 2 ? "bg-[#1D4ED8]" : i < 4 ? "bg-[#6FA8FF]" : "bg-[#BFD7FF]"}`} style={{ height: `${h}%` }} />
        ))}
      </div>
      <div className="mt-2 flex justify-between text-[10px] text-slate-400">
        <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>
      </div>
    </Panel>
  ),
  consulting: (
    <Panel title="Prescription slip" value="Ready">
      <div className="space-y-2 text-[11px]">
        {[
          ["Amoxicillin 500mg", "TDS x 5d"],
          ["Cetirizine 10mg", "Nocte x 7d"],
        ].map(([m, d]) => (
          <div key={m} className="flex justify-between rounded-md bg-white border border-slate-200 px-2.5 py-1.5">
            <span className="text-[#071535] font-medium">{m}</span>
            <span className="text-slate-500">{d}</span>
          </div>
        ))}
        <div className="flex gap-1.5">
          <span className="rounded-md bg-[#071535] text-white px-2 py-1">Print</span>
          <span className="rounded-md bg-[#DCFCE7] text-[#166534] px-2 py-1">WhatsApp</span>
        </div>
      </div>
    </Panel>
  ),
  solo: (
    <Panel title="Evening session" value="42 patients">
      <div className="relative">
        <div className="h-px bg-slate-300" />
        <div className="absolute left-[8%] -top-[5px] w-2.5 h-2.5 rounded-full border-2 border-[#071535] bg-white" />
        <div className="absolute left-[92%] -top-[5px] w-2.5 h-2.5 rounded-full bg-[#1D4ED8]" />
      </div>
      <div className="mt-4 grid grid-cols-2 text-[11px]">
        <div>
          <div className="font-semibold text-[#071535]">4:30 pm</div>
          <div className="text-slate-500">Doors open</div>
        </div>
        <div className="text-right">
          <div className="font-semibold text-[#071535]">9:00 pm</div>
          <div className="text-slate-500">Last patient</div>
        </div>
      </div>
    </Panel>
  ),
  multi: (
    <Panel title="Shared dispensary queue" value="3 doctors">
      <div className="space-y-1.5 text-[11px]">
        {[
          ["Dr. A", "Room 1", "bg-[#1D4ED8]"],
          ["Dr. B", "Room 2", "bg-[#6FA8FF]"],
          ["Dr. C", "Branch 2", "bg-[#071535]"],
        ].map(([n, r, c]) => (
          <div key={n} className="flex items-center gap-2">
            <span className={`w-5 h-5 rounded-full ${c}`} />
            <span className="font-medium text-[#071535]">{n}</span>
            <span className="ml-auto text-slate-500">{r}</span>
          </div>
        ))}
      </div>
    </Panel>
  ),
};

export default function WhoAndWhySection() {
  const whatsappDemoUrl = getWhatsAppRedirectUrl("who-its-for", "demo");
  const whatsappMultiBranchUrl = getWhatsAppRedirectUrl("who-its-for", "multi-branch");

  const clinicalProfiles = [
    {
      visual: visuals.dispensary,
      headline: "Clinics with an in-house dispensary",
      description:
        "For clinics that stock and dispense their own medicines. Doctor prescribes on tablet, live stock deducts instantly, and clear thermal packet labels print automatically.",
      features: ["Live shelf stock while prescribing", "Automatic thermal packet labels", "60-day expiry warning alerts"],
      link: "/for/clinics-with-dispensary",
      ctaText: "Book demo",
      ctaLink: whatsappDemoUrl,
    },
    {
      visual: visuals.consulting,
      headline: "Consulting-only practices",
      description:
        "For doctors who prescribe without keeping medicine stock. Choose from the full Sri Lankan medicine directory and give patients a clean printed or WhatsApp prescription.",
      features: ["Sri Lankan medicine directory pre-loaded", "Visit and allergy history on file", "Printed or WhatsApp prescription slip"],
      link: "/for/consulting-only-practices",
      ctaText: "Book demo",
      ctaLink: whatsappDemoUrl,
    },
    {
      visual: visuals.solo,
      headline: "Solo practices",
      description:
        "For solo general practitioners running fast evening surgeries. Single doctor login, instant patient history search, and rapid prescribing without carbon copies.",
      features: ["Fast tablet prescribing", "Patient history by phone or NIC", "WhatsApp reminders bring patients back"],
      link: "/for/solo-doctors",
      ctaText: "Book demo",
      ctaLink: whatsappDemoUrl,
    },
    {
      visual: visuals.multi,
      headline: "Multi-doctor centres and branches",
      description:
        "For shared medical centres and branch groups. Individual doctor logins keep patient notes organized while sharing the front desk and central dispensary queue.",
      features: ["Separate doctor logins and notes", "Shared front desk and dispensary queue", "Multi-branch setup with onboarding"],
      link: "/for/multi-doctor-practices",
      ctaText: "Talk to us",
      ctaLink: whatsappMultiBranchUrl,
    },
  ];

  return (
    <div id="who-and-why">
      <section id="who-its-for" className="bg-[#F4F7FB] px-4 sm:px-6 py-20 sm:py-28 scroll-mt-24">
        <div className="mx-auto max-w-[1180px]">
          <div className="grid grid-cols-1 lg:grid-cols-[220px_minmax(0,1fr)] gap-6 lg:gap-10 border-t border-slate-200 pt-10 sm:pt-14">
            <div>
              <SectionTag>Who it&apos;s for</SectionTag>
            </div>
            <div>
              <h2 className="text-[32px] sm:text-[44px] lg:text-[50px] font-medium tracking-[-0.035em] leading-[1.06] text-[#071535] max-w-[860px]">
                Software for solo doctors, dispensary clinics and multi-doctor centres
              </h2>
              <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.6] text-[#475569] max-w-[620px]">
                Suwenzo fits the outpatient workflow of your practice without forcing you to change how you practise medicine.
              </p>
            </div>
          </div>

          <div className="mt-12 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {clinicalProfiles.map((item) => (
              <article key={item.link} className="rounded-[22px] bg-white border border-slate-200/80 p-3 flex flex-col">
                {item.visual}
                <div className="px-2.5 pt-5 pb-2 flex flex-col flex-1">
                  <h3 className="text-[16.5px] font-semibold leading-snug tracking-[-0.01em] text-[#071535]">{item.headline}</h3>
                  <p className="mt-2 text-[13.5px] leading-[1.6] text-[#475569]">{item.description}</p>
                  <ul className="mt-4 mb-5 space-y-2 text-[12.5px] text-[#071535]">
                    {item.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <span className="mt-[6px] w-1.5 h-1.5 rounded-full bg-[#1D4ED8] shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-[12.5px] font-medium">
                    <Link href={item.link} className="text-[#071535] hover:text-[#1D4ED8] inline-flex items-center gap-1">
                      Read workflow <span aria-hidden="true">&rarr;</span>
                    </Link>
                    <a href={item.ctaLink} rel="nofollow noopener" className="text-[#1D4ED8] hover:underline">
                      {item.ctaText}
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Perspective card */}
          <div className="mt-6 relative overflow-hidden rounded-[24px] bg-[linear-gradient(160deg,#0B2A6B_0%,#1D4ED8_70%,#3B7BFF_100%)] text-white p-7 sm:p-10">
            <div className="sw-waves absolute inset-0 pointer-events-none" aria-hidden="true" />
            <div className="relative grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_auto] gap-8 items-end">
              <div>
                <div className="text-[12px] text-[#9CC5FF] mb-3">Our perspective</div>
                <p className="text-[18px] sm:text-[22px] leading-[1.45] tracking-[-0.01em] max-w-[760px]">
                  In private medical practices across Sri Lanka, doctors routinely see thirty to fifty patients in an evening surgery while dispensers decode rushed handwriting on paper envelopes. Paper fails because clinical notes, dispensary queues and patient follow-up operate as disconnected fragments. We built Suwenzo to give private clinics one calm, connected system that is configured with you before your first digital patient.
                </p>
                <div className="mt-6 flex items-center gap-2.5 text-[13px]">
                  <span className="w-7 h-7 rounded-full bg-white p-1 grid place-items-center">
                    <Image src="/swlogocopy.svg" alt="" width={20} height={20} className="w-full h-full object-contain" />
                  </span>
                  <span className="font-semibold">The Suwenzo team</span>
                  <span className="text-white/60">&middot; Colombo, Sri Lanka</span>
                </div>
              </div>
              <Link
                href="/about"
                className="inline-flex items-center justify-center h-11 px-5 rounded-xl bg-white text-[#071535] text-[14px] font-medium hover:bg-[#EAF2FF] transition-colors"
              >
                Read our story
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
