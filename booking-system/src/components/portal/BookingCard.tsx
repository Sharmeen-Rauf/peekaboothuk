import Link from 'next/link';
import { Calendar, MapPin, Sparkles, CreditCard, ChevronRight } from 'lucide-react';
import { cn, formatCurrency, formatDate, getStatusColor } from '@/lib/utils';
import type { Booking } from '@/types/database';

export default function BookingCard({ booking }: { booking: Booking }) {
  const payment = booking.payments?.[0];
  const servicesList = booking.booking_services?.map((bs: any) => bs.service?.name).join(', ') || 'General Booth';

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:shadow-md hover:border-slate-300">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1.5">
          <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold border capitalize", getStatusColor(booking.status))}>
            {booking.status}
          </span>
          <h3 className="text-lg font-bold text-slate-900 tracking-tight">{booking.event_type}</h3>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
          <Sparkles className="h-5 w-5" />
        </div>
      </div>

      <div className="mt-4 space-y-2.5 text-sm text-slate-600 border-t border-slate-100 pt-4">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-slate-400" />
          <span>{formatDate(booking.event_date)}</span>
        </div>
        {booking.venue && (
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-slate-400" />
            <span className="truncate">{booking.venue}</span>
          </div>
        )}
        <div className="flex items-center gap-2">
          <CreditCard className="h-4 w-4 text-slate-400" />
          <span className="font-semibold text-slate-800">
            {payment ? (
              <>
                {formatCurrency(payment.remaining)} remaining{' '}
                <span className="text-xs font-medium text-slate-500">
                  (of {formatCurrency(payment.amount)})
                </span>
              </>
            ) : (
              'Payment info unavailable'
            )}
          </span>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-4">
        <span className="text-xs text-slate-400 truncate max-w-[150px] font-medium" title={servicesList}>
          {servicesList}
        </span>
        <Link
          href={`/portal/bookings/${booking.id}`}
          className="inline-flex items-center gap-1 text-sm font-semibold text-violet-600 hover:text-violet-500"
        >
          View details
          <ChevronRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
