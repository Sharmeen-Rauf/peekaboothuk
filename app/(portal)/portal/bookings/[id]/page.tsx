import { getBookingById } from '@/app/actions/bookings';
import FileUpload from '@/components/admin/FileUpload';
import { 
  Calendar, MapPin, ArrowLeft, FileText,
  ExternalLink, Sparkles, CreditCard, DollarSign,
  PenTool, Star, CheckCircle2, UserCircle, UploadCloud,
  ChevronRight, Heart, Gift
} from 'lucide-react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { cn, formatCurrency, formatDate } from '@/lib/utils';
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

  const amountPaid = payment?.paid || 0;
  const remainingBalance = payment ? payment.remaining : servicesTotal;

  return (
    <div className="space-y-6 max-w-[1400px] mx-auto pb-20">
      
      {/* Back & Header (Glassmorphism) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/80 backdrop-blur-xl p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-200/60 sticky top-24 z-30">
        <div className="flex items-center gap-5">
          <Link href="/portal" className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200/60 bg-white hover:bg-slate-50 transition-all hover:scale-105 shadow-sm">
            <ArrowLeft className="h-5 w-5 text-slate-600" />
          </Link>
          <div>
            <h1 className="text-2xl font-black tracking-tight text-slate-900 flex items-center gap-3">
              Order {booking.short_id ? `#${booking.short_id}` : `ID: ${booking.id.slice(0,8)}`}
              <span className="px-2.5 py-1 text-[10px] font-black uppercase tracking-widest rounded-lg border bg-violet-50 text-violet-600 border-violet-100">
                {booking.status}
              </span>
            </h1>
            <p className="text-sm font-semibold text-slate-500 mt-0.5">
              {booking.event_type} • Created {formatDate(booking.created_at)}
            </p>
          </div>
        </div>
      </div>

      {/* Countdown & Staff Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <div className="lg:col-span-2 bg-gradient-to-br from-violet-600 via-fuchsia-600 to-rose-500 rounded-3xl p-8 text-white shadow-xl shadow-violet-500/20 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/10 blur-[80px] rounded-full group-hover:scale-110 transition-transform duration-1000 pointer-events-none"></div>
          <Sparkles className="absolute top-6 right-6 w-32 h-32 text-white/5 rotate-12" />
          
          <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white/70 mb-2">Time until your event</h3>
              <div className="flex items-baseline gap-3">
                <span className="text-7xl font-black tracking-tighter leading-none">{daysLeft > 0 ? daysLeft : 0}</span>
                <span className="text-xl font-bold text-white/90">{daysLeft === 1 ? 'Day' : 'Days'} Left</span>
              </div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                <UserCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-[10px] font-black uppercase tracking-widest text-white/70 mb-1">Your Event Attendant</h3>
                <p className="text-lg font-bold text-white">{booking.attendant_name || "Assigning Soon..."}</p>
              </div>
            </div>
          </div>
        </div>

        {/* E-Sign Notice Card */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200/60 shadow-[0_4px_24px_rgba(0,0,0,0.02)] flex flex-col justify-center relative overflow-hidden">
          {!booking.contract_signed ? (
             <>
               <div className="absolute top-0 left-0 w-1.5 h-full bg-amber-500"></div>
               <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-100 flex items-center justify-center mb-6">
                 <PenTool className="w-6 h-6 text-amber-600" />
               </div>
               <h3 className="text-xl font-black text-slate-900 mb-2">Signature Required</h3>
               <p className="text-sm font-medium text-slate-500 mb-6">Please review and digitally sign your event agreement to finalize the booking.</p>
               <button className="w-full bg-amber-500 hover:bg-amber-600 text-white py-3.5 rounded-xl text-sm font-bold transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2">
                 Review & Sign <ChevronRight className="w-4 h-4" />
               </button>
             </>
          ) : (
            <>
               <div className="absolute top-0 left-0 w-1.5 h-full bg-emerald-500"></div>
               <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center mb-6">
                 <CheckCircle2 className="w-6 h-6 text-emerald-600" />
               </div>
               <h3 className="text-xl font-black text-slate-900 mb-2">Contract Signed</h3>
               <p className="text-sm font-medium text-slate-500">Thank you! Your event agreement is secured and finalized.</p>
             </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Upsell Marketplace Widget */}
          <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-[0_20px_50px_rgba(0,0,0,0.2)] relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            
            <div className="relative z-10">
              <h2 className="text-2xl font-black tracking-tight mb-2 flex items-center gap-3">
                <Gift className="w-6 h-6 text-brand-neon" /> Upgrade Your Event
              </h2>
              <p className="text-white/60 text-sm mb-8 max-w-lg">Make your photo booth experience unforgettable. Add these premium extras directly to your booking before the event.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Upsell Card 1 */}
                <div className="bg-white/5 border border-white/10 hover:border-brand-neon/50 rounded-2xl p-5 transition-all group hover:bg-white/10">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 rounded-xl bg-violet-500/20 flex items-center justify-center">
                      <Star className="w-6 h-6 text-violet-400" />
                    </div>
                    <span className="bg-white text-black px-2 py-1 rounded text-[10px] font-black uppercase tracking-widest">Popular</span>
                  </div>
                  <h3 className="text-lg font-bold mb-1 group-hover:text-brand-neon transition-colors">Glam Filter (Kardashian Style)</h3>
                  <p className="text-xs text-white/50 mb-4 line-clamp-2">Our proprietary smoothing AI filter gives everyone a flawless, magazine-quality glow.</p>
                  <div className="flex items-center justify-between mt-auto">
                    <div>
                      <span className="text-xs text-white/40 line-through mr-2">PKR 25,000</span>
                      <span className="text-base font-black text-white">PKR 15,000</span>
                    </div>
                    <button className="bg-brand-neon hover:bg-white text-white hover:text-black px-4 py-2 rounded-lg text-xs font-bold transition-all">Add</button>
                  </div>
                </div>

                {/* Upsell Card 2 */}
                <div className="bg-white/5 border border-white/10 hover:border-rose-500/50 rounded-2xl p-5 transition-all group hover:bg-white/10">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 rounded-xl bg-rose-500/20 flex items-center justify-center">
                      <Heart className="w-6 h-6 text-rose-400" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold mb-1 group-hover:text-rose-400 transition-colors">Premium Audio Guestbook</h3>
                  <p className="text-xs text-white/50 mb-4 line-clamp-2">Let guests leave heartfelt voicemails on a vintage rotary phone instead of writing.</p>
                  <div className="flex items-center justify-between mt-auto">
                    <div>
                      <span className="text-xs text-white/40 line-through mr-2">PKR 20,000</span>
                      <span className="text-base font-black text-white">PKR 12,000</span>
                    </div>
                    <button className="bg-rose-500 hover:bg-white text-white hover:text-black px-4 py-2 rounded-lg text-xs font-bold transition-all">Add</button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Templates & Artwork */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200/60 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <UploadCloud className="h-4 w-4 text-violet-500" /> Templates & Artwork
              </h2>
            </div>
            
            <p className="text-sm font-medium text-slate-500 mb-6 max-w-2xl">
              Upload your brand logos, event invitations, or inspiration images here. Our design team will use these assets to prepare your custom photo booth templates.
            </p>
            
            {booking.files && booking.files.length > 0 && (
              <div className="space-y-3 mb-8">
                {booking.files.map((file: any) => (
                  <div key={file.id} className="group flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50 p-4 hover:bg-white hover:shadow-md transition-all">
                    <div className="flex items-center gap-4 overflow-hidden">
                      <div className="w-10 h-10 rounded-xl bg-violet-100 flex items-center justify-center shrink-0">
                        <FileText className="w-5 h-5 text-violet-600" />
                      </div>
                      <span className="font-bold text-slate-700 truncate">{file.file_name}</span>
                    </div>
                    <div className="flex gap-2">
                      <a href={file.file_url} target="_blank" rel="noreferrer" className="text-violet-600 hover:bg-violet-50 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors">View</a>
                      <form action={handleDeleteFile.bind(null, file.id, file.storage_path)}>
                          <button type="submit" className="text-rose-500 hover:bg-rose-50 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors">Remove</button>
                      </form>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6">
              <FileUpload bookingId={booking.id} onSuccess={async () => {
                'use server';
                revalidatePath(`/portal/bookings/${booking.id}`);
              }} />
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-slate-100">
            <div className="border-b border-slate-100 bg-slate-50/50 p-6 rounded-t-3xl">
              <h2 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Calendar className="h-4 w-4 text-violet-500" /> Event Schedule
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-8 text-sm">
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Date</p>
                <p className="text-base font-black text-slate-800">{formatDate(booking.event_date)}</p>
              </div>
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Time & Duration</p>
                <p className="text-base font-black text-slate-800">{booking.event_time ? booking.event_time : 'Time TBD'} <span className="text-slate-400 font-semibold ml-1">({booking.hours} hrs)</span></p>
              </div>
              <div className="sm:col-span-2 bg-slate-50 rounded-2xl p-5 border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Venue Location</p>
                <p className="text-base font-black text-slate-800 flex items-center gap-2"><MapPin className="w-4 h-4 text-slate-400" /> {booking.venue || "Location TBD"}</p>
              </div>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Financials */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-200/60 overflow-hidden sticky top-24">
            <div className="border-b border-slate-100 bg-slate-50/50 p-6 pl-8">
              <h2 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-violet-500" /> Invoice Statement
              </h2>
            </div>

            <div className="p-8 space-y-8">
              {/* Line Items */}
              <div className="space-y-4">
                {booking.booking_services?.map((bs: any) => (
                  <div key={bs.id} className="flex justify-between items-start text-sm group">
                    <span className="text-slate-600 font-semibold pr-4">{bs.service?.name}</span>
                    <span className="text-slate-900 font-black tabular-nums shrink-0">{formatCurrency(bs.unit_price)}</span>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="border-t border-slate-100 pt-6 space-y-2">
                <div className="flex justify-between items-center font-black text-slate-900 text-xl">
                  <span>Grand Total</span>
                  <span className="tabular-nums text-violet-600">{formatCurrency(servicesTotal)}</span>
                </div>
              </div>

              {/* Payments Tracker */}
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-emerald-700 font-bold">Amount Paid</span>
                  <span className="font-black text-emerald-700 tabular-nums bg-emerald-100 px-2 py-1 rounded-md">{payment ? formatCurrency(payment.paid) : 'PKR 0'}</span>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-slate-200/60">
                  <span className="font-bold text-slate-900">Balance Due</span>
                  <span className="font-black text-rose-600 text-2xl tabular-nums tracking-tight">{payment ? formatCurrency(payment.remaining) : formatCurrency(servicesTotal)}</span>
                </div>
              </div>

              {/* Pay with Stripe trigger */}
              {(!payment || payment.remaining > 0) && (
                <div className="pt-2">
                  <form action="/api/stripe/checkout" method="POST">
                    <input type="hidden" name="bookingId" value={booking.id} />
                    <button
                      type="submit"
                      className="group flex w-full items-center justify-center rounded-xl bg-slate-900 hover:bg-slate-800 py-4 text-sm font-bold text-white transition-all shadow-md hover:shadow-xl hover:-translate-y-0.5"
                    >
                      <CreditCard className="mr-2 h-4 w-4 text-slate-400 group-hover:text-white transition-colors" />
                      Make a Secure Payment
                    </button>
                  </form>
                  <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-4">Protected by Stripe</p>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
