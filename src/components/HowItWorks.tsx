import Link from "next/link";
import Words from "@/components/home/Words";
import StepsPanel from "@/components/home/StepsPanel";

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="hx-sec is-tint">
      <div className="hx-head" data-reveal="">
        <h2><Words text="How Suwenzo works: from prescription to follow-up" /></h2>
        <p>One connected flow, built for evening sessions of thirty to fifty patients.</p>
      </div>
      <StepsPanel />
      <p className="hx-center">
        <Link href="/how-it-works" className="hx-link">See the full walkthrough</Link>
      </p>
    </section>
  );
}
