/** Native disclosure widgets: no JavaScript, and the shared name keeps one answer open at a time */
export default function HomeFaqAccordion({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <div className="hx-acc">
      {items.map((faq) => (
        <details key={faq.question} name="home-faq">
          <summary>
            <h3>{faq.question}</h3>
            <i aria-hidden="true" />
          </summary>
          <p>{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
