"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Check, ArrowRight, ChevronLeft, Send, Phone, MapPin, Sparkles, Star, Plus, Minus } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { createBooking } from "@/app/actions/bookings";

/* --- DATA & CONFIG --- */

const eventTypes = [
  { id: "wedding", name: "Wedding", icon: "💍", theme: "from-purple-900/60 via-[#050505] to-black" },
  { id: "birthday", name: "Birthday", icon: "🎂", theme: "from-pink-900/60 via-[#050505] to-black" },
  { id: "corporate", name: "Corporate", icon: "👔", theme: "from-blue-900/60 via-[#050505] to-black" },
  { id: "graduation", name: "Graduation", icon: "🎓", theme: "from-yellow-900/60 via-[#050505] to-black" },
  { id: "party", name: "Party", icon: "🎉", theme: "from-teal-900/60 via-[#050505] to-black" },
  { id: "luxury", name: "Luxury Event", icon: "💎", theme: "from-emerald-900/60 via-[#050505] to-black" },
];

const cities = [
  { id: "LHE", name: "Lahore" },
  { id: "ISB", name: "Islamabad" },
  { id: "MUX", name: "Multan" },
  { id: "KHI", name: "Karachi" }
];

const booths = [
  { id: "air", name: "Open Air Photo Booth", baseHours: 2, extraRate: 10000, img: "/Open Air/IMG_0643.JPG", desc: "Studio quality with instant prints", prices: { LHE: 35000, MUX: 35000, ISB: 40000, KHI: 40000 } },
  { id: "360", name: "360 Video Booth", baseHours: 2, extraRate: 10000, img: "/photo-booth-rental-360-cover.png", desc: "Viral slow-motion 360° videos", prices: { LHE: 45000, MUX: 45000, ISB: 55000, KHI: 55000 } },
  { id: "digital", name: "Digital Photo Booth", baseHours: 2, extraRate: 5000, img: "/booth-setup-19.jpg", desc: "Social media focused & eco-friendly", prices: { LHE: 25000, MUX: 25000, ISB: 35000, KHI: 35000 } },
  { id: "vogue", name: "Vogue Magazine Box", baseHours: 2, extraRate: 25000, img: "/Magazine Box/vogue-magazine-photo-booth.jpg", desc: "Premium celebrity experience", prices: { LHE: 75000, MUX: 75000, ISB: 85000, KHI: 85000 } },
];

// Synced with PricingClient.tsx
const addonsList = [
  { id: "redcarpet", name: "Red Carpet & Ropes", price: 10000, icon: "🎥" },
  { id: "balloons", name: "Balloon Garland", price: 20000, icon: "🎈" },
  { id: "flowers", name: "Flower Frame", price: 20000, icon: "🌸" },
  { id: "ledbox", name: "LED Inflatable Box", price: 15000, icon: "🟩" },
  { id: "grasswall", name: "Grass Wall Backdrop", price: 20000, icon: "🌿" },
  { id: "rgb", name: "LED RGB Lighting", price: 15000, icon: "💡" },
  { id: "ledoval", name: "LED Inflatable Oval", price: 15000, icon: "⭕" },
  { id: "premiumbackdrop", name: "Premium Backdrop", price: 13000, icon: "🖼️" },
  { id: "videobook", name: "Video Scrap Book", price: 25000, icon: "📼" },
  { id: "printing", name: "Unlimited Printing", price: 30000, icon: "🖨️" },
  { id: "digital", name: "Digital Sharing", price: 20000, icon: "📱" },
  { id: "guestbook", name: "Scrapbook Service", price: 10000, icon: "📖" },
];

const stepsConfig = [
  { id: 1, title: "Event Info" },
  { id: 2, title: "Choose Booth" },
  { id: 3, title: "Customize" },
  { id: 4, title: "Final Details" },
];

const NOISE_SVG = "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

export default function QuoteClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [step, setStep] = useState(1);
  const [eventType, setEventType] = useState(null as string | null);
  const [city, setCity] = useState("LHE");
  const [selectedBooth, setSelectedBooth] = useState(null as string | null);
  const [hours, setHours] = useState(2);
  const [addons, setAddons] = useState([] as string[]);
  
  const [details, setDetails] = useState({
    firstName: "", lastName: "", email: "", phone: "", date: "", startTime: "", venue: "", notes: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null as string | null);
  const [minDate, setMinDate] = useState("");
  const [bookedDates, setBookedDates] = useState<string[]>([]);
  const [dateError, setDateError] = useState<string | null>(null);

  const currentEvent = eventTypes.find(e => e.id === eventType);
  const currentBooth = booths.find(b => b.id === selectedBooth);
  
  useEffect(() => {
    // Set minimum date to today to prevent past bookings
    const today = new Date();
    today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
    setMinDate(today.toISOString().split('T')[0]);

    // Parse incoming parameters
    const addonParam = searchParams.get("addon");
    if (addonParam && addonsList.some(a => a.id === addonParam)) {
      setAddons(prev => prev.includes(addonParam) ? prev : [...prev, addonParam]);
    }

    const cityParam = searchParams.get("city");
    if (cityParam) {
      const foundCity = cities.find(c => c.name.toLowerCase() === cityParam.toLowerCase());
      if (foundCity) setCity(foundCity.id);
    }

    const dateParam = searchParams.get("date");
    if (dateParam) {
      setDetails(prev => ({ ...prev, date: dateParam }));
    }
  }, [searchParams]);

  useEffect(() => {
    import("@/lib/actions/availability").then(module => {
      module.getBookedDates(selectedBooth || undefined).then(res => {
        if (res.success) {
          setBookedDates(res.data || []);
        }
      });
    });
  }, [selectedBooth]);

  useEffect(() => {
    if (currentBooth) {
      if (hours < currentBooth.baseHours) {
        setHours(currentBooth.baseHours);
      }
    }
  }, [currentBooth, hours]);

  const estimatedTotal = useMemo(() => {
    let total = 0;
    if (currentBooth) {
      const priceMap = currentBooth.prices as Record<string, number>;
      const basePrice = priceMap[city] || currentBooth.prices.LHE;
      total += basePrice;
      if (hours > currentBooth.baseHours) {
        const extra = hours - currentBooth.baseHours;
        total += extra * currentBooth.extraRate;
      }
    }
    addons.forEach(addId => {
      const a = addonsList.find(x => x.id === addId);
      if (a) total += a.price;
    });
    return total;
  }, [currentBooth, hours, addons, city]);

  const formatPKR = (num: number) => {
    return new Intl.NumberFormat("en-PK").format(num);
  };

  const nextStep = () => {
    // Availability validation on step 4
    if (step === 3 && details.date && bookedDates.includes(details.date)) {
      setDateError("Sorry, this date is fully booked for this booth. Please select another date or booth.");
      return;
    }
    setDateError(null);

    if (step < 4) {
      setStep(step + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };
  const prevStep = () => {
    setDateError(null);
    if (step > 1) {
      setStep(step - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const toggleAddon = (id: string) => {
    setAddons(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const handleDetailChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setDetails({ ...details, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    try {
      const service_ids = [selectedBooth, ...addons].filter(Boolean) as string[];
      const result = await createBooking({
        client_name: `${details.firstName} ${details.lastName}`.trim(),
        client_email: details.email,
        client_phone: details.phone,
        event_type: currentEvent?.name || eventType || "",
        event_date: details.date,
        event_time: details.startTime || undefined,
        venue: `${details.venue} (${cities.find(c => c.id === city)?.name || city})`,
        hours,
        notes: details.notes,
        service_ids
      });
      setIsSubmitting(false);
      if (!result.error && result.data?.short_id) {
        window.location.href = `/thankyou?orderId=${result.data.short_id}`;
      } else {
        setError(result.error || "Failed to submit quote. Please try again.");
      }
    } catch (err) {
      setIsSubmitting(false);
      setError("An unexpected error occurred.");
    }
  };

  const theme = currentEvent?.theme || "from-[#0a0a0a] via-black to-[#050505]";
  const containerClass = "min-h-screen text-white selection:bg-brand-neon/30 pt-28 pb-32 transition-colors duration-1000 bg-gradient-to-br " + theme;
  const progressPercent = ((step - 1) / 3) * 100;

  return (
    <div className={containerClass}>
      <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: NOISE_SVG, backgroundSize: "128px" }} />
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
            Get a Free Photo Booth <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-brand-glow to-brand-neon">Rental Quote</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-white/70 text-lg max-w-3xl mx-auto font-light leading-relaxed">
            Ready to make your event unforgettable? Fill out our quick quote form below and we'll prepare a custom photo booth rental quote tailored to your event.
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-start">
          <div className="w-full lg:w-2/3">
            <div className="mb-10 flex items-center justify-between relative">
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-white/10 rounded-full z-0" />
              <motion.div 
                className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-brand-neon rounded-full z-0" 
                initial={{ width: "0%" }} 
                animate={{ width: progressPercent + "%" }} 
                transition={{ duration: 0.5 }} 
              />
              {stepsConfig.map((s) => {
                const isActive = step >= s.id;
                const isCompleted = step > s.id;
                const circleClass = "w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-500 " + (isActive ? "bg-brand-neon text-white shadow-[0_0_15px_rgba(247,54,168,0.5)]" : "bg-[#111] border border-white/20 text-white/50");
                const textClass = "absolute top-12 text-[10px] tracking-widest uppercase whitespace-nowrap transition-colors " + (isActive ? "text-brand-neon font-bold" : "text-white/30");
                
                return (
                  <div key={s.id} className="relative z-10 flex flex-col items-center gap-2">
                    <div className={circleClass}>
                      {isCompleted ? <Check className="w-5 h-5" /> : s.id}
                    </div>
                    <span className={textClass}>{s.title}</span>
                  </div>
                );
              })}
            </div>

            <div className="mt-20 bg-black/40 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative min-h-[500px]">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-10">
                    <div className="text-center md:text-left">
                      <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-2">Event Basics</h2>
                      <p className="text-white/50">Where is the event and what are we celebrating?</p>
                    </div>
                    
                    <div>
                      <h3 className="text-sm font-bold tracking-widest uppercase text-brand-neon mb-4 flex items-center gap-2"><MapPin className="w-4 h-4" /> Select City</h3>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {cities.map(c => {
                          const btnClass = "py-3 px-2 rounded-xl text-sm font-bold transition-all border " + (city === c.id ? "bg-brand-neon border-brand-neon text-white shadow-[0_0_20px_rgba(247,54,168,0.4)]" : "bg-[#111] border-white/10 text-white/60 hover:bg-white/5");
                          return (
                            <button key={c.id} onClick={() => setCity(c.id)} className={btnClass}>
                              {c.name}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-sm font-bold tracking-widest uppercase text-brand-neon mb-4">Event Type</h3>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {eventTypes.map(ev => {
                          const cardClass = "cursor-pointer rounded-2xl p-6 border-2 transition-all duration-300 flex flex-col items-center justify-center text-center gap-3 " + (eventType === ev.id ? "border-brand-neon bg-brand-neon/10 shadow-[0_0_30px_rgba(247,54,168,0.3)]" : "border-white/5 bg-white/5 hover:border-white/20");
                          return (
                            <motion.div key={ev.id} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} onClick={() => setEventType(ev.id)} className={cardClass}>
                              <span className="text-4xl drop-shadow-lg">{ev.icon}</span>
                              <span className="font-bold tracking-wide">{ev.name}</span>
                            </motion.div>
                          );
                        })}
                      </div>
                    </div>
                    
                    <div className="flex justify-end pt-4">
                      <button onClick={nextStep} disabled={!eventType} className="bg-brand-neon hover:bg-white text-white hover:text-brand-neon px-10 py-4 rounded-full font-bold uppercase tracking-widest text-sm transition-all shadow-[0_0_20px_rgba(247,54,168,0.4)] disabled:opacity-50 flex items-center gap-2 group">
                        Continue <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-2">Choose Booth</h2>
                        <p className="text-white/50">Select the perfect experience for your event.</p>
                      </div>
                      <button onClick={prevStep} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"><ChevronLeft className="w-5 h-5" /></button>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {booths.map(booth => {
                        const isSelected = selectedBooth === booth.id;
                        const cardClass = "relative aspect-[4/3] rounded-3xl overflow-hidden cursor-pointer group transition-all duration-500 transform " + (isSelected ? "ring-2 ring-brand-neon ring-offset-4 ring-offset-black scale-[1.02]" : "hover:scale-[1.02]");
                        const overlayClass = "absolute inset-0 bg-gradient-to-t transition-colors duration-500 " + (isSelected ? "from-brand-neon/90 via-black/40 to-transparent" : "from-black/90 via-black/40 to-transparent group-hover:from-brand-neon/60");
                        
                        return (
                          <div key={booth.id} onClick={() => setSelectedBooth(booth.id)} className={cardClass}>
                            <Image src={booth.img} alt={booth.name} fill className="object-cover opacity-50 group-hover:opacity-70 transition-opacity" />
                            <div className={overlayClass} />
                            <div className="absolute bottom-5 left-5 right-5">
                              <h3 className="text-xl font-extrabold text-white mb-1">{booth.name}</h3>
                              <p className="text-white/70 text-sm">{booth.desc}</p>
                            </div>
                            {isSelected && (
                              <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-brand-neon flex items-center justify-center shadow-lg">
                                <Check className="w-4 h-4 text-white" />
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                    
                    <div className="flex justify-end pt-4">
                      <button onClick={nextStep} disabled={!selectedBooth} className="bg-brand-neon text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest text-sm disabled:opacity-50 flex items-center gap-2 group">
                        Continue <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-10">
                    <div className="flex items-center justify-between">
                      <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Customize</h2>
                      <button onClick={prevStep} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"><ChevronLeft className="w-5 h-5" /></button>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
                      <div className="flex justify-between items-center mb-6">
                        <h3 className="text-sm font-bold tracking-widest uppercase text-brand-neon">Rental Duration</h3>
                        <div className="flex items-center gap-4 bg-[#0a0a0a] rounded-full p-2 border border-white/10">
                          <button 
                            onClick={() => setHours(Math.max((currentBooth?.baseHours || 2), hours - 1))} 
                            className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-neon hover:text-white transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="text-2xl font-black text-white min-w-[3ch] text-center">{hours}<span className="text-sm text-white/40 font-normal ml-1">h</span></span>
                          <button 
                            onClick={() => setHours(Math.min(12, hours + 1))} 
                            className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-neon hover:text-white transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-sm font-bold tracking-widest uppercase text-brand-neon mb-4">Add-on Extras</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {addonsList.map(a => {
                          const isAdded = addons.includes(a.id);
                          const cardClass = "p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300 flex flex-col gap-2 " + (isAdded ? "border-brand-neon bg-brand-neon/10 shadow-lg" : "border-white/5 bg-white/5 hover:border-white/10");
                          return (
                            <div key={a.id} onClick={() => toggleAddon(a.id)} className={cardClass}>
                              <span className="text-2xl">{a.icon}</span>
                              <p className="font-bold text-sm tracking-wide">{a.name}</p>
                              <p className="text-xs text-white/40">PKR {formatPKR(a.price)}</p>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <button onClick={nextStep} className="bg-brand-neon text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest text-sm flex items-center gap-2 group">
                        Continue <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 4 && (
                  <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
                    <div className="flex items-center justify-between">
                      <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Final Details</h2>
                      <button onClick={prevStep} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"><ChevronLeft className="w-5 h-5" /></button>
                    </div>

                    <form id="quote-form" onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {dateError && (
                        <div className="md:col-span-2 mb-4 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-sm font-medium animate-shake">
                          ⚠️ {dateError}
                        </div>
                      )}
                      <div className="space-y-4 md:col-span-2">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <input type="text" name="firstName" placeholder="First Name" required value={details.firstName} onChange={handleDetailChange} className="bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-brand-neon outline-none transition-colors" />
                          <input type="text" name="lastName" placeholder="Last Name" required value={details.lastName} onChange={handleDetailChange} className="bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-brand-neon outline-none transition-colors" />
                        </div>
                        <input type="email" name="email" placeholder="Email Address" required value={details.email} onChange={handleDetailChange} className="bg-white/5 border border-white/10 rounded-xl p-4 text-white w-full focus:border-brand-neon outline-none transition-colors" />
                        <input type="tel" name="phone" placeholder="Phone (WhatsApp preferred)" required value={details.phone} onChange={handleDetailChange} className="bg-white/5 border border-white/10 rounded-xl p-4 text-white w-full focus:border-brand-neon outline-none transition-colors" />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <input type="date" name="date" required min={minDate} value={details.date} onChange={handleDetailChange} suppressHydrationWarning className="bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-brand-neon outline-none transition-colors [color-scheme:dark]" />
                          <input type="text" name="venue" placeholder="Event Venue / Location" required value={details.venue} onChange={handleDetailChange} className="bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-brand-neon outline-none transition-colors" />
                        </div>
                        <textarea name="notes" placeholder="Any special requests or details?" value={details.notes} onChange={handleDetailChange} className="bg-white/5 border border-white/10 rounded-xl p-4 text-white w-full min-h-[100px] focus:border-brand-neon outline-none transition-colors" />
                      </div>

                      <div className="md:col-span-2 pt-4">
                        {error && (
                          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-sm font-medium animate-shake">
                            ⚠️ {error}
                          </div>
                        )}
                        <button type="submit" disabled={isSubmitting} className="w-full bg-brand-neon hover:bg-white text-white hover:text-brand-neon px-8 py-5 rounded-full font-bold uppercase tracking-widest text-sm transition-all shadow-lg disabled:opacity-50 flex items-center justify-center gap-2">
                          {isSubmitting ? <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" /> : <><Send className="w-4 h-4" /> Get Custom Quote</>}
                        </button>
                      </div>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="w-full lg:w-1/3">
            <div className="bg-black/60 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-8 sticky top-32 shadow-2xl">
              <h2 className="text-2xl font-extrabold mb-8 tracking-tight uppercase">Quote <span className="text-brand-neon">Summary</span></h2>
              
              <div className="space-y-6 mb-8">
                <div className="flex justify-between items-center group">
                  <span className="text-white/40 text-xs font-bold uppercase tracking-widest">Base Pkg</span>
                  <span className="text-white font-medium">PKR {formatPKR(estimatedTotal)}</span>
                </div>
                
                <div className="flex justify-between items-center group">
                  <span className="text-white/40 text-xs font-bold uppercase tracking-widest">Selected City</span>
                  <span className="text-white font-medium">{cities.find(c => c.id === city)?.name}</span>
                </div>

                {currentBooth && (
                  <div className="flex justify-between items-center group">
                    <span className="text-white/40 text-xs font-bold uppercase tracking-widest">Booth Type</span>
                    <span className="text-brand-glow text-sm font-bold">{currentBooth.name}</span>
                  </div>
                )}
              </div>

              <div className="border-t border-white/10 pt-8 mt-8">
                <div className="flex flex-col gap-1">
                  <span className="text-white/40 text-[10px] font-black uppercase tracking-[0.2em]">Estimated Total</span>
                  <div className="flex justify-between items-end">
                    <span className="text-4xl font-black text-brand-neon tracking-tighter">PKR {formatPKR(estimatedTotal)}</span>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 p-4 bg-white/5 rounded-2xl border border-white/5">
                <p className="text-[10px] text-white/40 leading-relaxed text-center uppercase tracking-widest">Final price may vary based on exact venue and timing.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
