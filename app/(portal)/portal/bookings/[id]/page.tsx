import { getBookingById } from '@/app/actions/bookings';
import FileUpload from '@/components/admin/FileUpload';
import { 
  Calendar, Clock, MapPin, ArrowLeft, FileText,
  ExternalLink, Sparkles, CreditCard, DollarSign,
  PenTool, Star, CheckCircle2, UserCircle, UploadCloud
} from 'lucide-react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { cn, formatCurrency, formatDate, getStatusColor } from '@/lib/utils';
import { deleteBookingFile } from '@/app/actions/files';

export const revalidate = 0; // Fresh entries always

export default async function PortalBookingDetailPage({ params }: { params: { id: string } }) {
  const { data: booking, error } = await getBookingById(params.id);

  if (error || !booking) {
    redirect('/portal');
  }

  const handleDeleteFile = async (fileId: string, storagePath: string) => {
    'use server';
    await deleteBookingFile(fileId, storagePath, params.id);
    revalidatePath(`/portal/bookings/${params.id}`);
  };

  const payment = booking.payments?.[0];
  const servicesTotal = booking.booking_services?.reduce((sum: number, bs: any) => sum + bs.unit_price, 0) || 0;
  
  // Calculate Event Countdown
  const eventDate = new Date(booking.event_date);
  const today = new Date();
  const diffTime = eventDate.getTime() - today.getTime();
  const daysLeft = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  return (
    <div className="space-y-6 max-w-[1200px] mx-auto">
      {/* Back & Header */}
      <div className="flex items-center gap-4">
        <Link href="/portal" className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white hover:bg-slate-50 transition-colors shadow-sm">
          <ArrowLeft className="h-5 w-5 text-slate-600" />
        </Link>
        <div>
          <h1 className="text-xl font-black tracking-tight text-slate-900 flex items-center gap-2">
            Order {booking.short_id ? `#${booking.short_id}` : `ID: ${booking.id.slice(0,8)}`}
            <span className={cn("px-2.5 py-0.5 text-[10px] font-bold uppercase rounded-md border", getStatusColor(booking.status))}>
              {booking.status}
            </span>
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            {booking.event_type} • Created {formatDate(booking.created_at)}
          </p>
        </div>
      </div>

      {/* Countdown & Staff Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-xl p-5 text-white shadow-md relative overflow-hidden">
          <Sparkles className="absolute top-2 right-2 w-24 h-24 text-white/10" />
          <div className="relative z-10">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white/80 mb-1">Time to Party</h3>
            <div className="flex items-end gap-2">
              <span className="text-4xl font-black">{daysLeft > 0 ? daysLeft : 0}</span>
              <span className="text-sm font-semibold text-white/90 pb-1">{daysLeft === 1 ? 'Day' : 'Days'} Left</span>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400">
            <UserCircle className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">Your Attendant</h3>
            <p className="text-lg font-bold text-slate-800">{booking.attendant_name || "Assigning Soon..."}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT COLUMN: Event Details & Files */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* E-Sign Contract Notice */}
          {!booking.contract_signed ? (
             <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-center justify-between shadow-sm">
               <div className="flex items-center gap-3">
                 <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                   <PenTool className="w-5 h-5 text-amber-600" />
                 </div>
                 <div>
                   <h3 className="text-sm font-bold text-amber-900">Contract Signature Required</h3>
                   <p className="text-xs text-amber-700 mt-0.5">Please review and sign your event agreement.</p>
                 </div>
               </div>
               <button className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg text-xs font-bold transition-colors">
                 Sign Now
               </button>
             </div>
          ) : (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-center gap-3 shadow-sm">
               <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                 <CheckCircle2 className="w-5 h-5 text-emerald-600" />
               </div>
               <div>
                 <h3 className="text-sm font-bold text-emerald-900">Contract Signed</h3>
                 <p className="text-xs text-emerald-700 mt-0.5">Thank you! Your event agreement is secured.</p>
               </div>
             </div>
          )}

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="border-b border-slate-100 bg-slate-50 p-4">
              <h2 className="text-sm font-bold text-slate-800 uppercase tracking-widest flex items-center gap-2">
                <Calendar className="h-4 w-4 text-violet-500" /> Event Schedule
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 text-sm">
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">Date</p>
                <p className="font-bold text-slate-800">{formatDate(booking.event_date)}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">Time & Duration</p>
                <p className="font-bold text-slate-800">{booking.event_time ? booking.event_time : 'Time TBD'} ({booking.hours} hrs)</p>
              </div>
              <div className="sm:col-span-2 mt-2">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">Venue Location</p>
                <p className="font-bold text-slate-800 flex items-center gap-1.5"><MapPin className="w-4 h-4 text-slate-400" /> {booking.venue || "TBD"}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="border-b border-slate-100 bg-slate-50 p-4 flex justify-between items-center">
              <h2 className="text-sm font-bold text-slate-800 uppercase tracking-widest flex items-center gap-2">
                <UploadCloud className="h-4 w-4 text-violet-500" /> Templates & Artwork
              </h2>
            </div>
            <div className="p-5 space-y-5">
              <p className="text-sm text-slate-600">
                Upload your brand logos, event invitations, or inspiration images here so our design team can prepare your photo templates.
              </p>
              
              {/* Existing Uploads */}
              {booking.files && booking.files.length > 0 && (
                <div className="space-y-2 mt-4">
                  {booking.files.map((file: any) => (
                    <div key={file.id} className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50 p-2 text-sm">
                      <div className="flex items-center gap-2 overflow-hidden">
                        <FileText className="w-4 h-4 text-violet-500 shrink-0" />
                        <span className="font-semibold text-slate-700 truncate">{file.file_name}</span>
                      </div>
                      <div className="flex gap-2">
                        <a href={file.file_url} target="_blank" rel="noreferrer" className="text-violet-600 hover:underline text-xs font-bold">View</a>
                        <form action={handleDeleteFile.bind(null, file.id, file.storage_path)}>
                           <button type="submit" className="text-rose-500 hover:underline text-xs font-bold">Remove</button>
                        </form>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Upload Form Widget */}
              <div className="mt-4">
                <FileUpload bookingId={booking.id} onSuccess={async () => {
                  'use server';
                  revalidatePath(`/portal/bookings/${booking.id}`);
                }} />
              </div>
            </div>
          </div>

          {/* Upsell / Add-ons Widget */}
          <div className="bg-gradient-to-br from-slate-900 to-black rounded-xl p-6 text-white shadow-xl relative overflow-hidden">
            <Star className="absolute top-4 right-4 w-32 h-32 text-white/5 rotate-12" />
            <h2 className="text-lg font-black tracking-tight mb-2 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-brand-neon" /> Upgrade Your Event
            </h2>
            <p className="text-white/60 text-sm mb-6 max-w-md">Want to make your event even more memorable? Add these extras to your package.</p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 relative z-10">
              <div className="bg-white/10 border border-white/20 rounded-lg p-3 hover:bg-white/20 transition-colors cursor-pointer flex justify-between items-center">
                <div>
                  <p className="font-bold text-sm">Guestbook Station</p>
                  <p className="text-xs text-brand-neon font-bold">+ PKR 10,000</p>
                </div>
                <button className="bg-white text-black px-3 py-1 rounded text-xs font-bold">Add</button>
              </div>
              <div className="bg-white/10 border border-white/20 rounded-lg p-3 hover:bg-white/20 transition-colors cursor-pointer flex justify-between items-center">
                <div>
                  <p className="font-bold text-sm">Glam Filter</p>
                  <p className="text-xs text-brand-neon font-bold">+ PKR 15,000</p>
                </div>
                <button className="bg-white text-black px-3 py-1 rounded text-xs font-bold">Add</button>
              </div>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Financials */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="border-b border-slate-100 bg-slate-50 p-4">
              <h2 className="text-sm font-bold text-slate-800 uppercase tracking-widest flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-violet-500" /> Invoice Statement
              </h2>
            </div>

            <div className="p-5 space-y-6">
              {/* Line Items */}
              <div className="space-y-3">
                {booking.booking_services?.map((bs: any) => (
                  <div key={bs.id} className="flex justify-between items-start text-sm">
                    <span className="text-slate-600 pr-4">{bs.service?.name}</span>
                    <span className="text-slate-900 font-bold tabular-nums shrink-0">{formatCurrency(bs.unit_price)}</span>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="border-t border-slate-100 pt-4 space-y-2 text-sm">
                <div className="flex justify-between items-center font-black text-slate-900 text-lg">
                  <span>Total</span>
                  <span className="tabular-nums">{formatCurrency(servicesTotal)}</span>
                </div>
              </div>

              {/* Payments */}
              <div className="bg-slate-50 rounded-lg p-4 border border-slate-100 space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-emerald-700 font-semibold">Amount Paid</span>
                  <span className="font-bold text-emerald-700 tabular-nums">{payment ? formatCurrency(payment.paid) : 'PKR 0'}</span>
                </div>
                <div className="flex justify-between items-center pt-3 border-t border-slate-200">
                  <span className="font-bold text-slate-900">Balance Due</span>
                  <span className="font-black text-rose-600 text-lg tabular-nums">{payment ? formatCurrency(payment.remaining) : formatCurrency(servicesTotal)}</span>
                </div>
              </div>

              {/* Pay with Stripe trigger */}
              {(!payment || payment.remaining > 0) && (
                <div className="pt-2">
                  <form action="/api/stripe/checkout" method="POST">
                    <input type="hidden" name="bookingId" value={booking.id} />
                    <button
                      type="submit"
                      className="flex w-full items-center justify-center rounded-lg bg-slate-900 hover:bg-slate-800 py-3 text-sm font-bold text-white transition-colors"
                    >
                      <CreditCard className="mr-2 h-4 w-4" />
                      Make a Payment
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
