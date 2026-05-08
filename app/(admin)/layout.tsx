import Sidebar from '@/components/admin/Sidebar';
import NotificationBell from '@/components/shared/NotificationBell';
import { requireAdmin } from '@/lib/auth';
import { Search, Command } from 'lucide-react';

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireAdmin();

  return (
    <div className="min-h-screen bg-[#F8F9FB] text-slate-900 selection:bg-violet-100 selection:text-violet-900">
      {/* Navigation Sidebar */}
      <Sidebar />

      {/* Main body content area */}
      <div className="pl-20 transition-all duration-300">
        {/* Header bar */}
        <header className="sticky top-0 z-40 flex h-[72px] items-center justify-between border-b border-slate-200/60 bg-white/80 backdrop-blur-xl px-8 shadow-sm">
          
          {/* Left: Breadcrumbs & Search */}
          <div className="flex items-center gap-8 flex-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Workspace</span>
              <span className="text-slate-300">/</span>
              <span className="text-sm font-bold text-slate-800">Admin Panel</span>
            </div>

            {/* CMD+K Search Bar (Visual) */}
            <div className="hidden md:flex items-center gap-2 bg-slate-100/50 hover:bg-slate-100 border border-slate-200/60 px-3 py-2 rounded-lg w-full max-w-sm transition-colors cursor-text group">
              <Search className="w-4 h-4 text-slate-400 group-hover:text-violet-500 transition-colors" />
              <span className="text-sm text-slate-400 flex-1 select-none">Search bookings, clients...</span>
              <div className="flex items-center gap-1 bg-white border border-slate-200 rounded px-1.5 py-0.5 shadow-sm">
                <Command className="w-3 h-3 text-slate-400" />
                <span className="text-[10px] font-bold text-slate-400">K</span>
              </div>
            </div>
          </div>

          {/* Right: Actions & Profile */}
          <div className="flex items-center gap-5">
            <NotificationBell userId={user.id} />
            <div className="h-8 w-px bg-slate-200" />
            
            {/* User Profile */}
            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-800 leading-tight group-hover:text-violet-600 transition-colors">
                  {user.full_name ?? 'Administrator'}
                </p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  {user.role}
                </p>
              </div>
              <div className="relative">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-slate-800 to-slate-900 font-bold text-white shadow-md shadow-slate-200 group-hover:shadow-violet-200 group-hover:scale-105 transition-all">
                  {user.full_name?.[0].toUpperCase() ?? 'A'}
                </div>
                <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full"></div>
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic page content */}
        <main className="p-8 max-w-[1600px] mx-auto min-h-[calc(100vh-72px)]">
          {children}
        </main>
      </div>
    </div>
  );
}
