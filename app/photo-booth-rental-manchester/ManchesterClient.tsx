"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin, CheckCircle2, Star, Camera, Zap, Heart, Sparkles, Plus, Minus } from "lucide-react";
import Contact from "@/components/sections/Contact";
import Testimonials from "@/components/sections/Testimonials";

const manchesterBooths = [
  {
    title: "Open Air Photo Booth Manchester",
    desc: "Perfect for Manchester's grand wedding receptions and corporate dinners. Fully customised with your event theme and delivering beautiful instant prints for hundreds of guests.",
    img: "/Open Air/IMG_0643.JPG",
    slug: "open-air-photo-booth-rental"
  },
  {
    title: "360 Photo Booth Manchester",
    desc: "The most exciting photo booth experience in Manchester! Slow-motion 360 videos that your guests will share on Instagram and TikTok immediately. Hugely popular at weddings and brand launch events.",
    img: "/photo-booth-rental-360-cover.png",
    slug: "360-photo-booth-rental"
  },
  {
    title: "Vogue Magazine Photo Booth Manchester",
    desc: "Manchester's most glamorous photo experience! Custom life-sized magazine covers for luxury weddings, birthday bashes, and brand activations. The perfect addition to any high-end Mancunian celebration.",
    img: "/Magazine Box/vogue-magazine-photo-booth.jpg",
    slug: "vogue-magazine-photo-booth-rental"
  },
  {
    title: "Digital Photo Booth Manchester",
    desc: "Sleek, modern, and perfectly suited to Manchester's corporate events and university graduation balls. GIFs, boomerangs, and instant digital sharing.",
    img: "/booth-setup-19.jpg",
    slug: "digital-photo-booth-rental"
  }
];

const faqsData = [
  { q: "Do you offer photo booth rental near me in Manchester?", a: "Yes! We cover all areas of Greater Manchester. Fill out our quote form with your venue location and we'll confirm availability immediately." },
  { q: "How much does photo booth rental cost in Manchester?", a: "Pricing depends on the booth type, event duration, and level of customisation. We offer premium packages starting from £250 — contact us for a free, custom Manchester quote." },
  { q: "How early should I book a photo booth in Manchester?", a: "We recommend booking 4–8 weeks in advance, particularly for peak wedding months (May-September) and winter Christmas parties." }
];

const manchesterTestimonials = [
  {
    id: 1,
    name: "Chloe & Liam",
    avatar: "/avatar_lahore_1_1778004802002.png",
    text: "Every couple in Manchester needs Peek-A-Booth UK's 360 booth at their wedding. The slow-mo videos were the highlight of our night in Didsbury. Our guests are still talking about it!",
  },
  {
    id: 2,
    name: "Daniel M.",
    avatar: "/avatar_lahore_2_1778004846113.png",
    text: "The branded open air photo booth at our Manchester product launch in Spinningfields was incredibly professional. Peek-A-Booth UK's team was outstanding. Highly recommend!",
  },
  {
    id: 3,
    name: "Sarah S.",
    avatar: "/avatar_lahore_3_1778004888744.png",
    text: "Best photo booth service in Manchester. The props were high quality and the attendant was extremely helpful during our charity ball at the Hilton.",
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

export default function ManchesterClient() {
  return (
    <div className="bg-[#050505] min-h-screen text-white selection:bg-brand-neon/30 pt-16">
      
      {/* ━━ HERO SECTION ━━ */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/manchester.png" 
            alt="Manchester Skyline Photo Booth" 
            fill 
            className="object-cover opacity-30 grayscale brightness-[0.6]"
            priority
            quality={90}
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/60 to-background"></div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="container mx-auto px-6 relative z-10 text-center"
        >
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-center gap-3 mb-6">
            <span className="w-10 h-px bg-brand-neon" />
            <span className="text-brand-neon font-bold tracking-[0.3em] uppercase text-[10px]">Manchester&apos;s #1 Photo Experience</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.2 }}
            className="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 leading-[1.1] max-w-4xl mx-auto text-white"
          >
            Photo Booth Rental <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-brand-glow to-brand-neon">Manchester</span> for Unforgettable Events
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.4 }}
            className="text-base md:text-lg text-foreground/80 mb-10 max-w-4xl mx-auto font-light leading-relaxed"
          >
            Manchester is the capital of Northern style and music — and every Mancunian event deserves the absolute best! Peek-A-Booth UK brings premium, luxury photo booth rentals to Manchester, serving the city&apos;s vibrant weddings, grand corporate events, and lively private celebrations.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.6 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <Link href="/get-a-quote?city=MAN" className="w-full sm:w-auto">
              <button className="w-full bg-brand-neon text-white font-bold text-base px-8 py-3 md:px-10 md:py-4 rounded-full hover:bg-brand-glow transition-all shadow-[0_0_30px_rgba(247,54,168,0.4)] group flex items-center justify-center">
                Book your Manchester photo booth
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
                  Why Manchester loves <br/><span className="text-brand-neon">Peek-A-Booth UK</span>
                </motion.h2>
                <ul className="space-y-4">
                  {[
                    "Serving all major areas of Greater Manchester — Deansgate, Spinningfields, Salford, Didsbury, Altrincham, Chorlton & more",
                    "Premium, high-end photo booth setups tailored to Manchester's creative event scene",
                    "Professional, reliable, and friendly team with a passion for celebrations",
                    "Flexible, transparent packages tailored for all event sizes and budgets",
                    "Trusted by leading Manchester venues, corporate brands, and creative event designers"
                  ].map((point, i) => (
                    <motion.li key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className="flex items-start gap-3">
                       <CheckCircle2 className="w-5 h-5 text-brand-neon shrink-0 mt-1" />
                       <span className="text-white/80 font-medium">{point}</span>
                    </motion.li>
                  ))}
                </ul>
                <div className="mt-10">
                   <Link href="/get-a-quote?city=MAN" className="inline-flex items-center gap-3 bg-brand-neon text-white px-8 py-4 rounded-full font-bold text-sm hover:scale-105 transition-all">
                      Get a Manchester quote <ArrowRight className="w-5 h-5" />
                   </Link>
                </div>
             </div>
             <div className="w-full lg:w-1/2">
                <div className="relative aspect-video rounded-[2rem] overflow-hidden border border-white/10 group">
                   <Image src="/manchester.png" alt="Why Manchester loves Peek-A-Booth" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* ━━ SECTION 1: PHOTO BOOTH MOMENTS ACROSS MANCHESTER ━━ */}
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
                  <span className="text-sm font-bold text-white/80 tracking-widest uppercase">Loved by 500+ Manchester events</span>
                </div>
              </div>
            </motion.div>

            {/* Content Side */}
            <div className="space-y-8">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl md:text-5xl font-black mb-6 leading-tight tracking-tight">
                  Photo booth rental <br/>
                  <span className="text-brand-neon">for all Manchester events</span>
                </h2>
                <ul className="space-y-4 mb-8">
                  {[
                    { title: "Wedding Photo Booth Rental Manchester", desc: "For beautiful weddings across Cheshire & Greater Manchester" },
                    { title: "Birthday Party Photo Booth Manchester", desc: "Milestone birthdays, parties & family celebrations" },
                    { title: "Corporate Event Photo Booth Manchester", desc: "Product launches, office celebrations, media activations" },
                    { title: "Proms & University Balls", desc: "Creative high-resolution digital photo experiences" }
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                       <Zap className="w-5 h-5 text-brand-neon" />
                       <div>
                          <span className="font-bold text-white tracking-tight">{item.title}</span>
                          <span className="text-white/40 text-sm ml-2">— {item.desc}</span>
                       </div>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <div className="pt-6">
                <Link href="/get-a-quote?city=MAN" className="inline-flex items-center gap-4 bg-brand-neon text-white px-10 py-5 rounded-full font-black text-sm tracking-widest group shadow-xl">
                  Book for your Manchester event <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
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
            <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tight">Our photo booths available in Manchester</h2>
            <p className="text-white/50 max-w-2xl mx-auto text-base md:text-lg">The most premium selection of photo experiences tailored for Manchester events.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {manchesterBooths.map((booth, i) => (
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
                  <h3 className="text-base font-bold mb-3 tracking-tight">{booth.title}</h3>
                  <p className="text-white/60 mb-6 leading-relaxed text-[13px] line-clamp-4">{booth.desc}</p>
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
                Explore Manchester photo booths <ArrowRight className="w-4 h-4" />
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
              <div className="relative aspect-square max-w-[600px] mx-auto overflow-hidden group">
                {/* Background Map with higher visibility */}
                <Image 
                  src="/map-manchester.png" 
                  alt="Manchester Area Coverage Map" 
                  fill 
                  className="object-contain opacity-80 transition-all duration-700" 
                />
                
                {/* Subtle glow behind image */}
                <div className="absolute inset-0 bg-brand-neon/5 blur-[100px] rounded-full opacity-30 pointer-events-none" />
              </div>
            </div>

            {/* Text Side (Left) */}
            <div className="w-full lg:w-1/2">
              <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight tracking-tight">Areas we cover in <span className="text-brand-neon">Manchester & Cheshire</span></h2>
              <p className="text-white/60 mb-8 text-lg font-light leading-relaxed">
                We provide premium photo booth rentals throughout Manchester and Cheshire, ensuring a spectacular, high-engagement visual experience.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Manchester City Centre, Deansgate & NQ", "Spinningfields, Salford Quays & MediaCity", "Didsbury, Chorlton & Fallowfield", "Altrincham, Hale & Bowdon",
                  "Stockport, Bramhall & Hazel Grove", "Trafford, Sale & Urmston", "Bolton, Bury & Rochdale", "Wilmslow, Alderley Edge & Cheshire"
                ].map(area => (
                  <div key={area} className="flex items-center gap-3 bg-white/5 p-4 rounded-2xl border border-white/5 hover:border-brand-neon/30 transition-all duration-300">
                    <Zap className="w-4 h-4 text-brand-neon" />
                    <span className="font-medium text-white/90 text-sm">{area}</span>
                  </div>
                ))}
              </div>
              <p className="mt-10 text-white/50 text-base italic">
                Don&apos;t see your area? Contact us — we cover all across Greater Manchester!
              </p>
              <div className="mt-8">
                 <Link href="/get-a-quote?city=MAN" className="inline-flex items-center gap-2 bg-brand-neon text-white px-8 py-4 rounded-full font-bold text-sm shadow-xl group hover:scale-105 transition-all">
                    Check Manchester availability <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                 </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ━━ TESTIMONIALS ━━ */}
      <section className="py-12 md:py-16">
        <Testimonials testimonialsData={manchesterTestimonials} />
      </section>

      {/* ━━ FAQ SECTION ━━ */}
      <section className="py-12 md:py-16 bg-white/[0.02]">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-16">
             <h2 className="text-3xl md:text-5xl font-black tracking-tight">FAQs — Photo booth rental Manchester</h2>
             <p className="text-white/40 mt-4 tracking-widest uppercase font-bold text-xs italic">Everything you need to know.</p>
          </div>
          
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
             <Link href="/get-a-quote?city=MAN" className="inline-flex items-center gap-4 bg-brand-neon text-white px-10 py-5 rounded-full font-black text-sm tracking-widest group shadow-xl">
                Book photo booth rental Manchester <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
             </Link>
          </div>
        </div>
      </section>

      {/* ━━ CONTACT FORM ━━ */}
      <section className="py-12 md:py-16">
        <Contact />
      </section>

    </div>
  );
}
