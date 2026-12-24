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

const post = getBlogPost("paper-vs-digital-prescriptions-sri-lanka")!;

export const metadata: Metadata = buildMetadata({
  title: "Paper vs Digital Prescriptions in Sri Lankan Clinics",
  description: post.description,
  path: `/blog/${post.slug}`,
  ogImage: "/og-blog.png",
  noindex: !post.published,
});

export default function PaperVsDigitalPostPage() {
  const whatsappUrl = getWhatsAppRedirectUrl("blog-prescriptions", "demo");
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
          here="Prescriptions Guide"
          kicker="Clinical Workflow"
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
              In Sri Lankan outpatient clinics, switching from paper prescriptions to digital prescribing eliminates handwriting transcription errors, enables instant
              thermal packet label printing, and connects consultation desks directly to the dispensary counter in seconds.
            </p>
          }
        >
          <p>
            In busy private practices across Colombo and provincial medical centres, handwritten prescription slips remain a major source of operational delays. This
            guide examines how digital systems compare to carbon copies and manual envelope transcription.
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
