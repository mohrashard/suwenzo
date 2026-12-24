import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Shell from "@/components/inner/Shell";
import PageHero from "@/components/inner/PageHero";
import { Article, Cta, TableScroll } from "@/components/inner/parts";
import HomeFaqAccordion from "@/components/HomeFaqAccordion";
import { buildMetadata } from "@/lib/metadata";
import { getBreadcrumbSchema, getBlogPostingSchema, getFaqPageSchema, buildGraphSchema } from "@/lib/schemas";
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
      <Shell>
        <PageHero
          crumbs={[["/blog", "Blog"]]}
          here="Medicine Stock Management"
          kicker="Dispensary Operations"
          title={post.title}
          long
          meta={
            <>
              {post.readingTime} &bull; Published November 2026 &bull; Author: <strong>{post.author}</strong> &bull; Last updated: {post.dateModified.slice(0, 10)}
            </>
          }
        />

        <Article
          toc={TOC}
          intro={
            <p>
              Medicine stock management in a clinic dispensary comes down to four habits: record every batch in a stock register with its expiry date, issue the batch
              that expires first (FEFO), review a near-expiry list every week, and reorder each medicine when it falls to a set reorder level. Clinics that keep these
              four habits rarely run out mid-session and rarely throw away expired stock.
            </p>
          }
        >
          <section id="what-it-means">
            <h2>What medicine stock management means in a clinic</h2>
            <p>
              In a private clinic with an in-house dispensary, medicine stock management is the job of knowing, at any moment, how much of each medicine is on the shelf,
              which batch it belongs to, and when that batch expires. It is simpler than pharmacy or hospital inventory: a typical general practice keeps somewhere
              between one and three hundred items, buys from a handful of distributors, and dispenses almost everything the doctor prescribes that evening.
            </p>
            <p>
              That smaller scale is also why it gets neglected. The dispenser is busy packing envelopes, the doctor is seeing thirty or more patients, and the stock book
              is updated &quot;later&quot;. The result is familiar to most Sri Lankan GPs: the doctor prescribes an antibiotic, the dispenser comes back to say it ran out
              yesterday, and a strip of tablets expires quietly at the back of a drawer.
            </p>
          </section>

          <section id="why-paper-drifts">
            <h2>Why the stock book stops matching the shelf</h2>
            <p>The register drifts away from reality for the same few reasons in almost every clinic:</p>
            <ul>
              <li>
                <strong>Issues are batched.</strong> Medicines are deducted at the end of the night from memory or from a pile of prescriptions, so loose tablets and half
                strips go missing from the count.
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
            <h2>The medicine stock register: format and columns</h2>
            <p>
              A medicine stock register (also called a drug stock register or stock card) is a running record of every receipt and issue for one medicine. Keep one page,
              card or sheet per medicine <em>and strength</em>: Paracetamol 500mg and Paracetamol 250mg/5ml syrup are separate items. Each line records one movement of
              one batch.
            </p>
            <h3>Recommended medicine stock register format</h3>
            <TableScroll label="Recommended medicine stock register format">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Date</th>
                    <th scope="col">Batch no.</th>
                    <th scope="col">Expiry</th>
                    <th scope="col">Received</th>
                    <th scope="col">Issued</th>
                    <th scope="col">Balance</th>
                    <th scope="col">Reference</th>
                    <th scope="col">Initials</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>02 Nov</td>
                    <td>AMX2410</td>
                    <td>Apr 2027</td>
                    <td>500</td>
                    <td></td>
                    <td>500</td>
                    <td>Invoice 1184</td>
                    <td>SP</td>
                  </tr>
                  <tr>
                    <td>02 Nov</td>
                    <td>AMX2410</td>
                    <td>Apr 2027</td>
                    <td></td>
                    <td>15</td>
                    <td>485</td>
                    <td>Evening session</td>
                    <td>SP</td>
                  </tr>
                  <tr>
                    <td>09 Nov</td>
                    <td>AMX2502</td>
                    <td>Jan 2027</td>
                    <td>300</td>
                    <td></td>
                    <td>785</td>
                    <td>Invoice 1207</td>
                    <td>SP</td>
                  </tr>
                </tbody>
              </table>
            </TableScroll>
            <p className="ip-small">Sample entries for illustration. Amoxicillin 500mg capsules.</p>
            <p>
              Notice the third line: the newer delivery (batch AMX2502) expires <em>earlier</em> than the stock already on the shelf. This happens more often than people
              expect, and it is exactly why the register needs the batch and expiry columns, not just a total.
            </p>
            <h3>Rules that keep the register trustworthy</h3>
            <ul>
              <li>Enter deliveries before the box goes on the shelf, from the supplier invoice.</li>
              <li>Record issues at least once per session, ideally per prescription.</li>
              <li>Never overwrite a balance. If a count differs, add a correction line with a reason.</li>
              <li>Initial every line, so questions can be traced to a person and a date.</li>
            </ul>
          </section>

          <section id="expiry-register">
            <h2>The expiry register and near-expiry list</h2>
            <p>
              The stock register tells you what you have. The expiry register tells you what you are about to lose. It is a single list of every batch on the shelf,
              sorted by expiry date, with the nearest dates at the top. Review it once a week and act on anything inside your warning window.
            </p>
            <TableScroll label="The expiry register and near-expiry list">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Medicine</th>
                    <th scope="col">Batch</th>
                    <th scope="col">Expiry</th>
                    <th scope="col">Qty</th>
                    <th scope="col">Days left</th>
                    <th scope="col">Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Cetirizine 10mg</td>
                    <td>CTZ118</td>
                    <td>15 Dec 2026</td>
                    <td>120</td>
                    <td className="is-warn">15</td>
                    <td>Issue first, ask supplier about return</td>
                  </tr>
                  <tr>
                    <td>Amoxicillin 500mg</td>
                    <td>AMX2502</td>
                    <td>31 Jan 2027</td>
                    <td>300</td>
                    <td className="is-warn">62</td>
                    <td>Move to front of shelf</td>
                  </tr>
                  <tr>
                    <td>Metformin 500mg</td>
                    <td>MTF771</td>
                    <td>30 Jun 2027</td>
                    <td>600</td>
                    <td>212</td>
                    <td>No action</td>
                  </tr>
                </tbody>
              </table>
            </TableScroll>
            <p className="ip-small">Sample entries for illustration, counted from 30 November 2026.</p>
            <p>
              A practical warning window for a clinic is <strong>60 to 90 days</strong>. Supply-chain guidance for health products commonly suggests flagging items
              several months before expiry; for a small dispensary that turns stock over quickly, 60 days usually leaves enough time to rotate a batch or arrange a
              return. Fast-moving medicines can use a shorter window, slow movers a longer one.
            </p>
          </section>

          <section id="fefo-vs-fifo">
            <h2>FEFO vs FIFO: which one a dispensary should use</h2>
            <p>
              <strong>FIFO (first in, first out)</strong> issues the stock that arrived first. <strong>FEFO (first expired, first out)</strong> issues the stock that
              expires first, whenever it arrived. For most goods the two give the same answer. For medicines they often do not, because distributors ship whatever batch
              they hold, and a delivery received this week can expire before last month&apos;s.
            </p>
            <p>
              Take the amoxicillin example above. FIFO would keep issuing batch AMX2410 (expires April 2027) because it arrived first, while batch AMX2502 (expires
              January 2027) waits behind it and expires. FEFO issues AMX2502 first and uses both batches in time.
            </p>
            <p>
              FEFO is the rule written into good distribution practice guidance in many countries, and Sri Lanka&apos;s National Medicines Regulatory Authority (NMRA)
              describes the same first-expiry, first-out approach in its Good Distribution Practice guideline for medicines. For a clinic dispensary the practical version
              is simple:
            </p>
            <ul>
              <li>Shelve each medicine with the nearest expiry at the front and the newest dates at the back.</li>
              <li>When a delivery arrives, check its expiry against what is already on the shelf before placing it.</li>
              <li>Write the expiry month on the box or bin label in large print, so the dispenser does not need to read the foil.</li>
            </ul>
          </section>

          <section id="reorder-level">
            <h2>Setting a reorder level for each medicine</h2>
            <p>A reorder level is the balance at which you place a new order, so stock arrives before the shelf is empty. A simple formula works for clinics:</p>
            <div className="ip-note">Reorder level = (average daily use &times; supplier lead time in days) + safety stock</div>
            <p>
              <strong>Example:</strong> if the clinic dispenses about 40 Paracetamol 500mg tablets a day, the distributor delivers in 3 days, and you want 2 days of
              buffer (80 tablets), the reorder level is (40 &times; 3) + 80 = <strong>200 tablets</strong>. When the register balance reaches 200, order.
            </p>
            <p>
              Work out daily use from the last four to eight weeks of issues in the register, not from memory. Revisit the levels every few months, because demand for
              some medicines rises and falls with the season.
            </p>
            <p>
              Do not over-correct by buying large quantities of slow movers to save on ordering. Excess stock is the main source of expiry losses, so order no more than
              you can dispense comfortably before the batch&apos;s expiry date.
            </p>
          </section>

          <section id="excel">
            <h2>Running it in Excel, and where Excel breaks</h2>
            <p>For a small dispensary, a spreadsheet is a reasonable step up from a paper book. A layout that works:</p>
            <ul>
              <li>
                <strong>A Movements sheet</strong> with the same columns as the paper register: date, medicine, batch, expiry, received, issued, reference.
              </li>
              <li>
                <strong>A Batches sheet</strong> with one row per medicine and batch, where the balance is calculated with a formula such as{" "}
                <code>=SUMIFS(Received,Batch,A2)-SUMIFS(Issued,Batch,A2)</code>.
              </li>
              <li>
                <strong>A Days left column</strong> with <code>=C2-TODAY()</code>, and conditional formatting that turns the cell amber under 90 and red under 60.
              </li>
              <li>
                <strong>A Reorder flag</strong> that compares the total balance per medicine against its reorder level.
              </li>
            </ul>
            <p>
              Excel fails in the same place paper does: it is only as accurate as the last time someone typed in the issues. In a busy evening session nobody updates a
              spreadsheet after every patient, so the balances lag behind the shelf. Shared files also get overwritten, and nothing warns the doctor at the moment of
              prescribing that an item is low.
            </p>
          </section>

          <section id="expired-stock">
            <h2>What to do with expired stock</h2>
            <ol>
              <li>
                <strong>Remove it from the dispensing shelf immediately</strong> and keep it in a clearly marked &quot;Expired: do not dispense&quot; box, away from
                usable stock.
              </li>
              <li>
                <strong>Record it</strong> in the register as a correction line (quantity, batch, reason: expired), so the balance stays correct and you can see your
                losses over time.
              </li>
              <li>
                <strong>Ask the supplier about returns</strong> for near-expiry or expired items. Return terms vary between distributors and are not guaranteed, so agree
                them when you set up the account rather than when the stock has already expired.
              </li>
              <li>
                <strong>Dispose of it safely.</strong> Do not put medicines in household waste or drains. The NMRA has published a guideline on the safe disposal of
                expired and unwanted pharmaceuticals; check the current version on the NMRA website for the method that applies to your clinic.
              </li>
            </ol>
            <p>Track the value of what you write off each month. It is the clearest measure of whether your stock routine is working.</p>
          </section>

          <section id="routine">
            <h2>A weekly and monthly stock routine</h2>
            <div className="ip-cards">
              <div className="ip-card hx-edge">
                <h3>Every session</h3>
                <ul>
                  <li>Enter deliveries before shelving</li>
                  <li>Record issues before closing</li>
                  <li>Note anything that ran out</li>
                </ul>
              </div>
              <div className="ip-card hx-edge">
                <h3>Every week</h3>
                <ul>
                  <li>Review the near-expiry list</li>
                  <li>Spot-count the top 10 movers</li>
                  <li>Place orders for items at reorder level</li>
                </ul>
              </div>
              <div className="ip-card hx-edge">
                <h3>Every month</h3>
                <ul>
                  <li>Full physical count</li>
                  <li>Correct and explain differences</li>
                  <li>Total the value written off</li>
                </ul>
              </div>
            </div>
          </section>

          <section id="software">
            <h2>When to move stock management into software</h2>
            <p>
              The registers above work if they are kept up to date. The weak point is always the same: issues are recorded after the fact. Clinic software removes that
              step by deducting stock as part of prescribing. When the doctor confirms a prescription, the dispensed quantity comes off the batch automatically, so the
              balance is correct without anyone typing it in.
            </p>
            <p>
              In Suwenzo, the doctor sees the live shelf count beside each medicine while prescribing, the dispensary screen receives the prescription within seconds, and
              batches nearing expiry are flagged 60 days ahead. You can read how this works on the{" "}
              <Link href="/features/stock-and-expiry">medicine stock and expiry tracking</Link> page, or see the full workflow for{" "}
              <Link href="/for/clinics-with-dispensary">clinic dispensary software</Link>. Whichever route you choose, the habits in this guide (batch-level records,
              FEFO, a weekly expiry review and reorder levels) are what keep the shelf and the record in step.
            </p>
          </section>

          <section id="faqs">
            <h2>Frequently asked questions about medicine stock management</h2>
            <HomeFaqAccordion items={postFaqs} />
          </section>
        </Article>

        <Cta
          title="See live stock and expiry alerts in a 20-minute demo"
          href={whatsappUrl}
          links={[
            ["/blog", "All guides"],
            ["/features/stock-and-expiry", "Stock and Expiry"],
            ["/for/clinics-with-dispensary", "Clinics with a Dispensary"],
          ]}
        >
          Watch a prescription deduct stock from the right batch, and see the 60-day expiry list for a sample dispensary.
        </Cta>
      </Shell>
    </>
  );
}
