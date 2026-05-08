import { getBookingById, updateBookingStatus, updateAdminNotes, updateAttendant } from '@/app/actions/bookings';
import { deleteBookingFile } from '@/app/actions/files';
import PaymentForm from '@/components/admin/PaymentForm';
import FileUpload from '@/components/admin/FileUpload';
import { 
  Calendar, Clock, MapPin, User, Mail, Phone, Building,
  ArrowLeft, FileText, Trash2, ExternalLink, Sparkles,
  MessageSquare, Car, DollarSign, CheckCircle2, AlertCircle, Save,
  ChevronDown
} from 'lucide-react';
import Link from 'next/link';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { cn, formatCurrency, formatDate } from '@/lib/utils';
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
  
  const amountPaid = payment?.paid || 0;
  const remainingBalance = payment ? payment.remaining : servicesTotal;
  const isPaid = remainingBalance <= 0;

  const getPremiumStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.2)]';
      case 'unpaid': return 'bg-rose-500/10 text-rose-600 border-rose-500/20 shadow-[0_0_10px_rgba(244,63,94,0.2)]';
      case 'pending': return 'bg-amber-500/10 text-amber-600 border-amber-500/20 shadow-[0_0_10px_rgba(245,158,11,0.2)]';
      case 'completed': return 'bg-blue-500/10 text-blue-600 border-blue-500/20 shadow-[0_0_10px_rgba(59,130,246,0.2)]';
      default: return 'bg-slate-500/10 text-slate-600 border-slate-500/20';
    }
  };

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto pb-20">
      
      {/* Premium Header Panel */}
      <div className="flex flex-col gap-6 md:flex-row md:items-center justify-between bg-white/80 backdrop-blur-xl p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-200/60 sticky top-24 z-30">
        <div className="flex items-center gap-5">
          <Link
            href="/admin/bookings"
            className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200/60 bg-white hover:bg-slate-50 transition-all hover:scale-105 shadow-sm"
          >
            <ArrowLeft className="h-5 w-5 text-slate-600" />
          </Link>
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-2xl font-black tracking-tight text-slate-900">
                {booking.client?.name}
              </h1>
              <span className={cn("px-2.5 py-1 text-[10px] font-black uppercase tracking-widest rounded-lg border", getPremiumStatusBadge(booking.status))}>
                {booking.status}
              </span>
            </div>
            <div className="flex items-center gap-4 text-xs font-semibold text-slate-500">
              <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> {formatDate(booking.event_date)}</span>
              <span className="flex items-center gap-1.5 text-slate-400 font-mono tracking-wider">REF: {booking.short_id || booking.id.slice(0,8)}</span>
            </div>
          </div>
        </div>

        <form action={handleUpdateStatus} className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative w-full sm:w-auto">
            <select
              name="status"
              defaultValue={booking.status}
              className="w-full sm:w-auto appearance-none bg-slate-50 border border-slate-200/60 text-sm font-bold text-slate-700 rounded-xl px-4 py-3 pr-10 outline-none focus:ring-2 focus:ring-violet-500/20 transition-all cursor-pointer"
            >
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="unpaid">Unpaid</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          </div>
          <button type="submit" className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold px-6 py-3 rounded-xl transition-all shadow-md hover:shadow-lg">
            Update Status
          </button>
        </form>
      </div>

      {/* 3-Column Luxury CRM Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* COLUMN 1: Client & Venue (Left) */}
        <div className="lg:col-span-4 space-y-6">
          
          <div className="bg-white rounded-3xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-slate-100">
            <h2 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2 mb-6">
              <User className="h-4 w-4 text-violet-500" /> Client Profile
            </h2>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-violet-50 to-fuchsia-50 border border-violet-100 flex items-center justify-center text-violet-600 font-black text-xl shadow-inner">
                  {booking.client?.name?.[0].toUpperCase()}
                </div>
                <div>
                  <p className="font-bold text-slate-900 text-lg">{booking.client?.name}</p>
                  {booking.client?.company && <p className="text-slate-500 text-xs font-semibold mt-0.5"><Building className="inline h-3 w-3 mr-1" />{booking.client.company}</p>}
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-slate-100">
                <a href={`mailto:${booking.client?.email}`} className="flex items-center gap-3 text-sm text-slate-600 hover:text-violet-600 transition-colors group">
                  <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center group-hover:bg-violet-50 transition-colors"><Mail className="h-4 w-4 text-slate-400 group-hover:text-violet-500" /></div>
                  <span className="font-medium truncate">{booking.client?.email}</span>
                </a>
                {booking.client?.phone && (
                  <a href={`tel:${booking.client?.phone}`} className="flex items-center gap-3 text-sm text-slate-600 hover:text-violet-600 transition-colors group">
                    <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center group-hover:bg-violet-50 transition-colors"><Phone className="h-4 w-4 text-slate-400 group-hover:text-violet-500" /></div>
                    <span className="font-medium">{booking.client?.phone}</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-slate-100">
            <h2 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2 mb-6">
              <MapPin className="h-4 w-4 text-violet-500" /> Venue & Schedule
            </h2>
            
            <div className="space-y-5">
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Date & Time</p>
                <p className="font-bold text-slate-800">{formatDate(booking.event_date)}</p>
                <p className="text-slate-500 text-sm font-medium mt-0.5">{booking.event_time || 'Time TBD'} • {booking.hours} Hours</p>
              </div>
              
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Venue</p>
                <p className="font-bold text-slate-800 leading-snug">{booking.venue || "Location TBD"}</p>
              </div>

              {booking.notes && (
                <div className="bg-amber-50 rounded-2xl p-4 border border-amber-100/50">
                  <p className="text-[10px] font-bold text-amber-600/70 uppercase tracking-widest mb-1">Customer Notes</p>
                  <p className="text-sm text-amber-900 italic leading-relaxed">"{booking.notes}"</p>
                </div>
              )}
            </div>
          </div>

        </div>

        {/* COLUMN 2: Operations & Staff (Center) */}
        <div className="lg:col-span-4 space-y-6">
          
          <div className="bg-white rounded-3xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-slate-100">
            <h2 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2 mb-6">
              <Car className="h-4 w-4 text-violet-500" /> Operations Command
            </h2>
            
            <div className="space-y-6">
              <form action={handleUpdateAttendant} className="space-y-3">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Assigned Staff / Unit</label>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    name="attendant" 
                    defaultValue={booking.attendant_name || ""} 
                    placeholder="E.g., Team A - Eric" 
                    className="flex-1 bg-slate-50 border border-slate-200/60 rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 focus:bg-white focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition-all"
                  />
                  <button type="submit" className="bg-slate-900 hover:bg-slate-800 text-white rounded-xl px-4 flex items-center justify-center transition-all shadow-sm">
                    <Save className="w-4 h-4" />
                  </button>
                </div>
              </form>

              <form action={handleUpdateAdminNotes} className="space-y-3 pt-4 border-t border-slate-100">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Internal Notes (Hidden from Client)</label>
                <textarea 
                  name="admin_notes" 
                  defaultValue={booking.admin_notes || ""} 
                  placeholder="Private notes for the operational team..." 
                  className="w-full bg-[#FFFBEB] border border-amber-200/50 rounded-xl px-4 py-3 text-sm font-medium text-amber-900 min-h-[140px] focus:bg-white focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 outline-none resize-none transition-all"
                />
                <button type="submit" className="w-full bg-amber-100 hover:bg-amber-200 text-amber-800 font-bold text-xs uppercase tracking-widest rounded-xl py-3 transition-colors">
                  Save Internal Notes
                </button>
              </form>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-slate-100">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <FileText className="h-4 w-4 text-violet-500" /> Files & Artwork
              </h2>
            </div>
            
            <div className="space-y-3 mb-6">
              {booking.files?.length === 0 ? (
                <div className="border-2 border-dashed border-slate-100 rounded-2xl p-6 text-center">
                  <p className="text-sm font-medium text-slate-400">No artwork uploaded yet.</p>
                </div>
              ) : (
                booking.files?.map((file: any) => (
                  <div key={file.id} className="group flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-3 hover:bg-white hover:shadow-md transition-all">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-violet-100 text-violet-600 flex items-center justify-center shrink-0">
                        <FileText className="h-4 w-4" />
                      </div>
                      <p className="text-xs font-bold text-slate-700 truncate" title={file.file_name}>{file.file_name}</p>
                    </div>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <a href={file.file_url} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100 hover:text-slate-800 transition-colors">
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                      <form action={handleDeleteFile.bind(null, file.id, file.storage_path)}>
                        <button type="submit" className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-colors">
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </form>
                    </div>
                  </div>
                ))
              )}
            </div>

            <FileUpload bookingId={booking.id} onSuccess={async () => {
              'use server';
              revalidatePath(`/admin/bookings/${booking.id}`);
            }} />
          </div>

        </div>

        {/* COLUMN 3: Financials & Invoice (Right) */}
        <div className="lg:col-span-4 space-y-6">
          
          <div className="bg-white rounded-3xl shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-slate-100 overflow-hidden relative">
            <div className={cn("absolute top-0 left-0 w-1.5 h-full", isPaid ? "bg-emerald-500" : "bg-rose-500")} />
            
            <div className="bg-slate-50/50 p-6 border-b border-slate-100 pl-8 flex justify-between items-center">
              <h2 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-violet-500" /> Invoice Statement
              </h2>
              <span className={cn("text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md", isPaid ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700")}>
                {isPaid ? "PAID IN FULL" : "UNPAID"}
              </span>
            </div>

            <div className="p-6 pl-8 space-y-6">
              
              <div className="space-y-4">
                {booking.booking_services?.map((bs: any) => (
                  <div key={bs.id} className="flex justify-between items-start text-sm group">
                    <span className="text-slate-600 font-medium pr-4 group-hover:text-slate-900 transition-colors">{bs.service?.name}</span>
                    <span className="text-slate-900 font-black tabular-nums shrink-0">{formatCurrency(bs.unit_price)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-slate-100 pt-5 space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500 font-semibold">Subtotal</span>
                  <span className="font-bold tabular-nums text-slate-700">{formatCurrency(servicesTotal)}</span>
                </div>
                <div className="flex justify-between items-center font-black text-slate-900 text-xl pt-3 border-t border-slate-100">
                  <span>Grand Total</span>
                  <span className="tabular-nums text-violet-600">{formatCurrency(servicesTotal)}</span>
                </div>
              </div>

              {/* Payments Received Tracker */}
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 space-y-4">
                <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Payment Timeline</h3>
                
                {amountPaid > 0 ? (
                  <div className="flex justify-between items-center text-sm bg-white p-3 rounded-xl border border-slate-200/60 shadow-sm">
                    <span className="text-emerald-700 font-bold flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Deposit Paid</span>
                    <span className="font-black text-emerald-700 tabular-nums">{formatCurrency(amountPaid)}</span>
                  </div>
                ) : (
                  <p className="text-xs font-semibold text-slate-400 italic">No payments logged yet.</p>
                )}
                
                <div className="flex justify-between items-center pt-2">
                  <span className="font-black text-rose-600 text-sm">Balance Due</span>
                  <span className="font-black text-rose-600 text-xl tabular-nums bg-rose-50 px-2 py-1 rounded-lg">{formatCurrency(remainingBalance)}</span>
                </div>
              </div>

              {/* Add Payment Trigger */}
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
