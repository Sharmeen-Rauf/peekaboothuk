"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin, CheckCircle2, Star, Camera, Zap, Heart, Sparkles, Plus, Minus } from "lucide-react";
import Contact from "@/components/sections/Contact";
import Testimonials from "@/components/sections/Testimonials";

const londonBooths = [
  {
    title: "Open Air Photo Booth London",
    desc: "The elegant choice for London's formal events. Our open air booth delivers professional group photos with instant branded prints — perfect for corporate gala dinners, wedding receptions, and high-fashion galas.",
    img: "/Open Air/IMG_0643.JPG",
    slug: "open-air-photo-booth-rental"
  },
  {
    title: "360 Video Booth London",
    desc: "Make your London event go viral. The 360 booth is increasingly popular at London's high-profile brand launches, fashion shows, and grand wedding receptions. Stunning slow-mo videos shared instantly.",
    img: "/photo-booth-rental-360-cover.png",
    slug: "360-photo-booth-rental"
  },
  {
    title: "Vogue Magazine Photo Booth London",
    desc: "London's most exclusive photo experience. Perfect for luxury weddings, private parties, and VIP corporate activations. Custom magazine covers that make every guest feel like a high-fashion cover star.",
    img: "/Magazine Box/vogue-magazine-photo-booth.jpg",
    slug: "vogue-magazine-photo-booth-rental"
  },
  {
    title: "Digital Photo Booth London",
    desc: "The ideal choice for London's corporate conferences, university graduation balls, and office parties. Modern, sleek, eco-friendly, and instantly shareable on social media.",
    img: "/booth-setup-19.jpg",
    slug: "digital-photo-booth-rental"
  }
];

const faqsData = [
  { q: "Do you offer photo booth rental near me in London?", a: "Yes! We cover all boroughs of London, from Central London (Westminster, Kensington, Chelsea, Mayfair, Soho) to Greater London, Surrey, Essex, and surrounding home counties." },
  { q: "How much does photo booth rental cost in London?", a: "Pricing depends on the booth type, event duration, and level of customisation. We offer premium packages starting from £250 — contact us for a free, bespoke London quote." },
  { q: "How early should I book a photo booth in London?", a: "We recommend booking 4–8 weeks in advance. For major corporate events, peak wedding season (May-September), or Christmas parties, booking earlier is highly recommended to secure your date." }
];

const londonTestimonials = [
  {
    id: 1,
    name: "Olivia K.",
    avatar: "/avatar_islamabad_1_1778005263234.png",
    text: "We used Peek-A-Booth UK for our annual corporate gala in Mayfair, London. The digital photo booth was branded perfectly to our corporate colors and our guests loved it. Highly professional and seamless service!",
  },
  {
    id: 2,
    name: "James S.",
    avatar: "/avatar_islamabad_2_1778005303084.png",
    text: "The 360 video booth at our wedding reception in Richmond was spectacular. The quality of the slow-mo videos and the friendly professionalism of the attendants was absolute top-tier.",
  },
  {
    id: 3,
    name: "Emily A.",
    avatar: "/avatar_islamabad_3_1778005343834.png",
    text: "Best decision for our brand launch in Soho. The Vogue Magazine booth attracted a massive crowd and our social media engagement skyrocketed!",
  }
];

const galleryImages = [
  "/booth-setup-1.jpg",
  "/booth-setup-2.jpg",
  "/booth-setup-3.jpg",
  "/booth-setup-4.jpg",
  "/booth-setup-5.jpg",
  "/booth-setup-6.jpg",
  "/booth-setup-15.jpg",
  "/booth-setup-16.jpg",
];

export default function LondonClient() {
  return (
    <div className="bg-[#050505] min-h-screen text-white selection:bg-brand-neon/30 pt-16">
      
      {/* ━━ HERO SECTION ━━ */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/london.png" 
            alt="London Skyline Photo Booth" 
            fill 
            className="object-cover opacity-40 grayscale brightness-75"
            priority
            quality={90}
            sizes="100vw"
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
            <span className="text-brand-neon font-bold tracking-[0.3em] uppercase text-[10px]">London&apos;s #1 Photo Experience</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.2 }}
            className="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 leading-[1.1] max-w-6xl mx-auto text-white"
          >
            Photo Booth Rental in <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-brand-glow to-brand-neon">London</span> for Premium Events
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.4 }}
            className="text-base md:text-lg text-foreground/80 mb-10 max-w-4xl mx-auto font-light leading-relaxed"
          >
            London&apos;s luxury celebrations demand the absolute best in entertainment — and Peek-A-Booth UK delivers premium photo booth experiences that set a new benchmark.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.6 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <Link href="/get-a-quote?city=LDN" className="w-full sm:w-auto">
              <button className="w-full bg-brand-neon text-white font-bold text-base px-8 py-3 md:px-10 md:py-4 rounded-full hover:bg-brand-glow transition-all shadow-[0_0_30px_rgba(247,54,168,0.4)] group flex items-center justify-center">
                Book your London photo booth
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
      </section>

      {/* ━━ WHY CHOOSE US ━━ */}
      <section className="py-12 md:py-16 relative overflow-hidden bg-white/[0.02] border-y border-white/5">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
             <div className="w-full lg:w-1/2">
                <motion.h2 initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="text-3xl md:text-5xl font-black mb-8 leading-tight tracking-tight">
                  Why London chooses <br/><span className="text-brand-neon">Peek-A-Booth UK</span>
                </motion.h2>
                <ul className="space-y-4">
                  {[
                    "Serving all London Boroughs — Westminster, Chelsea, Kensington, Soho, Mayfair & more",
                    "Also covering Greater London & Home Counties — Surrey, Essex, Kent, and Berkshire",
                    "Premium corporate activations, product launches, and luxury wedding photo booths",
                    "Professional, discreet, and elegant setups suited for London's most historic and premium venues",
                    "Bespoke designs, premium backdrops, and tailored digital photo templates"
                  ].map((point, i) => (
                    <motion.li key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className="flex items-start gap-3">
                       <CheckCircle2 className="w-5 h-5 text-brand-neon shrink-0 mt-1" />
                       <span className="text-white/80 font-medium">{point}</span>
                    </motion.li>
                  ))}
                </ul>
                <div className="mt-10">
                   <Link href="/get-a-quote?city=LDN" className="inline-flex items-center gap-3 bg-brand-neon text-white px-8 py-4 rounded-full font-bold text-sm hover:scale-105 transition-all">
                      Get a London quote <ArrowRight className="w-5 h-5" />
                   </Link>
                </div>
             </div>
             <div className="w-full lg:w-1/2">
                <div className="relative aspect-video rounded-[2rem] overflow-hidden border border-white/10 group">
                   <Image src="/london.png" alt="Why London chooses Peek-A-Booth" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* ━━ SECTION 1: PHOTO BOOTH MOMENTS ACROSS LONDON ━━ */}
      <section id="moments" className="py-12 md:py-16 relative overflow-hidden">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            {/* Visual Storytelling Reel (Left) */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative aspect-square lg:aspect-auto lg:h-[600px] rounded-[3rem] overflow-hidden group border border-white/10 bg-[#0a0a0a]"
            >
              <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
              
              <div className="relative h-full flex overflow-hidden">
                <div className="flex animate-marquee whitespace-nowrap h-full py-4">
                  {[...galleryImages, ...galleryImages].map((src, i) => (
                    <div key={i} className="relative h-full aspect-[3/4] mx-2 overflow-hidden rounded-2xl border border-white/5">
                      <Image 
                        src={src} 
                        alt={`Moment ${i}`} 
                        fill 
                        className="object-cover transition-transform duration-700 hover:scale-110" 
                      />
                    </div>
                  ))}
                </div>
                {/* Duplicate track for seamless loop */}
                <div className="absolute top-0 flex animate-marquee2 whitespace-nowrap h-full py-4">
                  {[...galleryImages, ...galleryImages].map((src, i) => (
                    <div key={i} className="relative h-full aspect-[3/4] mx-2 overflow-hidden rounded-2xl border border-white/5">
                      <Image 
                        src={src} 
                        alt={`Moment ${i}`} 
                        fill 
                        className="object-cover transition-transform duration-700 hover:scale-110" 
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="absolute bottom-10 left-10 right-10 z-30">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex -space-x-3">
                    {[1,2,3,4].map(i => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-brand-neon overflow-hidden">
                        <Image src={`/booth-setup-${i}.jpg`} alt="User" width={40} height={40} className="object-cover" />
                      </div>
                    ))}
                  </div>
                  <span className="text-sm font-bold text-white/80 tracking-widest uppercase">Loved by 500+ London events</span>
                </div>
              </div>
            </motion.div>

            {/* Content Side */}
            <div className="space-y-10">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl md:text-5xl font-black mb-6 leading-tight tracking-tight">
                  Real London events. <br/>
                  <span className="text-brand-neon">Real moments.</span> <br/>
                  Captured beautifully.
                </h2>
                <p className="text-white/50 text-base md:text-lg leading-relaxed mb-10">
                  Our premium photo booth rental in London covers all boroughs, bringing a world-class standard of interactive photo, video, and slow-motion activation to your luxury wedding, private celebration, or brand activation.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {[
                  { icon: <Zap className="text-brand-neon" />, title: "Instant Sharing", desc: "Guests receive their custom high-resolution photos & videos instantly via QR, AirDrop, or email." },
                  { icon: <MapPin className="text-brand-neon" />, title: "London-Wide Delivery", desc: "Prompt, insured delivery and professional setup across West End, City of London & Greater London." },
                  { icon: <Heart className="text-brand-neon" />, title: "Custom Overlays", desc: "Digital screens, print borders, and filters designed specifically to suit your unique branding or theme." },
                  { icon: <Camera className="text-brand-neon" />, title: "DSLR Studio Quality", desc: "Professional studio lighting and high-end DSLR cameras ensure flawless, magazine-worthy results." }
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
                <Link href="/get-a-quote?city=LDN" className="inline-flex items-center gap-4 bg-brand-neon text-white px-10 py-5 rounded-full font-black text-sm tracking-widest group shadow-xl">
                  Book your London photo booth <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ━━ BOOTH OPTIONS ━━ */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tight">Photo booths available in London</h2>
            <p className="text-white/50 max-w-2xl mx-auto text-base md:text-lg">The most premium selection of luxury photo experiences tailored for London's finest venues.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {londonBooths.map((booth, i) => (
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
          <div className="text-center mt-12">
             <Link href="/photo-booths" className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-8 py-4 rounded-full font-bold text-sm hover:bg-white/10 transition-all">
                Explore all booths <ArrowRight className="w-4 h-4" />
             </Link>
          </div>
        </div>
      </section>

      {/* ━━ AREAS COVERED ━━ */}
      <section className="py-12 md:py-16 bg-[#080808] border-y border-white/5">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col lg:flex-row-reverse gap-16 items-center">
            {/* Map Side (Right) */}
            <div className="w-full lg:w-1/2">
              <div className="relative aspect-square max-w-[500px] mx-auto bg-brand-neon/5 rounded-full flex items-center justify-center border border-white/5 p-12 overflow-hidden group">
                {/* Background Map with higher visibility */}
                <Image src="/map_london_greater_1778005747286.png" alt="London Area Coverage Map" fill className="object-contain opacity-80 transition-opacity duration-700" />
                
                {/* Glowing effects */}
                <div className="absolute inset-0 border border-brand-neon/20 rounded-full animate-pulse" />
                <div className="absolute inset-20 border border-brand-neon/10 rounded-full animate-[ping_3s_linear_infinite]" />
                
                <div className="relative z-10 text-center">
                   <div className="w-16 h-16 bg-brand-neon rounded-full flex items-center justify-center mx-auto mb-4 shadow-[0_0_30px_rgba(247,54,168,0.5)]">
                     <MapPin className="w-8 h-8 text-white" />
                   </div>
                   <p className="text-white font-black uppercase tracking-[0.2em] text-lg">London<br/><span className="text-brand-neon">Coverage</span></p>
                </div>
              </div>
            </div>

            {/* Text Side (Left) */}
            <div className="w-full lg:w-1/2">
              <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight tracking-tight">Boroughs & regions we cover in <span className="text-brand-neon">London & Beyond</span></h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Westminster, Mayfair, Soho & Covent Garden", "Kensington, Chelsea, Belgravia & Knightsbridge", 
                  "City of London, Shoreditch & Canary Wharf", "Richmond, Wimbledon & Kingston upon Thames",
                  "Greenwich, Blackheath & Lewisham", "North London — Camden, Islington & Hampstead", 
                  "Surrey, Kent & Berkshire (Home Counties)", "Essex, Hertfordshire & Buckinghamshire"
                ].map(area => (
                  <div key={area} className="flex items-center gap-3 bg-white/5 p-4 rounded-2xl border border-white/5 hover:border-brand-neon/30 transition-all duration-300">
                    <Zap className="w-4 h-4 text-brand-neon" />
                    <span className="font-medium text-white/90 text-sm">{area}</span>
                  </div>
                ))}
              </div>
              <div className="mt-10">
                 <Link href="/get-a-quote?city=LDN" className="inline-flex items-center gap-3 bg-brand-neon text-white px-8 py-4 rounded-full font-bold text-sm shadow-xl group hover:scale-105 transition-all">
                    Check London availability <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                 </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ━━ TESTIMONIALS ━━ */}
      <Testimonials testimonialsData={londonTestimonials} />

      {/* ━━ FAQ SECTION ━━ */}
      <section className="py-12 md:py-16 bg-white/[0.02]">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl md:text-5xl font-black mb-12 text-center tracking-tight">London FAQ</h2>
          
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

          <div className="text-center mt-12">
             <Link href="/get-a-quote?city=LDN" className="inline-flex items-center gap-4 bg-brand-neon text-white px-10 py-5 rounded-full font-black text-sm tracking-widest group shadow-xl">
                Book photo booth rental London <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
             </Link>
          </div>
        </div>
      </section>

      {/* ━━ CONTACT FORM ━━ */}
      <Contact />

    </div>
  );
}
