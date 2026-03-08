import { adminProjects } from '@/data/admin';

export function AdminProjectsSection() {
  return (
    <section className="admin-page" id="projects">
      <div className="admin-card">
        <div className="admin-card-header">
          <h2>◧ Manajemen Projects</h2>
          <button className="admin-btn admin-btn-accent" type="button">
            + Tambah Project
          </button>
        </div>

        <div className="admin-project-table">
          <div className="admin-project-row is-head">
            <span>#</span>
            <span>Project</span>
            <span>Stack</span>
            <span>Status</span>
            <span>Aksi</span>
          </div>
          {adminProjects.map((project, index) => (
            <article className="admin-project-row" key={project.title}>
              <span className="project-index">{String(index + 1).padStart(2, '0')}</span>
              <span className="project-info">
                <strong>{project.title}</strong>
                <small>{project.description}</small>
              </span>
              <span className="project-stack">
                {project.stack.map((stack) => (
                  <em key={stack}>{stack}</em>
                ))}
              </span>
              <span>
                <b className={`status ${project.status}`}>{project.status === 'live' ? '● Live' : '◌ WIP'}</b>
              </span>
              <span className="admin-row-actions">
                <button className="admin-btn admin-btn-ghost admin-btn-sm" type="button">
                  Edit
                </button>
                <button className="admin-btn admin-btn-danger admin-btn-sm" type="button">
                  Hapus
                </button>
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
