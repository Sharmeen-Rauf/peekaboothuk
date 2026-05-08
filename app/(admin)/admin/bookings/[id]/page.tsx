import { getBookingById, updateBookingStatus, updateAdminNotes, updateAttendant } from '@/app/actions/bookings';
import { deleteBookingFile } from '@/app/actions/files';
import PaymentForm from '@/components/admin/PaymentForm';
import FileUpload from '@/components/admin/FileUpload';
import { 
  Calendar, Clock, MapPin, User, Mail, Phone, Building,
  ArrowLeft, FileText, Trash2, ExternalLink, Sparkles,
  MessageSquare, Car, DollarSign, CheckCircle2, AlertCircle, Save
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
    if (status) await updateBookingStatus(params.id, status);
  };

  const handleUpdateAdminNotes = async (formData: FormData) => {
    'use server';
    const notes = formData.get('admin_notes') as string;
    await updateAdminNotes(params.id, notes);
  };

  const handleUpdateAttendant = async (formData: FormData) => {
    'use server';
    const attendant = formData.get('attendant') as string;
    await updateAttendant(params.id, attendant);
  };

  const handleDeleteFile = async (fileId: string, storagePath: string) => {
    'use server';
    await deleteBookingFile(fileId, storagePath, params.id);
    revalidatePath(`/admin/bookings/${params.id}`);
  };

  const payment = booking.payments?.[0];
  const servicesTotal = booking.booking_services?.reduce((sum: number, bs: any) => sum + bs.unit_price, 0) || 0;
  
  // Basic mock tax calculation (assuming 10.25% like screenshot)
  const taxRate = 0.1025;
  const salesTax = servicesTotal * taxRate;
  const grandTotal = servicesTotal + salesTax;
  
  // Use DB payment record if exists, otherwise fallback
  const amountPaid = payment?.paid || 0;
  const remainingBalance = payment ? payment.remaining : grandTotal;
  const isPaid = remainingBalance <= 0;

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto">
      {/* Header Panel */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between bg-white p-4 rounded-xl shadow-sm border border-slate-200">
        <div className="flex items-center gap-4">
          <Link
            href="/admin/bookings"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors"
          >
            <ArrowLeft className="h-5 w-5 text-slate-600" />
          </Link>
          <div>
            <h1 className="text-xl font-black tracking-tight text-slate-900 flex items-center gap-2">
              Booking {booking.short_id ? `#${booking.short_id}` : `ID: ${booking.id.slice(0,8)}`}
              <span className={cn("px-2.5 py-0.5 text-[10px] font-bold uppercase rounded-md border", getStatusColor(booking.status))}>
                {booking.status}
              </span>
            </h1>
            <p className="text-xs text-slate-500 font-medium">
              {booking.event_type} • Created {formatDate(booking.created_at)}
            </p>
          </div>
        </div>

        <form action={handleUpdateStatus} className="flex items-center gap-2">
          <select
            name="status"
            defaultValue={booking.status}
            className="rounded-lg border border-slate-200 bg-slate-50 py-2 px-3 text-sm font-semibold text-slate-700 focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500 uppercase tracking-wide"
          >
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="unpaid">Unpaid</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
          <button type="submit" className="rounded-lg bg-slate-900 hover:bg-slate-800 px-4 py-2 text-sm font-semibold text-white transition-colors">
            Save Status
          </button>
        </form>
      </div>

      {/* 3-Column CRM Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* COLUMN 1: Event & Client Details */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="border-b border-slate-100 bg-slate-50 p-4">
              <h2 className="text-sm font-bold text-slate-800 uppercase tracking-widest flex items-center gap-2">
                <User className="h-4 w-4 text-violet-500" /> Client Details
              </h2>
            </div>
            <div className="p-4 space-y-4 text-sm text-slate-600">
              <div>
                <p className="font-bold text-slate-900 text-lg">{booking.client?.name}</p>
                {booking.client?.company && <p className="text-slate-500 text-xs mt-1"><Building className="inline h-3 w-3 mr-1" />{booking.client.company}</p>}
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-3"><Mail className="h-4 w-4 text-slate-400" /> <a href={`mailto:${booking.client?.email}`} className="text-violet-600 hover:underline">{booking.client?.email}</a></div>
                {booking.client?.phone && <div className="flex items-center gap-3"><Phone className="h-4 w-4 text-slate-400" /> <a href={`tel:${booking.client?.phone}`} className="text-violet-600 hover:underline">{booking.client?.phone}</a></div>}
                {booking.venue && <div className="flex items-start gap-3"><MapPin className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" /> <span className="leading-snug">{booking.venue}</span></div>}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="border-b border-slate-100 bg-slate-50 p-4">
              <h2 className="text-sm font-bold text-slate-800 uppercase tracking-widest flex items-center gap-2">
                <Calendar className="h-4 w-4 text-violet-500" /> Event Schedule
              </h2>
            </div>
            <div className="p-4 space-y-4">
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">Date & Time</p>
                <p className="text-slate-900 font-medium">{formatDate(booking.event_date)}</p>
                <p className="text-slate-600 text-sm mt-1">{booking.event_time ? `Starts at ${booking.event_time}` : 'Time TBD'} • {booking.hours} Hours Duration</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">Customer Notes</p>
                <div className="bg-amber-50 border border-amber-100 rounded-lg p-3 text-sm text-amber-900 italic">
                  {booking.notes ? `"${booking.notes}"` : "No special instructions provided by customer."}
                </div>
              </div>
            </div>
          </div>

          {/* Upload Widget */}
          <FileUpload bookingId={booking.id} onSuccess={async () => {
            'use server';
            revalidatePath(`/admin/bookings/${booking.id}`);
          }} />
        </div>

        {/* COLUMN 2: Operations & Staff */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="border-b border-slate-100 bg-slate-50 p-4">
              <h2 className="text-sm font-bold text-slate-800 uppercase tracking-widest flex items-center gap-2">
                <Car className="h-4 w-4 text-violet-500" /> Operations & Staff
              </h2>
            </div>
            <div className="p-4 space-y-6">
              <form action={handleUpdateAttendant} className="space-y-2">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Assigned Attendant</label>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    name="attendant" 
                    defaultValue={booking.attendant_name || ""} 
                    placeholder="e.g. Eric Ton" 
                    className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-violet-500 focus:ring-1 focus:ring-violet-500 outline-none"
                  />
                  <button type="submit" className="rounded-lg bg-slate-100 p-2 text-slate-600 hover:bg-violet-100 hover:text-violet-700 transition-colors">
                    <Save className="w-5 h-5" />
                  </button>
                </div>
              </form>

              <form action={handleUpdateAdminNotes} className="space-y-2">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Admin Only Notes</label>
                <textarea 
                  name="admin_notes" 
                  defaultValue={booking.admin_notes || ""} 
                  placeholder="Private notes for the team..." 
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm min-h-[120px] focus:border-violet-500 focus:ring-1 focus:ring-violet-500 outline-none resize-none bg-yellow-50/30"
                />
                <button type="submit" className="w-full rounded-lg bg-slate-100 py-2 text-xs font-bold text-slate-600 hover:bg-violet-100 hover:text-violet-700 uppercase tracking-wider transition-colors">
                  Save Admin Notes
                </button>
              </form>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="border-b border-slate-100 bg-slate-50 p-4">
              <h2 className="text-sm font-bold text-slate-800 uppercase tracking-widest flex items-center gap-2">
                <FileText className="h-4 w-4 text-violet-500" /> Attached Artwork & Files
              </h2>
            </div>
            <div className="p-4 space-y-3">
              {booking.files?.length === 0 ? (
                <p className="text-sm text-slate-400 text-center py-4">No artwork/files uploaded.</p>
              ) : (
                booking.files?.map((file: any) => (
                  <div key={file.id} className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50/50 p-2 hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <FileText className="h-4 w-4 text-violet-500 shrink-0" />
                      <p className="text-xs font-semibold text-slate-700 truncate" title={file.file_name}>{file.file_name}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <a href={file.file_url} target="_blank" rel="noreferrer" className="p-1 text-slate-400 hover:text-slate-800">
                        <ExternalLink className="h-3 w-3" />
                      </a>
                      <form action={handleDeleteFile.bind(null, file.id, file.storage_path)}>
                        <button type="submit" className="p-1 text-slate-400 hover:text-red-600"><Trash2 className="h-3 w-3" /></button>
                      </form>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* COLUMN 3: Financials & Invoice */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden relative">
            {/* Status Banner */}
            <div className={cn("absolute top-0 left-0 w-1 h-full", isPaid ? "bg-emerald-500" : "bg-rose-500")} />
            
            <div className="border-b border-slate-100 bg-slate-50 p-4 pl-6 flex justify-between items-center">
              <h2 className="text-sm font-bold text-slate-800 uppercase tracking-widest flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-violet-500" /> Invoice
              </h2>
              <span className={cn("text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded", isPaid ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700")}>
                {isPaid ? "PAID IN FULL" : "UNPAID"}
              </span>
            </div>

            <div className="p-5 pl-7 space-y-6">
              {/* Line Items */}
              <div className="space-y-3">
                {booking.booking_services?.map((bs: any) => (
                  <div key={bs.id} className="flex justify-between items-start text-sm">
                    <span className="text-slate-700 font-medium pr-4">{bs.service?.name}</span>
                    <span className="text-slate-900 font-bold tabular-nums shrink-0">{formatCurrency(bs.unit_price)}</span>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="border-t border-slate-100 pt-4 space-y-2 text-sm">
                <div className="flex justify-between items-center text-slate-500">
                  <span>Subtotal</span>
                  <span className="tabular-nums">{formatCurrency(servicesTotal)}</span>
                </div>
                {/* <div className="flex justify-between items-center text-slate-500">
                  <span>Sales Tax (10.25%)</span>
                  <span className="tabular-nums">{formatCurrency(salesTax)}</span>
                </div> */}
                <div className="flex justify-between items-center font-black text-slate-900 text-lg pt-2 border-t border-slate-100">
                  <span>Total</span>
                  <span className="tabular-nums">{formatCurrency(servicesTotal)}</span>
                </div>
              </div>

              {/* Payments Received */}
              <div className="bg-slate-50 rounded-lg p-4 border border-slate-100 space-y-3">
                <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Payments Received</h3>
                {amountPaid > 0 ? (
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-emerald-700 font-semibold flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4" /> Deposit / Payment</span>
                    <span className="font-bold text-emerald-700 tabular-nums">{formatCurrency(amountPaid)}</span>
                  </div>
                ) : (
                  <p className="text-sm text-slate-500 italic">No payments recorded.</p>
                )}
                
                <div className="flex justify-between items-center pt-3 border-t border-slate-200">
                  <span className="font-bold text-rose-600">Remaining Balance</span>
                  <span className="font-black text-rose-600 text-lg tabular-nums">{formatCurrency(remainingBalance)}</span>
                </div>
              </div>

              {/* Add Payment Form */}
              {!isPaid && payment && (
                <div className="pt-2">
                  <PaymentForm bookingId={booking.id} onSuccess={async () => {
                    'use server';
                    revalidatePath(`/admin/bookings/${booking.id}`);
                  }} />
                </div>
              )}

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
