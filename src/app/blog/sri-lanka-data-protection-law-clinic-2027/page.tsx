import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import {
  getBreadcrumbSchema,
  getBlogPostingSchema,
  getFaqPageSchema,
  buildGraphSchema,
} from "@/lib/schemas";
import { BRAND } from "@/content/site";
import { getBlogPost } from "@/content/blog";
import { getWhatsAppRedirectUrl } from "@/lib/site";

const post = getBlogPost("sri-lanka-data-protection-law-clinic-2027")!;

export const metadata: Metadata = buildMetadata({
  title: "Data Protection Law for Clinics in Sri Lanka: 2027 Guide",
  description: post.description,
  path: `/blog/${post.slug}`,
  ogImage: "/og-blog.png",
  noindex: !post.published,
});

const H2 = "text-[1.4rem] sm:text-[1.65rem] font-bold text-[#0B1B3A] mb-3";
const TH = "p-3 border border-slate-200 font-bold";
const TD = "p-3 border border-slate-200 align-top";
const TD_HEAD = `${TD} font-semibold text-[#0B1B3A]`;
const LINK = "text-[#1D4ED8] font-semibold hover:underline";

const ACT = "https://www.dpa.gov.lk/acts/Data%20Protection%20Act%20SL%20-%20English%20(2).pdf";
const AMENDMENT = "https://dpa.gov.lk/acts/22-2025_E_251104_201549%20(1).pdf";
const GAZETTE = "https://www.dpa.gov.lk/Gazet/2498-16_E.pdf";
const DIRECTIVES =
  "https://www.dpa.gov.lk/media/Personal%20Data%20Protection%20(Instruments%20for%20Cross-Border%20Data%20Flows)%20Directives%20No.%201%20of%202026.pdf";

const TOC = [
  ["gazette-facts", "What starts on 1 January 2027, and what does not yet"],
  ["clinic-as-controller", "Why your clinic is a controller"],
  ["special-category", "When you may use health data"],
  ["child-patients", "Child patients"],
  ["telling-patients", "What to tell patients, with sample wording"],
  ["consent-protocols", "WhatsApp reminders and consent"],
  ["retention", "How long to keep records"],
  ["breaches", "If patient data is lost or exposed"],
  ["vendors", "Software vendors and data leaving Sri Lanka"],
  ["data-protection-officer", "Whether you need a Data Protection Officer"],
  ["requests-and-penalties", "Patient requests and fines"],
  ["paper-vs-digital", "Paper or digital records"],
  ["action-checklist", "Checklist for a small clinic"],
  ["faqs", "Frequently asked questions"],
] as const;

const postFaqs = [
  {
    question: "When does Sri Lanka's Personal Data Protection Act apply to clinics?",
    answer:
      "Gazette No. 2498/16 of 22 July 2026 sets 1 January 2027 as the start date for sections 2 and 3, Part I (processing of personal data) and Part III (controllers and processors) of the Act. That Order does not cover Part II (patients' rights), Part IV (promotional messages) or Part VII (penalties).",
  },
  {
    question: "Is a private clinic a controller under the Act?",
    answer:
      "Yes, if it decides why and how patient data is used, which a private clinic normally does. Section 56 covers any natural or legal person, so a solo doctor can be a controller too. It applies automatically. Nobody has to designate the clinic first.",
  },
  {
    question: "Does a clinic need consent to send WhatsApp reminders?",
    answer:
      "The Act does not say consent is always needed. A reminder purely about care may be able to rest on the healthcare condition in Schedule II, but that is an interpretation and not an official ruling. Asking first and recording the answer is the cautious choice.",
  },
  {
    question: "Does a small private clinic need a Data Protection Officer?",
    answer:
      "Not automatically. Under section 20(1)(b), as amended, it depends on a scale of processing that is still to be prescribed, or on risk categories set in the Authority's guidelines. If you do need one, the 2025 amendment allows you to appoint someone from outside the clinic.",
  },
  {
    question: "Can a clinic be fined under the Act from 1 January 2027?",
    answer:
      "The penalties are in Part VII, which is not in the Order that sets the 1 January 2027 start date. Under section 38, a penalty of up to 10 million rupees applies to each failure to comply with a directive of the Data Protection Authority, so it is not an instant fine for a mistake.",
  },
];

function Source({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-[#1D4ED8] font-semibold underline">
      {children}
    </a>
  );
}

export default function DataProtectionLawPostPage() {
  const whatsappUrl = getWhatsAppRedirectUrl("blog-pdpa-2027", "demo");
  const postUrl = `${BRAND.canonicalUrl}/blog/${post.slug}`;
  const lastUpdated = new Date(post.dateModified).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Colombo",
  });

  const graphSchema = buildGraphSchema([
    getBreadcrumbSchema([
      { name: "Home", item: "/" },
      { name: "Blog", item: "/blog" },
      { name: post.title, item: `/blog/${post.slug}` },
    ]),
    getBlogPostingSchema({
      headline: post.title,
      description: post.description,
      url: postUrl,
      datePublished: post.datePublished,
      dateModified: post.dateModified,
      image: `${BRAND.canonicalUrl}/og-blog.png`,
    }),
    getFaqPageSchema(postFaqs),
  ]);

  return (
    <>
      <JsonLd data={graphSchema} />
      <Navbar />

      <main id="main-content" className="sw-page min-h-screen bg-[#F4F7FB] pb-[80px] relative">
        <div className="sw-page-hero">
          <div className="max-w-[840px] mx-auto relative z-10 text-left">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[13px] text-slate-500 mb-6">
            <Link href="/" className="hover:text-[#1D4ED8] transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-[#1D4ED8] transition-colors">
              Blog
            </Link>
            <span>/</span>
            <span className="text-[#0B1B3A] font-semibold">Data Protection Law Guide</span>
          </nav>

          {/* Post Header */}
          <header className="mb-8">
            <div className="flex items-center gap-2.5 mb-3 flex-wrap">
              <span className="bg-[#0f172a] text-white py-1 px-3.5 rounded-full text-[0.75rem] font-medium uppercase tracking-wider">
                Legal Regulatory Guide
              </span>
              <span className="text-[12.5px] text-slate-500">
                {post.readingTime} &bull; Published October 2026
              </span>
            </div>
            <h1 className="text-[2.1rem] sm:text-[3rem] font-bold text-[#0B1B3A] leading-[1.16] mb-4 tracking-tight">
              {post.title}
            </h1>
            <div className="flex items-center gap-3 text-[13px] text-slate-600 pb-5 border-b border-slate-200">
              <span>Author: <strong>{post.author}</strong></span>
              <span>&bull;</span>
              <span>Last updated: {lastUpdated}</span>
            </div>
          </header>

          </div>
        </div>

        <div className="sw-page-body max-w-[840px] mx-auto relative z-10 text-left">
          {/* Legal Notice Disclaimer Box */}
          <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-4 sm:p-5 mb-6 text-[13px] text-amber-900 leading-relaxed">
            <strong>Notice:</strong> This guide is general information about Sri Lankan law. It is not legal advice. For advice about your own practice, consult a qualified attorney. This article makes no legal compliance claims about Suwenzo.
          </div>

          {/* Answer-First Introduction Block */}
          <div className="bg-white/95 border border-blue-100 rounded-2xl p-5 sm:p-6 mb-8 shadow-xs">
            <p className="text-[15.5px] sm:text-[16.5px] text-[#1E293B] font-medium leading-[1.7] m-0">
              From 1 January 2027, a private clinic in Sri Lanka needs a lawful ground for using patient data, and must keep it secure, tell patients how it is used and have a contract with any vendor that handles it. These duties come from Parts I and III of the Personal Data Protection Act, No. 9 of 2022. The Parts on patients&apos; rights, promotional messages and penalties are not in the Order that sets this date.
            </p>
          </div>

          {/* Table of Contents */}
          <nav aria-label="Table of Contents" className="bg-slate-50 border border-slate-200/90 rounded-2xl p-5 sm:p-6 mb-10 text-left">
            <h2 className="text-[14px] font-bold uppercase tracking-wider text-[#0B1B3A] mb-3">
              Table of Contents
            </h2>
            <ol className="list-decimal pl-5 space-y-1.5 text-[14px] text-[#1D4ED8]">
              {TOC.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`} className="hover:underline">{label}</a>
                </li>
              ))}
            </ol>
          </nav>

          {/* Article Body */}
          <article className="bg-white border border-slate-200/90 rounded-[24px] p-6 sm:p-10 shadow-xs space-y-8 text-[15px] sm:text-[16px] text-[#334155] leading-[1.8] text-left [&_p+p]:mt-4">
            <section id="gazette-facts">
              <h2 className={H2}>What starts on 1 January 2027, and what does not yet</h2>
              <p>
                The start date comes from <Source href={GAZETTE}>Gazette No. 2498/16</Source> of 22 July 2026. This is the position as of 24 December 2026:
              </p>
              <div className="overflow-x-auto mt-4">
                <table className="w-full text-left text-[14px] border-collapse border border-slate-200">
                  <thead className="bg-slate-50 text-[#0B1B3A]">
                    <tr>
                      <th className={TH}>Part of the Act</th>
                      <th className={TH}>What it covers for a clinic</th>
                      <th className={TH}>Start date</th>
                    </tr>
                  </thead>
                  <tbody className="text-[#475569]">
                    <tr>
                      <td className={TD_HEAD}>Sections 2 and 3</td>
                      <td className={TD}>Opening sections of the Act</td>
                      <td className={TD}>1 January 2027</td>
                    </tr>
                    <tr>
                      <td className={TD_HEAD}>Part I</td>
                      <td className={TD}>Lawful grounds, purpose, accuracy, retention, security, telling patients</td>
                      <td className={TD}>1 January 2027</td>
                    </tr>
                    <tr>
                      <td className={TD_HEAD}>Part III</td>
                      <td className={TD}>Data Protection Officers, vendor contracts, breaches, impact assessments</td>
                      <td className={TD}>1 January 2027</td>
                    </tr>
                    <tr>
                      <td className={TD_HEAD}>Part II</td>
                      <td className={TD}>Patients&apos; rights, such as access to their data</td>
                      <td className={TD}>Not in this Order</td>
                    </tr>
                    <tr>
                      <td className={TD_HEAD}>Part IV</td>
                      <td className={TD}>Promotional messages</td>
                      <td className={TD}>Not in this Order</td>
                    </tr>
                    <tr>
                      <td className={TD_HEAD}>Part VII</td>
                      <td className={TD}>Penalties</td>
                      <td className={TD}>Not in this Order</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-4">
                You may have seen other dates. The Act&apos;s original phased timetable was repealed by section 2 of the <Source href={AMENDMENT}>Amendment Act, No. 22 of 2025</Source>, and an earlier date of 18 March 2025 was revoked by <Source href="https://www.dpa.gov.lk/Gazet/G%2043988%20(E).pdf">Gazette No. 2427/34</Source> of 14 March 2025. The Minister now sets start dates by Order, so check the{" "}
                <Source href="https://www.dpa.gov.lk">Data Protection Authority website</Source> for new ones.
              </p>
              <p>
                Section and Schedule numbers below refer to the <Source href={ACT}>Personal Data Protection Act, No. 9 of 2022</Source>, as amended by the <Source href={AMENDMENT}>Amendment Act, No. 22 of 2025</Source>. The 2022 document does not show the amended wording, so read the two together.
              </p>
            </section>

            <section id="clinic-as-controller">
              <h2 className={H2}>Why your clinic is a controller</h2>
              <p>
                A controller is any natural or legal person who decides the purposes and means of processing personal data (section 56). If you decide what to record about patients and how it is kept, that is you. Nobody has to designate your clinic first.
              </p>
              <p>
                Size does not change the definition. It can cover a solo doctor as well as a group practice running{" "}
                <Link href="/for/multi-doctor-practices" className={LINK}>
                  multi-doctor clinic software
                </Link>
                . If several doctors share premises, write down who decides how each set of records is used.
              </p>
            </section>

            <section id="special-category">
              <h2 className={H2}>When you may use health data</h2>
              <p>
                Health data is a special category of personal data (section 56). You need two things to use it: a lawful ground from Schedule I and a condition from Schedule II (section 5). The <Source href="https://www.dpa.gov.lk/faqs.php">Authority&apos;s FAQ</Source> confirms that both are needed. These Schedule II conditions matter most to a clinic:
              </p>
              <ul className="list-disc pl-5 space-y-2 mt-3">
                <li><strong>Healthcare, item (g):</strong> using the data is necessary for diagnosis, care, treatment or managing healthcare services, and a health professional licensed or authorised under Sri Lankan law processes it.</li>
                <li><strong>Consent, item (a):</strong> the patient has agreed.</li>
                <li><strong>Emergency, item (c):</strong> using the data is necessary to respond to an emergency that threatens someone&apos;s life, health or safety, and the patient is physically or legally incapable of consenting.</li>
              </ul>
              <p className="mt-4">
                So the Act does not require a consent form for every use of patient data. List each way you use it, such as consultations, dispensing, billing and reminders. Beside each one, note the Schedule I ground and Schedule II condition you rely on. Ask a lawyer about any you cannot fill in.
              </p>
            </section>

            <section id="child-patients">
              <h2 className={H2}>Child patients</h2>
              <p>
                All personal data about a child under 16 is special category data (section 56), not only the medical notes. Where you rely on consent, it must come from a parent or legal guardian (Schedule II, item (a)). Record that person&apos;s name and relationship to the child, and whose phone number you hold.
              </p>
            </section>

            <section id="telling-patients">
              <h2 className={H2}>What to tell patients, with sample wording</h2>
              <p>
                Section 11 requires you to give patients the information listed in Schedule V. That includes how long you keep their data, or how you decide. For a small clinic, a one-page notice at reception and a copy at registration is a practical way to start:
              </p>
              <div className="my-4 rounded-xl bg-[#F4F7FB] border border-slate-200 p-4 text-[15px] text-[#0B1B3A]">
                [Clinic name] keeps your contact details and medical records so that we can care for you. We keep them for [period, or how you decide it]. We share them with [for example, our software provider]. If you agreed to WhatsApp reminders, you can stop them at any time by telling reception. For questions about your data, ask [name and contact].
              </div>
              <p>
                This is a starting draft, not approved legal text. It leaves out your legal basis, the categories of data you hold, any transfers abroad, patients&apos; rights, and the right to complain to the Authority. Add these, and check it against the full list in Schedule V before you use it.
              </p>
            </section>

            <section id="consent-protocols">
              <h2 className={H2}>WhatsApp reminders and consent</h2>
              <p>
                You can still send reminders, and the Act does not say consent is always needed. A reminder purely about care may be able to rest on the healthcare condition above. That is our interpretation, not an official ruling, and we found no official guidance on WhatsApp. One doubt is that the condition covers processing by a health professional, and reminders are often sent by staff or software. Recorded consent is the cautious choice.
              </p>
              <p>
                If you rely on consent, you must be able to show it, and you must tell the patient beforehand that they can withdraw it (Schedule III, items (a) and (d)). A simple register does both:
              </p>
              <div className="overflow-x-auto mt-4">
                <table className="w-full text-left text-[14px] border-collapse border border-slate-200">
                  <thead className="bg-slate-50 text-[#0B1B3A]">
                    <tr>
                      <th className={TH}>Date</th>
                      <th className={TH}>Patient</th>
                      <th className={TH}>Agreed to</th>
                      <th className={TH}>Told they can stop</th>
                      <th className={TH}>Given by</th>
                      <th className={TH}>Staff initials</th>
                      <th className={TH}>Withdrawn on</th>
                    </tr>
                  </thead>
                  <tbody className="text-[#475569]">
                    <tr>
                      <td className={TD}>4 Jan</td>
                      <td className={TD}>P-0112</td>
                      <td className={TD}>WhatsApp visit reminders</td>
                      <td className={TD}>Yes</td>
                      <td className={TD}>Patient</td>
                      <td className={TD}>SP</td>
                      <td className={TD}></td>
                    </tr>
                    <tr>
                      <td className={TD}>5 Jan</td>
                      <td className={TD}>P-0118 (child)</td>
                      <td className={TD}>WhatsApp visit reminders</td>
                      <td className={TD}>Yes</td>
                      <td className={TD}>Mother</td>
                      <td className={TD}>SP</td>
                      <td className={TD}>20 Feb</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-[14px] text-slate-500">Sample entries for illustration.</p>
              <ul className="list-disc pl-5 space-y-2 mt-4">
                <li><strong>Keep care and promotion apart.</strong> Section 6 bars reusing data for a purpose incompatible with the one you collected it for. Ask separately before using a patient&apos;s number for offers. For messages that promote goods, services or an organisation, section 27 requires consent, and an opt-out with each message. It is in Part IV, which is not in the January Order.</li>
                <li><strong>Keep diagnoses out of the message.</strong> Other people may see a lock screen. The Act has no specific rule on this, but section 10 requires you to keep patient data confidential.</li>
              </ul>
              <p className="mt-4">
                Suwenzo sends{" "}
                <Link href="/features/whatsapp-reminders" className={LINK}>
                  WhatsApp follow-up reminders
                </Link>{" "}
                only to patients whose consent is recorded.
              </p>
            </section>

            <section id="retention">
              <h2 className={H2}>How long to keep records</h2>
              <p>
                Section 9 lets you keep personal data only as long as it is necessary for your purpose. It gives no fixed number of years. Write down a period for each type of record, with your reason, and review old records once a year. Before you destroy anything, check whether another law or professional rule requires you to keep it.
              </p>
            </section>

            <section id="breaches">
              <h2 className={H2}>If patient data is lost or exposed</h2>
              <p>
                A personal data breach must be notified to the Data Protection Authority (section 23). The Act leaves the timing to rules. The 72-hour limit you may have read about comes from a 2024 <Source href="https://www.dpa.gov.lk/drafts.php">consultation draft</Source>. We found no final rule on the Authority&apos;s website as of 24 December 2026.
              </p>
              <p>
                Treat a stolen laptop, a missing file or a record sent to the wrong person as a possible breach. On the same day:
              </p>
              <ol className="list-decimal pl-5 space-y-2 mt-3">
                <li>Stop it getting worse. Change passwords, or ask for the record back.</li>
                <li>Write down what happened, when, whose data is involved and what you did.</li>
                <li>Check the Authority&apos;s website for the current notification rules, and get legal advice.</li>
              </ol>
            </section>

            <section id="vendors">
              <h2 className={H2}>Software vendors and data leaving Sri Lanka</h2>
              <p>
                A company that handles patient data on your behalf is a processor. You need a contract with it (section 21(1)(b)), and it has duties of its own (section 22). Ask every vendor, including us, for written answers to these questions:
              </p>
              <ul className="list-disc pl-5 space-y-2 mt-3">
                <li>In which country is our patient data stored?</li>
                <li>Who at your company can see it, and which other companies handle it?</li>
                <li>How is it protected, and how quickly will you tell us about a breach?</li>
                <li>How do we get our data back, and when do you delete your copy, if we leave?</li>
              </ul>
              <p className="mt-4">
                The first question matters because of the new section 26, set out in section 10 of the <Source href={AMENDMENT}>2025 amendment</Source>. Sending data outside Sri Lanka needs one of the instruments listed in the <Source href={DIRECTIVES}>cross-border directives of 18 December 2026</Source>, or an exception such as the patient&apos;s informed, explicit consent. If a vendor stores data abroad, ask which one it relies on and get the document.
              </p>
            </section>

            <section id="data-protection-officer">
              <h2 className={H2}>Whether you need a Data Protection Officer</h2>
              <p>
                Not automatically. For a private clinic it depends on a scale of processing that is still to be prescribed, or on whether your processing falls in a risk category set by the Authority&apos;s guidelines (section 20(1)(b), as amended). If you do need one, the officer can be someone outside the clinic (section 14 of the <Source href={AMENDMENT}>2025 amendment</Source>). In the meantime, make one named person responsible for patient data questions.
              </p>
            </section>

            <section id="requests-and-penalties">
              <h2 className={H2}>Patient requests and fines</h2>
              <p>
                Neither of these is in the January Order, but both are worth preparing for.
              </p>
              <ul className="list-disc pl-5 space-y-2 mt-3">
                <li><strong>Patient requests (Part II):</strong> patients will be able to ask in writing for access to their data (section 13). A clinic will have one month to answer a request, extendable to three months in total, free of charge unless the Authority&apos;s rules allow a fee (section 4 of the <Source href={AMENDMENT}>2025 amendment</Source>). Test yourself now: how long does it take to find one patient&apos;s full record?</li>
                <li><strong>Penalties (Part VII):</strong> up to 10 million rupees for each failure to comply with a directive of the Authority (section 38). It is not an instant fine for a mistake.</li>
              </ul>
            </section>

            <section id="paper-vs-digital">
              <h2 className={H2}>Paper or digital records</h2>
              <p>
                Either can be kept well or badly. Paper can be misfiled, or read by anyone who reaches the shelf. Digital records can be exposed by a shared password or a lost device. In both cases, limit who can open a record and make sure you can find it again.
              </p>
              <p>
                Section 8 asks for reasonable steps to keep data accurate. It says nothing about handwriting. If finding old visits is your problem,{" "}
                <Link href="/features/patient-records" className={LINK}>
                  patient record software
                </Link>{" "}
                keeps visit history and allergy flags together. Buying software does not meet your legal duties for you.
              </p>
            </section>

            <section id="action-checklist">
              <h2 className={H2}>Checklist for a small clinic</h2>
              <p>
                Work down the list in order. If you are starting after 1 January 2027, the steps are the same, but do the first five without delay.
              </p>
              <div className="overflow-x-auto mt-4">
                <table className="w-full text-left text-[14px] border-collapse border border-slate-200">
                  <thead className="bg-slate-50 text-[#0B1B3A]">
                    <tr>
                      <th className={TH}>Step</th>
                      <th className={TH}>What to do</th>
                      <th className={TH}>Where in the Act</th>
                    </tr>
                  </thead>
                  <tbody className="text-[#475569]">
                    <tr>
                      <td className={TD_HEAD}>1. List your data</td>
                      <td className={TD}>Write down what you hold, why, where it is and the ground and condition you rely on</td>
                      <td className={TD}>Sections 5 and 6, Schedules I and II</td>
                    </tr>
                    <tr>
                      <td className={TD_HEAD}>2. Limit access</td>
                      <td className={TD}>Lock the file cabinet, give each person their own password and remove staff who have left</td>
                      <td className={TD}>Section 10</td>
                    </tr>
                    <tr>
                      <td className={TD_HEAD}>3. Tell patients</td>
                      <td className={TD}>Finish your notice, display it and give it out at registration</td>
                      <td className={TD}>Section 11, Schedule V</td>
                    </tr>
                    <tr>
                      <td className={TD_HEAD}>4. Record consent</td>
                      <td className={TD}>Start a register for reminders, including parents and legal guardians, and act on withdrawals</td>
                      <td className={TD}>Schedule III</td>
                    </tr>
                    <tr>
                      <td className={TD_HEAD}>5. Check vendors</td>
                      <td className={TD}>Get a contract, and ask where the data is stored</td>
                      <td className={TD}>Sections 21 and 22, and the new section 26</td>
                    </tr>
                    <tr>
                      <td className={TD_HEAD}>6. Set retention periods</td>
                      <td className={TD}>Write down how long you keep each type of record, and why</td>
                      <td className={TD}>Section 9</td>
                    </tr>
                    <tr>
                      <td className={TD_HEAD}>7. Plan for a breach</td>
                      <td className={TD}>Decide who staff must tell, and keep a log of incidents</td>
                      <td className={TD}>Section 23</td>
                    </tr>
                    <tr>
                      <td className={TD_HEAD}>8. Keep it together</td>
                      <td className={TD}>Put these documents in one folder as a start on your Data Protection Management Programme</td>
                      <td className={TD}>Section 12</td>
                    </tr>
                    <tr>
                      <td className={TD_HEAD}>9. Watch for new Orders</td>
                      <td className={TD}>Check the Authority&apos;s website every few months for start dates and rules</td>
                      <td className={TD}>Parts II, IV and VII</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Post FAQs */}
            <section id="faqs" className="pt-6 border-t border-slate-200">
              <h2 className="text-[1.35rem] sm:text-[1.55rem] font-bold text-[#0B1B3A] mb-4">
                Frequently asked questions
              </h2>
              <div className="space-y-4">
                {postFaqs.map((faq, idx) => (
                  <div key={idx} className="border-b border-slate-100 pb-4">
                    <h3 className="text-[15px] font-bold text-[#0B1B3A] mb-1">
                      {faq.question}
                    </h3>
                    <p className="text-[14px] text-[#475569] leading-relaxed m-0">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Related Spoke Links & Demo CTA */}
            <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-[13.5px] text-[#475569]">
                <span>Explore related solutions: </span>
                <Link href="/features/patient-records" className="text-[#1D4ED8] font-semibold hover:underline">
                  Patient Record Software
                </Link>
                <span> &bull; </span>
                <Link href="/for/multi-doctor-practices" className="text-[#1D4ED8] font-semibold hover:underline">
                  Multi-Doctor Practices
                </Link>
              </div>

              <a
                href={whatsappUrl}
                rel="nofollow noopener"
                className="w-full sm:w-auto bg-[#1D4ED8] hover:bg-[#1e40af] text-white font-semibold px-6 py-2.5 rounded-full text-[13.5px] text-center shadow-xs transition-all"
              >
                Book a 20-minute demo
              </a>
            </div>
          </article>
        </div>
      </main>

      <Footer />
    </>
  );
}
