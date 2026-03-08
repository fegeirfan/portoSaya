import { adminContact, adminProjects, adminSkills, adminSocials } from '@/data/admin';

export function AdminOverviewSection() {
  const liveCount = adminProjects.filter((project) => project.status === 'live').length;
  const wipCount = adminProjects.filter((project) => project.status === 'wip').length;
  const socialActive = adminSocials.filter((social) => social.enabled && social.url).length;

  return (
    <section className="admin-page" id="overview">
      <div className="admin-overview-grid">
        <article className="admin-ov-card">
          <p className="icon">⚡</p>
          <p className="value">{adminSkills.length}</p>
          <p className="label">Total Skills</p>
        </article>
        <article className="admin-ov-card">
          <p className="icon">◧</p>
          <p className="value">{adminProjects.length}</p>
          <p className="label">Total Projects</p>
        </article>
        <article className="admin-ov-card">
          <p className="icon">✉</p>
          <p className="value">{socialActive}</p>
          <p className="label">Sosmed Aktif</p>
        </article>
        <article className="admin-ov-card">
          <p className="icon">●</p>
          <p className="value is-status">LIVE</p>
          <p className="label">Status Situs</p>
        </article>
      </div>

      <div className="admin-card">
        <div className="admin-card-header">
          <h2>◈ Quick Summary</h2>
        </div>
        <div className="admin-card-body admin-summary-grid">
          <div>
            <p className="admin-small-title">Skills per Kategori</p>
            <ul>
              {['Frontend', 'Backend', 'Cloud & Deploy', 'Bahasa & Tools'].map((category) => {
                const count = adminSkills.filter((skill) => skill.category === category).length;
                return (
                  <li key={category}>
                    <span>{category}</span>
                    <strong>{count} skills</strong>
                  </li>
                );
              })}
            </ul>
          </div>
          <div>
            <p className="admin-small-title">Project Status</p>
            <ul>
              <li>
                <span>Live / Selesai</span>
                <strong className="is-live">{liveCount} project</strong>
              </li>
              <li>
                <span>In Progress</span>
                <strong className="is-wip">{wipCount} project</strong>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="admin-card">
        <div className="admin-card-header">
          <h2>ℹ Info Kontak Aktif</h2>
        </div>
        <div className="admin-card-body admin-contact-lines">
          <p>
            <span>Email Utama</span>
            {adminContact.email}
          </p>
          <p>
            <span>WhatsApp</span>
            {adminContact.whatsapp}
          </p>
          <p>
            <span>Lokasi</span>
            {adminContact.location}
          </p>
          <p>
            <span>Sosmed Aktif</span>
            {adminSocials.filter((social) => social.enabled && social.url).map((social) => social.platform).join(', ')}
          </p>
        </div>
      </div>
    </section>
  );
}
