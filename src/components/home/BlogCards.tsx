import Link from "next/link";
import Words from "@/components/home/Words";
import { BLOG_POSTS } from "@/content/blog";

export default function BlogCards() {
  const posts = BLOG_POSTS.filter((p) => p.published).slice(0, 3);
  return (
    <section className="hx-sec hx-blog">
      <div className="hx-blog-head" data-reveal="">
        <h2><Words text="Guides for Sri Lankan clinics" from={0.4} /></h2>
        <Link href="/blog" className="hx-btn hx-btn-ghost">View all guides</Link>
      </div>
      <div className="hx-blog-row" data-glow="">
        {posts.map((p) => (
          <article key={p.slug} className="hx-edge" data-glow-item="">
            <h3><Link href={`/blog/${p.slug}`}>{p.title}</Link></h3>
            <p>{p.description}</p>
            <small>{p.readingTime}</small>
          </article>
        ))}
      </div>
    </section>
  );
}
