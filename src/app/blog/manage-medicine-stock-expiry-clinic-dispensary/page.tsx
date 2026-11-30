import type { Metadata } from "next";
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

const post = getBlogPost("manage-medicine-stock-expiry-clinic-dispensary")!;

export const metadata: Metadata = buildMetadata({
  title: "Medicine Stock Management for Clinic Dispensaries",
  description: post.description,
  path: `/blog/${post.slug}`,
  ogImage: "/og-blog.png",
  noindex: !post.published,
});

const H2 = "text-[1.4rem] sm:text-[1.65rem] font-bold text-[#0B1B3A] mb-3 scroll-mt-28";
const H3 = "text-[1.05rem] sm:text-[1.15rem] font-bold text-[#0B1B3A] mt-6 mb-2";
const TH = "p-3 border border-slate-200 font-bold whitespace-nowrap";
const TD = "p-3 border border-slate-200";
const LINK = "text-[#1D4ED8] font-semibold hover:underline";

const TOC = [
  ["what-it-means", "What medicine stock management means in a clinic"],
  ["why-paper-drifts", "Why the stock book stops matching the shelf"],
  ["stock-register", "The medicine stock register: format and columns"],
  ["expiry-register", "The expiry register and near-expiry list"],
  ["fefo-vs-fifo", "FEFO vs FIFO: which one a dispensary should use"],
  ["reorder-level", "Setting a reorder level for each medicine"],
  ["excel", "Running it in Excel, and where Excel breaks"],
  ["expired-stock", "What to do with expired stock"],
  ["routine", "A weekly and monthly stock routine"],
  ["software", "When to move stock management into software"],
  ["faqs", "Frequently asked questions"],
] as const;

const postFaqs = [
  {
    question: "What columns should a medicine stock register have?",
    answer:
      "At minimum: date, medicine name and strength, batch number, expiry date, quantity received, quantity issued, running balance, the supplier or prescription reference, and the initials of the person making the entry. Keep one page or sheet per medicine and strength, and one line per batch movement.",
  },
  {
    question: "What is the difference between FEFO and FIFO for medicines?",
    answer:
      "FIFO (first in, first out) issues the stock that arrived first. FEFO (first expired, first out) issues the stock that expires first, regardless of when it arrived. For medicines FEFO is the safer rule, because a newer delivery can carry an earlier expiry date than stock already on the shelf.",
  },
  {
    question: "How early should a clinic flag near-expiry medicines?",
    answer:
      "Many clinics flag stock 60 to 90 days before expiry. That leaves time to move the batch to the front of the shelf, prescribe it first where clinically appropriate, or ask the supplier about a return before it becomes a write-off.",
  },
  {
    question: "How often should a clinic dispensary count its stock?",
    answer:
      "A full physical count once a month works for most private clinics, with a quick weekly spot check of the ten or so fastest-moving medicines. Any difference between the count and the register should be investigated and corrected the same day.",
  },
  {
    question: "Can I manage medicine stock in Excel?",
    answer:
      "Yes, for a small dispensary. A sheet with one row per batch, a running balance and conditional formatting for expiry dates works well. It starts to fail when issues are not entered after every patient, which is common in busy evening sessions.",
  },
];

export default function ManageStockExpiryPostPage() {
  const whatsappUrl = getWhatsAppRedirectUrl("blog-stock", "demo");
  const postUrl = `${BRAND.canonicalUrl}/blog/${post.slug}`;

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
              <span className="text-[#0B1B3A] font-semibold">Medicine Stock Management</span>
            </nav>

            {/* Post Header */}
            <header className="mb-8">
              <div className="flex items-center gap-2.5 mb-3 flex-wrap">
                <span className="bg-[#0f172a] text-white py-1 px-3.5 rounded-full text-[0.75rem] font-medium uppercase tracking-wider">
                  Dispensary Operations
                </span>
                <span className="text-[12.5px] text-slate-500">
                  {post.readingTime} &bull; Published November 2026
                </span>
              </div>
              <h1 className="text-[2.1rem] sm:text-[3rem] font-bold text-[#0B1B3A] leading-[1.16] mb-4 tracking-tight">
                {post.title}
              </h1>
              <div className="flex items-center gap-3 text-[13px] text-slate-600 pb-5 border-b border-slate-200">
                <span>
                  Author: <strong>{post.author}</strong>
                </span>
                <span>&bull;</span>
                <span>Last updated: {post.dateModified.slice(0, 10)}</span>
              </div>
            </header>
          </div>
        </div>

        <div className="sw-page-body max-w-[840px] mx-auto relative z-10 text-left">
          {/* Answer-First Introduction */}
          <div className="bg-white/95 border border-blue-100 rounded-2xl p-5 sm:p-6 mb-8 shadow-xs">
            <p className="text-[15.5px] sm:text-[16.5px] text-[#1E293B] font-medium leading-[1.7] m-0">
              Medicine stock management in a clinic dispensary comes down to four habits: record every batch in a stock register with its expiry date, issue the batch that expires first (FEFO), review a near-expiry list every week, and reorder each medicine when it falls to a set reorder level. Clinics that keep these four habits rarely run out mid-session and rarely throw away expired stock.
            </p>
          </div>

          {/* Table of Contents */}
          <nav aria-label="Table of Contents" className="bg-slate-50 border border-slate-200/90 rounded-2xl p-5 sm:p-6 mb-10 text-left">
            <h2 className="text-[14px] font-bold uppercase tracking-wider text-[#0B1B3A] mb-3">Table of Contents</h2>
            <ol className="list-decimal pl-5 space-y-1.5 text-[14px] text-[#1D4ED8]">
              {TOC.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`} className="hover:underline">
                    {label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {/* Article Body */}
          <article className="bg-white border border-slate-200/90 rounded-[24px] p-6 sm:p-10 shadow-xs space-y-10 text-[15px] sm:text-[16px] text-[#334155] leading-[1.8] text-left [&_p+p]:mt-4">
            <section id="what-it-means">
              <h2 className={H2}>What medicine stock management means in a clinic</h2>
              <p>
                In a private clinic with an in-house dispensary, medicine stock management is the job of knowing, at any moment, how much of each medicine is on the shelf, which batch it belongs to, and when that batch expires. It is simpler than pharmacy or hospital inventory: a typical general practice keeps somewhere between one and three hundred items, buys from a handful of distributors, and dispenses almost everything the doctor prescribes that evening.
              </p>
              <p>
                That smaller scale is also why it gets neglected. The dispenser is busy packing envelopes, the doctor is seeing thirty or more patients, and the stock book is updated &quot;later&quot;. The result is familiar to most Sri Lankan GPs: the doctor prescribes an antibiotic, the dispenser comes back to say it ran out yesterday, and a strip of tablets expires quietly at the back of a drawer.
              </p>
            </section>

            <section id="why-paper-drifts">
              <h2 className={H2}>Why the stock book stops matching the shelf</h2>
              <p>The register drifts away from reality for the same few reasons in almost every clinic:</p>
              <ul className="list-disc pl-5 space-y-2 mt-3">
                <li>
                  <strong>Issues are batched.</strong> Medicines are deducted at the end of the night from memory or from a pile of prescriptions, so loose tablets and half strips go missing from the count.
                </li>
                <li>
                  <strong>Batches are not recorded.</strong> The book shows &quot;Amoxicillin 500mg: 400&quot; but not that 150 of those expire next month.
                </li>
                <li>
                  <strong>Deliveries are entered late.</strong> A new box arrives during a session and goes straight onto the shelf before it reaches the register.
                </li>
                <li>
                  <strong>Nobody owns the count.</strong> Without a fixed day for counting, small differences pile up until the register is no longer trusted.
                </li>
              </ul>
              <p>The fix is not a thicker book. It is a register that tracks batches, plus a routine that keeps it honest.</p>
            </section>

            <section id="stock-register">
              <h2 className={H2}>The medicine stock register: format and columns</h2>
              <p>
                A medicine stock register (also called a drug stock register or stock card) is a running record of every receipt and issue for one medicine. Keep one page, card or sheet per medicine <em>and strength</em>: Paracetamol 500mg and Paracetamol 250mg/5ml syrup are separate items. Each line records one movement of one batch.
              </p>
              <h3 className={H3}>Recommended medicine stock register format</h3>
              <div className="overflow-x-auto mt-3">
                <table className="w-full text-left text-[13.5px] border-collapse border border-slate-200">
                  <thead className="bg-slate-50 text-[#0B1B3A]">
                    <tr>
                      <th className={TH}>Date</th>
                      <th className={TH}>Batch no.</th>
                      <th className={TH}>Expiry</th>
                      <th className={TH}>Received</th>
                      <th className={TH}>Issued</th>
                      <th className={TH}>Balance</th>
                      <th className={TH}>Reference</th>
                      <th className={TH}>Initials</th>
                    </tr>
                  </thead>
                  <tbody className="text-[#475569]">
                    <tr>
                      <td className={TD}>02 Nov</td>
                      <td className={TD}>AMX2410</td>
                      <td className={TD}>Apr 2027</td>
                      <td className={TD}>500</td>
                      <td className={TD}></td>
                      <td className={TD}>500</td>
                      <td className={TD}>Invoice 1184</td>
                      <td className={TD}>SP</td>
                    </tr>
                    <tr>
                      <td className={TD}>02 Nov</td>
                      <td className={TD}>AMX2410</td>
                      <td className={TD}>Apr 2027</td>
                      <td className={TD}></td>
                      <td className={TD}>15</td>
                      <td className={TD}>485</td>
                      <td className={TD}>Evening session</td>
                      <td className={TD}>SP</td>
                    </tr>
                    <tr>
                      <td className={TD}>09 Nov</td>
                      <td className={TD}>AMX2502</td>
                      <td className={TD}>Jan 2027</td>
                      <td className={TD}>300</td>
                      <td className={TD}></td>
                      <td className={TD}>785</td>
                      <td className={TD}>Invoice 1207</td>
                      <td className={TD}>SP</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-[14px] text-slate-500">Sample entries for illustration. Amoxicillin 500mg capsules.</p>
              <p>
                Notice the third line: the newer delivery (batch AMX2502) expires <em>earlier</em> than the stock already on the shelf. This happens more often than people expect, and it is exactly why the register needs the batch and expiry columns, not just a total.
              </p>
              <h3 className={H3}>Rules that keep the register trustworthy</h3>
              <ul className="list-disc pl-5 space-y-2">
                <li>Enter deliveries before the box goes on the shelf, from the supplier invoice.</li>
                <li>Record issues at least once per session, ideally per prescription.</li>
                <li>Never overwrite a balance. If a count differs, add a correction line with a reason.</li>
                <li>Initial every line, so questions can be traced to a person and a date.</li>
              </ul>
            </section>

            <section id="expiry-register">
              <h2 className={H2}>The expiry register and near-expiry list</h2>
              <p>
                The stock register tells you what you have. The expiry register tells you what you are about to lose. It is a single list of every batch on the shelf, sorted by expiry date, with the nearest dates at the top. Review it once a week and act on anything inside your warning window.
              </p>
              <div className="overflow-x-auto mt-3">
                <table className="w-full text-left text-[13.5px] border-collapse border border-slate-200">
                  <thead className="bg-slate-50 text-[#0B1B3A]">
                    <tr>
                      <th className={TH}>Medicine</th>
                      <th className={TH}>Batch</th>
                      <th className={TH}>Expiry</th>
                      <th className={TH}>Qty</th>
                      <th className={TH}>Days left</th>
                      <th className={TH}>Action</th>
                    </tr>
                  </thead>
                  <tbody className="text-[#475569]">
                    <tr>
                      <td className={TD}>Cetirizine 10mg</td>
                      <td className={TD}>CTZ118</td>
                      <td className={TD}>15 Dec 2026</td>
                      <td className={TD}>120</td>
                      <td className={`${TD} text-red-700 font-semibold`}>15</td>
                      <td className={TD}>Issue first, ask supplier about return</td>
                    </tr>
                    <tr>
                      <td className={TD}>Amoxicillin 500mg</td>
                      <td className={TD}>AMX2502</td>
                      <td className={TD}>31 Jan 2027</td>
                      <td className={TD}>300</td>
                      <td className={`${TD} text-amber-700 font-semibold`}>62</td>
                      <td className={TD}>Move to front of shelf</td>
                    </tr>
                    <tr>
                      <td className={TD}>Metformin 500mg</td>
                      <td className={TD}>MTF771</td>
                      <td className={TD}>30 Jun 2027</td>
                      <td className={TD}>600</td>
                      <td className={TD}>212</td>
                      <td className={TD}>No action</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-[14px] text-slate-500">Sample entries for illustration, counted from 30 November 2026.</p>
              <p>
                A practical warning window for a clinic is <strong>60 to 90 days</strong>. Supply-chain guidance for health products commonly suggests flagging items several months before expiry; for a small dispensary that turns stock over quickly, 60 days usually leaves enough time to rotate a batch or arrange a return. Fast-moving medicines can use a shorter window, slow movers a longer one.
              </p>
            </section>

            <section id="fefo-vs-fifo">
              <h2 className={H2}>FEFO vs FIFO: which one a dispensary should use</h2>
              <p>
                <strong>FIFO (first in, first out)</strong> issues the stock that arrived first. <strong>FEFO (first expired, first out)</strong> issues the stock that expires first, whenever it arrived. For most goods the two give the same answer. For medicines they often do not, because distributors ship whatever batch they hold, and a delivery received this week can expire before last month&apos;s.
              </p>
              <p>
                Take the amoxicillin example above. FIFO would keep issuing batch AMX2410 (expires April 2027) because it arrived first, while batch AMX2502 (expires January 2027) waits behind it and expires. FEFO issues AMX2502 first and uses both batches in time.
              </p>
              <p>
                FEFO is the rule written into good distribution practice guidance in many countries, and Sri Lanka&apos;s National Medicines Regulatory Authority (NMRA) describes the same first-expiry, first-out approach in its Good Distribution Practice guideline for medicines. For a clinic dispensary the practical version is simple:
              </p>
              <ul className="list-disc pl-5 space-y-2 mt-3">
                <li>Shelve each medicine with the nearest expiry at the front and the newest dates at the back.</li>
                <li>When a delivery arrives, check its expiry against what is already on the shelf before placing it.</li>
                <li>Write the expiry month on the box or bin label in large print, so the dispenser does not need to read the foil.</li>
              </ul>
            </section>

            <section id="reorder-level">
              <h2 className={H2}>Setting a reorder level for each medicine</h2>
              <p>
                A reorder level is the balance at which you place a new order, so stock arrives before the shelf is empty. A simple formula works for clinics:
              </p>
              <div className="my-4 rounded-xl bg-[#F4F7FB] border border-slate-200 p-4 text-[15px] text-[#0B1B3A] font-semibold">
                Reorder level = (average daily use &times; supplier lead time in days) + safety stock
              </div>
              <p>
                <strong>Example:</strong> if the clinic dispenses about 40 Paracetamol 500mg tablets a day, the distributor delivers in 3 days, and you want 2 days of buffer (80 tablets), the reorder level is (40 &times; 3) + 80 = <strong>200 tablets</strong>. When the register balance reaches 200, order.
              </p>
              <p>
                Work out daily use from the last four to eight weeks of issues in the register, not from memory. Revisit the levels every few months, because demand for some medicines rises and falls with the season.
              </p>
              <p>
                Do not over-correct by buying large quantities of slow movers to save on ordering. Excess stock is the main source of expiry losses, so order no more than you can dispense comfortably before the batch&apos;s expiry date.
              </p>
            </section>

            <section id="excel">
              <h2 className={H2}>Running it in Excel, and where Excel breaks</h2>
              <p>
                For a small dispensary, a spreadsheet is a reasonable step up from a paper book. A layout that works:
              </p>
              <ul className="list-disc pl-5 space-y-2 mt-3">
                <li>
                  <strong>A Movements sheet</strong> with the same columns as the paper register: date, medicine, batch, expiry, received, issued, reference.
                </li>
                <li>
                  <strong>A Batches sheet</strong> with one row per medicine and batch, where the balance is calculated with a formula such as{" "}
                  <code className="text-[13px] bg-slate-100 px-1.5 py-0.5 rounded">=SUMIFS(Received,Batch,A2)-SUMIFS(Issued,Batch,A2)</code>.
                </li>
                <li>
                  <strong>A Days left column</strong> with{" "}
                  <code className="text-[13px] bg-slate-100 px-1.5 py-0.5 rounded">=C2-TODAY()</code>, and conditional formatting that turns the cell amber under 90 and red under 60.
                </li>
                <li>
                  <strong>A Reorder flag</strong> that compares the total balance per medicine against its reorder level.
                </li>
              </ul>
              <p>
                Excel fails in the same place paper does: it is only as accurate as the last time someone typed in the issues. In a busy evening session nobody updates a spreadsheet after every patient, so the balances lag behind the shelf. Shared files also get overwritten, and nothing warns the doctor at the moment of prescribing that an item is low.
              </p>
            </section>

            <section id="expired-stock">
              <h2 className={H2}>What to do with expired stock</h2>
              <ol className="list-decimal pl-5 space-y-2 mt-3">
                <li>
                  <strong>Remove it from the dispensing shelf immediately</strong> and keep it in a clearly marked &quot;Expired: do not dispense&quot; box, away from usable stock.
                </li>
                <li>
                  <strong>Record it</strong> in the register as a correction line (quantity, batch, reason: expired), so the balance stays correct and you can see your losses over time.
                </li>
                <li>
                  <strong>Ask the supplier about returns</strong> for near-expiry or expired items. Return terms vary between distributors and are not guaranteed, so agree them when you set up the account rather than when the stock has already expired.
                </li>
                <li>
                  <strong>Dispose of it safely.</strong> Do not put medicines in household waste or drains. The NMRA has published a guideline on the safe disposal of expired and unwanted pharmaceuticals; check the current version on the NMRA website for the method that applies to your clinic.
                </li>
              </ol>
              <p className="mt-4">
                Track the value of what you write off each month. It is the clearest measure of whether your stock routine is working.
              </p>
            </section>

            <section id="routine">
              <h2 className={H2}>A weekly and monthly stock routine</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4 text-[14px]">
                <div className="rounded-xl border border-slate-200 p-4">
                  <div className="font-bold text-[#0B1B3A] mb-2">Every session</div>
                  <ul className="list-disc pl-4 space-y-1">
                    <li>Enter deliveries before shelving</li>
                    <li>Record issues before closing</li>
                    <li>Note anything that ran out</li>
                  </ul>
                </div>
                <div className="rounded-xl border border-slate-200 p-4">
                  <div className="font-bold text-[#0B1B3A] mb-2">Every week</div>
                  <ul className="list-disc pl-4 space-y-1">
                    <li>Review the near-expiry list</li>
                    <li>Spot-count the top 10 movers</li>
                    <li>Place orders for items at reorder level</li>
                  </ul>
                </div>
                <div className="rounded-xl border border-slate-200 p-4">
                  <div className="font-bold text-[#0B1B3A] mb-2">Every month</div>
                  <ul className="list-disc pl-4 space-y-1">
                    <li>Full physical count</li>
                    <li>Correct and explain differences</li>
                    <li>Total the value written off</li>
                  </ul>
                </div>
              </div>
            </section>

            <section id="software">
              <h2 className={H2}>When to move stock management into software</h2>
              <p>
                The registers above work if they are kept up to date. The weak point is always the same: issues are recorded after the fact. Clinic software removes that step by deducting stock as part of prescribing. When the doctor confirms a prescription, the dispensed quantity comes off the batch automatically, so the balance is correct without anyone typing it in.
              </p>
              <p>
                In Suwenzo, the doctor sees the live shelf count beside each medicine while prescribing, the dispensary screen receives the prescription within seconds, and batches nearing expiry are flagged 60 days ahead. You can read how this works on the{" "}
                <Link href="/features/stock-and-expiry" className={LINK}>
                  medicine stock and expiry tracking
                </Link>{" "}
                page, or see the full workflow for{" "}
                <Link href="/for/clinics-with-dispensary" className={LINK}>
                  clinic dispensary software
                </Link>
                . Whichever route you choose, the habits in this guide (batch-level records, FEFO, a weekly expiry review and reorder levels) are what keep the shelf and the record in step.
              </p>
            </section>

            {/* Post FAQs */}
            <section id="faqs" className="pt-6 border-t border-slate-200">
              <h2 className="text-[1.35rem] sm:text-[1.55rem] font-bold text-[#0B1B3A] mb-4">
                Frequently asked questions about medicine stock management
              </h2>
              <div className="space-y-4">
                {postFaqs.map((faq) => (
                  <div key={faq.question} className="border-b border-slate-100 pb-4">
                    <h3 className="text-[15px] font-bold text-[#0B1B3A] mb-1">{faq.question}</h3>
                    <p className="text-[14px] text-[#475569] leading-relaxed m-0">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          </article>

          {/* Related Spoke Links & Demo CTA */}
          <section className="sw-cta rounded-[24px] p-6 sm:p-8 mt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-[17px] sm:text-[19px] font-bold mb-2">See live stock and expiry alerts in a 20-minute demo</h2>
              <p className="text-[14px] max-w-[480px]">
                Watch a prescription deduct stock from the right batch, and see the 60-day expiry list for a sample dispensary.
              </p>
              <div className="mt-3 flex flex-wrap gap-3 text-[13px] font-medium">
                <Link href="/blog" className="hover:underline">
                  &larr; All guides
                </Link>
                <Link href="/features/stock-and-expiry" className="hover:underline">
                  &rarr; Stock and Expiry
                </Link>
                <Link href="/for/clinics-with-dispensary" className="hover:underline">
                  &rarr; Clinics with a Dispensary
                </Link>
              </div>
            </div>
            <a
              href={whatsappUrl}
              rel="nofollow noopener"
              className="w-full sm:w-auto bg-[#1D4ED8] text-white font-semibold px-6 py-3 text-[14px] text-center shrink-0"
            >
              Book a 20-minute demo
            </a>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
