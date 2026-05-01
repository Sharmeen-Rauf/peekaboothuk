"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin, CheckCircle2, Star, Camera, Zap, Heart, Utensils, Moon, Music, Sparkles } from "lucide-react";
import Contact from "@/components/sections/Contact";
import Testimonials from "@/components/sections/Testimonials";

const lahoreBooths = [
  {
    title: "Open Air Photo Booth Lahore",
    desc: "Perfect for Lahore's grand wedding receptions and corporate dinners. Fully customised with your event theme and delivering beautiful instant prints for hundreds of guests.",
    img: "/booth-setup-2.jpg",
    slug: "open-air-photo-booth-rental"
  },
  {
    title: "360 Photo Booth Lahore",
    desc: "The most exciting photo booth experience in Lahore! Slow-motion 360 videos that your guests will share on Instagram and TikTok immediately. Hugely popular at Lahore's baraat celebrations and brand events.",
    img: "/booth-setup-3.jpg",
    slug: "360-photo-booth-rental"
  },
  {
    title: "Vogue Magazine Photo Booth Lahore",
    desc: "Lahore's most glamorous photo experience! Custom life-sized magazine covers for mehndi nights, birthday bashes, and luxury events. The perfect addition to any high-end Lahori celebration.",
    img: "/booth-setup-4.jpg",
    slug: "vogue-magazine-photo-booth-rental"
  },
  {
    title: "Digital Photo Booth Lahore",
    desc: "Sleek, modern, and perfectly suited to Lahore's corporate events and university functions. GIFs, boomerangs, and instant WhatsApp sharing.",
    img: "/booth-setup-1.jpg",
    slug: "digital-photo-booth-rental"
  }
];

const faqs = [
  { q: "Do you offer photo booth rental near me in Lahore?", a: "Yes! We cover all areas of Lahore. Fill out our quote form with your venue location and we'll confirm availability immediately." },
  { q: "How much does photo booth rental cost in Lahore?", a: "Pricing depends on the booth type, event duration, and customisation. Contact us for a free, custom Lahore quote." },
  { q: "How early should I book a photo booth in Lahore?", a: "We recommend 2–4 weeks in advance, and 4–6 weeks for weddings. Lahore's event calendar fills up fast — especially during wedding season!" }
];

export default function LahoreClient() {
  return (
    <div className="bg-[#050505] min-h-screen text-white selection:bg-brand-neon/30 pt-16">
      
      {/* ━━ HERO SECTION ━━ */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/lahore.png" 
            alt="Lahore Skyline Photo Booth" 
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
            <span className="text-brand-neon font-bold tracking-[0.3em] uppercase text-[10px]">Lahore&apos;s #1 Photo Experience</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.2 }}
            className="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 leading-[1.1] max-w-4xl mx-auto"
          >
            Photo Booth Rental in Lahore — <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-brand-glow to-brand-neon font-black">Unforgettable Experiences for the City of Culture</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.4 }}
            className="text-base md:text-lg text-foreground/80 mb-10 max-w-4xl mx-auto font-light leading-relaxed"
          >
            Lahore is the heart of Pakistani celebrations — and every Lahori event deserves the best! Peek-A-Booth PK brings Pakistan&apos;s most premium photo booth rental services to Lahore, serving the city&apos;s vibrant weddings, grand corporate events, and lively birthday parties.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.6 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <Link href="/get-a-quote?city=lahore" className="w-full sm:w-auto">
              <button className="w-full bg-brand-neon text-white font-bold text-base px-8 py-3 md:px-10 md:py-4 rounded-full hover:bg-brand-glow transition-all shadow-[0_0_30px_rgba(247,54,168,0.4)] group flex items-center justify-center">
                Book Your Lahore Photo Booth
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <Link href="#moments" className="w-full sm:w-auto">
              <button className="w-full bg-transparent border border-white/20 text-white font-bold text-base px-8 py-3 md:px-10 md:py-4 rounded-full hover:bg-white/10 transition-all flex items-center justify-center">
                See the Experience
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

      {/* ━━ WHY CHOOSE US ━━ */}
      <section className="py-12 md:py-16 relative overflow-hidden bg-white/[0.02] border-y border-white/5">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
             <div className="w-full lg:w-1/2">
                <motion.h2 initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="text-3xl md:text-5xl font-black mb-8 leading-tight tracking-tight uppercase">
                  Why Lahore Loves <br/><span className="text-brand-neon">Peek-A-Booth PK</span>
                </motion.h2>
                <ul className="space-y-4">
                  {[
                    "Serving all major areas of Lahore — DHA, Gulberg, Model Town, Bahria Town, Johar Town & more",
                    "Premium photo booth setups tailored to Lahore's grand events",
                    "Professional, punctual team with a passion for Lahori celebrations",
                    "Flexible packages for all event sizes and budgets",
                    "Trusted by hundreds of Lahore families, brands, and event planners"
                  ].map((point, i) => (
                    <motion.li key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className="flex items-start gap-3">
                       <CheckCircle2 className="w-5 h-5 text-brand-neon shrink-0 mt-1" />
                       <span className="text-white/80 font-medium">{point}</span>
                    </motion.li>
                  ))}
                </ul>
                <div className="mt-10">
                   <Link href="/get-a-quote?city=lahore" className="inline-flex items-center gap-3 bg-brand-neon text-white px-8 py-4 rounded-full font-bold text-sm hover:scale-105 transition-all">
                      Get a Lahore Quote <ArrowRight className="w-5 h-5" />
                   </Link>
                </div>
             </div>
             <div className="w-full lg:w-1/2">
                <div className="relative aspect-video rounded-[2rem] overflow-hidden border border-white/10 group">
                   <Image src="/lahore.png" alt="Why Lahore Loves Peek-A-Booth" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* ━━ SECTION 1: PHOTO BOOTH MOMENTS ACROSS LAHORE ━━ */}
      <section id="moments" className="py-12 md:py-16 relative overflow-hidden">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            {/* Visual Storytelling Grid */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-square lg:aspect-auto lg:h-[600px] rounded-[3rem] overflow-hidden group"
            >
              <Image 
                src="/karachi-moments.png" 
                alt="Lahore Photo Booth Moments" 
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
                  <span className="text-sm font-bold text-white/80 tracking-widest uppercase">Loved by 500+ Lahore Events</span>
                </div>
              </div>
            </motion.div>

            {/* Content Side */}
            <div className="space-y-8">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl md:text-5xl font-black mb-6 leading-tight tracking-tight uppercase">
                  Photo Booth Rental <br/>
                  <span className="text-brand-neon">for All Lahore Events</span>
                </h2>
                <ul className="space-y-4 mb-8">
                  {[
                    { title: "Wedding Photo Booth Rental Lahore", desc: "The city's grandest celebrations deserve the best" },
                    { title: "Birthday Photo Booth Lahore", desc: "Milestone birthdays and children's parties" },
                    { title: "Corporate Photo Booth Lahore", desc: "Brand activations, annual events, and product launches" },
                    { title: "Party Photo Booth Lahore", desc: "Eid, farewell, private parties" }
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
                <Link href="/get-a-quote?city=lahore" className="inline-flex items-center gap-4 bg-brand-neon text-white px-10 py-5 rounded-full font-black text-sm tracking-widest uppercase hover:scale-105 transition-all shadow-xl">
                  Book for Your Lahore Event <ArrowRight className="w-5 h-5" />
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
            <h2 className="text-3xl md:text-5xl font-black mb-6 uppercase tracking-tight">Our Photo Booths Available in Lahore</h2>
            <p className="text-white/50 max-w-2xl mx-auto text-base md:text-lg">The most premium selection of photo experiences tailored for Lahore events.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {lahoreBooths.map((booth, i) => (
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
                    <Link href={`/${booth.slug}`} className="inline-flex items-center gap-2 text-brand-neon font-bold uppercase tracking-widest text-[10px] group/btn">
                      Explore Experience <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
             <Link href="/photo-booths" className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-8 py-4 rounded-full font-bold text-sm hover:bg-white/10 transition-all">
                Explore Lahore Photo Booths <ArrowRight className="w-4 h-4" />
             </Link>
          </div>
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
                   <h3 className="text-7xl font-black text-brand-neon mb-2">100%</h3>
                   <p className="text-white/40 font-bold uppercase tracking-widest text-sm">Lahore Coverage</p>
                </div>
              </div>
            </div>
            <div className="w-full lg:w-1/2">
              <h2 className="text-4xl font-black mb-8 leading-tight tracking-tight uppercase">Areas We Cover <br/> in Lahore</h2>
              <p className="text-white/60 mb-8">We provide photo booth rental services across all major areas of Lahore, including:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "DHA Lahore — Phase 1 to Phase 9", "Gulberg I, II, III, and IV", "Model Town and Garden Town", "Bahria Town Lahore",
                  "Johar Town and Township", "Cantt and Shadman", "Iqbal Town and Allama Iqbal Town", "Faisal Town and Wapda Town"
                ].map(area => (
                  <div key={area} className="flex items-center gap-3 bg-white/5 p-4 rounded-2xl border border-white/5">
                    <Zap className="w-4 h-4 text-brand-neon" />
                    <span className="font-medium text-white/90 text-sm">{area}</span>
                  </div>
                ))}
              </div>
              <p className="mt-10 text-white/50 text-base italic">
                Don&apos;t see your area? Contact us — we cover every corner of Lahore!
              </p>
              <div className="mt-8">
                 <Link href="/get-a-quote?city=lahore" className="inline-flex items-center gap-2 bg-brand-neon text-white px-8 py-4 rounded-full font-bold text-sm shadow-xl">
                    Check Lahore Availability <ArrowRight className="w-5 h-5" />
                 </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ━━ TESTIMONIALS ━━ */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-6 max-w-7xl">
           <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight">What Lahore Clients Say</h2>
              <p className="text-white/40 mt-4 tracking-widest uppercase font-bold text-xs italic">Trusted by the city&apos;s best.</p>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { 
                  quote: "Every couple in Lahore needs Peek-A-Booth PK's 360 booth at their baraat. The slow-mo videos were the highlight of our night. Guests are still talking about it!",
                  author: "Alina & Hamza",
                  role: "DHA Lahore",
                  highlight: "The 360 booth was PERFECT for our baraat!"
                },
                {
                  quote: "The branded open air photo booth at our Lahore product launch was incredibly professional. Peek-A-Booth PK's team was outstanding. Highly recommend!",
                  author: "Ahmad R.",
                  role: "Brand Manager, Gulberg Lahore",
                  highlight: "Made our corporate event exceptional!"
                }
              ].map((t, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-[#0a0a0a] border border-white/10 p-10 rounded-[3rem] relative group">
                   <div className="text-brand-neon font-black text-sm uppercase tracking-widest mb-4 italic">&quot;{t.highlight}&quot;</div>
                   <p className="text-white/70 text-lg mb-8 leading-relaxed italic">&quot;{t.quote}&quot;</p>
                   <div className="flex items-center gap-4 border-t border-white/5 pt-6">
                      <div className="w-12 h-12 rounded-full bg-brand-neon/20 flex items-center justify-center font-black text-brand-neon">{t.author[0]}</div>
                      <div>
                         <div className="font-bold text-white">{t.author}</div>
                         <div className="text-white/40 text-xs uppercase tracking-widest">{t.role}</div>
                      </div>
                   </div>
                </motion.div>
              ))}
           </div>
           <div className="text-center mt-12">
              <Link href="/get-a-quote?city=lahore" className="inline-flex items-center gap-4 bg-brand-neon text-white px-10 py-5 rounded-full font-black text-sm tracking-widest uppercase hover:scale-110 transition-all shadow-xl">
                Book Photo Booth Rental Lahore <ArrowRight className="w-5 h-5" />
              </Link>
           </div>
        </div>
      </section>

      {/* ━━ FAQ SECTION ━━ */}
      <section className="py-12 md:py-16 bg-white/[0.02]">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl md:text-5xl font-black mb-12 text-center uppercase tracking-tight">FAQs — Photo Booth Rental Lahore</h2>
          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-[#0a0a0a] border border-white/10 p-8 rounded-[2rem] hover:border-brand-neon/30 transition-all"
              >
                <h3 className="text-lg font-bold mb-3 flex items-center gap-3 text-brand-neon">
                   <div className="w-7 h-7 rounded-full bg-brand-neon text-white flex items-center justify-center text-[10px]">?</div>
                   {faq.q}
                 </h3>
                <p className="text-white/60 leading-relaxed pl-10 text-sm">{faq.a}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
             <Link href="/get-a-quote?city=lahore" className="inline-flex items-center gap-4 bg-brand-neon text-white px-10 py-5 rounded-full font-black text-sm tracking-widest uppercase shadow-xl">
                Book Photo Booth Rental Lahore <ArrowRight className="w-5 h-5" />
             </Link>
          </div>
        </div>
      </section>

      {/* ━━ CONTACT FORM ━━ */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-6 max-w-7xl">
           <Contact />
        </div>
      </section>

      {/* ━━ FOOTER SEO TEXT ━━ */}
      <section className="py-12 border-t border-white/5 bg-black/50">
        <div className="container mx-auto px-6 max-w-5xl text-center">
           <p className="text-white/20 text-[10px] md:text-xs leading-relaxed uppercase tracking-[0.1em] font-medium">
              Peek-A-Booth PK offers premium photo booth rental services in Lahore. Our open air, 360, Vogue magazine, and digital photo booths are available for weddings, birthdays, corporate events, and parties across all areas of Lahore. Book your Lahore photo booth rental today!
           </p>
        </div>
      </section>

    </div>
  );
}
