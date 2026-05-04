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

      {/* ━━ MAP SECTION ━━ */}
      <section className="py-12 md:py-16 relative overflow-hidden">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="bg-[#0a0a0a] border border-white/10 rounded-[3rem] p-12 lg:p-20 flex flex-col lg:flex-row items-center gap-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-neon/5 blur-[120px] rounded-full pointer-events-none" />
            
            <div className="w-full lg:w-1/2 space-y-6 relative z-10">
              <h2 className="text-3xl md:text-5xl font-black tracking-tight">Our Service <span className="text-brand-neon">Network</span></h2>
              <p className="text-white/60 text-lg leading-relaxed">
                We are strategically positioned to cover the major urban hubs of Pakistan. Our logistics team ensures that our premium booths arrive on time and in perfect condition, no matter where your celebration is located.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4">
                {cities.map(c => (
                  <div key={c.name} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-brand-neon" />
                    <span className="font-bold text-sm tracking-wide">{c.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="w-full lg:w-1/2 flex justify-center pt-8 lg:pt-0">
              <div className="relative w-full max-w-[500px] aspect-square flex items-center justify-center">
                {/* Background Glow */}
                <div className="absolute inset-0 bg-brand-neon/5 blur-[100px] rounded-full pointer-events-none" />
                
                {/* The Map Image with Filters to make it Pink on Black */}
                <div className="relative w-full h-full flex items-center justify-center p-4">
                  <Image 
                    src="/Gemini_Generated_Image_xnzea2xnzea2xnze.png" 
                    alt="Pakistan Service Map" 
                    width={500}
                    height={500}
                    className="object-contain filter invert hue-rotate-180 brightness-110"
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
                      className="absolute group/marker"
                      style={{ top: city.top, left: city.left }}
                    >
                      {/* Animated Ping */}
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-brand-neon rounded-full animate-ping" style={{ animationDelay: `${city.delay}s` }} />
                      
                      {/* Main Dot */}
                      <div className="relative z-10 w-2.5 h-2.5 bg-white border-2 border-brand-neon rounded-full cursor-pointer shadow-[0_0_15px_rgba(247,54,168,0.8)]" />
                      
                      {/* Popup Label */}
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 opacity-0 group-hover/marker:opacity-100 transition-all duration-300 pointer-events-none scale-90 group-hover/marker:scale-100">
                        <div className="bg-black/90 backdrop-blur-md border border-brand-neon/40 px-4 py-2 rounded-xl shadow-2xl">
                          <p className="text-white text-xs font-black tracking-widest uppercase whitespace-nowrap">{city.name}</p>
                          <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-brand-neon/40" />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ━━ EXPANDING SECTION ━━ */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-6 max-w-5xl relative z-10">
          <div className="relative group">
            {/* Background Glows */}
            <div className="absolute -top-20 -left-20 w-64 h-64 bg-brand-neon/10 blur-[100px] rounded-full group-hover:bg-brand-neon/20 transition-all duration-700" />
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-brand-glow/10 blur-[100px] rounded-full group-hover:bg-brand-glow/20 transition-all duration-700" />
            
            <div className="relative bg-[#0a0a0a]/40 backdrop-blur-xl border border-white/5 rounded-[4rem] p-12 md:p-24 overflow-hidden text-center">
               <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-neon to-transparent opacity-50" />
               
               <motion.div
                 initial={{ opacity: 0, scale: 0.9 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 viewport={{ once: true }}
                 className="space-y-8"
               >
                 <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-brand-neon text-[10px] font-bold tracking-[0.3em] uppercase mb-4">
                   <Sparkles className="w-3 h-3" /> Nationwide Expansion
                 </div>
                 
                 <h2 className="text-4xl md:text-6xl font-black tracking-tight text-white leading-tight">
                   Don&apos;t See Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-neon to-brand-glow">City?</span>
                 </h2>
                 
                 <p className="text-white/40 text-base md:text-xl max-w-2xl mx-auto leading-relaxed font-light">
                   We are constantly growing our network across Pakistan. If your location isn&apos;t listed, our premium team can often travel to accommodate your special event.
                 </p>
                 
                 <div className="pt-8">
                   <Link 
                     href="/contact-us" 
                     className="text-white/40 hover:text-brand-neon transition-all duration-300 font-bold tracking-widest uppercase text-xs flex items-center justify-center gap-3 group/link"
                   >
                     Get in touch for custom travel arrangements 
                     <ArrowRight className="w-4 h-4 group-hover/link:translate-x-2 transition-transform" />
                   </Link>
                 </div>
               </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
