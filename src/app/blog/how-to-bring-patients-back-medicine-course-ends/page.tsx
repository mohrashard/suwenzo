import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import Shell from "@/components/inner/Shell";
import PageHero from "@/components/inner/PageHero";
import { Article, Cta } from "@/components/inner/parts";
import { buildMetadata } from "@/lib/metadata";
import { getBreadcrumbSchema, getBlogPostingSchema, buildGraphSchema } from "@/lib/schemas";
import { BRAND } from "@/content/site";
import { getBlogPost } from "@/content/blog";
import { getWhatsAppRedirectUrl } from "@/lib/site";

const post = getBlogPost("how-to-bring-patients-back-medicine-course-ends")!;

export const metadata: Metadata = buildMetadata({
  title: "How to Bring Patients Back When Medicine Ends",
  description: post.description,
  path: `/blog/${post.slug}`,
  ogImage: "/og-blog.png",
  noindex: !post.published,
});

export default function HowToBringPatientsBackPostPage() {
  const whatsappUrl = getWhatsAppRedirectUrl("blog-retention", "demo");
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
  ]);

  return (
    <>
      <JsonLd data={graphSchema} />
      <Shell>
        <PageHero
          crumbs={[["/blog", "Blog"]]}
          here="Patient Retention Guide"
          kicker="Patient Retention"
          title={post.title}
          long
          meta={
            <>
              {post.readingTime} &bull; Published October 2026 &bull; Author: <strong>{post.author}</strong> &bull; Last updated: {BRAND.lastUpdated}
            </>
          }
        />

        <Article
          intro={
            <p>
              Sri Lankan private clinics bring patients back for necessary follow-ups by capturing one-tap WhatsApp consent during consultations and triggering automated
              reminders when their prescribed medication course ends.
            </p>
          }
        >
          <p>
            In Sri Lankan outpatient care, patients frequently stop taking maintenance drugs or skip scheduled reviews once their acute symptoms ease. Without manual
            phone calls, automated messaging bridges this follow-up gap.
          </p>

          {post.outline?.map((sec, idx) => (
              <section key={idx}>
                <h2>{sec.heading}</h2>
                <p>{sec.summary}</p>
              </section>
            ))}
        </Article>

        <Cta
          title="See it in your clinic in 20 minutes"
          href={whatsappUrl}
          links={[
            [post.relatedFeaturePath, post.relatedFeatureAnchor],
            [post.relatedPracticePath, post.relatedPracticeAnchor],
          ]}
        >
          Book a short demo and watch a prescription reach the dispensary screen, then the label print.
        </Cta>
      </Shell>
    </>
  );
}
