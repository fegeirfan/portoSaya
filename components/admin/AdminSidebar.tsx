'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { AdminNavItem } from '@/data/admin';

type AdminSidebarProps = {
  items: AdminNavItem[];
};

export function AdminSidebar({ items }: AdminSidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar-top">
        <p className="admin-sidebar-logo">
          DEV<span>.</span>CMS
        </p>
        <p className="admin-sidebar-sub">Portfolio Admin</p>
      </div>

      <nav className="admin-nav-group">
        <p className="admin-nav-label">Menu</p>
        {items.map((item) => {
          const href = item.href || `#${item.key}`;
          const isActive = pathname === href || (href !== '/admin' && pathname.startsWith(href));

          return (
            <Link
              key={item.key}
              href={href}
              className={`admin-nav-item ${isActive ? 'is-active' : ''}`}
              aria-current={isActive ? 'page' : undefined}
            >
              <span className="admin-nav-icon">{item.icon}</span>
              {item.label}
              {typeof item.badge === 'number' ? <span className="admin-nav-badge">{item.badge}</span> : null}
            </Link>
          );
        })}
      </nav>

      <div className="admin-sidebar-bottom">
        <div className="admin-user">
          <span className="admin-avatar">A</span>
          <span>
            <strong>Admin</strong>
            <small>Super Admin</small>
          </span>
        </div>
        <a href="/admin/login" className="admin-logout-btn">
          Login Screen
        </a>
      </div>
    </aside>
  );
}
