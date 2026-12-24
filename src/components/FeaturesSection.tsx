import Link from "next/link";
import SpotCard from "@/components/home/SpotCard";
import Words from "@/components/home/Words";
import { FEATURES } from "@/content/site";

export default function FeaturesSection() {
  return (
    <section id="features" className="hx-sec">
      <div className="hx-head" data-reveal="">
        <h2><Words text="Clinic software features: records, prescriptions, stock and reminders" /></h2>
        <p>Start with the connected core. Every consultation, prescription and packet in one system.</p>
      </div>
      <div className="hx-spot" data-glow="">
        {FEATURES.map((f) => (
          <SpotCard key={f.id} id={f.id} title={f.name} text={f.shortDescription} href={f.path} link="Learn more" />
        ))}
      </div>
      <p className="hx-billing">
        <strong>Billing and receipts:</strong> For practices that need front-desk payment collection, Suwenzo includes simple billing calculations and printed thermal receipts.{" "}
        <Link href="/features" className="hx-link">Compare all features</Link>
      </p>
    </section>
  );
}
