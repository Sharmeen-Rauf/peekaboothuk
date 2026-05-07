import { createClient } from '@/lib/supabase/server';
import Link from 'next/link';
import { Calendar, ArrowRight, AlertCircle } from 'lucide-react';
import { cn, formatCurrency, formatDate, getStatusColor } from '@/lib/utils';

export const revalidate = 0;

export default async function PortalBookingsPage() {
  const supabase = await createClient();

  const { data: bookings } = await supabase
    .from('bookings')
    .select(`
      *,
      payments(*),
      booking_services(*, service:services(*))
    `)
    .order('event_date', { ascending: false });

  const clientBookings = bookings ?? [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          My Bookings
        </h1>
        <p className="mt-1.5 text-sm text-slate-500">
          View and manage all your photo booth reservations.
        </p>
      </div>

      {clientBookings.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-200 bg-white p-12 text-center text-slate-400">
          <AlertCircle className="mx-auto h-10 w-10 text-slate-300" />
          <h3 className="mt-4 font-bold text-slate-700">No bookings yet</h3>
          <p className="mt-1 text-sm text-slate-500">
            You haven&apos;t made any photo booth reservations yet.
          </p>
          <Link
            href="/book"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-700 transition-colors"
          >
            Book a Photo Booth
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {clientBookings.map((booking) => {
            const payment = booking.payments?.[0];
            const services = booking.booking_services?.map((bs: any) => bs.service?.name).filter(Boolean);

            return (
              <Link
                key={booking.id}
                href={`/portal/bookings/${booking.id}`}
                className="group block rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md hover:border-violet-200 transition-all duration-200"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <span className={cn(
                        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold border capitalize",
                        getStatusColor(booking.status)
                      )}>
                        {booking.status}
                      </span>
                      <span className="text-xs text-slate-400 font-mono">
                        #{booking.id.slice(0, 8)}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-violet-700 transition-colors">
                      {booking.event_type || 'Photo Booth Event'}
                    </h3>
                    <div className="flex items-center gap-4 text-sm text-slate-500">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="h-4 w-4 text-slate-400" />
                        {formatDate(booking.event_date)}
                      </span>
                      {booking.city && (
                        <span className="text-slate-400">📍 {booking.city}</span>
                      )}
                    </div>
                    {services && services.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-1">
                        {services.map((name: string, i: number) => (
                          <span key={i} className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                            {name}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="text-right shrink-0">
                    <p className="text-lg font-bold text-slate-900">
                      {formatCurrency(payment?.amount ?? 0)}
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      Paid: {formatCurrency(payment?.paid ?? 0)}
                    </p>
                    <ArrowRight className="h-5 w-5 text-slate-300 group-hover:text-violet-500 mt-3 ml-auto transition-colors" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
