import type { Project } from '@/data/portfolio';
import { SectionHeading } from '@/components/ui/SectionHeading';

type ProjectsSectionProps = {
  projects: Project[];
};

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section id="projects" className="projects-section">
      <SectionHeading label="Portfolio" title={'Project<br/>Terpilih'} />
      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card reveal-item" key={project.id}>
            <p className="project-number">{project.id}</p>
            <h3 className="project-title">{project.title}</h3>
            <p className="project-desc">{project.description}</p>
            <div className="project-stack">
              {project.stack.map((item) => (
                <span className={`stack-pill ${item.highlight ? 'active' : ''}`} key={item.name}>
                  {item.name}
                </span>
              ))}
            </div>
            <a href={project.href} className="project-link">
              Lihat Detail
              <span aria-hidden>↗</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
