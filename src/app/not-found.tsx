import { getWhatsAppRedirectUrl } from "@/lib/site";
import Shell from "@/components/inner/Shell";
import Button from "@/components/home/Button";

export default function NotFound() {
  const whatsappUrl = getWhatsAppRedirectUrl("404", "question");

  return (
    <Shell>
      <section className="hx-hero ip-hero ip-lost">
        <div className="hx-hero-bg" aria-hidden="true">
          <div className="hx-grid" />
          <i /><i /><i /><i />
        </div>
        <div className="hx-hero-body">
          <p className="ip-lost-num" aria-hidden="true">404</p>
          <h1>Page Not Found</h1>
          <p className="hx-hero-sub">
            The page you are looking for doesn&apos;t exist or may have been moved. You can navigate back to key parts of Suwenzo below:
          </p>
          <div className="hx-actions">
            <Button href="/">Back to Home</Button>
            <Button href="/features" ghost>Explore Features</Button>
            <Button href="/faq" ghost>FAQ Directory</Button>
          </div>
          <p className="ip-meta">
            Need direct help with your clinic?{" "}
            <a href={whatsappUrl} rel="nofollow noopener" className="hx-link">Chat with us on WhatsApp</a>
          </p>
        </div>
      </section>
    </Shell>
  );
}
