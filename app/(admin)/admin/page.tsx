import { getDashboardStats } from '@/app/actions/bookings';
import { DashboardCharts } from '@/components/admin/DashboardCharts';
import { 
  Calendar, 
  CheckCircle, 
  Clock, 
  DollarSign, 
  Wallet, 
  TrendingUp,
  ArrowUpRight
} from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import Link from 'next/link';

export const revalidate = 0;

export default async function AdminDashboard() {
  const stats = await getDashboardStats();

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-900">
            Overview
          </h1>
          <p className="text-sm font-medium text-slate-500 mt-1">
            Track your revenue, bookings, and business growth.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <select className="bg-white border border-slate-200/60 text-sm font-semibold text-slate-600 rounded-xl px-4 py-2 outline-none shadow-sm cursor-pointer">
            <option>Last 30 Days</option>
            <option>This Month</option>
            <option>This Year</option>
          </select>
          <Link 
            href="/admin/bookings" 
            className="bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold px-5 py-2.5 rounded-xl shadow-md transition-all hover:shadow-lg hover:-translate-y-0.5 flex items-center gap-2"
          >
            Manage Bookings <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <StatCardPremium
          title="Total Revenue"
          value={formatCurrency(stats.totalRevenue)}
          icon={DollarSign}
          trend="+14.5%"
          trendLabel="vs last month"
          color="violet"
        />
        <StatCardPremium
          title="Total Bookings"
          value={stats.totalBookings}
          icon={Calendar}
          trend="+5.2%"
          trendLabel="vs last month"
          color="emerald"
        />
        <StatCardPremium
          title="Pending Approvals"
          value={stats.pendingBookings}
          icon={Clock}
          trend="-2"
          trendLabel="needs attention"
          color="amber"
          isNegative={true}
        />
        <StatCardPremium
          title="Confirmed Events"
          value={stats.confirmedBookings}
          icon={CheckCircle}
          trend="+12"
          trendLabel="upcoming"
          color="blue"
        />
        <StatCardPremium
          title="Pending Payments"
          value={formatCurrency(stats.pendingPayments)}
          icon={Wallet}
          trend="Action Req."
          trendLabel="unpaid balances"
          color="rose"
          isNegative={true}
        />
        <StatCardPremium
          title="Conversion Rate"
          value="68.4%"
          icon={TrendingUp}
          trend="+2.1%"
          trendLabel="vs last month"
          color="fuchsia"
        />
      </div>

      {/* Charts Section */}
      <DashboardCharts />

    </div>
  );
}

function StatCardPremium({ 
  title, value, icon: Icon, trend, trendLabel, color, isNegative = false 
}: any) {
  
  const colors: Record<string, string> = {
    violet: "bg-violet-50 text-violet-600 border-violet-100",
    emerald: "bg-emerald-50 text-emerald-600 border-emerald-100",
    amber: "bg-amber-50 text-amber-600 border-amber-100",
    blue: "bg-blue-50 text-blue-600 border-blue-100",
    rose: "bg-rose-50 text-rose-600 border-rose-100",
    fuchsia: "bg-fuchsia-50 text-fuchsia-600 border-fuchsia-100",
  };

  const iconClass = colors[color] || colors.violet;
  const trendColor = isNegative ? "text-rose-500 bg-rose-50" : "text-emerald-500 bg-emerald-50";

  return (
    <div className="group bg-white rounded-2xl p-6 border border-slate-100 shadow-[0_4px_24px_rgba(0,0,0,0.02)] hover:shadow-[0_10px_40px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300">
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-xl border ${iconClass}`}>
          <Icon className="w-5 h-5" strokeWidth={2.5} />
        </div>
        <div className={`px-2 py-1 rounded-md text-[10px] font-bold ${trendColor}`}>
          {trend}
        </div>
      </div>
      <div>
        <h3 className="text-sm font-bold text-slate-500">{title}</h3>
        <p className="text-2xl sm:text-3xl font-black tracking-tight text-slate-800 mt-1">
          {value}
        </p>
        <p className="text-xs font-semibold text-slate-400 mt-2">
          {trendLabel}
        </p>
      </div>
    </div>
  );
}
