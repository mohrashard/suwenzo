import Words from "@/components/home/Words";
import PracticeTable from "@/components/home/PracticeTable";

export default function WhoAndWhySection() {
  return (
    <section id="who-its-for" className="hx-sec is-tint">
      <div className="hx-head" data-reveal="">
        <h2><Words text="Software for solo doctors, dispensary clinics and multi-doctor centres" from={0.45} /></h2>
        <p>Suwenzo fits the outpatient workflow of your practice without forcing you to change how you practise medicine.</p>
      </div>
      <PracticeTable />
    </section>
  );
}
