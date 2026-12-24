/**
 * Heading text that rises word by word out of a mask, drifting from navy to brand blue.
 * The motion needs a data-reveal parent; without one the text is simply there. `from` is where on the line the blue starts, 0 to 1.
 */
export default function Words({ text, from = 0.35 }: { text: string; from?: number }) {
  const words = text.split(" ");
  return words.map((w, i) => {
    const pos = words.length > 1 ? i / (words.length - 1) : 1;
    const mix = Math.round(Math.max(0, (pos - from) / (1 - from)) * 100);
    return (
      <span key={i}>
        <span className="hx-w">
          <span style={{ "--i": i, color: `color-mix(in oklab, var(--hx-blue) ${mix}%, var(--hx-ink))` } as React.CSSProperties}>
            {w}
          </span>
        </span>
        {i < words.length - 1 ? " " : null}
      </span>
    );
  });
}
