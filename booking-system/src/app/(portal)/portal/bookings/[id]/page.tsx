import { getBookingById } from '@/app/actions/bookings';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  ArrowLeft,
  FileText,
  ExternalLink,
  Sparkles,
  CreditCard,
  DollarSign
} from 'lucide-react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { cn, formatCurrency, formatDate, getStatusColor } from '@/lib/utils';

export const revalidate = 0; // Fresh entries always

export default async function PortalBookingDetailPage({ params }: { params: { id: string } }) {
  const { data: booking, error } = await getBookingById(params.id);

  if (error || !booking) {
    redirect('/portal');
  }

  const payment = booking.payments?.[0];

  return (
    <div className="space-y-8">
      {/* Back button */}
      <div>
        <Link
          href="/portal"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-slate-800 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Left Column — Event & Services info */}
        <div className="lg:col-span-2 space-y-8">
          {/* Main header block */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2">
                <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold border capitalize", getStatusColor(booking.status))}>
                  {booking.status}
                </span>
                <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                  {booking.event_type} Booking Details
                </h1>
                <p className="text-xs text-slate-400">Booking Ref: {booking.id}</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 text-violet-600 shadow-sm">
                <Sparkles className="h-6 w-6" />
              </div>
            </div>

            {/* Timings grid */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3 border-t border-slate-100 pt-6 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-slate-400" />
                <span>Date: {formatDate(booking.event_date)}</span>
              </div>
              {booking.event_time && (
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-slate-400" />
                  <span>Time: {booking.event_time}</span>
                </div>
              )}
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-slate-400" />
                <span>Duration: {booking.hours} hours</span>
              </div>
            </div>

            {booking.venue && (
              <div className="mt-3 flex items-center gap-2 text-sm text-slate-600">
                <MapPin className="h-4 w-4 text-slate-400" />
                <span>Venue: {booking.venue}</span>
              </div>
            )}
          </div>

          {/* Selected services */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-base font-bold text-slate-900 tracking-tight">
              Booking Services Breakdown
            </h2>
            <div className="mt-4 divide-y divide-slate-100">
              {booking.booking_services?.length === 0 ? (
                <p className="text-sm text-slate-400">No services selected.</p>
              ) : (
                booking.booking_services?.map((bs: any) => (
                  <div key={bs.id} className="flex justify-between items-center py-3 text-sm">
                    <div className="space-y-0.5">
                      <p className="font-semibold text-slate-800">{bs.service?.name}</p>
                      <p className="text-xs text-slate-400 capitalize">Category: {bs.service?.category}</p>
                    </div>
                    <span className="font-bold text-slate-900">
                      {formatCurrency(bs.unit_price)}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Document list */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-base font-bold text-slate-900 tracking-tight">
              Contracts & Documents
            </h2>
            <p className="mt-1 text-xs text-slate-400">Download active service agreements, invoices, or design guidelines.</p>
            <div className="mt-4 space-y-3">
              {booking.files?.length === 0 ? (
                <p className="text-sm text-slate-400 py-4 text-center border border-dashed border-slate-100 rounded-lg">
                  No contracts or files uploaded by admin yet.
                </p>
              ) : (
                booking.files?.map((file: any) => (
                  <div key={file.id} className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50/50 p-3 hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <FileText className="h-5 w-5 text-violet-500 shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-800 truncate" title={file.file_name}>
                          {file.file_name}
                        </p>
                        <p className="text-[10px] text-slate-400 capitalize">Type: {file.type}</p>
                      </div>
                    </div>
                    <a
                      href={file.file_url}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 hover:border-slate-300 transition-all inline-flex items-center gap-1.5 shrink-0"
                    >
                      View
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right Column — Invoice balance tracking */}
        <div className="space-y-8">
          {/* Payment Card widget */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-base font-bold text-slate-900 tracking-tight flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-violet-600" />
              Invoice Statement
            </h2>
            <div className="mt-4 space-y-3.5 text-sm">
              <div className="flex justify-between border-b border-slate-100 pb-2">
                <span className="text-slate-500">Package Base Price</span>
                <span className="font-semibold text-slate-900">
                  {payment ? formatCurrency(payment.amount) : 'N/A'}
                </span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-2 text-emerald-600 font-semibold">
                <span>Total Amount Paid</span>
                <span>
                  {payment ? formatCurrency(payment.paid) : 'N/A'}
                </span>
              </div>
              <div className="flex justify-between text-violet-700 font-bold text-lg">
                <span>Balance Outstanding</span>
                <span>
                  {payment ? formatCurrency(payment.remaining) : 'N/A'}
                </span>
              </div>
            </div>

            {/* Pay with Stripe trigger if remaining is positive */}
            {payment && payment.remaining > 0 && (
              <div className="mt-6 border-t border-slate-100 pt-6">
                <form action="/api/stripe/checkout" method="POST">
                  <input type="hidden" name="bookingId" value={booking.id} />
                  <button
                    type="submit"
                    className="flex w-full items-center justify-center rounded-lg bg-violet-600 hover:bg-violet-700 py-2.5 text-sm font-semibold text-white transition-colors"
                  >
                    <DollarSign className="mr-1.5 h-4 w-4" />
                    Pay Balance with Stripe
                  </button>
                </form>
                <p className="mt-2 text-center text-[10px] text-slate-400 leading-normal">
                  Payments are secured and processed using Stripe.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
