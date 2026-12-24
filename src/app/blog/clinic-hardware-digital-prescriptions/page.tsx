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

const post = getBlogPost("clinic-hardware-digital-prescriptions")!;

export const metadata: Metadata = buildMetadata({
  title: "Clinic Hardware for Digital Prescriptions",
  description: post.description,
  path: `/blog/${post.slug}`,
  ogImage: "/og-blog.png",
  noindex: !post.published,
});

export default function ClinicHardwarePostPage() {
  const whatsappUrl = getWhatsAppRedirectUrl("blog-hardware", "demo");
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
          here="Hardware Guide"
          kicker="Clinic Equipment"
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
              Sri Lankan outpatient clinics need only three pieces of hardware for digital prescribing: an everyday tablet or laptop for the doctor, a direct thermal
              label printer for drug packets, and a standard internet connection.
            </p>
          }
        >
          <p>
            Transitioning to digital prescriptions does not require costly medical servers or specialized terminals. Modern web architecture allows doctors to prescribe
            from lightweight hardware already in widespread use across Sri Lanka.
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
