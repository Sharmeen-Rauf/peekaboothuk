'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  ChevronRight, 
  Filter, 
  Calendar, 
  User, 
  DollarSign,
  MapPin,
  MoreHorizontal,
  Clock,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { formatCurrency, formatDate } from '@/lib/utils';
import type { Booking } from '@/types/database';

interface BookingsTableProps {
  initialBookings: Booking[];
}

export default function BookingsTable({ initialBookings }: BookingsTableProps) {
  const [bookings, setBookings] = useState<Booking[]>(initialBookings);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');

  const filteredBookings = bookings.filter((booking) => {
    const searchMatch = 
      booking.client?.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
      booking.client?.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.short_id?.toLowerCase().includes(searchTerm.toLowerCase());

    const statusMatch = statusFilter === 'all' || booking.status === statusFilter;
    const typeMatch = typeFilter === 'all' || booking.event_type?.toLowerCase() === typeFilter.toLowerCase();

    return searchMatch && statusMatch && typeMatch;
  });

  const getPremiumStatusStyle = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.2)]';
      case 'unpaid': return 'bg-rose-500/10 text-rose-600 border-rose-500/20 shadow-[0_0_10px_rgba(244,63,94,0.2)]';
      case 'pending': return 'bg-amber-500/10 text-amber-600 border-amber-500/20 shadow-[0_0_10px_rgba(245,158,11,0.2)]';
      case 'completed': return 'bg-blue-500/10 text-blue-600 border-blue-500/20 shadow-[0_0_10px_rgba(59,130,246,0.2)]';
      default: return 'bg-slate-500/10 text-slate-600 border-slate-500/20';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed': return <CheckCircle2 className="w-3 h-3 mr-1" />;
      case 'pending': return <Clock className="w-3 h-3 mr-1" />;
      case 'unpaid': return <AlertCircle className="w-3 h-3 mr-1" />;
      default: return null;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Advanced Filter Bar - Glassmorphism */}
      <div className="bg-white/80 backdrop-blur-xl border border-slate-200/60 rounded-2xl p-4 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col lg:flex-row gap-4 items-center justify-between sticky top-24 z-30">
        
        {/* Search */}
        <div className="relative w-full lg:max-w-md group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-violet-500 transition-colors" />
          <input
            type="text"
            placeholder="Search by client name, email, or Order ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 hover:bg-slate-100/50 focus:bg-white border border-slate-200/60 rounded-xl py-2.5 pl-11 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition-all"
          />
        </div>

        {/* Dropdowns */}
        <div className="flex gap-3 w-full lg:w-auto overflow-x-auto pb-2 lg:pb-0 scrollbar-hide">
          <div className="relative min-w-[140px]">
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="w-full appearance-none bg-slate-50 hover:bg-slate-100 border border-slate-200/60 rounded-xl py-2.5 pl-4 pr-10 text-sm font-bold text-slate-700 outline-none cursor-pointer transition-colors"
            >
              <option value="all">All Events</option>
              <option value="wedding">Weddings</option>
              <option value="corporate">Corporate</option>
              <option value="birthday">Birthdays</option>
            </select>
            <Filter className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none text-slate-400" />
          </div>

          <div className="relative min-w-[140px]">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full appearance-none bg-slate-50 hover:bg-slate-100 border border-slate-200/60 rounded-xl py-2.5 pl-4 pr-10 text-sm font-bold text-slate-700 outline-none cursor-pointer transition-colors"
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="unpaid">Unpaid</option>
              <option value="completed">Completed</option>
            </select>
            <Filter className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none text-slate-400" />
          </div>
        </div>
      </div>

      {/* Modern Data Table Grid */}
      <div className="space-y-3">
        {/* Table Header (Hidden on Mobile) */}
        <div className="hidden lg:grid grid-cols-12 gap-4 px-6 py-3 text-[11px] font-black uppercase tracking-widest text-slate-400">
          <div className="col-span-3">Client & Order ID</div>
          <div className="col-span-3">Event Details</div>
          <div className="col-span-2">Financials</div>
          <div className="col-span-2">Status</div>
          <div className="col-span-2 text-right">Actions</div>
        </div>

        {/* Table Rows */}
        <AnimatePresence>
          {filteredBookings.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="bg-white border border-slate-200/60 rounded-2xl p-12 text-center shadow-sm"
            >
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-6 h-6 text-slate-300" />
              </div>
              <h3 className="text-lg font-bold text-slate-800">No bookings found</h3>
              <p className="text-slate-500 text-sm mt-1">Try adjusting your filters or search term.</p>
            </motion.div>
          ) : (
            filteredBookings.map((booking, index) => {
              const payment = booking.payments?.[0];
              const servicesList = booking.booking_services?.map((bs) => bs.service?.name).join(', ') || 'Custom Package';
              
              return (
                <motion.div 
                  key={booking.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="group bg-white hover:bg-[#FAFAFC] border border-slate-200/60 rounded-2xl p-5 shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all duration-300 lg:grid lg:grid-cols-12 lg:gap-4 lg:items-center relative"
                >
                  {/* Left Accent Bar */}
                  <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl bg-gradient-to-b from-transparent via-violet-500/0 to-transparent group-hover:via-violet-500/50 transition-all"></div>

                  {/* Client Info */}
                  <div className="col-span-3 flex items-start lg:items-center gap-4 mb-4 lg:mb-0">
                    <div className="relative shrink-0">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-slate-100 to-slate-200 border border-white flex items-center justify-center font-black text-slate-600 shadow-sm">
                        {booking.client?.name?.[0].toUpperCase()}
                      </div>
                    </div>
                    <div className="min-w-0">
                      <p className="font-bold text-slate-900 truncate">{booking.client?.name}</p>
                      <p className="text-xs font-semibold text-slate-400 font-mono mt-0.5">{booking.short_id || booking.id.slice(0,8)}</p>
                    </div>
                  </div>

                  {/* Event Details */}
                  <div className="col-span-3 space-y-1 mb-4 lg:mb-0">
                    <p className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                      {booking.event_type}
                    </p>
                    <div className="flex items-center gap-3 text-xs font-semibold text-slate-500">
                      <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {formatDate(booking.event_date)}</span>
                    </div>
                    {booking.venue && (
                      <p className="text-[10px] text-slate-400 flex items-center gap-1 truncate max-w-[200px]">
                        <MapPin className="w-3 h-3 shrink-0" /> {booking.venue}
                      </p>
                    )}
                  </div>

                  {/* Financials */}
                  <div className="col-span-2 mb-4 lg:mb-0">
                    <p className="text-sm font-black text-slate-900 tabular-nums">
                      {payment ? formatCurrency(payment.amount) : 'N/A'}
                    </p>
                    {payment && (
                      <p className="text-[10px] font-bold text-emerald-500 mt-0.5">
                        {formatCurrency(payment.paid)} PAID
                      </p>
                    )}
                  </div>

                  {/* Status */}
                  <div className="col-span-2 mb-4 lg:mb-0">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-widest border ${getPremiumStatusStyle(booking.status)} transition-colors`}>
                      {getStatusIcon(booking.status)} {booking.status}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="col-span-2 flex justify-end">
                    <Link
                      href={`/admin/bookings/${booking.id}`}
                      className="bg-slate-50 hover:bg-slate-900 text-slate-600 hover:text-white border border-slate-200 hover:border-slate-900 rounded-xl px-4 py-2 text-xs font-bold transition-all shadow-sm hover:shadow-lg flex items-center gap-2 group/btn"
                    >
                      View Details
                      <ChevronRight className="w-3 h-3 group-hover/btn:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
