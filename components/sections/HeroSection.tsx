import type { HeroData } from '@/data/portfolio';

type HeroSectionProps = {
  data: HeroData;
};

export function HeroSection({ data }: HeroSectionProps) {
  return (
    <section className="hero" id="hero">
      <div className="hero-grid-lines" />
      <div className="hero-glow" />
      <div className="hero-content">
        <p className="hero-badge">
          <span className="dot" />
          {data.badge}
        </p>
        <h1 className="hero-name">
          {data.headingLine1}
          <span className="line2">{data.headingLine2}</span>
        </h1>
        <p className="hero-desc">{data.description}</p>
        <div className="hero-cta">
          <a href={data.primaryCta.href} className="btn-primary">
            {data.primaryCta.label}
            <span aria-hidden>↗</span>
          </a>
          <a href={data.secondaryCta.href} className="btn-secondary">
            {data.secondaryCta.label}
            <span className="arrow">→</span>
          </a>
        </div>
      </div>
      <div className="hero-scroll">
        <div className="scroll-line" />
        scroll
      </div>
    </section>
  );
}
