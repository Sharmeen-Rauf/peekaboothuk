import { getBookingById, updateBookingStatus } from '@/app/actions/bookings';
import { deleteBookingFile } from '@/app/actions/files';
import PaymentForm from '@/components/admin/PaymentForm';
import FileUpload from '@/components/admin/FileUpload';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  User, 
  Mail, 
  Phone, 
  Building,
  ArrowLeft,
  FileText,
  Trash2,
  ExternalLink,
  Sparkles,
  CreditCard
} from 'lucide-react';
import Link from 'next/link';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { cn, formatCurrency, formatDate, getStatusColor } from '@/lib/utils';
import type { BookingStatus } from '@/types/database';

export const revalidate = 0; // Fresh entries always

export default async function BookingDetailPage({ params }: { params: { id: string } }) {
  const { data: booking, error } = await getBookingById(params.id);

  if (error || !booking) {
    redirect('/admin/bookings');
  }

  // Handle server actions inside layout
  const handleUpdateStatus = async (formData: FormData) => {
    'use server';
    const status = formData.get('status') as BookingStatus;
    if (status) {
      await updateBookingStatus(params.id, status);
    }
  };

  const handleDeleteFile = async (fileId: string, storagePath: string) => {
    'use server';
    await deleteBookingFile(fileId, storagePath, params.id);
    revalidatePath(`/admin/bookings/${params.id}`);
  };

  const payment = booking.payments?.[0];

  return (
    <div className="space-y-8">
      {/* Back to list and action panel */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Link
          href="/admin/bookings"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-slate-800 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Bookings
        </Link>

        {/* Change status action */}
        <form action={handleUpdateStatus} className="flex items-center gap-2">
          <label htmlFor="status" className="text-xs font-semibold uppercase text-slate-500">
            Booking Status:
          </label>
          <select
            name="status"
            id="status"
            defaultValue={booking.status}
            className="rounded-lg border border-slate-200 bg-white py-1.5 px-3 text-xs font-semibold text-slate-800 focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500"
          >
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="unpaid">Unpaid</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
          <button
            type="submit"
            className="rounded-lg bg-violet-600 hover:bg-violet-700 px-3 py-1.5 text-xs font-semibold text-white transition-colors"
          >
            Update
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Left Column — Core details */}
        <div className="lg:col-span-2 space-y-8">
          {/* Main header block */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2">
                <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold border capitalize", getStatusColor(booking.status))}>
                  {booking.status}
                </span>
                <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                  {booking.event_type} Booking
                </h1>
                <p className="text-xs text-slate-400">Order ID: {booking.id}</p>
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
              Selected Photo Booth & Upgrades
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

          {/* File attachments list */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-base font-bold text-slate-900 tracking-tight">
              Booking Documents / Attachments
            </h2>
            <div className="mt-4 space-y-3">
              {booking.files?.length === 0 ? (
                <p className="text-sm text-slate-400">No files uploaded yet.</p>
              ) : (
                booking.files?.map((file: any) => (
                  <div key={file.id} className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50/50 p-3 hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <FileText className="h-5 w-5 text-violet-500 shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-800 truncate" title={file.file_name}>
                          {file.file_name}
                        </p>
                        <p className="text-[10px] text-slate-400 capitalize">Category: {file.type}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <a
                        href={file.file_url}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-md border border-slate-200 p-1.5 text-slate-500 hover:text-slate-800 hover:bg-white transition-colors"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                      <form action={handleDeleteFile.bind(null, file.id, file.storage_path)}>
                        <button
                          type="submit"
                          className="rounded-md border border-slate-200 p-1.5 text-slate-400 hover:text-red-600 hover:bg-white transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </form>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right Column — Payments tracker, file uploads, client info */}
        <div className="space-y-8">
          {/* Client Details */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-base font-bold text-slate-900 tracking-tight">
              Client Contact Information
            </h2>
            <div className="mt-4 space-y-3.5 text-sm text-slate-600">
              <div className="flex items-center gap-2.5">
                <User className="h-4 w-4 text-slate-400 shrink-0" />
                <span className="font-semibold text-slate-800">{booking.client?.name}</span>
              </div>
              <div className="flex items-center gap-2.5 min-w-0">
                <Mail className="h-4 w-4 text-slate-400 shrink-0" />
                <span className="truncate">{booking.client?.email}</span>
              </div>
              {booking.client?.phone && (
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-slate-400 shrink-0" />
                  <span>{booking.client.phone}</span>
                </div>
              )}
              {booking.client?.company && (
                <div className="flex items-center gap-2.5">
                  <Building className="h-4 w-4 text-slate-400 shrink-0" />
                  <span>{booking.client.company}</span>
                </div>
              )}
            </div>
          </div>

          {/* Payment breakdown */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-base font-bold text-slate-900 tracking-tight">
              Payment Breakdown
            </h2>
            <div className="mt-4 space-y-3.5 text-sm">
              <div className="flex justify-between border-b border-slate-100 pb-2">
                <span className="text-slate-500">Total Price</span>
                <span className="font-bold text-slate-900">
                  {payment ? formatCurrency(payment.amount) : 'N/A'}
                </span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-2 text-emerald-600 font-semibold">
                <span>Amount Paid</span>
                <span>
                  {payment ? formatCurrency(payment.paid) : 'N/A'}
                </span>
              </div>
              <div className="flex justify-between text-violet-700 font-bold text-lg">
                <span>Remaining</span>
                <span>
                  {payment ? formatCurrency(payment.remaining) : 'N/A'}
                </span>
              </div>
            </div>

            {/* Manual Payment Option */}
            {payment && payment.remaining > 0 && (
              <div className="mt-6 border-t border-slate-100 pt-6">
                <PaymentForm bookingId={booking.id} onSuccess={async () => {
                  'use server';
                  revalidatePath(`/admin/bookings/${booking.id}`);
                }} />
              </div>
            )}
          </div>

          {/* Upload Widget */}
          <FileUpload bookingId={booking.id} onSuccess={async () => {
            'use server';
            revalidatePath(`/admin/bookings/${booking.id}`);
          }} />
        </div>
      </div>
    </div>
  );
}
