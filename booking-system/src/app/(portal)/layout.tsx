import PortalSidebar from '@/components/portal/PortalSidebar';
import NotificationBell from '@/components/shared/NotificationBell';
import { requireClient } from '@/lib/auth';

export default async function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireClient();

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navigation Sidebar */}
      <PortalSidebar />

      {/* Main content viewport */}
      <div className="pl-64">
        {/* Header bar */}
        <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-8">
          <div className="flex items-center gap-1.5">
            <h2 className="text-sm font-semibold text-slate-500">Client /</h2>
            <span className="text-sm font-semibold text-slate-800">Booking Portal</span>
          </div>

          <div className="flex items-center gap-4">
            <NotificationBell userId={user.id} />
            <div className="h-8 w-px bg-slate-200" />
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-600 font-bold text-white text-xs">
                {user.full_name?.[0].toUpperCase() ?? 'C'}
              </div>
              <span className="text-sm font-semibold text-slate-800">
                {user.full_name ?? 'Client Profile'}
              </span>
            </div>
          </div>
        </header>

        {/* Render page inside main shell */}
        <main className="p-8">{children}</main>
      </div>
    </div>
  );
}
