'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Search, 
  ChevronRight, 
  Filter, 
  Calendar, 
  User, 
  DollarSign 
} from 'lucide-react';
import { cn, formatCurrency, formatDate, getStatusColor } from '@/lib/utils';
import type { Booking } from '@/types/database';

interface BookingsTableProps {
  initialBookings: Booking[];
}

export default function BookingsTable({ initialBookings }: BookingsTableProps) {
  const [bookings, setBookings] = useState<Booking[]>(initialBookings);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredBookings = bookings.filter((booking) => {
    const clientName = booking.client?.name?.toLowerCase() || '';
    const clientEmail = booking.client?.email?.toLowerCase() || '';
    const eventType = booking.event_type?.toLowerCase() || '';
    const searchMatch = 
      clientName.includes(searchTerm.toLowerCase()) || 
      clientEmail.includes(searchTerm.toLowerCase()) ||
      eventType.includes(searchTerm.toLowerCase());

    const statusMatch = statusFilter === 'all' || booking.status === statusFilter;

    return searchMatch && statusMatch;
  });

  return (
    <div className="space-y-4">
      {/* Filters bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by client, email, or event type..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500"
          />
        </div>

        <div className="flex gap-2">
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="appearance-none rounded-lg border border-slate-200 bg-white py-2 pl-4 pr-10 text-sm font-medium text-slate-700 focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500"
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="unpaid">Unpaid</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <Filter className="absolute right-3 top-2.5 h-4 w-4 pointer-events-none text-slate-400" />
          </div>
        </div>
      </div>

      {/* Bookings Table Grid */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th className="px-6 py-3.5">Client Info</th>
                <th className="px-6 py-3.5">Event Details</th>
                <th className="px-6 py-3.5">Selected Booths</th>
                <th className="px-6 py-3.5">Payments</th>
                <th className="px-6 py-3.5">Status</th>
                <th className="px-6 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
              {filteredBookings.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-400">
                    No bookings found matching filters.
                  </td>
                </tr>
              ) : (
                filteredBookings.map((booking) => {
                  const payment = booking.payments?.[0];
                  const servicesList = booking.booking_services?.map((bs: any) => bs.service?.name).join(', ') || 'N/A';
                  
                  return (
                    <tr key={booking.id} className="hover:bg-slate-50/50 transition-colors">
                      {/* Client Info */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-50 font-bold text-violet-700">
                            {booking.client?.name?.[0].toUpperCase()}
                          </div>
                          <div>
                            <p className="font-semibold text-slate-900">{booking.client?.name}</p>
                            <p className="text-xs text-slate-500">{booking.client?.email}</p>
                          </div>
                        </div>
                      </td>

                      {/* Event Details */}
                      <td className="px-6 py-4">
                        <div className="space-y-1">
                          <p className="font-medium text-slate-900">{booking.event_type}</p>
                          <div className="flex items-center gap-1.5 text-xs text-slate-500">
                            <Calendar className="h-3.5 w-3.5" />
                            {formatDate(booking.event_date)}
                          </div>
                        </div>
                      </td>

                      {/* Selected Booths list */}
                      <td className="px-6 py-4">
                        <p className="max-w-[200px] truncate text-xs text-slate-600" title={servicesList}>
                          {servicesList}
                        </p>
                      </td>

                      {/* Payments */}
                      <td className="px-6 py-4">
                        <div className="space-y-1">
                          <p className="font-semibold text-slate-900">
                            {payment ? formatCurrency(payment.amount) : 'N/A'}
                          </p>
                          {payment && (
                            <div className="flex items-center gap-1 text-[10px] text-emerald-600 font-medium">
                              <DollarSign className="h-3 w-3" />
                              {formatCurrency(payment.paid)} paid
                            </div>
                          )}
                        </div>
                      </td>

                      {/* Status badge */}
                      <td className="px-6 py-4">
                        <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold border", getStatusColor(booking.status))}>
                          {booking.status}
                        </span>
                      </td>

                      {/* Action buttons */}
                      <td className="px-6 py-4 text-right">
                        <Link
                          href={`/admin/bookings/${booking.id}`}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-950 transition-colors"
                        >
                          Details
                          <ChevronRight className="h-3 w-3" />
                        </Link>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
