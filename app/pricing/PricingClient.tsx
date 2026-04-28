"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Contact from "@/components/sections/Contact";
import Testimonials from "@/components/sections/Testimonials";
import { 
  CheckCircle2, ArrowRight, Plus, Minus, 
  Palette, Sparkles, Zap, Image as ImageIcon, 
  Camera, Share2, Layers, Gift, Star, 
  Tv, Maximize, Layout, Film, Printer
} from "lucide-react";

/* ΓöÇΓöÇΓöÇ DATA ΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇ */

const addonCategories = [
  {
    title: "Decor & Station Upgrades",
    icon: <Sparkles className="w-5 h-5" />,
    items: [
      { name: "Red Carpet & Ropes", price: "10,000", icon: <Star className="w-5 h-5" />, size: "large" },
      { name: "Balloon Garland", price: "20,000", icon: <Gift className="w-5 h-5" />, size: "small" },
      { name: "Flower Frame", price: "20,000", icon: <Palette className="w-5 h-5" />, size: "small" },
    ]
  },
  {
    title: "Tech & Lighting",
    icon: <Zap className="w-5 h-5" />,
    items: [
      { name: "LED RGB Lighting", price: "15,000", icon: <Zap className="w-5 h-5" />, size: "small" },
      { name: "Extra Lighting", price: "5,000", icon: <Sparkles className="w-5 h-5" />, size: "small" },
      { name: "LED Inflatable Oval", price: "15,000", icon: <Maximize className="w-5 h-5" />, size: "large" },
      { name: "LED Inflatable Box", price: "15,000", icon: <Layout className="w-5 h-5" />, size: "small" },
    ]
  },
  {
    title: "Premium Backdrops",
    icon: <ImageIcon className="w-5 h-5" />,
    items: [
      { name: "Grass Wall Backdrop", price: "20,000", icon: <Layers className="w-5 h-5" />, size: "small" },
      { name: "Premium Backdrop", price: "13,000", icon: <ImageIcon className="w-5 h-5" />, size: "small" },
    ]
  },
  {
    title: "Digital & Services",
    icon: <Camera className="w-5 h-5" />,
    items: [
      { name: "Video Scrap Book", price: "25,000", icon: <Film className="w-5 h-5" />, size: "large" },
      { name: "Customized Template", price: "5,000", icon: <Layout className="w-5 h-5" />, size: "small" },
      { name: "Unlimited Printing", price: "30,000", icon: <Printer className="w-5 h-5" />, size: "small" },
      { name: "Scrapbook Service", price: "10,000", icon: <Gift className="w-5 h-5" />, size: "small" },
      { name: "Digital Sharing", price: "20,000", icon: <Share2 className="w-5 h-5" />, size: "small" },
      { name: "Full Customized Design", price: "20,000", icon: <Palette className="w-5 h-5" />, size: "small" },
    ]
  }
];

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

      {/* ΓöÇΓöÇ PREMIUM ADD-ONS BENTO GRID ΓöÇΓöÇ */}
      <section className="py-24 bg-[#080808] border-y border-white/5">
        <div className="container mx-auto px-6 max-w-7xl">
           <div className="text-center mb-16">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4"
              >
                Optional <span className="text-brand-neon">Add-Ons</span>
              </motion.h2>
              <p className="text-white/50 max-w-2xl mx-auto font-light text-sm md:text-base">
                Tailor your photo booth experience with these premium upgrades. Choose from a variety of decor, tech, and service enhancements.
              </p>
           </div>

           <div className="grid grid-cols-1 gap-16">
              {addonCategories.map((category, catIdx) => (
                <div key={category.title} className="space-y-8">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-brand-neon/10 text-brand-neon flex items-center justify-center border border-brand-neon/20 shadow-[0_0_15px_rgba(247,54,168,0.1)]">
                      {category.icon}
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold tracking-tight text-white/90">{category.title}</h3>
                    <div className="h-px bg-white/5 flex-grow" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {category.items.map((item, itemIdx) => (
                      <motion.div 
                        key={item.name}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: (catIdx * 0.1) + (itemIdx * 0.05) }}
                        className={`group relative overflow-hidden p-6 rounded-[2rem] border transition-all duration-500 hover:scale-[1.02] ${
                          item.size === "large" 
                            ? "md:col-span-2 bg-gradient-to-br from-[#111] to-[#0a0a0a] border-white/10 hover:border-brand-neon/40" 
                            : "bg-[#0d0d0d] border-white/5 hover:border-brand-neon/40"
                        }`}
                      >
                        {/* Interactive Spotlight Glow Effect */}
                        <div className="absolute inset-0 bg-brand-neon/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-[60px] pointer-events-none" />
                        
                        <div className="relative z-10 flex flex-col h-full justify-between gap-4">
                          <div className="flex items-start justify-between">
                            <div className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center text-white/40 group-hover:text-brand-neon group-hover:bg-brand-neon/10 transition-all duration-300">
                              {item.icon}
                            </div>
                            <span className="text-[10px] font-bold text-white/30 tracking-widest uppercase group-hover:text-brand-neon/60 transition-colors">Upgrade</span>
                          </div>

                          <div>
                            <h4 className="text-base md:text-lg font-bold text-white group-hover:text-white transition-colors leading-tight mb-2">{item.name}</h4>
                            <div className="flex items-center gap-2">
                              <span className="text-xl font-black text-white/90 group-hover:text-white transition-colors">Rs {item.price}</span>
                              <div className="w-1 h-1 rounded-full bg-brand-neon/40" />
                              <span className="text-[10px] font-bold text-white/30 tracking-widest uppercase">One-time</span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              ))}
           </div>

           <div className="mt-20 text-center">
              <Link 
                href="/get-a-quote" 
                className="inline-flex items-center gap-3 px-10 py-5 bg-white text-black hover:bg-brand-neon hover:text-white rounded-full font-black text-sm tracking-[0.2em] uppercase transition-all duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.5)] hover:shadow-[0_20px_50px_rgba(247,54,168,0.3)] group"
              >
                Customise Your Build <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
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

