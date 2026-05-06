'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createBooking } from '@/app/actions/bookings';
import { toast } from 'react-hot-toast';
import { cn, formatCurrency } from '@/lib/utils';
import { 
  User, 
  Mail, 
  Phone, 
  Calendar, 
  Clock, 
  MapPin, 
  Sparkles, 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle2, 
  Loader2 
} from 'lucide-react';
import type { Service } from '@/types/database';

interface BookingFormClientProps {
  initialServices: Service[];
}

export default function BookingFormClient({ initialServices }: BookingFormClientProps) {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  // Form State parameters
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  
  const [eventType, setEventType] = useState('Wedding');
  const [eventDate, setEventDate] = useState('');
  const [eventTime, setEventTime] = useState('');
  const [venue, setVenue] = useState('');
  const [hours, setHours] = useState(2);
  const [notes, setNotes] = useState('');

  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  // Filter categories
  const booths = initialServices.filter((s) => s.category === 'booth');
  const addons = initialServices.filter((s) => s.category === 'addon');

  const toggleService = (id: string) => {
    setSelectedServices((prev) =>
      prev.includes(id) 
        ? prev.filter((sid) => sid !== id) 
        : [...prev, id]
    );
  };

  const calculateTotal = () => {
    return initialServices
      .filter((s) => selectedServices.includes(s.id))
      .reduce((sum, s) => sum + s.price, 0);
  };

  const nextStep = () => {
    if (step === 1) {
      if (!name || !email || !phone) {
        toast.error('Please complete all contact details');
        return;
      }
    }
    if (step === 2) {
      if (!eventDate || !eventTime || !venue) {
        toast.error('Please complete all event parameters');
        return;
      }
    }
    setStep((prev) => prev + 1);
  };

  const prevStep = () => setStep((prev) => prev - 1);

  const handleSubmit = async () => {
    if (selectedServices.length === 0) {
      toast.error('Please select at least one photo booth or package');
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await createBooking({
        client_name: name,
        client_email: email,
        client_phone: phone,
        event_type: eventType,
        event_date: eventDate,
        event_time: eventTime,
        venue,
        hours,
        notes,
        service_ids: selectedServices,
      });

      if (error) {
        toast.error(error);
        return;
      }

      toast.success('Booking reservation submitted!');
      // Route client to post-success landing with params
      router.push(`/book/success?id=${data?.booking_id}`);
    } catch {
      toast.error('Failed to submit booking reservation');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-10">
      {/* Progress Wizard Header */}
      <div className="mb-10 flex items-center justify-between border-b border-slate-100 pb-6">
        <div className="flex gap-4">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <span className={cn(
                "flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold border transition-all",
                step === s 
                  ? "bg-violet-600 border-violet-600 text-white shadow-md shadow-violet-200" 
                  : step > s 
                    ? "bg-emerald-50 border-emerald-50 text-emerald-600" 
                    : "bg-white border-slate-200 text-slate-400"
              )}>
                {step > s ? <CheckCircle2 className="h-5 w-5" /> : s}
              </span>
              <span className={cn(
                "hidden sm:inline text-xs font-semibold uppercase tracking-wider",
                step === s ? "text-slate-800" : "text-slate-400"
              )}>
                {s === 1 ? 'Contact' : s === 2 ? 'Details' : 'Products'}
              </span>
            </div>
          ))}
        </div>

        {/* Live Running Total */}
        <div className="text-right">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Running Total</p>
          <p className="text-xl font-black text-slate-900">{formatCurrency(calculateTotal())}</p>
        </div>
      </div>

      {/* Step Components */}
      <div className="min-h-[300px]">
        {/* Step 1: Contact details */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900 tracking-tight">Your Details</h2>
              <p className="text-xs text-slate-400">Provide contact details so we can manage your booking.</p>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Full Name</label>
                <div className="relative mt-1">
                  <User className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    required
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-10 pr-4 text-sm text-slate-900 focus:border-violet-500 focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Email Address</label>
                <div className="relative mt-1">
                  <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <input
                    type="email"
                    required
                    placeholder="johndoe@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-10 pr-4 text-sm text-slate-900 focus:border-violet-500 focus:outline-none"
                  />
                </div>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Phone / WhatsApp</label>
                <div className="relative mt-1">
                  <Phone className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <input
                    type="tel"
                    required
                    placeholder="+92 300 1234567"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-10 pr-4 text-sm text-slate-900 focus:border-violet-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Event Details */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900 tracking-tight">Event Details</h2>
              <p className="text-xs text-slate-400">Tell us where and when the magic is taking place.</p>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Event Category</label>
                <select
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="w-full mt-1 rounded-lg border border-slate-200 bg-white py-2 px-3 text-sm text-slate-900 focus:border-violet-500 focus:outline-none"
                >
                  <option value="Wedding">Wedding</option>
                  <option value="Corporate">Corporate Event</option>
                  <option value="Birthday">Birthday Party</option>
                  <option value="Party">Social Party / Prom</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Reservation Date</label>
                <div className="relative mt-1">
                  <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <input
                    type="date"
                    required
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-10 pr-4 text-sm text-slate-900 focus:border-violet-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Start Time</label>
                <div className="relative mt-1">
                  <Clock className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <input
                    type="time"
                    required
                    value={eventTime}
                    onChange={(e) => setEventTime(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-10 pr-4 text-sm text-slate-900 focus:border-violet-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Booths Hire Duration</label>
                <select
                  value={hours}
                  onChange={(e) => setHours(parseInt(e.target.value))}
                  className="w-full mt-1 rounded-lg border border-slate-200 bg-white py-2 px-3 text-sm text-slate-900 focus:border-violet-500 focus:outline-none"
                >
                  <option value={2}>2 Hours (Base Setup)</option>
                  <option value={3}>3 Hours (Standard Package)</option>
                  <option value={4}>4 Hours (Full Gala)</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Venue / Setup Address</label>
                <div className="relative mt-1">
                  <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    required
                    placeholder="Block 6, PECHS, Karachi, Pakistan"
                    value={venue}
                    onChange={(e) => setVenue(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-10 pr-4 text-sm text-slate-900 focus:border-violet-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Additional Instructions</label>
                <textarea
                  rows={2}
                  placeholder="Need customized props? Mention any special preferences here..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full mt-1 rounded-lg border border-slate-200 bg-white py-2 px-3 text-sm text-slate-900 focus:border-violet-500 focus:outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Booth selection and add-on checklist */}
        {step === 3 && (
          <div className="space-y-8">
            <div>
              <h2 className="text-xl font-bold text-slate-900 tracking-tight">Select Booth & Add-ons</h2>
              <p className="text-xs text-slate-400">Pick from our premium photo setups and Hollywood style extras.</p>
            </div>

            {/* Booth Packages */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">1. Choose Photo Booth Experience</h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {booths.map((booth) => {
                  const isSelected = selectedServices.includes(booth.id);
                  return (
                    <div
                      key={booth.id}
                      onClick={() => toggleService(booth.id)}
                      className={cn(
                        "rounded-xl border p-5 cursor-pointer transition-all flex flex-col justify-between h-40 hover:shadow-md",
                        isSelected 
                          ? "border-violet-600 bg-violet-50/20 ring-2 ring-violet-500/10" 
                          : "border-slate-200 bg-white hover:border-slate-300"
                      )}
                    >
                      <div>
                        <h4 className="font-bold text-slate-900">{booth.name}</h4>
                        <p className="mt-1 text-xs text-slate-500 line-clamp-2">{booth.description}</p>
                      </div>
                      <div className="flex justify-between items-center border-t border-slate-100 pt-3">
                        <span className="font-extrabold text-slate-900">{formatCurrency(booth.price)}</span>
                        <span className={cn(
                          "rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider border",
                          isSelected 
                            ? "bg-violet-600 border-violet-600 text-white" 
                            : "bg-slate-50 border-slate-200 text-slate-600"
                        )}>
                          {isSelected ? 'Selected' : 'Add'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Add-ons */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">2. Event Upgrades & Decor Add-ons</h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {addons.map((addon) => {
                  const isSelected = selectedServices.includes(addon.id);
                  return (
                    <div
                      key={addon.id}
                      onClick={() => toggleService(addon.id)}
                      className={cn(
                        "rounded-xl border p-4 cursor-pointer transition-all flex flex-col justify-between h-36 hover:shadow-md",
                        isSelected 
                          ? "border-violet-600 bg-violet-50/20 ring-2 ring-violet-500/10" 
                          : "border-slate-200 bg-white hover:border-slate-300"
                      )}
                    >
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm">{addon.name}</h4>
                        <p className="mt-0.5 text-[10px] text-slate-400 line-clamp-2">{addon.description}</p>
                      </div>
                      <div className="flex justify-between items-center border-t border-slate-100 pt-2.5">
                        <span className="font-bold text-slate-900 text-sm">{formatCurrency(addon.price)}</span>
                        <span className={cn(
                          "rounded px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-widest border",
                          isSelected 
                            ? "bg-violet-600 border-violet-600 text-white" 
                            : "bg-slate-50 border-slate-200 text-slate-600"
                        )}>
                          {isSelected ? 'Added' : 'Add'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Navigation Buttons footer row */}
      <div className="mt-10 flex justify-between border-t border-slate-100 pt-6">
        {step > 1 ? (
          <button
            type="button"
            onClick={prevStep}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-950 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Previous Step
          </button>
        ) : (
          <div />
        )}

        {step < 3 ? (
          <button
            type="button"
            onClick={nextStep}
            className="group inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-5 py-2 text-sm font-semibold text-white hover:bg-violet-700 transition-colors shadow-md shadow-violet-200"
          >
            Next Step
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={loading}
            className="group inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-700 disabled:bg-violet-400 transition-colors shadow-lg shadow-violet-200"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <>
                Confirm Reservation
                <Sparkles className="h-4 w-4" />
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
