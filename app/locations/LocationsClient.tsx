"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin, Sparkles, Globe } from "lucide-react";

const cities = [
  {
    name: "Karachi",
    slug: "karachi",
    tagline: "Pakistan's Largest City",
    desc: "Peek-A-Booth PK serves Karachi's diverse event scene — from grand wedding receptions in Defence and Clifton to corporate events and private parties across the city. Karachi is our flagship market, and we deliver our best photo booth experiences here.",
    image: "/karachi.png",
    areas: "DHA, Clifton, KDA, Gulshan, North Nazimabad & more."
  },
  {
    name: "Lahore",
    slug: "lahore",
    tagline: "The City of Culture",
    desc: "Lahore is famous for its grand celebrations, lively weddings, and vibrant events — and Peek-A-Booth PK is the city's go-to photo booth company. From Model Town and Gulberg to DHA and Bahria Town, we cover all areas of Lahore.",
    image: "/lahore.png",
    areas: "DHA, Gulberg, Model Town, Bahria Town, Johar Town & more."
  },
  {
    name: "Islamabad",
    slug: "islamabad",
    tagline: "The Capital City",
    desc: "For corporate events, government functions, private parties, and weddings in Pakistan's capital — Peek-A-Booth PK delivers the premium photo booth experience Islamabad's discerning clients expect. We serve all sectors and surrounding areas.",
    image: "/isamabad.png",
    areas: "E, F, G, H Sectors, Bahria Town, DHA Islamabad & more."
  },
  {
    name: "Multan",
    slug: "multan",
    tagline: "The City of Saints",
    desc: "Peek-A-Booth PK is proud to bring premium photo booth rentals to Multan. Whether it's a traditional wedding, a family celebration, or a corporate event in the City of Saints — we're here to make it unforgettable.",
    image: "/multan.png",
    areas: "Bosan Road, Gulgasht, DHA Multan, Cantt & more."
  }
];

export default function LocationsClient() {
  return (
    <div className="bg-[#050505] min-h-screen text-white selection:bg-brand-neon/30 pt-16">
      {/* ━━ HERO SECTION ━━ */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image src="/location-hero.png" alt="Photo Booth Rental Network Pakistan" fill priority className="object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-background" />
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="container mx-auto px-6 relative z-10 text-center"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-brand-neon text-xs font-bold tracking-[0.4em] uppercase mb-6 flex items-center justify-center gap-2"
          >
            <Globe className="w-5 h-5 text-brand-neon animate-pulse" /> Nationwide Coverage
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-[1.1]"
          >
            Photo Booth Rental <br className="hidden md:block" />
            Across <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-brand-glow to-brand-neon">Pakistan</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-base md:text-lg text-foreground/80 mb-10 max-w-3xl mx-auto font-light leading-relaxed"
          >
            Peek-A-Booth PK is proud to offer Pakistan&apos;s most trusted photo booth rental services across multiple cities. Karachi, Lahore, Islamabad, or Multan — we bring premium photo booth experiences directly to your event.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <Link href="/get-a-quote" className="w-full sm:w-auto">
              <button className="w-full bg-brand-neon text-white font-bold text-base px-8 py-3 md:px-10 md:py-4 rounded-full hover:bg-brand-glow transition-all shadow-[0_0_30px_rgba(247,54,168,0.4)] group flex items-center justify-center">
                Get a Free Quote
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </motion.div>
        </motion.div>


      </section>

      {/* ━━ CITIES GRID ━━ */}
      <section className="py-12 md:py-16 relative z-10">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col gap-32">
            {cities.map((city, index) => (
              <motion.div 
                key={city.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className={`flex flex-col ${index % 2 === 1 ? "lg:flex-row-reverse" : "lg:flex-row"} items-center gap-12 lg:gap-20`}
              >
                {/* Image Container */}
                <div className="w-full lg:w-1/2 relative aspect-[4/3] rounded-[2.5rem] overflow-hidden group">
                  <div className="absolute inset-0 bg-brand-neon/20 mix-blend-overlay opacity-0 group-hover:opacity-40 transition-opacity duration-700 z-10" />
                  <Image 
                    src={city.image} 
                    alt={`${city.name} Photo Booth Rental`} 
                    fill 
                    className="object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
                  <div className="absolute bottom-8 left-8 z-20">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="w-4 h-4 text-brand-neon" />
                      <span className="text-white/60 text-xs font-bold uppercase tracking-widest">Active Region</span>
                    </div>
                    <h3 className="text-3xl font-black text-white">{city.name}</h3>
                  </div>
                </div>

                {/* Content Container */}
                <div className="w-full lg:w-1/2 space-y-8">
                  <div className="space-y-4">
                    <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">
                      {city.name} — <span className="text-brand-neon">{city.tagline}</span>
                    </h2>
                    <p className="text-white/70 text-lg leading-relaxed">
                      {city.desc}
                    </p>
                  </div>

                  <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 backdrop-blur-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <Sparkles className="w-4 h-4 text-brand-neon" />
                      <span className="text-xs font-bold uppercase tracking-widest text-white/50">Primary Coverage Areas</span>
                    </div>
                    <p className="text-white/90 font-medium">{city.areas}</p>
                  </div>

                  <Link 
                    href={city.name === "Karachi" ? "/photo-booth-rental-karachi" : `/get-a-quote?city=${city.slug}`}
                    className="inline-flex items-center gap-3 text-brand-neon font-bold tracking-widest uppercase text-sm group"
                  >
                    {city.name === "Karachi" ? "Explore Karachi Services" : `Book Photo Booth in ${city.name}`} <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col lg:flex-row items-center gap-12 relative">
            {/* Background Glows for the whole section */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-neon/5 blur-[150px] rounded-full pointer-events-none" />
            
            <div className="w-full lg:w-1/2 space-y-8 relative z-10">
              <div className="space-y-4">
                <h2 className="text-4xl md:text-6xl font-black tracking-tight leading-tight">
                  Our Service <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-neon via-brand-glow to-white">Network</span>
                </h2>
                <p className="text-white/50 text-xl leading-relaxed max-w-xl font-light">
                  Strategically positioned across Pakistan's major urban hubs. Our premium logistics ensure every booth arrives in pristine condition.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-6">
                {cities.map((c, i) => (
                  <motion.div 
                    key={c.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-4 group cursor-default"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-brand-neon/50 group-hover:bg-brand-neon/5 transition-all duration-300">
                      <MapPin className="w-4 h-4 text-brand-neon" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-black text-sm tracking-widest uppercase text-white/90 group-hover:text-brand-neon transition-colors">{c.name}</span>
                      <span className="text-[10px] text-white/40 font-bold uppercase tracking-widest">Active Station</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="w-full lg:w-1/2 flex justify-center relative">
              <div className="relative w-full max-w-[600px] aspect-square flex items-center justify-center">
                {/* The Map Image Styled to be Black with Neon Outline */}
                <div className="relative w-full h-full flex items-center justify-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                    className="relative w-full h-full"
                  >
                    <Image 
                      src="/Gemini_Generated_Image_xnzea2xnzea2xnze.png" 
                      alt="Pakistan Service Map" 
                      fill
                      className="object-contain opacity-70 group-hover:opacity-90 transition-opacity duration-700"
                      style={{ 
                        filter: 'invert(1) hue-rotate(170deg) brightness(1.2) drop-shadow(0 0 20px rgba(247,54,168,0.3))',
                        mixBlendMode: 'screen'
                      }}
                    />
                    
                    {/* Interactive City Markers */}
                    {[
                      { name: "Islamabad", top: "22%", left: "68%", delay: 0 },
                      { name: "Lahore", top: "35%", left: "75%", delay: 0.5 },
                      { name: "Multan", top: "45%", left: "55%", delay: 1 },
                      { name: "Karachi", top: "82%", left: "32%", delay: 1.5 },
                    ].map((city) => (
                      <motion.div 
                        key={city.name}
                        className="absolute group/marker z-20"
                        style={{ top: city.top, left: city.left }}
                        whileHover={{ scale: 1.2 }}
                      >
                        {/* Pulse Effect */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-brand-neon/20 rounded-full animate-ping" style={{ animationDelay: `${city.delay}s` }} />
                        
                        {/* Glowing Dot */}
                        <div className="relative w-3 h-3 bg-white rounded-full shadow-[0_0_20px_#f736a8] border border-brand-neon" />
                        
                        {/* Stylish Tooltip */}
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 opacity-0 group-hover/marker:opacity-100 transition-all duration-500 pointer-events-none translate-y-2 group-hover/marker:translate-y-0">
                          <div className="bg-black/80 backdrop-blur-xl border border-white/10 p-3 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center gap-3 border-l-brand-neon border-l-4 min-w-[140px]">
                            <div className="w-8 h-8 rounded-lg bg-brand-neon/10 flex items-center justify-center text-brand-neon">
                              <Sparkles className="w-4 h-4" />
                            </div>
                            <div className="flex flex-col">
                              <p className="text-white text-[10px] font-black tracking-[0.2em] uppercase leading-none mb-1">{city.name}</p>
                              <p className="text-brand-neon text-[8px] font-bold uppercase tracking-widest leading-none">Full Service Hub</p>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ━━ EXPANDING NATIONWIDE ━━ */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image src="/Open Air/IMG_0643.JPG" alt="Event Expansion" fill className="object-cover opacity-10 grayscale" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
        </div>

        <div className="container mx-auto px-6 max-w-5xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Decorative Corner Accents */}
            <div className="absolute -top-10 -left-10 w-20 h-20 border-t-2 border-l-2 border-brand-neon/30 rounded-tl-[3rem]" />
            <div className="absolute -bottom-10 -right-10 w-20 h-20 border-b-2 border-r-2 border-brand-neon/30 rounded-br-[3rem]" />

            <div className="relative bg-white/[0.03] backdrop-blur-3xl border border-white/10 rounded-[4rem] p-16 md:p-28 overflow-hidden text-center shadow-[0_40px_100px_rgba(0,0,0,0.5)]">
               {/* Internal Glow */}
               <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-brand-neon/5 blur-[100px] rounded-full pointer-events-none" />
               
               <motion.div
                 initial={{ opacity: 0, scale: 0.9 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 transition={{ duration: 0.8 }}
                 className="space-y-10"
               >
                 <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-brand-neon/10 border border-brand-neon/20 text-brand-neon text-xs font-black tracking-[0.4em] uppercase shadow-[0_0_20px_rgba(247,54,168,0.1)]">
                   <Sparkles className="w-4 h-4" /> Nationwide Travel
                 </div>
                 
                 <h2 className="text-5xl md:text-8xl font-black tracking-tight text-white leading-[0.9]">
                   Don&apos;t See <br/>
                   <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-brand-glow to-brand-neon">Your City?</span>
                 </h2>
                 
                 <p className="text-white/50 text-lg md:text-2xl max-w-2xl mx-auto leading-relaxed font-light">
                   Our premium service knows no boundaries. We are constantly expanding across Pakistan, and our team is ready to travel for high-end events in any city.
                 </p>
                 
                 <div className="pt-10 flex flex-col sm:flex-row items-center justify-center gap-6">
                    <Link href="/contact-us" className="group relative px-12 py-6 bg-white text-black hover:bg-brand-neon hover:text-white rounded-full font-black text-sm tracking-[0.2em] uppercase transition-all duration-500 shadow-[0_20px_60px_rgba(0,0,0,0.4)] hover:shadow-[0_20px_60px_rgba(247,54,168,0.3)]">
                      Request Travel Quote
                      <div className="absolute inset-0 rounded-full border-2 border-white scale-100 group-hover:scale-110 opacity-100 group-hover:opacity-0 transition-all duration-500" />
                    </Link>
                    
                    <Link href="tel:+923260760786" className="text-white/40 hover:text-white transition-all font-bold tracking-widest uppercase text-[10px] flex items-center gap-3 group">
                       Call Dispatch <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform text-brand-neon" />
                    </Link>
                 </div>
               </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
