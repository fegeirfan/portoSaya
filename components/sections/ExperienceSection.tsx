import type { Experience } from '@/data/portfolio';
import { SectionHeading } from '@/components/ui/SectionHeading';

type ExperienceSectionProps = {
  items: Experience[];
};

export function ExperienceSection({ items }: ExperienceSectionProps) {
  return (
    <section className="experience-section" id="experience">
      <SectionHeading label="Perjalanan" title={'Pengalaman<br/>Kerja'} />
      <div className="exp-list">
        {items.map((item) => (
          <article className="exp-item reveal-item" key={`${item.period}-${item.role}`}>
            <p className="exp-date">{item.period}</p>
            <div className="exp-content">
              <h3 className="exp-title">{item.role}</h3>
              <p className="exp-company">{item.company}</p>
              <p className="exp-desc">{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
