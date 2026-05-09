"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star, Heart, Target, MapPin, Camera, Video, Layout, Zap, CheckCircle2 } from "lucide-react";
import Testimonials from "@/components/sections/Testimonials";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };

export default function AboutClient() {
  return (
    <div className="bg-black text-white selection:bg-brand-neon/30">
      
      {/* ━━ HERO SECTION ━━ */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <Image src="/about-hero.png" alt="Luxury Photo Booth Setup" fill priority className="object-cover opacity-30" />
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
            className="text-brand-neon text-xs font-bold tracking-[0.4em] uppercase mb-6"
          >
            About Peek-A-Booth UK
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-[1.1]"
          >
            The UK&apos;s Most Trusted <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-brand-glow to-brand-neon">Photo Booth Rental</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-base md:text-xl text-foreground/80 mb-10 max-w-3xl mx-auto font-light leading-relaxed"
          >
            Welcome to Peek-A-Booth UK — where every event becomes an unforgettable experience. We are the UK&apos;s leading photo booth rental company.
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

      {/* ΓöÇΓöÇ OUR STORY ΓöÇΓöÇ */}
      <section className="py-24 bg-[#050505] relative overflow-hidden">
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <p className="text-brand-neon text-xs font-bold tracking-[0.4em] uppercase mb-3">Our Roots</p>
              <h2 className="text-3xl md:text-5xl font-extrabold mb-8 tracking-tight">Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-neon to-brand-glow">Story</span></h2>
              <p className="text-white/70 text-base md:text-lg leading-relaxed mb-6">
                Peek-A-Booth UK was born from a simple belief: every event — no matter how big or small — deserves a memorable, high-quality entertainment experience. We saw a gap in the UK's events industry for a professional, reliable, and truly premium photo booth service, and we built Peek-A-Booth UK to fill it.
              </p>
              <p className="text-white/70 text-base md:text-lg leading-relaxed">
                What started as a small team with a big vision has grown into the UK's most loved photo booth company — serving hundreds of events every year across London, Birmingham, Manchester, and Leeds. From intimate family gatherings to high-profile brand activations, we've had the honour of being part of thousands of unforgettable moments.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="relative aspect-square lg:aspect-[4/5] rounded-[2.5rem] overflow-hidden border border-white/10 group">
              <Image src="/about-mission.png" alt="Premium 360 Video Booth Setup" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ΓöÇΓöÇ MISSION & WHY CHOOSE US ΓöÇΓöÇ */}
      <section className="py-24 bg-black border-t border-white/5">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">Our <span className="text-brand-neon">Mission</span></h2>
            <p className="text-white/60 max-w-2xl mx-auto text-lg">Our mission is simple: to deliver the best photo booth experience in the UK — every single time. We are committed to:</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
            {[
              { t: "Premium Quality", d: "Premium quality equipment and setups at every event.", icon: Star },
              { t: "Fully Customised", d: "Experiences tailored to each client's unique vision.", icon: Target },
              { t: "Professional Service", d: "Punctual, friendly service from enquiry to completion.", icon: CheckCircle2 },
              { t: "Lasting Memories", d: "Creating genuine, lasting memories for every guest.", icon: Heart },
              { t: "Constant Innovation", d: "Bringing the latest, most exciting booths to the UK.", icon: Zap }
            ].map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className={`bg-[#0a0a0a] border border-white/10 p-8 rounded-3xl hover:border-brand-neon/40 transition-all ${i === 4 ? "md:col-span-2 lg:col-span-1" : ""}`}>
                <div className="w-12 h-12 rounded-2xl bg-brand-neon/10 flex items-center justify-center mb-6">
                  <item.icon className="w-6 h-6 text-brand-neon" />
                </div>
                <h3 className="text-xl font-bold mb-3">{item.t}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{item.d}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-8">
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">What Makes Us <span className="text-brand-neon">Different?</span></h2>
              {[
                { title: "Premium Equipment, Every Time", desc: "We invest in the best — professional DSLR cameras, studio-grade lighting, high-resolution printers, and state-of-the-art 360 booth technology. Every rental delivers a premium experience that reflects our commitment to quality." },
                { title: "Fully Personalised Service", desc: "No two events are the same, and neither are our setups. From the backdrop and props to the print design and digital overlay — everything is customised to your event's theme, colours, and personality." },
                { title: "Professional & Passionate Team", desc: "Our team isn't just technically skilled — they're passionate about people and events. Our on-site attendants are friendly, energetic, and dedicated to ensuring your guests have the absolute best time at the booth." },
                { title: "Trusted by Hundreds of Clients", desc: "With hundreds of successfully executed events and a 5-star reputation, Peek-A-Booth UK is the most trusted photo booth company in the UK. From families and couples to the UK's leading brands — our clients keep coming back." }
              ].map((feature, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-6 h-6 mt-1 shrink-0 rounded-full bg-brand-neon/20 flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 text-brand-neon" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                    <p className="text-white/60 leading-relaxed text-sm">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="grid grid-cols-2 gap-4">
               <div className="space-y-4 pt-10">
                 <div className="relative aspect-[3/4] rounded-3xl overflow-hidden">
                   <Image src="/booth-setup-6.jpg" alt="Photo Booth Fun" fill className="object-cover" />
                 </div>
                 <div className="relative aspect-square rounded-3xl overflow-hidden">
                   <Image src="/booth-setup-12.jpg" alt="Premium Backdrops" fill className="object-cover" />
                 </div>
               </div>
               <div className="space-y-4 pb-10">
                 <div className="relative aspect-square rounded-3xl overflow-hidden">
                   <Image src="/booth-setup-19.jpg" alt="Vogue Magazine Booth" fill className="object-cover" />
                 </div>
                 <div className="relative aspect-[3/4] rounded-3xl overflow-hidden">
                   <Image src="/booth-setup-14.jpg" alt="Photo Booth Props" fill className="object-cover" />
                 </div>
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ΓöÇΓöÇ WHAT WE OFFER & LOCATIONS ΓöÇΓöÇ */}
      <section className="py-24 bg-[#050505] border-t border-white/5">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Services */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-8">Our <span className="text-brand-neon">Services</span></h2>
              <p className="text-white/60 mb-8">Available for weddings, birthdays, corporate events, parties, and all types of celebrations.</p>
              <div className="space-y-4 mb-8">
                {[
                  { name: "Open Air Photo Booth", icon: Camera, link: "/open-air-photo-booth-rental" },
                  { name: "360 Video Booth", icon: Video, link: "/360-photo-booth-rental" },
                  { name: "Vogue Magazine Booth", icon: Layout, link: "/vogue-magazine-photo-booth-rental" },
                  { name: "Digital Photo Booth", icon: Zap, link: "/digital-photo-booth-rental" }
                ].map((service, i) => (
                  <Link key={i} href={service.link} className="flex items-center justify-between p-6 rounded-2xl bg-[#0a0a0a] border border-white/5 hover:border-brand-neon/40 group transition-all">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-brand-neon/10 flex items-center justify-center">
                        <service.icon className="w-5 h-5 text-brand-neon" />
                      </div>
                      <span className="font-bold text-lg">{service.name}</span>
                    </div>
                    <ArrowRight className="w-5 h-5 text-white/30 group-hover:text-brand-neon group-hover:translate-x-1 transition-all" />
                  </Link>
                ))}
              </div>
              <Link href="/events" className="inline-flex items-center gap-2 text-brand-neon font-bold hover:underline">
                Explore Our Photo Booths <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            {/* Locations */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-8">Where We <span className="text-brand-neon">Operate</span></h2>
              <p className="text-white/60 mb-8">Peek-A-Booth UK currently serves events across major cities in the UK. We're always growing! Follow us on Instagram <a href="https://instagram.com/peekaboothuk" className="text-brand-neon hover:underline">@peekaboothuk</a> for updates on new city launches.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { c: "London", d: "The UK's largest city, serving premium venues & royal boroughs", href: "/photo-booth-rental-london" },
                  { c: "Birmingham", d: "The vibrant heart of the West Midlands & corporate events", href: "/photo-booth-rental-birmingham" },
                  { c: "Manchester", d: "Vibrant capital of the North, weddings & media launches", href: "/photo-booth-rental-manchester" },
                  { c: "Leeds", d: "The bustling cultural hub of Yorkshire, parties & university galas", href: "/photo-booth-rental-leeds" }
                ].map((city, i) => (
                  <Link key={i} href={city.href} className="bg-[#0a0a0a] border border-white/10 p-6 rounded-2xl group hover:border-brand-neon/30 transition-all cursor-pointer">
                    <MapPin className="w-6 h-6 text-brand-neon mb-3" />
                    <h3 className="text-lg font-bold mb-1">{city.c}</h3>
                    <p className="text-white/40 text-xs leading-relaxed">{city.d}</p>
                  </Link>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ΓöÇΓöÇ TESTIMONIALS & CTA ΓöÇΓöÇ */}
      <Testimonials />

      <section className="py-24 bg-[#050505] border-t border-white/5 relative overflow-hidden text-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-neon/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="container mx-auto px-6 max-w-3xl relative z-10">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight">Ready to Work <span className="text-brand-neon">With Us?</span></h2>
          <p className="text-white/70 text-lg mb-10 leading-relaxed">
            Whether you're planning a wedding, a birthday, a brand event, or anything in between — we'd love to be part of your celebration. Reach out today for a free, no-obligation quote.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/get-a-quote" className="bg-brand-neon hover:bg-white text-white hover:text-brand-neon px-10 py-5 rounded-full font-bold transition-all shadow-[0_0_30px_rgba(247,54,168,0.4)] flex items-center gap-2 group">
              Get a Free Quote <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/contact-us" className="bg-white/10 hover:bg-white/20 text-white px-10 py-5 rounded-full font-bold transition-all backdrop-blur-sm border border-white/10">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
