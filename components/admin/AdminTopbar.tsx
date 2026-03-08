'use client';

import { usePathname } from 'next/navigation';

export function AdminTopbar() {
  const pathname = usePathname();

  const getTitle = () => {
    if (pathname === '/admin/portfolio') return 'Portfolio Management';
    if (pathname === '/admin/skills') return 'Skills Management';
    if (pathname === '/admin/contact') return 'Kontak & Sosmed';
    return 'Overview';
  };

  return (
    <header className="admin-topbar">
      <h1>{getTitle()}</h1>
      <div className="admin-topbar-actions">
        <span className="admin-unsaved">● Belum tersimpan</span>
        <span className="admin-live">
          <span className="dot" /> Live
        </span>
      </div>
    </header>
  );
}
