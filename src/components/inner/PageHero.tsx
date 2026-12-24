import Link from "next/link";
import Button from "@/components/home/Button";
import Words from "@/components/home/Words";

type Props = {
  /** Trail before the current page. Home is added for you. */
  crumbs?: [href: string, label: string][];
  here: string;
  kicker: string;
  title: string;
  /** Where on the title the blue starts, 0 to 1 */
  from?: number;
  /** First line under the title, in ink */
  lead?: React.ReactNode;
  children?: React.ReactNode;
  meta?: React.ReactNode;
  /** WhatsApp link for the main button */
  demo?: string;
  /** Product scene. Turns the hero into two columns. */
  art?: React.ReactNode;
  /** Longer titles, for guides and legal pages */
  long?: boolean;
};

export default function PageHero({ crumbs = [], here, kicker, title, from = 0.4, lead, children, meta, demo, art, long }: Props) {
  return (
    <section className={`hx-hero ip-hero${art ? " has-art" : ""}${long ? " is-long" : ""}`}>
      <div className="hx-hero-bg" aria-hidden="true">
        <div className="hx-grid" />
        <i /><i /><i /><i />
      </div>
      <div className="hx-hero-body">
        <div>
          <nav aria-label="Breadcrumb" className="ip-crumbs">
            <Link href="/">Home</Link>
            {crumbs.map(([href, label]) => (
              <Link key={href} href={href}>{label}</Link>
            ))}
            <span aria-current="page">{here}</span>
          </nav>
          <p className="hx-hero-kicker">{kicker}</p>
          <h1><Words text={title} from={from} /></h1>
          {lead && <p className="hx-hero-sub is-lead">{lead}</p>}
          {children && <div className="hx-hero-sub">{children}</div>}
          {demo && (
            <div className="hx-actions">
              <Button href={demo}>Book a 20-minute demo</Button>
            </div>
          )}
          {meta && <p className="ip-meta">{meta}</p>}
        </div>
        {art}
      </div>
    </section>
  );
}
