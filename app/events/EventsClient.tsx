"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Contact from "@/components/sections/Contact";
import Testimonials from "@/components/sections/Testimonials";
import { ArrowRight, Sparkles, Heart, Star, Cake, Building2, PartyPopper } from "lucide-react";

/* ─── DATA ────────────────────────────────────────────────────────────────── */

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };

const eventTypes = [
  {
    id: "weddings",
    title: "Weddings",
    subtitle: "Say 'I Do' to Selfie Booth Memories",
    desc: "Rent the original selfie booth or Glam Booth for your wedding! With elegant backdrops, beautiful print designs, and high-quality photos, it adds extra fun for your guests.",
    link: "/wedding-photo-booth-rental",
    image: "/booth-setup-22.jpg",
    icon: Heart,
    features: ["Kardashian Glam Booth", "Custom Wedding Templates", "Guestbook Prints"]
  },
  {
    id: "parties",
    title: "Private Parties",
    subtitle: "Snap. Print. Share.",
    desc: "Our state-of-the-art photo booths are the life of every party! Create joyful memories with customizable photo frames, unlimited prints, and instant sharing options.",
    link: "/party-photo-booth-rental",
    image: "/booth-setup-23.jpg",
    icon: PartyPopper,
    features: ["Digital Selfie Station", "Boomerangs & GIFs", "Fun Props & Neon Signs"]
  },
  {
    id: "corporate",
    title: "Corporate & Brand",
    subtitle: "Enhance Brand Engagement",
    desc: "Elevate your brand activations with our original booth, digital selfie station, or 360 video booth. Each option offers customizable branding features to showcase your brand.",
    link: "/corporate-event-photo-booth-rental",
    image: "/booth-setup-1.jpg",
    icon: Building2,
    features: ["Data Capture & Analytics", "Custom Branded Booth Wraps", "Lead Generation"]
  },
  {
    id: "birthdays",
    title: "Birthdays & Milestones",
    subtitle: "Celebrate in Style",
    desc: "Whether it's a Sweet 16, a 30th bash, or a milestone anniversary, our booths capture the fun and excitement of your special day with custom themes and unlimited prints.",
    link: "/birthday-photo-booth-rental",
    image: "/booth-setup-2.jpg",
    icon: Cake,
    features: ["Themed Props", "Custom Birthday Overlays", "360 Video Booth"]
  }
];

/* ─── MAIN COMPONENT ──────────────────────────────────────────────────────── */

export default function EventsClient() {
  return (
    <div className="bg-black text-white selection:bg-brand-neon/30">
      
      {/* ━━ HERO SECTION ━━ */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <Image src="/booth-setup-3.jpg" alt="Unforgettable Events Crowd" fill priority sizes="100vw" className="object-cover opacity-30" />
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
            <Sparkles className="w-4 h-4 text-brand-neon" /> MEMORIES FOR EVERY OCCASION
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-[1.1]"
          >
            Unforgettable <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-brand-glow to-brand-neon">Events</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-base md:text-xl text-foreground/80 mb-10 max-w-3xl mx-auto font-light leading-relaxed"
          >
            From luxury weddings and private parties to high-impact corporate activations, we provide premium photo booth experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <Link href="/get-a-quote" className="w-full sm:w-auto">
              <button className="w-full bg-brand-neon text-white font-bold text-base px-8 py-3 md:px-10 md:py-4 rounded-full hover:bg-brand-glow transition-all shadow-[0_0_30px_rgba(247,54,168,0.4)] group flex items-center justify-center">
                Get A Quote
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <Link href="/#availability" className="w-full sm:w-auto">
              <button className="w-full bg-transparent border border-white/20 text-white font-bold text-base px-8 py-3 md:px-10 md:py-4 rounded-full hover:bg-white/10 transition-all flex items-center justify-center">
                Check Availability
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

      {/* ── EVENT CATEGORIES DIRECTORY ── */}
      <section className="py-16 md:py-24 bg-black relative border-t border-white/5">
        <div className="container mx-auto px-6 max-w-7xl">
          
          <div className="flex flex-col gap-16 md:gap-32">
            {eventTypes.map((event, index) => {
              const isEven = index % 2 === 0;
              
              return (
                <div key={event.id} className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-10 lg:gap-20 items-center`}>
                  
                  {/* Image Side */}
                  <motion.div 
                    initial={{ opacity: 0, x: isEven ? -40 : 40 }} 
                    whileInView={{ opacity: 1, x: 0 }} 
                    viewport={{ once: true, margin: "-100px" }} 
                    transition={{ duration: 0.8 }} 
                    className="w-full lg:w-1/2"
                  >
                    <Link href={event.link} className="block relative h-[400px] md:h-[500px] w-full rounded-[2.5rem] overflow-hidden border border-white/10 group shadow-[0_0_50px_rgba(247,54,168,0.05)] hover:shadow-[0_0_50px_rgba(247,54,168,0.2)] transition-shadow duration-500">
                      <Image 
                        src={event.image} 
                        alt={event.title} 
                        fill 
                        sizes="(max-width: 1024px) 100vw, 50vw" 
                        className="object-cover transition-transform duration-700 group-hover:scale-105" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />
                      
                      {/* Floating Badge */}
                      <div className="absolute top-6 left-6 w-14 h-14 rounded-2xl bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center text-brand-neon shadow-xl group-hover:scale-110 transition-transform duration-500">
                        <event.icon className="w-6 h-6" />
                      </div>
                    </Link>
                  </motion.div>
                  
                  {/* Content Side */}
                  <motion.div 
                    initial={{ opacity: 0, x: isEven ? 40 : -40 }} 
                    whileInView={{ opacity: 1, x: 0 }} 
                    viewport={{ once: true, margin: "-100px" }} 
                    transition={{ duration: 0.8, delay: 0.2 }} 
                    className="w-full lg:w-1/2"
                  >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-neon/10 border border-brand-neon/30 text-brand-neon text-[10px] font-bold tracking-widest uppercase mb-6">
                      <Star className="w-3 h-3" /> Event Spotlight
                    </div>
                    
                    <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
                      {event.title}
                    </h2>
                    <h3 className="text-xl md:text-2xl text-white/90 font-medium mb-6">
                      {event.subtitle}
                    </h3>
                    
                    <div className="w-16 h-1 bg-brand-neon rounded-full mb-6" />
                    
                    <p className="text-white/70 text-base md:text-lg leading-relaxed mb-8">
                      {event.desc}
                    </p>
                    
                    <ul className="space-y-3 mb-10">
                      {event.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-3">
                          <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center shrink-0">
                            <Star className="w-3 h-3 text-brand-neon" />
                          </div>
                          <span className="text-white/80 font-medium">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <Link href={event.link} className="inline-flex items-center gap-3 bg-white text-black hover:bg-brand-neon hover:text-white px-8 py-4 rounded-full font-bold text-sm tracking-widest uppercase transition-all shadow-xl hover:shadow-[0_0_30px_rgba(247,54,168,0.5)] group">
                      Explore {event.title} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </motion.div>
                  
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <Testimonials />

      {/* ── CONTACT ── */}
      <Contact />

    </div>
  );
}
