import { getBookingById } from '@/app/actions/bookings';
import { CheckCircle2, Calendar, MapPin, Sparkles, LogIn, Mail } from 'lucide-react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { formatCurrency, formatDate } from '@/lib/utils';

export const revalidate = 0; // Disable caching

export default async function BookingSuccessPage({ params, searchParams }: { params: { id: string }; searchParams: { id?: string } }) {
  const bookingId = searchParams.id;
  if (!bookingId) {
    redirect('/book');
  }

  const { data: booking, error } = await getBookingById(bookingId);

  if (error || !booking) {
    redirect('/book');
  }

  const payment = booking.payments?.[0];

  return (
    <div className="min-h-screen bg-slate-50 py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="w-full max-w-2xl bg-white rounded-2xl border border-slate-200 p-8 shadow-xl text-center space-y-8">
        
        {/* Success Icon */}
        <div className="flex flex-col items-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 shadow shadow-emerald-50 mb-4">
            <CheckCircle2 className="h-10 w-10" />
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Reservation Confirmed!
          </h1>
          <p className="mt-1.5 text-sm text-slate-500 max-w-md">
            Thank you! Your photo booth reservation order has been successfully placed. We will review your details shortly.
          </p>
        </div>

        {/* Invoice Reservation Details */}
        <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-6 text-left space-y-4">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-100 pb-2">
            Reservation Order Summary
          </h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 text-sm text-slate-600">
            <div>
              <p className="font-semibold text-slate-900 capitalize">{booking.event_type} Setup</p>
              <p className="text-xs text-slate-400">Booking Reference: {booking.id}</p>
            </div>
            <div className="sm:text-right">
              <p className="text-xs text-slate-400">Total Price Invoiced:</p>
              <p className="text-lg font-black text-slate-900">
                {payment ? formatCurrency(payment.amount) : 'N/A'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 text-sm text-slate-600 border-t border-slate-100 pt-4">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-slate-400" />
              <span>Event Date: {formatDate(booking.event_date)}</span>
            </div>
            {booking.venue && (
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-slate-400" />
                <span className="truncate">{booking.venue}</span>
              </div>
            )}
          </div>
        </div>

        {/* Client portal registration guide */}
        <div className="rounded-xl border border-violet-100 bg-violet-50/30 p-6 text-left space-y-3">
          <div className="flex items-center gap-2 text-violet-800">
            <Sparkles className="h-5 w-5" />
            <h4 className="font-bold">Access Your Booking Portal</h4>
          </div>
          <p className="text-xs text-violet-700 leading-relaxed">
            We've set up an exclusive booking portal for you! Register or sign in using your contact email (<span className="font-bold">{booking.client?.email}</span>) to view invoices, download agreement contracts, and secure payments with Stripe.
          </p>
          <div className="flex gap-3 pt-2">
            <Link
              href="/register"
              className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 hover:bg-violet-700 px-4 py-2 text-xs font-bold text-white transition-all shadow"
            >
              <LogIn className="h-4 w-4" />
              Register Account
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 rounded-lg border border-violet-200 bg-white hover:bg-violet-50 px-4 py-2 text-xs font-bold text-violet-700 transition-all"
            >
              <Mail className="h-4 w-4" />
              Sign In Instead
            </Link>
          </div>
        </div>

        {/* Home navigation footer */}
        <div className="text-center pt-2">
          <Link
            href="/book"
            className="text-xs font-semibold text-slate-400 hover:text-slate-600 border-b border-transparent hover:border-slate-400 transition-all pb-0.5"
          >
            Create another booking reservation
          </Link>
        </div>
      </div>
    </div>
  );
}
