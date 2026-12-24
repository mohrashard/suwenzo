import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Shell from "@/components/inner/Shell";
import PageHero from "@/components/inner/PageHero";
import { Cta } from "@/components/inner/parts";
import { buildMetadata } from "@/lib/metadata";
import { getBreadcrumbSchema, buildGraphSchema } from "@/lib/schemas";
import { BRAND } from "@/content/site";
import { getPublishedBlogPosts } from "@/content/blog";
import { getWhatsAppRedirectUrl } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Clinic Management Blog for Sri Lankan Practices | Suwenzo",
  description: "Practical guides for private clinics in Sri Lanka: digital prescriptions, dispensary stock, patient follow-up and data protection.",
  path: "/blog",
  ogImage: "/og-blog.png",
});

export default function BlogIndexPage() {
  const whatsappUrl = getWhatsAppRedirectUrl("blog-index", "demo");

  const graphSchema = buildGraphSchema([
    getBreadcrumbSchema([
      { name: "Home", item: "/" },
      { name: "Blog", item: "/blog" },
    ]),
    {
      "@type": "CollectionPage",
      "@id": `${BRAND.canonicalUrl}/blog#webpage`,
      url: `${BRAND.canonicalUrl}/blog`,
      name: "Clinic management guides for Sri Lankan practices",
      description: "Practical guides for private clinics in Sri Lanka: digital prescriptions, dispensary stock, patient follow-up and data protection.",
      isPartOf: {
        "@id": `${BRAND.canonicalUrl}/#website`,
      },
    },
  ]);

  return (
    <>
      <JsonLd data={graphSchema} />
      <Shell>
        <PageHero
          here="Blog"
          meta={
            <a href="/rss.xml" target="_blank" rel="alternate" type="application/rss+xml" className="hx-link">
              RSS Feed
            </a>
          }
          kicker="Articles &amp; Practical Guides"
          title="Clinic management guides for Sri Lankan practices"
        >
          Practical operational guides for doctors, clinic owners, and dispensaries in Sri Lanka, covering digital prescribing, shelf inventory, and patient follow-up.
        </PageHero>

        <section className="hx-sec">
          <div className="ip-posts" data-glow="">
            {getPublishedBlogPosts().map((post) => (
              <article key={post.slug} className="ip-post hx-edge" data-glow-item="">
                <p className="ip-tag">{post.primaryKeyword}</p>
                <h2>
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p>{post.description}</p>
                <div className="ip-post-foot">
                  <b>{post.isFull ? "Read full guide" : "Read article"}</b>
                  <span>{post.readingTime}</span>
                  <span>By {post.author}</span>
                  <span>Updated {post.dateModified.split("T")[0]}</span>
                </div>
              </article>
            ))}
          </div>
          <div className="ip-posts ip-hubs" data-glow="">
            <article className="ip-post hx-edge" data-glow-item="">
              <h2>
                <Link href="/features">Explore Software Features</Link>
              </h2>
              <p>Patient records, digital prescriptions, live stock tracking, and WhatsApp follow-up.</p>
            </article>
            <article className="ip-post hx-edge" data-glow-item="">
              <h2>
                <Link href="/for">Explore Practice Configurations</Link>
              </h2>
              <p>Tailored setups for solo doctors, dispensary clinics, and multi-doctor centres.</p>
            </article>
          </div>
        </section>

        <Cta title="See Suwenzo in your clinic in 20 minutes" href={whatsappUrl} button="Book a clinic demo">
          We configure your medicine list, set up the label printer, and train your staff. Most Colombo clinics start within 48 hours.
        </Cta>
      </Shell>
    </>
  );
}
