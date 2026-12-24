import Link from "next/link";
import Button from "@/components/home/Button";
import Words from "@/components/home/Words";
import HomeFaqAccordion from "@/components/HomeFaqAccordion";
import { getWhatsAppRedirectUrl } from "@/lib/site";

type SectionProps = {
  title: string;
  lead?: React.ReactNode;
  /** The lead answers the heading directly, so it gets more weight */
  answer?: boolean;
  /** Centred heading with the content underneath. Default is heading left, content right. */
  wide?: boolean;
  children: React.ReactNode;
};

export function Section({ title, lead, answer, wide, children }: SectionProps) {
  const text = lead && <p className={answer ? "ip-answer" : undefined}>{lead}</p>;
  if (wide) {
    return (
      <section className="hx-sec">
        <div className="hx-head" data-reveal="">
          <h2><Words text={title} from={0.45} /></h2>
          {text}
        </div>
        <div className="ip-wide">{children}</div>
      </section>
    );
  }
  return (
    <section className="hx-sec">
      <div className="ip-split">
        <div className="ip-side" data-reveal="">
          <h2><Words text={title} from={0.45} /></h2>
          {text}
        </div>
        <div className="ip-main">{children}</div>
      </div>
    </section>
  );
}

/** Pointer-lit cards. They share the row evenly, or stack when the column is narrow. */
export function Cards({ children }: { children: React.ReactNode }) {
  return <div className="ip-cards" data-glow="">{children}</div>;
}

export function Card({ tag, title, warn, children }: { tag?: string; title: string; warn?: boolean; children: React.ReactNode }) {
  return (
    <div className="ip-card hx-edge" data-glow-item="" style={warn ? ({ "--hue": "245 158 11" } as React.CSSProperties) : undefined}>
      {tag && <p className={warn ? "ip-tag is-warn" : "ip-tag"}>{tag}</p>}
      <h3>{title}</h3>
      <div>{children}</div>
    </div>
  );
}

/** Numbered line, same as the home page onboarding */
export function Steps({ items }: { items: { tag?: string; title?: string; text: React.ReactNode }[] }) {
  return (
    <ol className="hx-line" data-reveal="" style={{ "--n": items.length } as React.CSSProperties}>
      {items.map((s, i) => (
        <li key={i} style={{ "--i": i } as React.CSSProperties}>
          <small>{s.tag ?? `Step ${i + 1}`}</small>
          {s.title && <h3>{s.title}</h3>}
          <p>{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function Faq({ title, items }: { title: string; items: { question: string; answer: string }[] }) {
  return (
    <section className="hx-sec">
      <div className="hx-faq">
        <div className="hx-faq-copy" data-reveal="">
          <h2><Words text={title} from={0.45} /></h2>
          <div className="hx-actions">
            <Link href="/faq" className="hx-btn hx-btn-ghost">See all questions</Link>
            <a href={getWhatsAppRedirectUrl("faq-section", "question")} rel="nofollow noopener" className="hx-link">Ask us on WhatsApp</a>
          </div>
        </div>
        <HomeFaqAccordion items={items.map(({ question, answer }) => ({ question, answer }))} />
      </div>
    </section>
  );
}

type CtaProps = { title: string; href: string; button?: string; links?: [href: string, label: string][]; children: React.ReactNode };

export function Cta({ title, href, button = "Book a 20-minute demo", links = [], children }: CtaProps) {
  return (
    <section className="hx-sec hx-final ip-cta">
      <div className="hx-offer">
        <h2>{title}</h2>
        <div>
          <p>{children}</p>
          <div className="hx-actions">
            <Button href={href}>{button}</Button>
          </div>
          {links.length > 0 && (
            <p className="ip-related">
              {links.map(([to, label]) => (
                <Link key={to} href={to}>{label}</Link>
              ))}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

/** Wide tables scroll inside their own frame, by touch or keyboard */
export function TableScroll({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="ip-scroll" role="region" aria-label={label} tabIndex={0}>
      {children}
    </div>
  );
}

/** Long-form page: contents on the left that follow along, text on the right */
export function Article({ toc, intro, children }: { toc?: readonly (readonly [id: string, label: string])[]; intro?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className={`hx-sec ip-read${toc ? "" : " no-toc"}`}>
      <div className="ip-progress" aria-hidden="true" />
      {toc && (
        <details className="ip-toc">
          <summary><h2>Table of Contents</h2></summary>
          <nav aria-label="Table of Contents" data-spy="">
            <ol>
              {toc.map(([id, label]) => (
                <li key={id}><a href={`#${id}`}>{label}</a></li>
              ))}
            </ol>
          </nav>
        </details>
      )}
      <div className="ip-text">
        {intro && <div className="ip-lead">{intro}</div>}
        <article className="ip-prose">{children}</article>
      </div>
    </section>
  );
}
