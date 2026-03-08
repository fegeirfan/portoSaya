import { adminSkills } from '@/data/admin';

export function AdminSkillsSection() {
  const categories = ['Semua', ...new Set(adminSkills.map((skill) => skill.category))];

  return (
    <section className="admin-page" id="skills">
      <div className="admin-card">
        <div className="admin-card-header">
          <h2>⚡ Manajemen Skills</h2>
          <button className="admin-btn admin-btn-accent" type="button">
            + Tambah Skill
          </button>
        </div>
        <div className="admin-card-body is-compact">
          <div className="admin-tabs">
            {categories.map((category, index) => (
              <button className={`admin-tab ${index === 0 ? 'is-active' : ''}`} key={category} type="button">
                {category}
              </button>
            ))}
          </div>

          <div className="admin-skill-list">
            {adminSkills.map((skill) => (
              <article className="admin-skill-item" key={`${skill.name}-${skill.category}`}>
                <span className="drag">⋮⋮</span>
                <div className="admin-skill-body">
                  <span className={`skill-pill ${skill.highlight ? 'hl' : ''}`}>{skill.name}</span>
                  <span className="skill-cat">{skill.category}</span>
                  {skill.highlight ? <span className="skill-hl">★ Highlight</span> : null}
                </div>
                <div className="admin-row-actions">
                  <button className="admin-btn admin-btn-ghost admin-btn-sm" type="button">
                    Edit
                  </button>
                  <button className="admin-btn admin-btn-danger admin-btn-sm" type="button">
                    Hapus
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
