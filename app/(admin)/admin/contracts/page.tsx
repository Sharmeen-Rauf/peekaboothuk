import { getBookings } from '@/app/actions/bookings';
import { FileText, CheckCircle2, Clock, Search, ExternalLink, PenTool, Calendar, ArrowUpRight } from 'lucide-react';
import { formatCurrency, formatDate } from '@/lib/utils';
import Link from 'next/link';

export const revalidate = 0;

export default async function AdminContractsPage() {
  const { data: bookings } = await getBookings();
  
  // Filter bookings that have a status that typically require a contract
  const activeBookings = bookings?.filter(b => b.status !== 'cancelled' && b.status !== 'completed') || [];
  
  const signedCount = activeBookings.filter(b => b.contract_signed).length;
  const pendingCount = activeBookings.length - signedCount;

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto pb-20">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-100 text-emerald-700 text-[10px] font-black uppercase tracking-widest mb-4">
            <PenTool className="w-3 h-3" /> E-Signature Management
          </div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900">
            Event Contracts
          </h1>
          <p className="mt-2 text-sm font-medium text-slate-500 max-w-xl">
            Track digital agreements and signature statuses across all active bookings. Send automated reminders to clients with pending contracts.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link 
            href="/admin/contracts/templates" 
            className="bg-white border border-slate-200 hover:border-slate-300 text-slate-700 text-sm font-bold px-5 py-2.5 rounded-xl shadow-sm transition-all flex items-center gap-2"
          >
            Manage Templates
          </Link>
          <button className="bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold px-5 py-2.5 rounded-xl shadow-md transition-all hover:shadow-lg hover:-translate-y-0.5 flex items-center gap-2">
            Send Reminders
          </button>
        </div>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 mb-6">
        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 rounded-xl border bg-slate-50 text-slate-600 border-slate-100">
              <FileText className="w-5 h-5" strokeWidth={2.5} />
            </div>
          </div>
          <h3 className="text-sm font-bold text-slate-500">Active Agreements</h3>
          <p className="text-3xl font-black tracking-tight text-slate-800 mt-1">{activeBookings.length}</p>
        </div>
        
        <div className="bg-white rounded-2xl p-6 border border-emerald-100 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 rounded-xl border bg-emerald-50 text-emerald-600 border-emerald-100">
              <CheckCircle2 className="w-5 h-5" strokeWidth={2.5} />
            </div>
            <div className="px-2 py-1 rounded-md text-[10px] font-bold text-emerald-500 bg-emerald-50">
              {Math.round((signedCount / (activeBookings.length || 1)) * 100)}% Conversion
            </div>
          </div>
          <h3 className="text-sm font-bold text-slate-500">Fully Executed</h3>
          <p className="text-3xl font-black tracking-tight text-emerald-700 mt-1">{signedCount}</p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-amber-100 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 rounded-xl border bg-amber-50 text-amber-600 border-amber-100">
              <Clock className="w-5 h-5" strokeWidth={2.5} />
            </div>
          </div>
          <h3 className="text-sm font-bold text-slate-500">Pending Signatures</h3>
          <p className="text-3xl font-black tracking-tight text-amber-600 mt-1">{pendingCount}</p>
        </div>
      </div>

      {/* Contracts Data Grid */}
      <div className="bg-white rounded-3xl border border-slate-200/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
        
        {/* Search Bar */}
        <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-4">
          <div className="relative w-full max-w-md group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-violet-500 transition-colors" />
            <input
              type="text"
              placeholder="Search contracts by client or Order ID..."
              className="w-full bg-white hover:bg-slate-50 focus:bg-white border border-slate-200/60 rounded-xl py-2.5 pl-11 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition-all shadow-sm"
            />
          </div>
        </div>

        {/* Table Header */}
        <div className="hidden lg:grid grid-cols-12 gap-4 px-6 py-4 text-[11px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-100">
          <div className="col-span-4">Client & Order Ref</div>
          <div className="col-span-3">Event Date</div>
          <div className="col-span-3">E-Sign Status</div>
          <div className="col-span-2 text-right">Actions</div>
        </div>

        {/* Contracts List */}
        <div className="divide-y divide-slate-100">
          {activeBookings.length === 0 ? (
             <div className="p-12 text-center text-slate-400 font-medium">No active contracts found.</div>
          ) : (
            activeBookings.map((booking) => (
              <div key={booking.id} className="group bg-white hover:bg-slate-50 transition-colors p-5 lg:p-6 lg:grid lg:grid-cols-12 lg:gap-4 lg:items-center relative">
                
                {/* Client Info */}
                <div className="col-span-4 flex items-center gap-4 mb-4 lg:mb-0">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-slate-100 to-slate-200 border border-slate-200 flex items-center justify-center font-black text-slate-600 shadow-sm shrink-0">
                    {booking.client?.name?.[0].toUpperCase()}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">{booking.client?.name}</p>
                    <p className="text-xs font-semibold text-slate-400 font-mono mt-0.5">{booking.short_id || booking.id.slice(0,8)}</p>
                  </div>
                </div>

                {/* Event Date */}
                <div className="col-span-3 mb-4 lg:mb-0">
                  <p className="text-sm font-bold text-slate-700 flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-violet-500" /> {formatDate(booking.event_date)}
                  </p>
                </div>

                {/* Status */}
                <div className="col-span-3 mb-4 lg:mb-0">
                  {booking.contract_signed ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-widest bg-emerald-50 text-emerald-600 border border-emerald-100">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Fully Executed
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-widest bg-amber-50 text-amber-600 border border-amber-100">
                      <Clock className="w-3.5 h-3.5" /> Pending Signature
                    </span>
                  )}
                </div>

                {/* Actions */}
                <div className="col-span-2 flex justify-end gap-2">
                  <Link
                    href={`/admin/bookings/${booking.id}`}
                    className="w-10 h-10 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600 transition-colors shadow-sm tooltip-trigger"
                    title="View Booking"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <button
                    className="w-10 h-10 rounded-xl bg-white hover:bg-violet-50 border border-slate-200 hover:border-violet-200 flex items-center justify-center text-slate-600 hover:text-violet-600 transition-colors shadow-sm tooltip-trigger"
                    title="View PDF"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
