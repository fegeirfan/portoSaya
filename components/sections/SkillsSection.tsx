import type { SkillCategory } from '@/data/portfolio';
import { SectionHeading } from '@/components/ui/SectionHeading';

type SkillsSectionProps = {
  categories: SkillCategory[];
};

export function SkillsSection({ categories }: SkillsSectionProps) {
  return (
    <section className="skills-section" id="skills">
      <SectionHeading label="Keahlian" title={'Tech Stack &<br/>Tooling'} />
      <div className="skills-grid">
        {categories.map((category) => (
          <article className="skill-category reveal-item" key={category.title}>
            <header className="skill-cat-header">
              <span className="skill-cat-icon" aria-hidden>
                {category.icon}
              </span>
              <h3 className="skill-cat-name">{category.title}</h3>
            </header>
            <div className="skill-tags">
              {category.skills.map((skill) => (
                <span className={`skill-tag ${skill.highlight ? 'highlight' : ''}`} key={skill.name}>
                  {skill.name}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
