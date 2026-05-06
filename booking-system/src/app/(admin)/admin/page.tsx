import { getDashboardStats } from '@/app/actions/bookings';
import StatsCard from '@/components/admin/StatsCard';
import { 
  Calendar, 
  CheckCircle, 
  Clock, 
  DollarSign, 
  Wallet, 
  UserPlus 
} from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import Link from 'next/link';

export const revalidate = 0; // Disable cache for dashboard statistics

export default async function AdminDashboard() {
  const stats = await getDashboardStats();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          Admin Dashboard
        </h1>
        <p className="mt-1.5 text-sm text-slate-500">
          Real-time metrics, booking summaries, and revenue statistics.
        </p>
      </div>

      {/* Grid containing stats metrics */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <StatsCard
          title="Total Bookings"
          value={stats.totalBookings}
          icon={Calendar}
          description="Total orders submitted"
        />
        <StatsCard
          title="Confirmed Events"
          value={stats.confirmedBookings}
          icon={CheckCircle}
          description="Ready for setup execution"
        />
        <StatsCard
          title="Pending Approvals"
          value={stats.pendingBookings}
          icon={Clock}
          description="Awaiting status check"
        />
        <StatsCard
          title="Total Revenue"
          value={formatCurrency(stats.totalRevenue)}
          icon={DollarSign}
          description="Sum of all recorded manual + Stripe payments"
        />
        <StatsCard
          title="Pending Payments"
          value={formatCurrency(stats.pendingPayments)}
          icon={Wallet}
          description="Unpaid balances from active events"
        />
        <StatsCard
          title="Total Clients"
          value={stats.totalClients}
          icon={UserPlus}
          description="Invoiced client contacts"
        />
      </div>

      {/* Quick shortcuts widget */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-base font-bold text-slate-900 tracking-tight">
          Quick Shortcuts
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Link
            href="/admin/bookings"
            className="flex flex-col items-center justify-center rounded-lg border border-slate-100 bg-slate-50 p-4 text-center hover:bg-slate-100 hover:border-slate-200 transition-all duration-200"
          >
            <span className="text-lg font-semibold text-violet-700">Manage Bookings</span>
            <span className="mt-1 text-xs text-slate-500">Verify dates & event templates</span>
          </Link>
          <Link
            href="/admin/clients"
            className="flex flex-col items-center justify-center rounded-lg border border-slate-100 bg-slate-50 p-4 text-center hover:bg-slate-100 hover:border-slate-200 transition-all duration-200"
          >
            <span className="text-lg font-semibold text-violet-700">Client Profiles</span>
            <span className="mt-1 text-xs text-slate-500">View contacts & custom notes</span>
          </Link>
          <Link
            href="/admin/payments"
            className="flex flex-col items-center justify-center rounded-lg border border-slate-100 bg-slate-50 p-4 text-center hover:bg-slate-100 hover:border-slate-200 transition-all duration-200"
          >
            <span className="text-lg font-semibold text-violet-700">Financial Ledger</span>
            <span className="mt-1 text-xs text-slate-500">View Stripe & cash transitions</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
