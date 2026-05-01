"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin, CheckCircle2, Star, Camera, Zap, Heart, Utensils, Moon, Music, Sparkles } from "lucide-react";
import Contact from "@/components/sections/Contact";
import Testimonials from "@/components/sections/Testimonials";

const karachiBooths = [
  {
    title: "Open Air Photo Booth",
    desc: "Our most popular choice for Karachi weddings and corporate events. Spacious, elegant, and completely customisable — delivering beautiful group photos and instant prints.",
    img: "/booth-setup-2.jpg",
    slug: "open-air-photo-booth-rental"
  },
  {
    title: "360 Photo Booth",
    desc: "The most exciting photo booth experience in Karachi. Perfect for baraat nights, brand activations, and VIP corporate events. Slow-motion videos shared instantly.",
    img: "/booth-setup-3.jpg",
    slug: "360-photo-booth-rental"
  },
  {
    title: "Vogue Magazine Box",
    desc: "Make your Karachi mehndi night or birthday bash unforgettable with our glamorous life-sized magazine covers — the most unique experience in the city.",
    img: "/booth-setup-4.jpg",
    slug: "vogue-magazine-photo-booth-rental"
  },
  {
    title: "Digital Photo Booth",
    desc: "Modern, sleek, and instantly shareable. Perfect for Karachi corporate events, university functions, and house parties. GIFs and boomerangs at your fingertips.",
    img: "/booth-setup-1.jpg",
    slug: "digital-photo-booth-rental"
  }
];

const faqs = [
  { q: "Do you offer photo booth rental near me in Karachi?", a: "Yes! We cover all areas of Karachi, from DHA and Clifton to Bahria Town and North Karachi. Fill out our quote form with your venue location and we'll confirm availability immediately." },
  { q: "How much does photo booth rental cost in Karachi?", a: "Pricing depends on the booth type, event duration, and customisation. We offer flexible packages for every budget — contact us for a free, custom Karachi quote." },
  { q: "How early should I book a photo booth in Karachi?", a: "We recommend 2–4 weeks in advance, and 4–6 weeks for weddings. Karachi's event calendar fills up fast — especially during wedding season!" }
];

export default function KarachiClient() {
  return (
    <div className="bg-[#050505] min-h-screen text-white selection:bg-brand-neon/30 pt-24">
      
      {/* ━━ HERO SECTION ━━ */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden py-20">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/karachi_cityscape_photo_booth_1777593495920.png" 
            alt="Karachi Skyline Photo Booth" 
            fill 
            className="object-cover opacity-40 grayscale brightness-75"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
        </div>

        <div className="container mx-auto px-6 max-w-7xl relative z-10 flex flex-col items-center text-center">
          <div className="max-w-3xl flex flex-col items-center">
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-3 mb-4">
              <span className="w-10 h-px bg-brand-neon" />
              <span className="text-brand-neon font-bold tracking-[0.3em] uppercase text-[10px]">Karachi&apos;s #1 Photo Experience</span>
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
              className="text-4xl md:text-6xl font-black tracking-tight mb-6 leading-tight"
            >
              Photo Booth Rental <br /> in <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-brand-glow to-brand-neon">Karachi</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
              className="text-white/60 text-sm md:text-base font-light leading-relaxed mb-10 max-w-xl"
            >
              From grand baraats in DHA to high-profile corporate launches in the business district, we bring premium photo booth experiences to every corner of Karachi.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }} className="flex flex-wrap gap-4">
              <Link href="/get-a-quote?city=karachi" className="px-8 py-4 bg-brand-neon text-white rounded-full font-bold text-xs tracking-widest uppercase hover:scale-105 transition-all shadow-[0_10px_40px_rgba(247,54,168,0.4)]">
                Book Karachi Booth
              </Link>
              <Link href="#moments" className="px-8 py-4 border border-white/20 hover:border-brand-neon/50 text-white rounded-full font-bold text-xs tracking-widest uppercase transition-all backdrop-blur-sm">
                Experience More
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ━━ SECTION 1: PHOTO BOOTH MOMENTS ACROSS KARACHI ━━ */}
      <section id="moments" className="py-32 relative overflow-hidden">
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
                alt="Karachi Photo Booth Moments" 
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
                  <span className="text-sm font-bold text-white/80 tracking-widest uppercase">Loved by 500+ Karachi Events</span>
                </div>
              </div>
            </motion.div>

            {/* Content Side */}
            <div className="space-y-10">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl md:text-5xl font-black mb-6 leading-tight tracking-tight">
                  Real Karachi Events. <br/>
                  <span className="text-brand-neon">Real Moments.</span> <br/>
                  Captured Perfectly.
                </h2>
                <p className="text-white/50 text-base md:text-lg leading-relaxed mb-10">
                  From weddings to corporate events, our photo booths turn every Karachi gathering into an interactive experience your guests will never forget. It&apos;s not just a photo; it&apos;s the highlight of the night.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {[
                  { icon: <Zap className="text-brand-neon" />, title: "Instant Sharing", desc: "Guests get their 360 videos & photos instantly via WhatsApp & AirDrop." },
                  { icon: <MapPin className="text-brand-neon" />, title: "City-Wide Setup", desc: "Seamless delivery and setup across DHA, Clifton, Bahria & more." },
                  { icon: <Heart className="text-brand-neon" />, title: "Custom Themes", desc: "Props and print designs tailored to your event&apos;s unique Karachi vibe." },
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
                <Link href="/get-a-quote?city=karachi" className="inline-flex items-center gap-4 bg-brand-neon text-white px-10 py-5 rounded-full font-black text-sm tracking-widest uppercase hover:scale-105 transition-all shadow-xl">
                  Book Your Karachi Photo Booth <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ━━ SECTION 2: KARACHI IDENTITY STRIP ━━ */}
      <section className="py-24 relative overflow-hidden bg-white/[0.02] border-y border-white/5">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black uppercase tracking-tight"
            >
              Karachi Vibes, Built Into Every Event
            </motion.h2>
            <p className="text-white/40 mt-4 tracking-[0.2em] uppercase font-bold text-xs italic">Your event, your city, your vibe.</p>
          </div>
          
          <div className="relative group">
            <div className="absolute inset-0 bg-brand-neon/10 blur-[120px] rounded-full opacity-0 group-hover:opacity-40 transition-opacity duration-700 pointer-events-none" />
            <motion.div 
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="relative aspect-[21/9] rounded-[3rem] overflow-hidden border border-white/10"
            >
              <Image 
                src="/karachi-vibes.png" 
                alt="Karachi Identity Vibe Strip" 
                fill 
                className="object-cover transition-transform duration-1000 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              
              <div className="absolute inset-0 flex items-center justify-around px-10">
                {[
                  { icon: <Utensils />, label: "Food Culture" },
                  { icon: <Heart />, label: "Wedding Aesthetics" },
                  { icon: <Moon />, label: "Karachi Nightlife" },
                  { icon: <Music />, label: "Local Textures" }
                ].map((item, i) => (
                  <div key={i} className="flex flex-col items-center gap-3 text-white/80 group/icon">
                    <div className="w-16 h-16 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center group-hover/icon:border-brand-neon transition-colors">
                      {React.cloneElement(item.icon as React.ReactElement, { className: "w-6 h-6 group-hover/icon:text-brand-neon transition-colors" })}
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest opacity-0 group-hover/icon:opacity-100 transition-opacity">{item.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ━━ BOOTH OPTIONS ━━ */}
      <section className="py-32">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black mb-6 uppercase tracking-tight">Our Karachi Booth Lineup</h2>
            <p className="text-white/50 max-w-2xl mx-auto text-lg">The most premium selection of photo experiences tailored for Karachi events.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {karachiBooths.map((booth, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="group relative bg-[#0a0a0a] border border-white/10 rounded-[3rem] overflow-hidden hover:border-brand-neon/30 transition-all flex flex-col"
              >
                <div className="aspect-video relative overflow-hidden">
                  <Image src={booth.img} alt={booth.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
                </div>
                <div className="p-10 flex-grow">
                  <h3 className="text-2xl font-bold mb-4">{booth.title}</h3>
                  <p className="text-white/60 mb-8 leading-relaxed text-sm md:text-base">{booth.desc}</p>
                  <Link href={`/${booth.slug}`} className="inline-flex items-center gap-2 text-brand-neon font-bold uppercase tracking-widest text-xs group/btn">
                    Explore Experience <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━ SECTION 3: EMOTIONAL CONVERSION ━━ */}
      <section className="py-40 relative overflow-hidden">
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
            <div className="w-20 h-20 rounded-3xl bg-brand-neon/20 flex items-center justify-center mx-auto mb-10 border border-brand-neon/30">
              <Sparkles className="w-10 h-10 text-brand-neon" />
            </div>
            <h2 className="text-5xl md:text-7xl font-black mb-10 tracking-tight leading-tight">
              More Than Photos — <br/> It&apos;s an <span className="text-brand-neon">Experience</span> Your Guests Remember
            </h2>
            <p className="text-white/60 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
              Don&apos;t just throw a party. Create a moment that lives on in the phones and hearts of every guest. Secure your date now.
            </p>
            <Link href="/get-a-quote?city=karachi" className="inline-flex items-center gap-4 bg-brand-neon text-white px-12 py-6 rounded-full font-black text-lg tracking-widest uppercase hover:scale-110 transition-all shadow-2xl">
               Get Your Custom Quote in Karachi <ArrowRight className="w-6 h-6" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ━━ AREAS COVERED ━━ */}
      <section className="py-32 bg-[#080808] border-y border-white/5">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="w-full lg:w-1/2">
              <div className="relative aspect-square max-w-[500px] mx-auto bg-brand-neon/5 rounded-full flex items-center justify-center border border-white/5 p-12">
                <div className="absolute inset-0 border border-brand-neon/10 rounded-full animate-pulse" />
                <MapPin className="w-32 h-32 text-brand-neon opacity-20 absolute" />
                <div className="relative z-10 text-center">
                   <h3 className="text-7xl font-black text-brand-neon mb-2">100%</h3>
                   <p className="text-white/40 font-bold uppercase tracking-widest text-sm">Karachi Coverage</p>
                </div>
              </div>
            </div>
            <div className="w-full lg:w-1/2">
              <h2 className="text-4xl font-black mb-8 leading-tight">Areas We Cover <br/> in Karachi</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "DHA (Phase 1–8)", "Clifton & Boat Basin", "Gulshan-e-Iqbal", "PECHS & Tariq Road",
                  "Bahria Town Karachi", "North Karachi", "Malir & Korangi", "Gulshan-e-Hadeed"
                ].map(area => (
                  <div key={area} className="flex items-center gap-3 bg-white/5 p-4 rounded-2xl border border-white/5">
                    <Zap className="w-4 h-4 text-brand-neon" />
                    <span className="font-medium text-white/90">{area}</span>
                  </div>
                ))}
              </div>
              <p className="mt-10 text-white/50 text-lg italic">
                Don&apos;t see your area? Contact us — we cover every corner of Karachi!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ━━ TESTIMONIALS (HOME STYLE) ━━ */}
      <Testimonials />

      {/* ━━ FAQ SECTION ━━ */}
      <section className="py-32 bg-white/[0.02]">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-4xl md:text-5xl font-black mb-16 text-center uppercase tracking-tight">Karachi FAQ</h2>
          <div className="space-y-8">
            {faqs.map((faq, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-[#0a0a0a] border border-white/10 p-10 rounded-[3rem] hover:border-brand-neon/30 transition-all"
              >
                <h3 className="text-xl font-bold mb-4 flex items-center gap-3 text-brand-neon">
                   <div className="w-8 h-8 rounded-full bg-brand-neon text-white flex items-center justify-center text-xs">?</div>
                   {faq.q}
                </h3>
                <p className="text-white/60 leading-relaxed pl-11">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━ CONTACT FORM (HOME STYLE) ━━ */}
      <Contact />

    </div>
  );
}
