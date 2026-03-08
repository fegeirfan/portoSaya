import { adminContact, adminSocials } from '@/data/admin';

export function AdminContactSection() {
  return (
    <section className="admin-page" id="contact">
      <div className="admin-contact-grid">
        <div className="admin-card">
          <div className="admin-card-header">
            <h2>✉ Info Email</h2>
          </div>
          <div className="admin-card-body">
            <div className="admin-form-row">
              <label>Email Utama</label>
              <input defaultValue={adminContact.email} type="email" />
            </div>
            <div className="admin-form-row">
              <label>Email Alternatif</label>
              <input defaultValue={adminContact.emailAlt} type="email" />
            </div>
            <div className="admin-form-row">
              <label>Nomor WhatsApp</label>
              <input defaultValue={adminContact.whatsapp} type="text" />
            </div>
            <div className="admin-form-row">
              <label>Lokasi (Kota, Negara)</label>
              <input defaultValue={adminContact.location} type="text" />
            </div>
            <div className="admin-form-actions">
              <button className="admin-btn admin-btn-accent" type="button">
                Simpan Kontak
              </button>
            </div>
          </div>
        </div>

        <div className="admin-card">
          <div className="admin-card-header">
            <h2>◉ Sosial Media</h2>
          </div>
          <div className="admin-card-body">
            {adminSocials.map((social) => (
              <div className="admin-social-row" key={social.platform}>
                <span>{social.platform}</span>
                <input defaultValue={social.url} placeholder="https://..." type="text" />
                <button className={`toggle ${social.enabled ? 'on' : ''}`} type="button" aria-label="toggle" />
              </div>
            ))}
            <div className="admin-form-actions">
              <button className="admin-btn admin-btn-accent" type="button">
                Simpan Sosmed
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
