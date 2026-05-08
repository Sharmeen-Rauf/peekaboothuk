'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  CalendarRange, 
  Users, 
  CreditCard, 
  Settings, 
  LogOut,
  Sparkles,
  MessageSquare,
  FileText,
  FormInput,
  FolderOpen,
  BarChart3,
  Briefcase
} from 'lucide-react';
import { toast } from 'react-hot-toast';

const navItems = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'Bookings', href: '/admin/bookings', icon: CalendarRange },
  { label: 'Calendar', href: '/admin/calendar', icon: CalendarRange },
  { label: 'Messages', href: '/admin/messages', icon: MessageSquare },
  { label: 'Clients', href: '/admin/clients', icon: Users },
  { label: 'Payments', href: '/admin/payments', icon: CreditCard },
  { label: 'Contracts', href: '/admin/contracts', icon: FileText },
  { label: 'Forms', href: '/admin/forms', icon: FormInput },
  { label: 'Files', href: '/admin/files', icon: FolderOpen },
  { label: 'Analytics', href: '/admin/analytics', icon: BarChart3 },
  { label: 'Team', href: '/admin/team', icon: Briefcase },
  { label: 'Settings', href: '/admin/settings', icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast.success('Logged out successfully');
    router.push('/login');
    router.refresh();
  };

  return (
    <aside className="fixed inset-y-0 left-0 z-50 flex w-20 flex-col items-center bg-white border-r border-slate-200 shadow-[4px_0_24px_rgba(0,0,0,0.02)] transition-all py-6">
      
      {/* Brand Icon */}
      <Link href="/admin" className="flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-tr from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-500/30 mb-8 hover:scale-105 transition-transform">
        <Sparkles className="h-6 w-6" />
      </Link>

      {/* Nav Link List */}
      <nav className="flex-1 w-full flex flex-col items-center gap-2 px-3 overflow-y-auto overflow-x-hidden scrollbar-hide">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/admin' && pathname.startsWith(item.href));
          
          return (
            <div 
              key={item.href} 
              className="relative w-full flex justify-center"
              onMouseEnter={() => setHoveredTab(item.href)}
              onMouseLeave={() => setHoveredTab(null)}
            >
              <Link
                href={item.href}
                className={cn(
                  "relative z-10 flex h-12 w-12 items-center justify-center rounded-xl transition-colors duration-300",
                  isActive 
                    ? "text-violet-700" 
                    : "text-slate-400 hover:text-slate-800"
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="active-nav"
                    className="absolute inset-0 bg-violet-50 rounded-xl"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                {isActive && (
                  <div className="absolute left-0 w-1 h-6 bg-violet-600 rounded-r-full" />
                )}
                <item.icon className="relative z-10 h-[22px] w-[22px]" strokeWidth={isActive ? 2.5 : 2} />
              </Link>

              {/* Tooltip */}
              <AnimatePresence>
                {hoveredTab === item.href && (
                  <motion.div
                    initial={{ opacity: 0, x: -10, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, x: -10, filter: 'blur(4px)' }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-16 top-1/2 -translate-y-1/2 ml-2 px-3 py-1.5 bg-slate-900 text-white text-xs font-bold rounded-lg shadow-xl whitespace-nowrap pointer-events-none z-50 flex items-center"
                  >
                    {item.label}
                    {/* Tooltip Arrow */}
                    <div className="absolute -left-1 top-1/2 -translate-y-1/2 w-2 h-2 bg-slate-900 rotate-45" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </nav>

      {/* Footer / Action */}
      <div className="mt-auto pt-6 flex flex-col items-center gap-4 w-full">
        <div className="w-10 h-px bg-slate-200" />
        
        <div 
          className="relative w-full flex justify-center"
          onMouseEnter={() => setHoveredTab('logout')}
          onMouseLeave={() => setHoveredTab(null)}
        >
          <button
            onClick={handleLogout}
            className="flex h-12 w-12 items-center justify-center rounded-xl text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-colors duration-300"
          >
            <LogOut className="h-[22px] w-[22px]" />
          </button>

          <AnimatePresence>
            {hoveredTab === 'logout' && (
              <motion.div
                initial={{ opacity: 0, x: -10, filter: 'blur(4px)' }}
                animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, x: -10, filter: 'blur(4px)' }}
                className="absolute left-16 top-1/2 -translate-y-1/2 ml-2 px-3 py-1.5 bg-rose-600 text-white text-xs font-bold rounded-lg shadow-xl whitespace-nowrap pointer-events-none z-50 flex items-center"
              >
                Sign out
                <div className="absolute -left-1 top-1/2 -translate-y-1/2 w-2 h-2 bg-rose-600 rotate-45" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </aside>
  );
}
