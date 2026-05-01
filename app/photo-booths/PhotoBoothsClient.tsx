"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { 
  ArrowRight, Check, Sparkles, Star, 
  Camera, Zap, Share2, Printer, 
  Users, PartyPopper, Briefcase, Heart, 
  GraduationCap, Baby, Home, Search
} from "lucide-react";

const boothServices = [
  {
    title: "Open Air Photo Booth",
    image: "/wedding-photo-booth-rental-usa.png",
    description:
      "Our most popular option. Open Air Photo Booth gives a spacious, elegant setup that is perfect for group photos, large events, and corporate functions.",
    bullets: [
      "High-resolution DSLR camera with studio lighting",
      "Custom backdrops & branded templates",
      "Unlimited instant prints for all guests",
      "Digital sharing via WhatsApp & Email",
    ],
    cta: "Explore Open Air",
    href: "/open-air-photo-booth-rental",
  },
  {
    title: "360 Photo Booth",
    image: "/photo-booth-rental-360-cover.png",
    description:
      "Pakistan's most exciting photobooth experience. A rotating arm captures slow-motion video from every angle for highly shareable social content.",
    bullets: [
      "360-degree slow-motion video capture",
      "Custom overlays, music & branded templates",
      "Instant sharing via WhatsApp & AirDrop",
      "Dedicated on-site director & platform",
    ],
    cta: "Explore 360 Booth",
    href: "/360-photo-booth-rental",
  },
  {
    title: "Vogue Magazine Photo Booth",
    image: "/magazine-booth.png",
    description:
      "Step into the spotlight with life-sized custom magazine covers that place your guests on their own personalized cover.",
    bullets: [
      "Life-sized illuminated magazine box",
      "Fully customized headings & branding",
      "Instant high-quality prints as keepsakes",
      "Red carpet vibe & glamorous aesthetic",
    ],
    cta: "Explore Vogue Booth",
    href: "/vogue-magazine-photo-booth-rental",
  },
  {
    title: "Digital Photo Booth",
    image: "/premium-photobooth.png",
    description:
      "A smart, modern selfie booth solution for all event types. Guests create GIFs, boomerangs, and photos delivered instantly to phones.",
    bullets: [
      "DSLR or iPad-based modern setup",
      "GIFs, Boomerangs & Digital Photos",
      "Text-to-phone & WhatsApp sharing",
      "Fully portable and mobile setup",
    ],
    cta: "Explore Digital Booth",
    href: "/digital-photo-booth-rental",
  },
];

const decisionGuide = [
  { text: "Want group photos with prints?", target: "Open Air Photo Booth", icon: <Users className="w-5 h-5" /> },
  { text: "Want viral-worthy video content?", target: "360 Photo Booth", icon: <Zap className="w-5 h-5" /> },
  { text: "Want a high-fashion experience?", target: "Vogue Magazine Booth", icon: <Star className="w-5 h-5" /> },
  { text: "Want digital-only / no prints?", target: "Digital Photo Booth", icon: <Share2 className="w-5 h-5" /> },
];

const inclusions = [
  { text: "Professional on-site attendant", icon: <Users className="w-4 h-4" /> },
  { text: "Custom branded templates", icon: <Sparkles className="w-4 h-4" /> },
  { text: "Premium props & accessories", icon: <PartyPopper className="w-4 h-4" /> },
  { text: "Full setup and teardown", icon: <Zap className="w-4 h-4" /> },
  { text: "Unlimited photo sessions", icon: <Camera className="w-4 h-4" /> },
  { text: "Instant WhatsApp sharing", icon: <Share2 className="w-4 h-4" /> },
];

const eventTypes = [
  { name: "Weddings & Mehndi", icon: <Heart className="w-4 h-4" /> },
  { name: "Birthdays & Parties", icon: <PartyPopper className="w-4 h-4" /> },
  { name: "Corporate & Brands", icon: <Briefcase className="w-4 h-4" /> },
  { name: "Graduations", icon: <GraduationCap className="w-4 h-4" /> },
  { name: "Baby Showers", icon: <Baby className="w-4 h-4" /> },
  { name: "Private Gatherings", icon: <Home className="w-4 h-4" /> },
];

const faqs = [
  {
    q: "What types of photo booths does Peek-A-Booth PK offer?",
    a: "We offer Open Air Photo Booth, 360 Photo Booth, Vogue Magazine Photo Booth, and Digital Photo Booth for events across Karachi, Lahore, Islamabad, and Multan.",
  },
  {
    q: "Do your photo booths include a print option?",
    a: "Yes. Open Air and Vogue Magazine booths include instant photo prints. Digital Photo Booth is digital-only with instant WhatsApp sharing.",
  },
];

export default function PhotoBoothsClient() {
  return (
    <main className="bg-[#050505] min-h-screen text-white pt-32">
      {/* ━━ HERO SECTION ━━ */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <Image src="/booth-setup-6.jpg" alt="Peek-A-Booth Photo Booth Collection" fill priority className="object-cover opacity-30" />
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
            Explore Services
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-[1.1]"
          >
            Pakistan&apos;s Premium <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-brand-glow to-brand-neon">Photo Booth Collection</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-base md:text-xl text-foreground/80 mb-10 max-w-3xl mx-auto font-light leading-relaxed"
          >
            From viral 360 videos to high-fashion magazine covers, we bring the world&apos;s most exciting photo experiences to Karachi, Lahore, Islamabad, and Multan.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <Link href="/get-a-quote" className="w-full sm:w-auto">
              <button className="w-full bg-brand-neon text-white font-bold text-base px-8 py-3 md:px-10 md:py-4 rounded-full hover:bg-brand-glow transition-all shadow-[0_0_30px_rgba(247,54,168,0.4)] group flex items-center justify-center">
                Start Your Booking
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

      {/* ━━ SERVICE CARDS ━━ */}
      <section className="py-16 relative">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {boothServices.map((service, idx) => (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group relative h-[500px] md:h-[600px] rounded-[3rem] overflow-hidden border border-white/5"
              >
                <Image src={service.image} alt={service.title} fill className="object-cover transition-transform duration-1000 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                
                <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end">
                  <div className="bg-black/20 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 md:p-10 transform transition-transform duration-500 group-hover:-translate-y-4">
                    <span className="text-brand-neon text-[10px] font-black tracking-[0.3em] uppercase mb-4 block">Booth Style 0{idx + 1}</span>
                    <h3 className="text-2xl md:text-3xl font-black mb-4">{service.title}</h3>
                    <p className="text-white/60 text-sm md:text-base leading-relaxed mb-6 font-light">{service.description}</p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                      {service.bullets.map((point) => (
                        <div key={point} className="flex items-center gap-2 text-[11px] font-medium text-white/80">
                          <Check className="w-4 h-4 text-brand-neon shrink-0" />
                          <span>{point}</span>
                        </div>
                      ))}
                    </div>

                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-2 text-sm font-black tracking-widest uppercase text-white hover:text-brand-neon transition-colors group/link"
                    >
                      Explore {service.title} <ArrowRight className="w-5 h-5 group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ━━ DECISION GUIDE ━━ */}
      <section className="py-16 bg-[#080808] border-y border-white/5">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-6">Find Your <span className="text-brand-neon">Match</span></h2>
            <p className="text-white/50 max-w-2xl mx-auto font-light">Quick guide to choose the perfect booth for your event goals.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {decisionGuide.map((item, i) => (
              <motion.div 
                key={item.text}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-6 p-6 rounded-[2rem] bg-white/5 border border-white/10 hover:border-brand-neon/40 transition-all group"
              >
                <div className="w-14 h-14 rounded-2xl bg-brand-neon/10 text-brand-neon flex items-center justify-center group-hover:bg-brand-neon group-hover:text-white transition-all duration-500">
                  {item.icon}
                </div>
                <div>
                  <p className="text-sm font-bold text-white mb-1">{item.text}</p>
                  <p className="text-brand-neon text-xs font-black tracking-widest uppercase">Select {item.target}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━ INCLUSIONS & EVENTS ━━ */}
      <section className="py-16">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Inclusions */}
            <div>
              <div className="flex items-center gap-4 mb-10">
                <div className="w-10 h-10 rounded-xl bg-brand-neon text-white flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="text-2xl font-black tracking-tight">Premium Inclusions</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {inclusions.map((item) => (
                  <div key={item.text} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                    <div className="text-brand-neon">{item.icon}</div>
                    <span className="text-sm font-medium text-white/80">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Event Types */}
            <div>
              <div className="flex items-center gap-4 mb-10">
                <div className="w-10 h-10 rounded-xl bg-white/10 text-white flex items-center justify-center">
                  <PartyPopper className="w-5 h-5" />
                </div>
                <h3 className="text-2xl font-black tracking-tight">Perfect For Every Occasion</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {eventTypes.map((item) => (
                  <div key={item.name} className="flex items-center gap-4 p-4 rounded-2xl border border-white/5 hover:border-white/20 transition-colors">
                    <div className="text-white/40">{item.icon}</div>
                    <span className="text-sm font-medium text-white/60">{item.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ━━ FAQ ━━ */}
      <section className="py-16 bg-black border-t border-white/5">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black tracking-tight mb-4">Common Questions</h2>
            <p className="text-white/40 font-light">Everything you need to know about our booth rentals.</p>
          </div>
          <div className="space-y-4">
            {faqs.map((item) => (
              <div key={item.q} className="rounded-[2rem] border border-white/10 bg-[#0a0a0a] p-8 hover:border-brand-neon/40 transition-colors">
                <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-brand-neon" />
                  {item.q}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed pl-5 border-l border-brand-neon/20 ml-1">{item.a}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <Link href="/get-a-quote" className="inline-flex items-center gap-3 bg-white text-black hover:bg-brand-neon hover:text-white px-10 py-5 rounded-full font-black text-xs tracking-widest uppercase transition-all duration-500">
              Check Availability & Rates <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

