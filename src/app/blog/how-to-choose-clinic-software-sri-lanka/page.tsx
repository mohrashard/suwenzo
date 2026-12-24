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

const post = getBlogPost("how-to-choose-clinic-software-sri-lanka")!;

export const metadata: Metadata = buildMetadata({
  title: "How to Choose Clinic Software in Sri Lanka: Checklist",
  description: post.description,
  path: `/blog/${post.slug}`,
  ogImage: "/og-blog.png",
  noindex: !post.published,
});

export default function HowToChooseClinicSoftwarePage() {
  const whatsappUrl = getWhatsAppRedirectUrl("blog-checklist", "demo");
  const postUrl = `${BRAND.canonicalUrl}/blog/${post.slug}`;

  const postFaqs = [
    {
      question: "How fast should prescribing take in outpatient clinic software?",
      answer:
        "Prescribing on a clinic system should take less than 30 seconds per consultation. If entering a prescription requires navigating multiple nested tabs or typing identical instructions repeatedly, the software will slow down busy evening outpatient sessions in Sri Lanka.",
    },
    {
      question: "Do Sri Lankan clinics need complex hospital management software?",
      answer:
        "No. Private outpatient medical practices in Sri Lanka do not need hospital management systems built for multi-floor inpatient wards and billing departments. They need focused clinic software that connects the doctor's desk, patient records and dispensary in one system.",
    },
    {
      question: "Can clinic software operate without local desktop installation?",
      answer:
        "Yes. Modern clinic software runs directly inside standard web browsers on tablets and laptops. This eliminates local server maintenance, operating system installation issues, and manual backup routines.",
    },
  ];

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
          here="Clinic Software Checklist"
          kicker="Practice Operations"
          title={post.title}
          long
          meta={
            <>
              {post.readingTime} &bull; Published October 2026 &bull; Author: <strong>{post.author}</strong> &bull; Last updated: {BRAND.lastUpdated}
            </>
          }
        />

        <Article
          toc={[
            ["outpatient-reality", "The outpatient consultation reality in Sri Lanka"],
            ["speed-test", "Requirement 1: The 30-second prescribing speed test"],
            ["dispensary-loop", "Requirement 2: Closed-loop dispensary and thermal label printing"],
            ["stock-visibility", "Requirement 3: Live shelf stock visibility before prescribing"],
            ["patient-retention", "Requirement 4: Follow-up continuity and WhatsApp messaging"],
            ["onboarding-support", "Requirement 5: Hands-on onboarding and hardware compatibility"],
            ["evaluation-checklist", "Summary evaluation checklist for doctors"],
            ["faqs", "Frequently asked questions"],
          ]}
          intro={
            <p>
              Choosing clinic software in Sri Lanka requires evaluating five core capabilities: rapid tablet prescribing in under thirty seconds, instant patient history
              search by mobile number, automated thermal packet label printing, real-time dispensary shelf stock visibility, and consent-based WhatsApp reminders.
              Selecting lightweight outpatient software instead of bloated hospital hospital management systems prevents consultation slowdowns and ensures your dispenser
              adopts the system smoothly within 48 hours.
            </p>
          }
        >
          <section id="outpatient-reality">
            <h2>The outpatient consultation reality in Sri Lanka</h2>
            <p>
              Private medical practices across Sri Lanka operate under distinct physical constraints. Unlike institutional government teaching hospitals or multi-story
              private hospital complexes with dedicated IT teams and billing clerks, private outpatient clinics thrive on personal physician efficiency. A solo general
              practitioner in Colombo, Gampaha, or Kandy frequently examines thirty to fifty patients during a single evening surgery lasting three to four hours.
            </p>
            <p>
              In this demanding environment, software that introduces cumbersome modal dialogs, mandatory diagnostic coding trees, or delayed search bars will fail
              immediately. A doctor cannot spend three minutes clicking check-boxes while an anxious patient describes symptoms across the desk. For general
              practitioners, selecting the right <Link href="/for/solo-doctors">solo doctor software in Sri Lanka</Link> is about protecting consultation flow rather than
              collecting bureaucratic administrative metrics.
            </p>
          </section>

          <section id="speed-test">
            <h2>Requirement 1: The 30-second prescribing speed test</h2>
            <p>
              The first criterion when evaluating clinic software is prescribing velocity. A viable system must allow a doctor to retrieve the patient dossier and
              finalize a three-drug prescription in under thirty seconds.
            </p>
            <p>Test this directly during your product demonstration:</p>
            <ul>
              <li>
                <strong>Mobile number search:</strong> Can you look up a patient simply by typing the last four digits of their phone number, or does the system force you
                to search through slow dropdown lists?
              </li>
              <li>
                <strong>Fuzzy generic and brand search:</strong> If you begin typing &quot;amox&quot;, does the system instantly suggest Amoxicillin 500mg capsules with
                standard dosage options?
              </li>
              <li>
                <strong>Single-tap confirmation:</strong> Can you select dosage frequency and treatment duration without navigating through multiple sub-menus?
              </li>
            </ul>
            <p>
              If a platform requires more than thirty seconds of typing per patient, your waiting room queue will back up into the street before the first hour of your
              evening surgery finishes.
            </p>
          </section>

          <section id="dispensary-loop">
            <h2>Requirement 2: Closed-loop dispensary and thermal label printing</h2>
            <p>
              In Sri Lankan clinics with an attached pharmacy counter, handwriting errors between the consultation room and dispensary represent the single largest
              operational hazard. When doctors scribble rushed cursive instructions on paper pads, dispensary assistants are forced to interpret unclear abbreviations or
              rewrite dosage instructions manually onto paper envelopes.
            </p>
            <p>
              A modern <Link href="/features/digital-prescriptions">digital prescription software</Link> system must create an instantaneous bridge between the
              doctor&apos;s tablet and the dispensary screen:
            </p>
            <ul>
              <li>
                <strong>Instant transmission:</strong> The order must appear on the dispensary screen within seconds of the doctor tapping confirm.
              </li>
              <li>
                <strong>Automatic thermal packet labels:</strong> The software must trigger clear, smudge-resistant thermal adhesive labels containing the patient name,
                drug name, dosage frequency, and duration.
              </li>
              <li>
                <strong>Eliminating cursive handwriting:</strong> Clear printed labels ensure that elderly patients and parents understand exactly when and how to
                administer medications at home.
              </li>
            </ul>
          </section>

          <section id="stock-visibility">
            <h2>Requirement 3: Live shelf stock visibility before prescribing</h2>
            <p>
              Few clinical occurrences are more disruptive than prescribing an antibiotic course only to have the dispensary assistant interrupt your next consultation
              five minutes later to inform you that the clinic ran out of that brand yesterday. The doctor must apologize to the current patient, recall the previous
              patient, and rewrite the prescription.
            </p>
            <p>
              Effective clinic management software avoids this embarrassment by displaying physical shelf counts directly beside each medication on the prescribing
              screen. As soon as the dispensary fulfills an order, inventory balances deduct automatically in real time. Furthermore, the system should monitor batch
              expiries, issuing 60-day warning alerts so near-expiry stock is rotated or returned to pharmaceutical suppliers before becoming a financial write-off.
            </p>
          </section>

          <section id="patient-retention">
            <h2>Requirement 4: Follow-up continuity and WhatsApp messaging</h2>
            <p>
              In private practice, patient retention depends on perceived clinical care. When acute symptoms subside after three days of a five-day antibiotic regimen,
              many patients stop taking their medication. Similarly, hypertensive and diabetic patients frequently delay their monthly review consultations until they
              experience renewed discomfort.
            </p>
            <p>Your clinic software should provide automated follow-up communication through channels patients actually check:</p>
            <ul>
              <li>
                <strong>WhatsApp communication:</strong> In Sri Lanka, patients rarely check SMS or email. WhatsApp messages achieve near-universal open rates.
              </li>
              <li>
                <strong>One-tap consent capture:</strong> Software must allow doctors or receptionists to capture explicit patient consent with a single tap during
                consultation to ensure regulatory compliance.
              </li>
              <li>
                <strong>Course conclusion timing:</strong> Reminders should schedule automatically based on the duration of the prescription, sending polite return
                reminders when treatment ends.
              </li>
            </ul>
          </section>

          <section id="onboarding-support">
            <h2>Requirement 5: Hands-on onboarding and hardware compatibility</h2>
            <p>
              The primary reason medical software deployments fail is lack of onboarding support. If a software vendor hands you an empty database and expects a busy
              doctor to spend entire weekends manually typing five hundred pharmaceutical brands and stock quantities, the system will never go live.
            </p>
            <p>Demand full-service onboarding:</p>
            <ul>
              <li>
                <strong>Inventory entry assistance:</strong> Ensure the vendor enters your existing stock list and batch dates for you before your initial session.
              </li>
              <li>
                <strong>Thermal printer pairing:</strong> The provider must configure thermal printer drivers and align label dimensions directly at your clinic.
              </li>
              <li>
                <strong>In-person staff training:</strong> Your dispensary assistant must receive hands-on training so they feel confident operating the queue without
                panic during peak evening sessions.
              </li>
              <li>
                <strong>Hardware freedom:</strong> Look for web-based software that runs on consumer iPads, Android tablets, or standard laptops rather than requiring
                expensive proprietary medical terminals.
              </li>
            </ul>
          </section>

          <section id="evaluation-checklist">
            <h2>Summary evaluation checklist for doctors</h2>
            <p>Before signing a contract or paying upfront subscription fees, evaluate your prospective software vendor against this 10-point checklist:</p>
            <TableScroll label="Summary evaluation checklist for doctors">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Evaluation Criteria</th>
                    <th scope="col">Target Standard</th>
                    <th scope="col">Why It Matters</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Prescribing Speed</th>
                    <td>Under 30 seconds</td>
                    <td>Prevents waiting room backlog</td>
                  </tr>
                  <tr>
                    <th scope="row">Dispensary Queue</th>
                    <td>Real-time sync</td>
                    <td>Eliminates handwriting delays</td>
                  </tr>
                  <tr>
                    <th scope="row">Label Printing</th>
                    <td>Auto thermal sticker</td>
                    <td>Legible patient instructions</td>
                  </tr>
                  <tr>
                    <th scope="row">Stock Visibility</th>
                    <td>On prescribing screen</td>
                    <td>Avoids prescribing empty stock</td>
                  </tr>
                  <tr>
                    <th scope="row">Expiry Alerts</th>
                    <td>60-day early warnings</td>
                    <td>Reduces drug wastage losses</td>
                  </tr>
                  <tr>
                    <th scope="row">Follow-up Reminders</th>
                    <td>Consent-based WhatsApp</td>
                    <td>Improves care continuity</td>
                  </tr>
                  <tr>
                    <th scope="row">Setup Speed</th>
                    <td>Within 48 hours</td>
                    <td>Minimizes clinic disruption</td>
                  </tr>
                </tbody>
              </table>
            </TableScroll>
          </section>

          <section id="faqs">
            <h2>Frequently asked questions about choosing clinic software</h2>
            <HomeFaqAccordion items={postFaqs} />
          </section>
        </Article>

        <Cta
          title="See it in your clinic in 20 minutes"
          href={whatsappUrl}
          links={[
            ["/features/digital-prescriptions", "Digital Prescriptions"],
            ["/for/solo-doctors", "Solo Doctor Software"],
          ]}
        >
          Book a short demo and watch a prescription reach the dispensary screen, then the label print.
        </Cta>
      </Shell>
    </>
  );
}
