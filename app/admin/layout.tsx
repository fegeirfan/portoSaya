import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { AdminTopbar } from '@/components/admin/AdminTopbar';
import { adminNav } from '@/data/admin';

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="admin-root flex min-h-screen">
            <AdminSidebar items={adminNav} />
            <main className="admin-main flex-1 flex flex-col min-w-0">
                <AdminTopbar />
                <div className="admin-content flex-1 overflow-auto">
                    {children}
                </div>
            </main>
        </div>
    );
}
