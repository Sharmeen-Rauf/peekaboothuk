import { getBookings } from '@/app/actions/bookings';
import { BarChart3, TrendingUp, Users, DollarSign, Target } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import { DashboardCharts } from '@/components/admin/DashboardCharts';

export const revalidate = 0;

export default async function AdminAnalyticsPage() {
  const { data: bookings } = await getBookings();
  
  const allBookings = bookings || [];
  
  // Calculate Metrics
  const totalLeads = allBookings.length;
  const pending = allBookings.filter(b => b.status === 'pending').length;
  const confirmed = allBookings.filter(b => b.status === 'confirmed').length;
  const completed = allBookings.filter(b => b.status === 'completed').length;
  const cancelled = allBookings.filter(b => b.status === 'cancelled').length;

  const totalRevenue = allBookings.reduce((sum, b) => {
    if (b.status === 'cancelled') return sum;
    const bookingTotal = b.booking_services?.reduce((s: number, bs: any) => s + bs.unit_price, 0) || 0;
    return sum + bookingTotal;
  }, 0);

  const conversionRate = totalLeads > 0 ? ((confirmed + completed) / totalLeads) * 100 : 0;

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto pb-20">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-violet-50 border border-violet-100 text-violet-700 text-[10px] font-black uppercase tracking-widest mb-4">
            <BarChart3 className="w-3 h-3" /> Business Intelligence
          </div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900">
            Analytics & Reports
          </h1>
          <p className="mt-2 text-sm font-medium text-slate-500 max-w-xl">
            Deep dive into your business metrics, conversion funnels, and revenue projections.
          </p>
        </div>
      </div>

      {/* KPI Stats Row */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        
        {/* Total Revenue */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/60 shadow-[0_4px_24px_rgba(0,0,0,0.02)] relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-full blur-2xl -mr-10 -mt-10 transition-transform group-hover:scale-150"></div>
          <div className="relative">
            <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 mb-6 shadow-sm border border-emerald-200/50">
              <DollarSign className="w-6 h-6" />
            </div>
            <p className="text-sm font-bold text-slate-500 mb-1">Projected Revenue</p>
            <h2 className="text-4xl font-black tracking-tighter text-slate-900">{formatCurrency(totalRevenue)}</h2>
            <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-emerald-600">
              <TrendingUp className="w-4 h-4" /> +12.5% vs last month
            </div>
          </div>
        </div>

        {/* Total Leads */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/60 shadow-[0_4px_24px_rgba(0,0,0,0.02)] relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-violet-50 rounded-full blur-2xl -mr-10 -mt-10 transition-transform group-hover:scale-150"></div>
          <div className="relative">
            <div className="w-12 h-12 bg-violet-100 rounded-2xl flex items-center justify-center text-violet-600 mb-6 shadow-sm border border-violet-200/50">
              <Users className="w-6 h-6" />
            </div>
            <p className="text-sm font-bold text-slate-500 mb-1">Total Leads</p>
            <h2 className="text-4xl font-black tracking-tighter text-slate-900">{totalLeads}</h2>
            <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-emerald-600">
              <TrendingUp className="w-4 h-4" /> Active Pipeline
            </div>
          </div>
        </div>

        {/* Conversion Rate */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/60 shadow-[0_4px_24px_rgba(0,0,0,0.02)] relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-rose-50 rounded-full blur-2xl -mr-10 -mt-10 transition-transform group-hover:scale-150"></div>
          <div className="relative">
            <div className="w-12 h-12 bg-rose-100 rounded-2xl flex items-center justify-center text-rose-600 mb-6 shadow-sm border border-rose-200/50">
              <Target className="w-6 h-6" />
            </div>
            <p className="text-sm font-bold text-slate-500 mb-1">Conversion Rate</p>
            <h2 className="text-4xl font-black tracking-tighter text-slate-900">{conversionRate.toFixed(1)}%</h2>
            <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-slate-400">
              Across all packages
            </div>
          </div>
        </div>

        {/* Cancelled */}
        <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.1)] relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl -mr-10 -mt-10 transition-transform group-hover:scale-150"></div>
          <div className="relative">
            <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-white/80 mb-6 border border-white/10">
              <TrendingUp className="w-6 h-6 rotate-180" />
            </div>
            <p className="text-sm font-bold text-white/50 mb-1">Lost Deals</p>
            <h2 className="text-4xl font-black tracking-tighter text-white">{cancelled}</h2>
            <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-rose-400">
              Require follow up
            </div>
          </div>
        </div>

      </div>

      {/* Conversion Funnel & Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Recharts Container */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-8 border border-slate-200/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-lg font-black text-slate-900">Revenue Trends</h2>
            <select className="bg-slate-50 border border-slate-200 text-slate-700 text-sm font-bold rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-violet-500/20">
              <option>Last 6 Months</option>
              <option>This Year</option>
            </select>
          </div>
          <DashboardCharts bookings={allBookings} />
        </div>

        {/* Funnel Widget */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-3xl p-8 border border-slate-200/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
            <h2 className="text-lg font-black text-slate-900 mb-6">Booking Funnel</h2>
            
            <div className="space-y-4 relative">
              {/* Connecting Line */}
              <div className="absolute left-6 top-10 bottom-10 w-0.5 bg-slate-100"></div>

              {/* Step 1 */}
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-violet-100 border-2 border-white flex items-center justify-center text-violet-600 font-black text-sm shrink-0 shadow-sm">
                  {totalLeads}
                </div>
                <div className="flex-1 bg-slate-50 rounded-2xl p-4 border border-slate-100">
                  <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1">Step 1</p>
                  <p className="font-bold text-slate-900">Total Inquiries (Leads)</p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-amber-100 border-2 border-white flex items-center justify-center text-amber-600 font-black text-sm shrink-0 shadow-sm">
                  {pending}
                </div>
                <div className="flex-1 bg-slate-50 rounded-2xl p-4 border border-slate-100">
                  <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1">Step 2</p>
                  <p className="font-bold text-slate-900">Pending Review</p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 border-2 border-white flex items-center justify-center text-emerald-600 font-black text-sm shrink-0 shadow-sm">
                  {confirmed + completed}
                </div>
                <div className="flex-1 bg-emerald-50 rounded-2xl p-4 border border-emerald-100">
                  <p className="text-xs font-black uppercase tracking-widest text-emerald-600/70 mb-1">Step 3</p>
                  <p className="font-bold text-emerald-800">Confirmed / Paid</p>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
