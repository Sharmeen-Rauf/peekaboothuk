"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import Contact from "@/components/sections/Contact";
import Testimonials from "@/components/sections/Testimonials";
import { 
  CheckCircle2, ArrowRight, Plus, Minus, 
  Palette, Sparkles, Zap, Image as ImageIcon, 
  Camera, Share2, Layers, Gift, Star, 
  Tv, Maximize, Layout, Film, Printer
} from "lucide-react";

interface AddonItem {
  name: string;
  price: string;
  image?: string;
  desc?: string;
  icon?: React.ReactNode;
}

interface AddonCategory {
  title: string;
  icon: React.ReactNode;
  featured?: boolean;
  items: AddonItem[];
}

/* ΓöÇΓöÇΓöÇ DATA ΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇ */

const addonCategories: AddonCategory[] = [
  {
    title: "Featured Upgrades",
    icon: <Star className="w-5 h-5" />,
    featured: true,
    items: [
      { name: "Red Carpet & Ropes", price: "10,000", image: "/addon-red-carpet.png", desc: "Hollywood style entrance with golden stanchions." },
      { name: "Balloon Garland", price: "20,000", image: "/addon-balloons.png", desc: "Custom organic balloon decor to match your theme." },
      { name: "Flower Frame", price: "20,000", image: "/addon-flowers.png", desc: "Lush, high-end floral backdrop for romantic shots." },
      { name: "LED Inflatable Box", price: "15,000", image: "/addon-led-box.png", desc: "Futuristic glowing enclosure with neon effects." },
    ]
  },
  {
    title: "Decor & Tech",
    icon: <Sparkles className="w-5 h-5" />,
    items: [
      { name: "Grass Wall Backdrop", price: "20,000", icon: <Layers className="w-5 h-5" /> },
      { name: "LED RGB Lighting", price: "15,000", icon: <Zap className="w-5 h-5" /> },
      { name: "LED Inflatable Oval", price: "15,000", icon: <Maximize className="w-5 h-5" /> },
      { name: "Premium Backdrop", price: "13,000", icon: <ImageIcon className="w-5 h-5" /> },
    ]
  },
  {
    title: "Digital & Services",
    icon: <Camera className="w-5 h-5" />,
    items: [
      { name: "Video Scrap Book", price: "25,000", icon: <Film className="w-5 h-5" /> },
      { name: "Unlimited Printing", price: "30,000", icon: <Printer className="w-5 h-5" /> },
      { name: "Digital Sharing", price: "20,000", icon: <Share2 className="w-5 h-5" /> },
      { name: "Scrapbook Service", price: "10,000", icon: <Gift className="w-5 h-5" /> },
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

  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  const toggleAddon = (name: string) => {
    setSelectedAddons(prev => 
      prev.includes(name) ? prev.filter(i => i !== name) : [...prev, name]
    );
  };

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

      {/* ΓöÇΓöÇ PREMIUM ADD-ONS REDESIGN ΓöÇΓöÇ */}
      <section className="py-24 bg-[#080808] border-y border-white/5 relative overflow-hidden">
        {/* Ambient background glows */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-neon/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand-glow/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none" />

        <div className="container mx-auto px-6 max-w-7xl relative z-10">
           <div className="text-center mb-20">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-neon/10 border border-brand-neon/20 mb-6"
              >
                <Sparkles className="w-4 h-4 text-brand-neon" />
                <span className="text-xs font-bold tracking-[0.2em] text-brand-neon uppercase">Enhance Your Event</span>
              </motion.div>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                className="text-4xl md:text-6xl font-black tracking-tight mb-6"
              >
                Optional <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-neon to-brand-glow">Add-Ons</span>
              </motion.h2>
              <p className="text-white/50 max-w-2xl mx-auto font-light text-lg leading-relaxed">
                Elevate your photo booth experience with our curated selection of premium upgrades and professional services.
              </p>
           </div>

           {/* Featured Row */}
           <div className="mb-20">
             <div className="flex items-center gap-4 mb-10">
               <div className="w-12 h-12 rounded-2xl bg-brand-neon text-white flex items-center justify-center shadow-[0_0_20px_rgba(247,54,168,0.4)]">
                 <Star className="w-6 h-6" />
               </div>
               <h3 className="text-2xl md:text-3xl font-black tracking-tight">Most <span className="text-brand-neon">Popular</span> Upgrades</h3>
               <div className="h-px bg-gradient-to-r from-white/10 to-transparent flex-grow" />
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
               {addonCategories.find(c => c.featured)?.items.map((item, idx) => (
                 <motion.div
                   key={item.name}
                   initial={{ opacity: 0, y: 30 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   transition={{ duration: 0.6, delay: idx * 0.1 }}
                   onClick={() => toggleAddon(item.name)}
                   className={`group relative aspect-[4/5] rounded-[2.5rem] overflow-hidden cursor-pointer border-2 transition-all duration-500 ${
                     selectedAddons.includes(item.name) ? "border-brand-neon ring-4 ring-brand-neon/20" : "border-white/5 hover:border-white/20"
                   }`}
                 >
                   <Image src={item.image || ""} alt={item.name} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                   <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                   
                   <div className="absolute inset-x-0 bottom-0 p-8 transform transition-transform duration-500 group-hover:translate-y-[-8px]">
                     <div className="flex items-center justify-between mb-3">
                       <span className="px-3 py-1 bg-brand-neon text-white text-[10px] font-black tracking-widest uppercase rounded-full shadow-lg">Featured</span>
                       <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                         selectedAddons.includes(item.name) ? "bg-brand-neon text-white" : "bg-white/10 text-white/40 group-hover:bg-brand-neon group-hover:text-white"
                       }`}>
                         {selectedAddons.includes(item.name) ? <CheckCircle2 className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                       </div>
                     </div>
                     <h4 className="text-xl font-bold text-white mb-1">{item.name}</h4>
                     <p className="text-white/60 text-xs mb-4 line-clamp-1">{item.desc}</p>
                     <div className="flex items-center gap-2">
                       <span className="text-2xl font-black text-white">Rs {item.price}</span>
                       <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">One-time</span>
                     </div>
                   </div>
                 </motion.div>
               ))}
             </div>
           </div>

           {/* Secondary Categories */}
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
             {addonCategories.slice(1).map((category, catIdx) => (
               <div key={category.title} className="space-y-8">
                 <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-xl bg-white/5 text-white/40 flex items-center justify-center border border-white/10">
                     {category.icon}
                   </div>
                   <h3 className="text-xl font-bold tracking-tight text-white/90">{category.title}</h3>
                   <div className="h-px bg-white/5 flex-grow" />
                 </div>

                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                   {category.items.map((item, itemIdx) => (
                     <motion.div 
                       key={item.name}
                       initial={{ opacity: 0, x: catIdx === 0 ? -20 : 20 }}
                       whileInView={{ opacity: 1, x: 0 }}
                       viewport={{ once: true }}
                       onClick={() => toggleAddon(item.name)}
                       className={`group flex items-center gap-5 p-5 rounded-2xl border transition-all duration-300 cursor-pointer ${
                         selectedAddons.includes(item.name) ? "bg-brand-neon/10 border-brand-neon" : "bg-[#0d0d0d] border-white/5 hover:border-white/20"
                       }`}
                     >
                       <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                         selectedAddons.includes(item.name) ? "bg-brand-neon text-white shadow-lg" : "bg-white/5 text-white/40 group-hover:bg-brand-neon group-hover:text-white"
                       }`}>
                         {selectedAddons.includes(item.name) ? <CheckCircle2 className="w-6 h-6" /> : (item.icon || <Plus className="w-6 h-6" />)}
                       </div>
                       <div className="flex-grow">
                         <h4 className="text-sm font-bold text-white mb-0.5">{item.name}</h4>
                         <p className="text-brand-neon/80 text-xs font-black">Rs {item.price}</p>
                       </div>
                     </motion.div>
                   ))}
                 </div>
               </div>
             ))}
           </div>

           {/* Floating Cart Indicator (encourages selection) */}
           <AnimatePresence>
             {selectedAddons.length > 0 && (
               <motion.div 
                 initial={{ opacity: 0, y: 100 }}
                 animate={{ opacity: 1, y: 0 }}
                 exit={{ opacity: 0, y: 100 }}
                 className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 px-8 py-4 bg-brand-neon text-white rounded-full shadow-[0_20px_40px_rgba(247,54,168,0.4)] flex items-center gap-6"
               >
                 <div className="flex flex-col">
                   <span className="text-[10px] font-black uppercase tracking-[0.2em] leading-none mb-1">Items Selected</span>
                   <span className="text-xl font-black leading-none">{selectedAddons.length} Upgrades</span>
                 </div>
                 <div className="w-px h-8 bg-white/20" />
                 <Link href="/get-a-quote" className="flex items-center gap-2 font-black text-sm tracking-widest uppercase hover:translate-x-1 transition-transform">
                   Complete Quote <ArrowRight className="w-4 h-4" />
                 </Link>
               </motion.div>
             )}
           </AnimatePresence>

           <div className="mt-32 text-center">
              <Link 
                href="/get-a-quote" 
                className="inline-flex items-center gap-4 px-12 py-6 bg-white text-black hover:bg-brand-neon hover:text-white rounded-full font-black text-base tracking-[0.2em] uppercase transition-all duration-500 shadow-[0_20px_60px_rgba(0,0,0,0.6)] hover:shadow-[0_20px_60px_rgba(247,54,168,0.4)] group"
              >
                Reserve Your Date Now <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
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

