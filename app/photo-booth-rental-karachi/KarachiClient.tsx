"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin, CheckCircle2, Star, Camera, Zap, Heart } from "lucide-react";

const karachiBooths = [
  {
    title: "Open Air Photo Booth",
    desc: "Our most popular choice for Karachi weddings and corporate events. Spacious, elegant, and completely customisable.",
    img: "/booth-setup-2.jpg",
    slug: "open-air-photo-booth-rental"
  },
  {
    title: "360 Photo Booth",
    desc: "The most exciting photo booth experience in Karachi. Perfect for baraat nights and brand activations.",
    img: "/booth-setup-3.jpg",
    slug: "360-photo-booth-rental"
  },
  {
    title: "Vogue Magazine Box",
    desc: "Make your Karachi mehndi night unforgettable with our glamorous life-sized magazine cover booth.",
    img: "/booth-setup-4.jpg",
    slug: "vogue-magazine-photo-booth-rental"
  },
  {
    title: "Digital Photo Booth",
    desc: "Modern, sleek, and instantly shareable. Perfect for Karachi corporate events and functions.",
    img: "/booth-setup-1.jpg",
    slug: "digital-photo-booth-rental"
  }
];

export default function KarachiClient() {
  return (
    <div className="bg-[#050505] min-h-screen text-white selection:bg-brand-neon/30 pt-24 pb-16">
      
      {/* ── HERO SECTION ── */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden py-24">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/karachi_cityscape_photo_booth_1777593495920.png" 
            alt="Karachi Skyline Photo Booth" 
            fill 
            className="object-cover opacity-30 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
        </div>

        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="max-w-3xl">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-3 mb-6">
              <span className="w-12 h-px bg-brand-neon" />
              <span className="text-brand-neon font-bold tracking-[0.3em] uppercase text-xs">#1 in Karachi</span>
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
              className="text-5xl md:text-7xl font-black tracking-tight mb-8 leading-[1.05]"
            >
              Photo Booth Rental in <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-brand-glow to-brand-neon">Karachi</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
              className="text-white/70 text-lg md:text-xl font-light leading-relaxed mb-12 max-w-2xl"
            >
              Looking for the best photo booth rental in Karachi? You&apos;ve found it. Peek-A-Booth PK is Karachi&apos;s most trusted photo booth company, delivering premium experiences for weddings, corporate events, and parties across the city.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }} className="flex flex-wrap gap-5">
              <Link href="/get-a-quote?city=karachi" className="px-10 py-5 bg-brand-neon text-white rounded-full font-bold text-sm tracking-widest uppercase hover:scale-105 transition-all shadow-[0_10px_40px_rgba(247,54,168,0.4)]">
                Book Your Karachi Booth
              </Link>
              <Link href="/photo-booths" className="px-10 py-5 border border-white/20 hover:border-brand-neon/50 text-white rounded-full font-bold text-sm tracking-widest uppercase transition-all backdrop-blur-sm">
                Explore Booths
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="py-32 relative bg-white/[0.02]">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-black mb-10 leading-tight">
                Why Karachi Chooses <br/> <span className="text-brand-neon">Peek-A-Booth PK</span>
              </h2>
              <div className="space-y-6">
                {[
                  "Based in Karachi — we know the city and its events inside out",
                  "Serving all major areas: DHA, Clifton, Gulshan, PECHS & more",
                  "Premium photo booths with instant setup and attendants",
                  "Trusted by Karachi's leading families and event planners",
                  "Flexible packages for every budget — from Mehndi to Corporate"
                ].map((item, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-4 text-white/80"
                  >
                    <div className="w-6 h-6 rounded-full bg-brand-neon/20 flex items-center justify-center border border-brand-neon/30">
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand-neon" />
                    </div>
                    <span className="text-lg font-medium">{item}</span>
                  </motion.div>
                ))}
              </div>
              <div className="mt-12">
                <Link href="/get-a-quote?city=karachi" className="inline-flex items-center gap-3 bg-white text-black px-8 py-4 rounded-full font-bold text-sm tracking-widest uppercase hover:bg-brand-neon hover:text-white transition-all">
                  Get a Karachi Quote <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-5">
              <div className="space-y-5 pt-12">
                <div className="aspect-[3/4] relative rounded-[2rem] overflow-hidden">
                  <Image src="/booth-setup-1.jpg" alt="Karachi Event 1" fill className="object-cover" />
                </div>
                <div className="aspect-[3/4] relative rounded-[2rem] overflow-hidden">
                  <Image src="/booth-setup-2.jpg" alt="Karachi Event 2" fill className="object-cover" />
                </div>
              </div>
              <div className="space-y-5">
                <div className="aspect-[3/4] relative rounded-[2rem] overflow-hidden">
                  <Image src="/booth-setup-3.jpg" alt="Karachi Event 3" fill className="object-cover" />
                </div>
                <div className="aspect-[3/4] relative rounded-[2rem] overflow-hidden">
                  <Image src="/booth-setup-4.jpg" alt="Karachi Event 4" fill className="object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── BOOTH OPTIONS ── */}
      <section className="py-32">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black mb-6 uppercase tracking-tight">Our Photo Booths in Karachi</h2>
            <p className="text-white/50 max-w-2xl mx-auto text-lg">The most premium selection of photo booth experiences in Pakistan.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {karachiBooths.map((booth, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="group relative bg-[#0a0a0a] border border-white/10 rounded-[3rem] overflow-hidden hover:border-brand-neon/30 transition-all"
              >
                <div className="aspect-video relative overflow-hidden">
                  <Image src={booth.img} alt={booth.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
                </div>
                <div className="p-10">
                  <h3 className="text-2xl font-bold mb-4">{booth.title}</h3>
                  <p className="text-white/60 mb-8 leading-relaxed">{booth.desc}</p>
                  <Link href={`/${booth.slug}`} className="inline-flex items-center gap-2 text-brand-neon font-bold uppercase tracking-widest text-xs group/btn">
                    Learn More <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── AREAS COVERED ── */}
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

      {/* ── TESTIMONIALS ── */}
      <section className="py-32">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <h2 className="text-4xl font-black mb-20 uppercase tracking-tight">What Karachi Clients Say</h2>
          <div className="space-y-16">
            {[
              { 
                text: "Best photo booth company in Karachi! We hired them for our corporate annual dinner in DHA Karachi and it was absolutely perfect. The branded open air booth was professional, elegant, and our guests loved it.",
                author: "Shahid M., Corporate Client, DHA Karachi",
                rating: 5
              },
              {
                text: "The 360 photo booth at our baraat in Clifton was breathtaking. Slow-motion videos sent directly to WhatsApp — every guest was amazed. Peek-A-Booth PK is the real deal!",
                author: "Maira & Zain, Clifton Karachi",
                rating: 5
              }
            ].map((t, i) => (
              <motion.div key={i} className="space-y-6">
                <div className="flex justify-center gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} className="w-5 h-5 text-brand-neon fill-brand-neon" />)}
                </div>
                <p className="text-2xl md:text-3xl font-medium leading-relaxed text-white/90 italic">
                  &quot;{t.text}&quot;
                </p>
                <p className="text-brand-neon font-bold tracking-widest uppercase text-sm">— {t.author}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-32 bg-white/[0.02]">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-4xl font-black mb-16 text-center">Karachi Photo Booth FAQs</h2>
          <div className="space-y-8">
            {[
              { q: "Do you offer photo booth rental near me in Karachi?", a: "Yes! We cover all areas of Karachi. Fill out our quote form with your venue location and we'll confirm availability immediately." },
              { q: "How much does photo booth rental cost in Karachi?", a: "Pricing depends on the booth type, event duration, and customisation. Contact us for a free, custom Karachi quote." },
              { q: "How early should I book a photo booth in Karachi?", a: "We recommend 2–4 weeks in advance, and 4–6 weeks for weddings. Karachi's event calendar fills up fast!" }
            ].map((faq, i) => (
              <div key={i} className="bg-black/40 border border-white/5 p-8 rounded-[2.5rem]">
                <h3 className="text-xl font-bold mb-4">{faq.q}</h3>
                <p className="text-white/60 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="py-32 relative overflow-hidden text-center">
        <div className="container mx-auto px-6 max-w-4xl relative z-10">
          <h2 className="text-5xl md:text-7xl font-black mb-10 tracking-tighter">Ready to Make Your Karachi Event <br/> <span className="text-brand-neon underline decoration-white/20">Unforgettable?</span></h2>
          <Link href="/get-a-quote?city=karachi" className="inline-flex items-center gap-4 bg-brand-neon text-white px-12 py-6 rounded-full font-black text-lg tracking-widest uppercase hover:scale-110 transition-all shadow-2xl">
             Book Your Karachi Booth <ArrowRight className="w-6 h-6" />
          </Link>
          <div className="mt-16 pt-16 border-t border-white/5">
             <p className="text-white/30 text-sm max-w-2xl mx-auto leading-relaxed uppercase tracking-[0.2em] font-medium">
               Peek-A-Booth PK is Karachi&apos;s leading photo booth rental company. We offer premium open air photo booth, 360 photo booth, Vogue magazine photo booth, and digital photo booth rental services for weddings, birthdays, corporate events, and parties across all areas of Karachi.
             </p>
          </div>
        </div>
      </section>

    </div>
  );
}
