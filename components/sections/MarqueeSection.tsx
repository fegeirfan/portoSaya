type MarqueeSectionProps = {
  items: string[];
};

export function MarqueeSection({ items }: MarqueeSectionProps) {
  const loopItems = [...items, ...items];

  return (
    <section className="marquee-section" aria-label="Tech marquee">
      <div className="marquee-track">
        {loopItems.map((item, index) => (
          <span className="marquee-item" key={`${item}-${index}`}>
            {item}
            <span className="marquee-dot" />
          </span>
        ))}
      </div>
    </section>
  );
}
