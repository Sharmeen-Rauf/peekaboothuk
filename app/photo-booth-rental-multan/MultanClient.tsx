"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin, CheckCircle2, Star, Camera, Zap, Heart, Utensils, Moon, Music, Sparkles, Plus, Minus } from "lucide-react";
import Contact from "@/components/sections/Contact";
import Testimonials from "@/components/sections/Testimonials";

const multanBooths = [
  {
    title: "Open Air Photo Booth",
    desc: "Our most popular choice for Multan weddings and corporate events. Spacious, elegant, and completely customisable — delivering beautiful group photos and instant prints.",
    img: "/booth-setup-2.jpg",
    slug: "open-air-photo-booth-rental"
  },
  {
    title: "360 Photo Booth",
    desc: "The most exciting photo booth experience in Multan. Perfect for baraat nights, brand activations, and festive events. Slow-motion videos shared instantly.",
    img: "/booth-setup-3.jpg",
    slug: "360-photo-booth-rental"
  },
  {
    title: "Vogue Magazine Box",
    desc: "Make your Multan mehndi night or birthday bash unforgettable with our glamorous life-sized magazine covers — a unique experience for your guests.",
    img: "/booth-setup-4.jpg",
    slug: "vogue-magazine-photo-booth-rental"
  },
  {
    title: "Digital Photo Booth",
    desc: "Modern, sleek, and instantly shareable. Perfect for Multan corporate events, university functions, and house parties. GIFs and boomerangs at your fingertips.",
    img: "/booth-setup-1.jpg",
    slug: "digital-photo-booth-rental"
  }
];

const faqsData = [
  { q: "Do you offer photo booth rental near me in Multan?", a: "Yes! We cover all areas of Multan, from Bosan Road and Gulgasht to Bahria Town and Cantt. Fill out our quote form with your venue location and we'll confirm availability immediately." },
  { q: "How much does photo booth rental cost in Multan?", a: "Pricing depends on the booth type, event duration, and customisation. We offer flexible packages for every budget — contact us for a free, custom Multan quote." },
  { q: "How early should I book a photo booth in Multan?", a: "We recommend 2–4 weeks in advance. For the peak wedding season in Multan, booking 4–6 weeks ahead is recommended to ensure availability." }
];

export default function MultanClient() {
  return (
    <div className="bg-[#050505] min-h-screen text-white selection:bg-brand-neon/30 pt-16">
      
      {/* ━━ HERO SECTION ━━ */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/multan.png" 
            alt="Multan Skyline Photo Booth" 
            fill 
            className="object-cover opacity-40 grayscale brightness-75"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-background"></div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="container mx-auto px-6 relative z-10 text-center"
        >
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-center gap-3 mb-6">
            <span className="w-10 h-px bg-brand-neon" />
            <span className="text-brand-neon font-bold tracking-[0.3em] uppercase text-[10px]">Multan&apos;s #1 Photo Experience</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.2 }}
            className="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 leading-[1.1] max-w-4xl mx-auto"
          >
            Photo Booth Rental in Multan
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.4 }}
            className="text-base md:text-lg text-foreground/80 mb-10 max-w-4xl mx-auto font-light leading-relaxed"
          >
            From traditional weddings in Bosan Road and Gulgasht to festive corporate gatherings, we bring premium photo booth experiences to the City of Saints.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.6 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <Link href="/get-a-quote?city=multan" className="w-full sm:w-auto">
              <button className="w-full bg-brand-neon text-white font-bold text-base px-8 py-3 md:px-10 md:py-4 rounded-full hover:bg-brand-glow transition-all shadow-[0_0_30px_rgba(247,54,168,0.4)] group flex items-center justify-center">
                Book your Multan booth
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <Link href="#moments" className="w-full sm:w-auto">
              <button className="w-full bg-transparent border border-white/20 text-white font-bold text-base px-8 py-3 md:px-10 md:py-4 rounded-full hover:bg-white/10 transition-all flex items-center justify-center">
                See the experience
              </button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.0, duration: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs uppercase tracking-widest text-foreground/40">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-foreground/40 to-transparent"></div>
        </motion.div>
      </section>

      {/* ━━ SECTION 1: PHOTO BOOTH MOMENTS ACROSS MULTAN ━━ */}
      <section id="moments" className="py-12 md:py-16 relative overflow-hidden">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            {/* Visual Storytelling Grid */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-square lg:aspect-auto lg:h-[700px] rounded-[3rem] overflow-hidden group"
            >
              <Image 
                src="/karachi-moments.png" 
                alt="Multan Photo Booth Moments" 
                fill 
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-10 left-10 right-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex -space-x-3">
                    {[1,2,3,4].map(i => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-brand-neon overflow-hidden">
                        <Image src={`/booth-setup-${i}.jpg`} alt="User" width={40} height={40} className="object-cover" />
                      </div>
                    ))}
                  </div>
                  <span className="text-sm font-bold text-white/80 tracking-widest uppercase">Loved by 500+ Multan events</span>
                </div>
              </div>
            </motion.div>

            {/* Content Side */}
            <div className="space-y-10">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl md:text-5xl font-black mb-6 leading-tight tracking-tight">
                  Real Multan events. <br/>
                  <span className="text-brand-neon">Real moments.</span> <br/>
                  Captured perfectly.
                </h2>
                <p className="text-white/50 text-base md:text-lg leading-relaxed mb-10">
                  From traditional festive weddings to corporate gatherings, our photo booths turn every Multan event into an interactive experience your guests will never forget.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {[
                  { icon: <Zap className="text-brand-neon" />, title: "Instant Sharing", desc: "Guests get their 360 videos & photos instantly via WhatsApp & AirDrop." },
                  { icon: <MapPin className="text-brand-neon" />, title: "City-Wide Setup", desc: "Seamless delivery and setup across Bosan Road, Gulgasht, Cantt & more." },
                  { icon: <Heart className="text-brand-neon" />, title: "Custom Themes", desc: "Props and print designs tailored to your event&apos;s unique Multan vibe." },
                  { icon: <Camera className="text-brand-neon" />, title: "Premium Gear", desc: "Studio-quality lighting and DSLR cameras for professional results." }
                ].map((feature, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                    className="space-y-3"
                  >
                    <div className="w-10 h-10 rounded-xl bg-brand-neon/10 flex items-center justify-center border border-brand-neon/20">
                      {feature.icon}
                    </div>
                    <h3 className="font-bold text-lg">{feature.title}</h3>
                    <p className="text-white/40 text-sm leading-relaxed">{feature.desc}</p>
                  </motion.div>
                ))}
              </div>

              <div className="pt-6">
                <Link href="/get-a-quote?city=multan" className="inline-flex items-center gap-4 bg-brand-neon text-white px-10 py-5 rounded-full font-black text-sm tracking-widest group shadow-xl">
                  Book for your Multan event <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ━━ SECTION 2: MULTAN IDENTITY GRID ━━ */}
      <section className="py-12 md:py-16 relative overflow-hidden bg-white/[0.02] border-y border-white/5">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-12">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="text-3xl md:text-5xl font-black tracking-tight"
            >
              Multan vibes, built into every event
            </motion.h2>
            <p className="text-white/40 mt-4 tracking-[0.2em] uppercase font-bold text-[10px] italic">Your event, your city, your vibe.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Sufi Heritage", img: "/booth-setup-13.jpg" },
              { label: "Traditional Craft", img: "/booth-setup-14.jpg" },
              { label: "Multan Heat", img: "/booth-setup-15.jpg" },
              { label: "Festive Vibes", img: "/booth-setup-16.jpg" }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="relative aspect-[3/4] rounded-3xl overflow-hidden group border border-white/10"
              >
                <Image src={item.img} alt={item.label} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-center">
                  <span className="text-[10px] font-black uppercase tracking-widest text-white/90 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">{item.label}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━ BOOTH OPTIONS ━━ */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tight">Our Multan booth lineup</h2>
            <p className="text-white/50 max-w-2xl mx-auto text-base md:text-lg">The most premium selection of photo experiences tailored for Multan events.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {multanBooths.map((booth, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="group relative bg-[#0a0a0a] border border-white/10 rounded-3xl overflow-hidden hover:border-brand-neon/30 transition-all flex flex-col h-full"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image src={booth.img} alt={booth.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  <h3 className="text-lg font-bold mb-3">{booth.title}</h3>
                  <p className="text-white/60 mb-6 leading-relaxed text-[13px] line-clamp-3">{booth.desc}</p>
                  <div className="mt-auto">
                    <Link href={`/${booth.slug}`} className="inline-flex items-center gap-2 text-brand-neon font-bold tracking-widest text-[10px] group/btn">
                      Explore experience <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━ SECTION 3: EMOTIONAL CONVERSION ━━ */}
      <section className="py-12 md:py-16 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/karachi-moments.png" 
            alt="Experience Background" 
            fill 
            className="object-cover opacity-20 blur-sm scale-110"
          />
          <div className="absolute inset-0 bg-black/60 backdrop-blur-3xl" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-neon/5 to-transparent" />
        </div>
        
        <div className="container mx-auto px-6 max-w-4xl relative z-10 text-center">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
            <div className="w-16 h-16 rounded-2xl bg-brand-neon/20 flex items-center justify-center mx-auto mb-8 border border-brand-neon/30">
              <span className="text-3xl text-brand-neon">✨</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black mb-8 tracking-tight leading-tight">
              More than photos — <br/> it&apos;s an <span className="text-brand-neon">experience</span> your guests remember
            </h2>
            <p className="text-white/60 text-base md:text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
              Don&apos;t just throw a party. Create a moment that lives on in the phones and hearts of every guest. Secure your date now.
            </p>
            <Link href="/get-a-quote?city=multan" className="inline-flex items-center gap-4 bg-brand-neon text-white px-10 py-5 rounded-full font-black text-sm tracking-widest group shadow-2xl">
               Get your custom quote <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ━━ AREAS COVERED ━━ */}
      <section className="py-12 md:py-16 bg-[#080808] border-y border-white/5">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="w-full lg:w-1/2">
              <div className="relative aspect-square max-w-[500px] mx-auto bg-brand-neon/5 rounded-full flex items-center justify-center border border-white/5 p-12 overflow-hidden">
                <div className="absolute inset-0 border border-brand-neon/10 rounded-full animate-pulse" />
                <MapPin className="w-32 h-32 text-brand-neon opacity-20 absolute" />
                <div className="relative z-10 text-center">
                   <p className="text-white/40 font-bold uppercase tracking-widest text-sm">Multan coverage</p>
                </div>
              </div>
            </div>
            <div className="w-full lg:w-1/2">
              <h2 className="text-4xl font-black mb-8 leading-tight">Areas we cover <br/> in Multan</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Bosan Road", "Gulgasht Colony", "Multan Cantt", "Wapda Town",
                  "Model Town", "Shah Rukn-e-Alam", "Suraj Miani", "New Multan"
                ].map(area => (
                  <div key={area} className="flex items-center gap-3 bg-white/5 p-4 rounded-2xl border border-white/5">
                    <Zap className="w-4 h-4 text-brand-neon" />
                    <span className="font-medium text-white/90">{area}</span>
                  </div>
                ))}
              </div>
              <p className="mt-10 text-white/50 text-lg italic">
                Don&apos;t see your area? Contact us — we cover every corner of Multan!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ━━ TESTIMONIALS (HOME STYLE) ━━ */}
      <Testimonials />

      {/* ━━ FAQ SECTION ━━ */}
      <section className="py-12 md:py-16 bg-white/[0.02]">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl md:text-5xl font-black mb-12 text-center tracking-tight">Multan FAQ</h2>
          
          <div className="space-y-4">
            {faqsData.map((faq, i) => {
              const [isOpen, setIsOpen] = useState(i === 0);
              return (
                <div key={i} className={`rounded-2xl border transition-all duration-300 overflow-hidden ${isOpen ? "border-brand-neon/40 bg-brand-neon/5" : "border-white/10 bg-[#0a0a0a] hover:border-white/20"}`}>
                  <button onClick={() => setIsOpen(!isOpen)} className="w-full flex items-center justify-between px-6 py-5 text-left group">
                    <span className={`font-semibold text-sm md:text-base transition-colors ${isOpen ? "text-brand-neon" : "text-white group-hover:text-brand-neon"}`}>{faq.q}</span>
                    <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center ml-4 transition-all ${isOpen ? "bg-brand-neon text-white" : "bg-white/10 text-white/60"}`}>
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </div>
                  </button>
                  <AnimatePresence>
                    {isOpen && (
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

      {/* ━━ CONTACT FORM (HOME STYLE) ━━ */}
      <Contact />

    </div>
  );
}
