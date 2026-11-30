"use client";

import { getWhatsAppRedirectUrl } from "@/lib/site";

const STEPS = [
  {
    n: "01",
    when: "20 minutes",
    title: "A short demo",
    body: "We watch a prescription reach the dispensary screen, then the label print. We can demo at your clinic.",
  },
  {
    n: "02",
    when: "After the demo",
    title: "Your medicine list and stock",
    body: "We load your medicines and opening stock, and set up doctor and dispensary logins.",
  },
  {
    n: "03",
    when: "Before go-live",
    title: "Training for your staff",
    body: "Setup and training are included, for the doctor and the dispensary staff, before your first live session.",
  },
  {
    n: "04",
    when: "Within 48 hours",
    title: "Your first digital patient",
    body: "Most clinics are ready within 48 hours of the demo. Works in any browser, nothing to install.",
  },
];

export default function FinalCta() {
  const whatsappDemoUrl = getWhatsAppRedirectUrl("final-cta", "demo");
  const whatsappQuestionUrl = getWhatsAppRedirectUrl("final-cta-secondary", "question");

  const handleCtaClick = (buttonName: string) => {
    const w = window as unknown as { gtag?: (...args: unknown[]) => void };
    w.gtag?.("event", "demo_booking_click", {
      event_category: "Conversion",
      event_label: buttonName,
    });
  };

  return (
    <section id="demo" className="bg-white px-4 sm:px-6 pb-20 sm:pb-28 scroll-mt-24">
      <div className="mx-auto max-w-[1180px] relative overflow-hidden rounded-[28px] bg-[linear-gradient(170deg,#1D4ED8_0%,#0B2A6B_45%,#071535_100%)] text-white px-5 sm:px-10 lg:px-16 py-14 sm:py-20">
        <div className="sw-waves absolute inset-0 pointer-events-none" aria-hidden="true" />
        <div className="sw-dots-soft absolute inset-x-0 bottom-0 h-1/2 opacity-[0.12] pointer-events-none" aria-hidden="true" />

        <div className="relative text-center max-w-[760px] mx-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-2.5 py-1 text-[12px] font-medium text-white/85">
            <span className="w-1.5 h-1.5 rounded-full bg-[#7DD3FC] animate-pulse" />
            Founding clinic offer &middot; 3 months free
          </span>
          <h2 className="mt-6 text-[34px] sm:text-[48px] lg:text-[56px] font-medium tracking-[-0.035em] leading-[1.04]">
            See it in your clinic in 20 minutes
          </h2>
          <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.6] text-white/75">
            Book a short demo and watch a prescription reach the dispensary screen, then the label print. No commitment. The first 10 founding clinics in Colombo get 3 months free.
          </p>
        </div>

        {/* Timeline */}
        <ol className="relative mt-12 sm:mt-16 max-w-[860px] mx-auto">
          <div className="absolute left-[27px] md:left-1/2 top-2 bottom-2 w-px bg-white/15" aria-hidden="true" />
          {STEPS.map((s, i) => {
            const right = i % 2 === 1;
            return (
              <li key={s.n} className="relative grid grid-cols-[56px_minmax(0,1fr)] md:grid-cols-[minmax(0,1fr)_56px_minmax(0,1fr)] gap-4 md:gap-8 items-start py-4">
                <div className={`hidden md:block ${right ? "" : "md:text-right"}`}>
                  {!right ? (
                    <StepBody s={s} />
                  ) : (
                    <div className="pt-3 text-[12px] text-white/55 text-right">{s.when}</div>
                  )}
                </div>
                <span
                  className={`relative z-10 w-14 h-14 rounded-xl grid place-items-center text-[16px] font-semibold ${
                    i === STEPS.length - 1 ? "bg-white/10 border border-white/25 text-white" : "bg-white text-[#071535]"
                  }`}
                >
                  {s.n}
                </span>
                <div className="md:hidden">
                  <StepBody s={s} />
                </div>
                <div className="hidden md:block">
                  {right ? <StepBody s={s} /> : <div className="pt-3 text-[12px] text-white/55">{s.when}</div>}
                </div>
              </li>
            );
          })}
        </ol>

        <div className="relative mt-12 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
          <a
            href={whatsappDemoUrl}
            rel="nofollow noopener"
            onClick={() => handleCtaClick("Book Demo Primary")}
            className="group inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-white hover:bg-[#EAF2FF] text-[#071535] text-[15px] font-semibold transition-colors"
          >
            Book a 20-minute demo
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">&rarr;</span>
          </a>
          <a
            href={whatsappQuestionUrl}
            rel="nofollow noopener"
            onClick={() => handleCtaClick("Message WhatsApp Secondary")}
            className="inline-flex items-center justify-center h-12 px-6 rounded-xl border border-white/30 bg-white/5 hover:bg-white/10 text-white text-[15px] font-medium transition-colors"
          >
            Message us on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

function StepBody({ s }: { s: (typeof STEPS)[number] }) {
  return (
    <div className="rounded-[16px] bg-white/[0.06] border border-white/10 backdrop-blur-sm p-4 sm:p-5 text-left">
      <div className="md:hidden text-[11.5px] text-[#7DD3FC] mb-1">{s.when}</div>
      <h3 className="text-[16px] font-semibold">{s.title}</h3>
      <p className="mt-1.5 text-[13.5px] leading-[1.6] text-white/70">{s.body}</p>
    </div>
  );
}
