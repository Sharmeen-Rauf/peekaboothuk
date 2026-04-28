"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Contact from "@/components/sections/Contact";
import Testimonials from "@/components/sections/Testimonials";
import { CheckCircle2, ArrowRight, Plus, Minus } from "lucide-react";

/* ΓöÇΓöÇΓöÇ DATA ΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇ */

const packages = [
  {
    name: "Digital Photo Booth",
    desc: "Instant GIFs, boomerangs & digital delivery.",
    rates: { "2h": "25,000", "3h": "35,000", "4h": "40,000" },
    extraHour: "5,000",
    features: [
      "Unlimited digital pictures",
      "Personalized Template",
      "Instant sharing (Text & QR)",
      "GIFs, Boomerang & Filters",
      "Fun Party Props",
      "Standard Lighting",
      "Shimmery Backdrop",
      "Live Attendant"
    ],
    isPopular: false
  },
  {
    name: "Printer Photo Booth",
    desc: "Classic prints with modern sharing features.",
    rates: { "2h": "35,000", "3h": "45,000", "4h": "55,000" },
    extraHour: "10,000",
    features: [
      "Unlimited digital pictures",
      "150 Instant Prints included",
      "Personalized Template",
      "Instant sharing (Text & QR)",
      "GIFs, Boomerang & Filters",
      "Fun Party Props",
      "Standard Lighting",
      "Shimmery Backdrop",
      "Live Attendant"
    ],
    isPopular: true
  },
  {
    name: "360° Video Booth",
    desc: "Viral slow-motion 360° video experience.",
    rates: { "2h": "45,000", "3h": "55,000", "4h": "65,000" },
    extraHour: "10,000",
    features: [
      "Unlimited 360° Videos",
      "Personalized Template",
      "Instant sharing (Text & QR)",
      "1 Song Choice",
      "Slow Motion, Boomerang & Filters",
      "Fun Party Props",
      "Standard Lighting",
      "Shimmery Backdrop",
      "Live Attendant"
    ],
    isPopular: false
  },
  {
    name: "Vogue Magazine Box",
    desc: "Life-size magazine cover showstopper.",
    rates: { "2h": "75,000", "3h": "100,000", "4h": "125,000" },
    extraHour: "25,000",
    features: [
      "Unlimited digital pictures",
      "Vogue Magazine Headline",
      "Basic Customization",
      "LED Lighting",
      "White Backdrop",
      "Set Up & Take Down Included"
    ],
    isPopular: false
  }
];

const addons = [
  { name: "Red Carpet & Ropes", price: "10,000" },
  { name: "Customized Template", price: "5,000" },
  { name: "LED RGB Lighting", price: "15,000" },
  { name: "Extra Lighting", price: "5,000" },
  { name: "LED Inflatable Oval", price: "15,000" },
  { name: "LED Inflatable Box", price: "15,000" },
  { name: "Premium Backdrop", price: "13,000" },
  { name: "Grass Wall Backdrop", price: "20,000" },
  { name: "Balloon Garland", price: "20,000" },
  { name: "Video Scrap Book", price: "25,000" },
  { name: "Unlimited Printing", price: "30,000" },
  { name: "Scrapbook Service", price: "10,000" },
  { name: "Digital Sharing", price: "20,000" },
  { name: "Full Customized Design", price: "20,000" },
  { name: "Flower Frame", price: "20,000" }
];

const faqs = [
  { q: "How much does a photo booth rental cost in Pakistan?", a: "Our photo booth rental packages in Pakistan start at competitive rates and vary based on the booth type, rental duration, event city, and customisation requirements. Fill out our quote form to receive a custom price tailored to your event." },
  { q: "Are there any hidden charges?", a: "No. Our quotes are fully transparent. Any add-ons or optional extras are communicated upfront before booking confirmation." },
  { q: "Do you offer discounts for multi-function bookings?", a: "Yes! If you're booking a photo booth for multiple functions (e.g., mehndi, baraat, and walima), we offer special bundled pricing. Get in touch to discuss your requirements." },
  { q: "How do we pay?", a: "We accept bank transfers, Easypaisa, JazzCash, and cash payments. A deposit is required to confirm your booking." }
];

/* ΓöÇΓöÇΓöÇ MAIN COMPONENT ΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇ */

export default function PricingClient() {
  const [selectedHours, setSelectedHours] = useState<{ [key: string]: string }>({
    "Digital Photo Booth": "2h",
    "Printer Photo Booth": "2h",
    "360° Video Booth": "2h",
    "Vogue Magazine Box": "2h"
  });

  return (
    <div className="bg-[#050505] min-h-screen text-white selection:bg-brand-neon/30 pt-32">
      
      {/* ΓöÇΓöÇ HEADER ΓöÇΓöÇ */}
      <section className="relative overflow-hidden pb-12 pt-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-neon/5 blur-[150px] rounded-full pointer-events-none" />
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.h3 
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="text-brand-neon font-bold tracking-[0.4em] uppercase text-xs mb-4"
          >
            Pricing Guide
          </motion.h3>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6"
          >
            Premium Photo Booth<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-brand-glow to-brand-neon">Packages & Rates</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="text-white/70 text-base md:text-lg max-w-3xl mx-auto font-light leading-relaxed mb-10">
            Transparent pricing for the best photo booth experience in Pakistan. Choose your booth type and duration below.
          </motion.p>
        </div>
      </section>

      {/* ΓöÇΓöÇ PRICING CARDS ΓöÇΓöÇ */}
      <section className="relative z-10 pb-24 pt-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-[1400px] mx-auto items-stretch">
            {packages.map((plan, i) => (
              <motion.div 
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`relative flex flex-col bg-[#0a0a0a] rounded-3xl overflow-hidden transition-all duration-300 border ${plan.isPopular ? "border-brand-neon shadow-[0_0_30px_rgba(247,54,168,0.15)] scale-[1.02] lg:scale-105 z-10" : "border-white/5 hover:border-white/20"}`}
              >
                {/* Popular Badge */}
                {plan.isPopular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-brand-neon text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1 rounded-b-lg">
                    Most Popular
                  </div>
                )}

                <div className={`p-6 md:p-8 flex flex-col h-full ${plan.isPopular ? "pt-10" : ""}`}>
                  <h3 className={`text-xl font-extrabold mb-1 ${plan.isPopular ? "text-brand-neon" : "text-white"}`}>
                    {plan.name}
                  </h3>
                  <p className="text-white/40 text-[11px] mb-6 leading-relaxed">{plan.desc}</p>
                  
                  {/* Pricing Display */}
                  <div className="mb-6">
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-extrabold text-white">Rs {plan.rates[selectedHours[plan.name] as keyof typeof plan.rates]}</span>
                      <span className="text-white/40 text-xs font-medium italic">for {selectedHours[plan.name]}</span>
                    </div>
                    <p className="text-brand-neon/80 text-[10px] font-bold mt-1 tracking-wider uppercase">+ Rs {plan.extraHour} per extra hour</p>
                  </div>

                  {/* Hour Switcher */}
                  <div className="flex p-1 bg-white/5 rounded-xl mb-8 border border-white/5">
                    {["2h", "3h", "4h"].map((h) => (
                      <button
                        key={h}
                        onClick={() => setSelectedHours(prev => ({ ...prev, [plan.name]: h }))}
                        className={`flex-1 py-2 text-[10px] font-bold tracking-widest uppercase rounded-lg transition-all ${
                          selectedHours[plan.name] === h 
                            ? "bg-brand-neon text-white shadow-lg" 
                            : "text-white/40 hover:text-white/70"
                        }`}
                      >
                        {h}
                      </button>
                    ))}
                  </div>

                  <div className="w-full h-px bg-white/10 mb-6" />

                  <div className="flex-grow mb-8">
                    <ul className="space-y-3">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${plan.isPopular ? "text-brand-neon" : "text-white/40"}`} strokeWidth={2} />
                          <span className="text-white/70 text-[12px] leading-tight font-medium">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link 
                    href="/get-a-quote" 
                    className={`inline-flex items-center justify-center w-full gap-2 py-3.5 rounded-xl font-bold text-xs tracking-widest transition-all group ${
                      plan.isPopular 
                        ? "bg-brand-neon text-white shadow-[0_0_20px_rgba(247,54,168,0.4)]" 
                        : "bg-white/10 border border-white/20 text-white hover:bg-white/20"
                    }`}
                  >
                    SELECT {selectedHours[plan.name]} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ΓöÇΓöÇ CREATIVE ADD-ONS MARQUEE ΓöÇΓöÇ */}
      <section className="py-24 bg-[#080808] border-y border-white/5 overflow-hidden">
        <div className="container mx-auto px-6 mb-12">
           <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">Premium <span className="text-brand-neon">Add-Ons</span></h2>
                <p className="text-white/50 max-w-xl font-light">Elevate your experience with our exclusive optional extras. Mix and match to create your perfect setup.</p>
              </div>
              <Link href="/get-a-quote" className="inline-flex items-center gap-2 text-brand-neon font-bold text-xs tracking-widest uppercase hover:text-brand-glow transition-colors">
                Customise My Package <ArrowRight className="w-4 h-4" />
              </Link>
           </div>
        </div>

        <div className="relative group">
          {/* Gradients for fading edges */}
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#080808] to-transparent z-10" />
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#080808] to-transparent z-10" />

          <div className="flex gap-6 animate-marquee hover:pause whitespace-nowrap py-10 px-6">
            {[...addons, ...addons].map((addon, i) => (
              <div 
                key={i} 
                className="inline-flex flex-col justify-between w-64 h-40 p-6 bg-[#0d0d0d] border border-white/5 rounded-[2rem] hover:border-brand-neon/40 hover:bg-white/[0.02] transition-all group/card shrink-0"
              >
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-brand-neon tracking-widest uppercase mb-1 opacity-60 group-hover/card:opacity-100 transition-opacity">Upgrade</span>
                  <h4 className="text-lg font-bold text-white group-hover/card:text-brand-neon transition-colors leading-tight">{addon.name}</h4>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-black text-white">Rs {addon.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ΓöÇΓöÇ LOCATIONS ΓöÇΓöÇ */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="bg-gradient-to-b from-[#0d0d0d] to-black border border-white/10 rounded-[3rem] p-8 md:p-16 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-neon/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
              <div>
                <h2 className="text-3xl md:text-5xl font-extrabold mb-6">Service <span className="text-brand-neon">Areas</span></h2>
                <p className="text-white/60 mb-10 leading-relaxed text-lg font-light">
                  Our premium photo booth rentals are available across all major cities in Pakistan. We provide a full-service experience including delivery, setup, and a professional attendant.
                </p>
                <div className="flex flex-wrap gap-3 mb-10">
                   {["Karachi", "Lahore", "Islamabad", "Multan", "Faisalabad", "Sialkot"].map(city => (
                     <span key={city} className="px-5 py-2.5 bg-white/5 border border-white/10 rounded-full text-[11px] font-bold tracking-widest text-white/80 uppercase">
                       {city}
                     </span>
                   ))}
                </div>
                <Link href="/contact-us" className="inline-flex items-center gap-3 px-8 py-4 bg-brand-neon text-white rounded-full font-bold text-sm tracking-widest uppercase hover:bg-brand-glow transition-all shadow-[0_10px_30px_rgba(247,54,168,0.3)]">
                   Contact For Your City <ArrowRight size={16} />
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { name: "Karachi", href: "/karachi-photo-booth-rental" },
                  { name: "Lahore", href: "/lahore-photo-booth-rental" },
                  { name: "Islamabad", href: "/islamabad-photo-booth-rental" },
                  { name: "Multan", href: "/photo-booth-rental-multan" }
                ].map((city) => (
                  <Link key={city.name} href={city.href} className="flex flex-col p-6 bg-white/5 border border-white/10 rounded-3xl hover:border-brand-neon/40 transition-all group">
                    <div className="w-8 h-8 rounded-full bg-brand-neon/20 text-brand-neon flex items-center justify-center mb-4 group-hover:bg-brand-neon group-hover:text-white transition-all">
                      <Plus size={16} />
                    </div>
                    <span className="font-bold text-sm tracking-wide uppercase text-white/60 group-hover:text-white transition-colors">{city.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ΓöÇΓöÇ WHY CHOOSE US ΓöÇΓöÇ */}
      <section className="py-20 bg-black border-t border-white/5 relative overflow-hidden">
        <div className="container mx-auto px-6 max-w-6xl relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">Best Value in Pakistan</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { t: "Premium Gear", d: "Professional setup at every price point" },
              { t: "Custom Branded", d: "Personalisation included in all packages" },
              { t: "No Hidden Fees", d: "Fully transparent upfront pricing" },
              { t: "Flexible Plans", d: "Packages to fit any budget" },
              { t: "100% Satisfaction", d: "Trusted by hundreds of clients" }
            ].map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="bg-[#0a0a0a] border border-white/10 p-8 rounded-3xl text-center">
                <h3 className="text-sm font-extrabold mb-2 text-brand-neon uppercase tracking-wider">{item.t}</h3>
                <p className="text-white/50 text-xs leading-relaxed">{item.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ΓöÇΓöÇ FAQ ΓöÇΓöÇ */}
      <section className="py-20 bg-black border-t border-white/5">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-16">
            <p className="text-brand-neon text-xs font-bold tracking-[0.4em] uppercase mb-3">Support</p>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Pricing FAQs</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => {
              const [open, setOpen] = useState(i === 0);
              return (
                <div key={i} className={`rounded-2xl border transition-all duration-300 overflow-hidden ${open ? "border-brand-neon/40 bg-brand-neon/5" : "border-white/10 bg-[#0a0a0a] hover:border-white/20"}`}>
                  <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between px-6 py-5 text-left group">
                    <span className={`font-semibold text-sm md:text-base transition-colors ${open ? "text-brand-neon" : "text-white group-hover:text-brand-neon"}`}>{faq.q}</span>
                    <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center ml-4 transition-all ${open ? "bg-brand-neon text-white" : "bg-white/10 text-white/60"}`}>
                      {open ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </div>
                  </button>
                  <AnimatePresence>
                    {open && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                        <p className="px-6 pb-6 text-white/60 text-sm leading-relaxed border-t border-white/5 pt-4">{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ΓöÇΓöÇ TESTIMONIALS ΓöÇΓöÇ */}
      <Testimonials />

      {/* ΓöÇΓöÇ CONTACT ΓöÇΓöÇ */}
      <Contact />

    </div>
  );
}

