"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Contact from "@/components/sections/Contact";
import BrandLogos from "@/components/sections/BrandLogos";
import Testimonials, { TestimonialItem } from "@/components/sections/Testimonials";
import { ArrowRight, Play, Check, ShieldCheck, MapPin, Award, Star, Quote, Plus, Minus, Camera, Video, MonitorSmartphone } from "lucide-react";

/* ΓöÇΓöÇΓöÇ DATA ΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇ */

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };

const collectionOptions = [
  {
    title: "Photo Booth Rental With Prints",
    desc: "Our open-air booth delivers unlimited prints, branded templates, premium backdrops, and pro lighting to create memorable moments at any corporate event.",
    image: "/booth-setup-18.jpg",
    icon: Camera,
    link: "/open-air-photo-booth-rental"
  },
  {
    title: "360 Booth Rental With Videos",
    desc: "Capture slow-motion videos with branded overlays, music integration, and instant sharing to deliver a high-energy experience your guests will love.",
    image: "/booth-setup-19.jpg",
    icon: Video,
    link: "/360-photo-booth-rental"
  },
  {
    title: "Digital Photo Booth With GIF's",
    desc: "Create branded GIFs, boomerangs, and still shots with instant sharing to keep guests engaged and your brand visible long after the event ends.",
    image: "/booth-setup-20.jpg",
    icon: MonitorSmartphone,
    link: "/digital-photo-booth-rental"
  },
  {
    title: "Magazine Photo Booth Box",
    desc: "Guests pose inside a life-sized magazine cover for high-impact branded event photos that create buzz, fun, and lasting memories at corporate events.",
    image: "/booth-setup-21.jpg",
    icon: Star,
    link: "/vogue-magazine-photo-booth-box"
  },
  {
    title: "Glam Photo Booth Rental",
    desc: "Our Glam Booth offers a professional skin-smoothing filter for high-end corporate portraits that guests will love to share on social media.",
    image: "/booth-setup-2.jpg",
    icon: Award,
    link: "/open-air-photo-booth-rental"
  }
];

const reasons = [
  { icon: MonitorSmartphone, title: "Fully Customizable Selfie Booths", desc: "Our photo booths are fully customizable to align with your brand identity." },
  { icon: MapPin, title: "Multi-Event & Location Coverage", desc: "Whether you have multiple events in a day or a single event spanning multiple locations, we—ve got you covered." },
  { icon: ShieldCheck, title: "Insured & Secured", desc: "Our Selfie Booths come with a ΓÇ£No OopsΓÇ¥ guarantee. If there—s a mishap, we—ve got it covered 100%." },
  { icon: Award, title: "7+ years of experience", desc: "We partner with leading brands to guarantee the highest quality of services." }
];

const customTestimonials: TestimonialItem[] = [
  {
    id: 1,
    name: "Marketing Team",
    avatar: "https://i.pravatar.cc/150?u=marketing",
    text: "Peek-A-Booth PK's branded 360 booth was the centrepiece of our product launch. Every guest was sharing branded content and our social media impressions went through the roof. Exceptional service!"
  },
  {
    id: 2,
    name: "Corporate Events Manager",
    avatar: "https://i.pravatar.cc/150?u=manager",
    text: "The open air photo booth at our annual client dinner in Islamabad was beautifully branded and perfectly managed. Our clients loved it and it really elevated the event experience."
  }
];

const faqs = [
  { q: "Can the corporate photo booth be fully branded with our company logo?", a: "Yes! Full custom branding is included with every corporate package - logos, brand colours, event messaging, and custom print templates." },
  { q: "What type of photo booth is best for corporate events?", a: "It depends on the event type. The 360 booth is perfect for high-energy product launches. The open air booth is ideal for formal dinners. The digital booth works well for conferences." },
  { q: "Do you provide corporate photo booths across Pakistan?", a: "Yes - we serve corporate clients in Karachi, Lahore, Islamabad, and Multan. We also travel for special events in other cities." },
  { q: "How do we book a corporate photo booth?", a: "Simply fill out our corporate quote form or contact us directly via phone or WhatsApp. We'll send a custom proposal tailored to your branding requirements." }
];

const galleryImages = [
  "/booth-setup-8.jpg",
  "/booth-setup-9.jpg",
  "/booth-setup-10.jpg",
  "/booth-setup-11.jpg",
  "/booth-setup-12.jpg",
  "/booth-setup-13.jpg",
  "/booth-setup-14.jpg",
  "/booth-setup-15.jpg"
];

/* ΓöÇΓöÇΓöÇ MAIN COMPONENT ΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇ */

export default function CorporateClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-black text-white selection:bg-brand-neon/30">
      
      {/* ━━ HERO SECTION ━━ */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <Image src="/corporate-gala.png" alt="Corporate Photo Booth Event" fill priority sizes="100vw" className="object-cover opacity-30" />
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
            WOW YOUR GUESTS!
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-[1.1]"
          >
            Corporate Event <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-brand-glow to-brand-neon">Photo Booth Rental</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-base md:text-xl text-foreground/80 mb-10 max-w-3xl mx-auto font-light leading-relaxed"
          >
            In today&apos;s competitive business landscape, brand experiences matter more than ever. Peek-A-Booth PK&apos;s corporate event photo booth rental service delivers premium, branded experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <Link href="/get-a-quote" className="w-full sm:w-auto">
              <button className="w-full bg-brand-neon text-white font-bold text-base px-8 py-3 md:px-10 md:py-4 rounded-full hover:bg-brand-glow transition-all shadow-[0_0_30px_rgba(247,54,168,0.4)] group flex items-center justify-center">
                Book Your Corporate Booth
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <Link href="#video" className="w-full sm:w-auto">
              <button className="w-full bg-transparent border border-white/20 text-white font-bold text-base px-8 py-3 md:px-10 md:py-4 rounded-full hover:bg-white/10 transition-all flex items-center justify-center group">
                <Play className="w-5 h-5 mr-2 text-brand-neon group-hover:scale-110 transition-transform" /> Watch a Video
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

      {/* ━━ LOGOS ━━ */}
      <BrandLogos />

      {/* ━━ INTRO / ENGAGE ━━ */}
      <section className="py-12 md:py-16 bg-[#050505] relative overflow-hidden border-t border-white/5">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-neon/10 blur-[150px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-900/10 blur-[150px] rounded-full pointer-events-none" />
        
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-neon/10 border border-brand-neon/30 text-brand-neon text-[10px] font-bold tracking-widest uppercase mb-6">
                <Star className="w-3 h-3" /> Brand Activations
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight mb-6 leading-[1.1]">
                Elevate Your <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-neon to-brand-glow">Brand Experience</span>
              </h2>
              <div className="w-20 h-1 bg-brand-neon rounded-full mb-8" />
              <p className="text-white/70 text-base md:text-lg leading-relaxed mb-6">
                From product launches and brand activations to annual dinners and client entertainment - our corporate photo booth rental in Pakistan is the most powerful experiential marketing tool available for businesses.
              </p>
            </motion.div>
            
            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }} className="relative h-[500px] w-full">
              {/* Main Image */}
              <div className="absolute top-0 right-0 w-[80%] h-[80%] rounded-[2rem] overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(247,54,168,0.1)] z-10">
                <Image src="/booth-setup-17.jpg" alt="Corporate Activation" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
                <div className="absolute inset-0 bg-brand-neon/10 mix-blend-overlay" />
              </div>
              
              {/* Overlapping Image */}
              <div className="absolute bottom-0 left-0 w-[60%] h-[60%] rounded-[2rem] overflow-hidden border-4 border-[#050505] shadow-2xl z-20 transform -translate-y-4 translate-x-4">
                <Image src="/booth-setup-9.jpg" alt="Engaged Guests" fill sizes="(max-width: 768px) 100vw, 30vw" className="object-cover" />
              </div>
              
              {/* Floating Stat card */}
              <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="absolute top-10 -left-6 z-30 bg-[#0a0a0a]/90 backdrop-blur-md border border-white/10 p-4 rounded-2xl shadow-xl flex items-center gap-4 hidden sm:flex">
                <div className="w-12 h-12 rounded-full bg-brand-neon/20 flex items-center justify-center">
                  <Star className="w-6 h-6 text-brand-neon" />
                </div>
                <div>
                  <p className="text-xl font-bold text-white">100%</p>
                  <p className="text-[10px] text-white/50 tracking-widest uppercase">Customizable</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ━━ PHOTO BOOTH COLLECTION ━━ */}
      <section className="py-12 md:py-16 bg-[#050505] border-t border-white/5 relative overflow-hidden">
        {/* Subtle background effects */}
        <div className="absolute top-0 right-0 w-full h-[500px] bg-gradient-to-b from-brand-neon/5 to-transparent pointer-events-none" />
        
        <div className="container mx-auto px-6 max-w-[90rem]">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="text-center mb-16 md:mb-24">
            <motion.p variants={fadeUp} className="text-brand-neon text-xs font-bold tracking-[0.4em] uppercase mb-4">Our Collection</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-extrabold tracking-tight mb-6">View Our Photo Booth Rental Collection</motion.h2>
            <motion.p variants={fadeUp} className="text-white/60 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
              For the best corporate photo booth rentals contact Peek-A-Booth Rentals today and make your event an unforgettable celebration!
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8">
            {collectionOptions.map((booth, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: i * 0.1 }} className="group relative rounded-[2.5rem] bg-black border border-white/10 hover:border-brand-neon/50 transition-all duration-500 overflow-hidden flex flex-col h-full">
                
                {/* Image Section */}
                <div className="relative h-52 md:h-60 w-full overflow-hidden">
                  <div className="absolute inset-0 bg-brand-neon/20 mix-blend-overlay z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <Image src={booth.image} alt={booth.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
                  
                  {/* Icon floating badge */}
                  <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-black/50 backdrop-blur-md border border-white/20 flex items-center justify-center z-20 group-hover:bg-brand-neon group-hover:border-brand-neon group-hover:text-black transition-colors duration-300 shadow-xl">
                    <booth.icon className="w-5 h-5" />
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-8 md:p-10 flex flex-col flex-grow relative z-20 bg-black">
                  <div className="absolute top-0 left-10 right-10 h-px bg-gradient-to-r from-transparent via-brand-neon/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <h3 className="text-xl md:text-2xl font-extrabold mb-4 leading-tight group-hover:text-brand-neon transition-colors duration-300">{booth.title}</h3>
                  <p className="text-white/60 mb-8 text-sm leading-relaxed flex-grow">{booth.desc}</p>
                  
                  <Link href="/pricing" className="inline-flex items-center justify-center w-full gap-2 py-4 rounded-full font-bold text-sm tracking-widest uppercase transition-all border border-brand-neon/30 text-brand-neon hover:bg-brand-neon hover:text-white shadow-[0_0_20px_rgba(247,54,168,0)] hover:shadow-[0_0_20px_rgba(247,54,168,0.4)] group/btn">
                    View Pricing <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━ WHY CHOOSE US ━━ */}
      <section className="py-12 md:py-16 bg-black border-t border-white/5">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <p className="text-brand-neon text-xs font-bold tracking-[0.4em] uppercase mb-4">The Peek-A-Booth Advantage</p>
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-8 leading-tight">Why choose us?</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {reasons.map((reason, i) => (
                  <div key={i} className="group">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-5 group-hover:bg-brand-neon/10 group-hover:border-brand-neon/40 transition-all">
                      <reason.icon className="w-5 h-5 text-brand-neon" />
                    </div>
                    <h3 className="text-lg font-bold mb-2">{reason.title}</h3>
                    <p className="text-white/50 text-sm leading-relaxed">{reason.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }} className="relative aspect-[4/5] rounded-[2rem] overflow-hidden border border-white/10">
              <Image src="/booth-setup-19.jpg" alt="Corporate Event Team" fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-neon/20 to-transparent mix-blend-overlay" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ━━ HIGHLIGHTS GALLERY ━━ */}
      <section className="py-12 md:py-16 bg-[#050505] border-t border-white/5 overflow-hidden">
        <div className="container mx-auto px-6 max-w-7xl">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="text-center mb-12">
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">View Latest Events Highlights</motion.h2>
          </motion.div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.map((src, i) => (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className={`relative rounded-2xl overflow-hidden group ${i === 0 ? "md:col-span-2 md:row-span-2 aspect-square md:aspect-auto" : "aspect-square"}`}>
                <Image src={src} alt={`Event Highlight ${i+1}`} fill sizes="(max-width:768px) 50vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-brand-neon/10 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="bg-black/60 backdrop-blur-md text-white text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full border border-white/20 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    View Event
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━ EXPLORE EVENTS ━━ */}
      <section className="py-12 md:py-16 bg-[#050505] border-t border-white/5 relative overflow-hidden">
        {/* Decorative background glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-brand-neon/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="container mx-auto px-6 max-w-6xl relative z-10">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.p variants={fadeUp} className="text-brand-neon text-xs font-bold tracking-[0.4em] uppercase mb-3">Case Studies</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">Explore our events</motion.h2>
          </motion.div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { city: "Karachi", label: "Pakistan's business capital", img: "/karachi_cityscape_photo_booth_1777593495920.png", href: "/karachi-photo-booth-rental" },
              { city: "Lahore", label: "Punjab's commercial hub", img: "/lahore_cityscape_photo_booth_1777593523477.png", href: "/lahore-photo-booth-rental" },
              { city: "Islamabad", label: "Government & corporate events", img: "/islamabad_cityscape_photo_booth_1777593552039.png", href: "/islamabad-photo-booth-rental" },
              { city: "Multan", label: "Available for all clients", img: "/multan_cityscape_photo_booth_1777593576583.png", href: "/photo-booth-rental-multan" }
            ].map((study, i) => (
              <Link key={i} href={study.href} className="group relative border border-white/10 hover:border-brand-neon/40 rounded-[2rem] overflow-hidden flex flex-col items-center justify-center text-center h-48 transition-all shadow-[0_0_0_rgba(247,54,168,0)] hover:shadow-[0_0_30px_rgba(247,54,168,0.15)] cursor-pointer bg-[#0a0a0a]">
                <Image src={study.img} alt={study.city} fill className="object-cover opacity-20 group-hover:opacity-40 transition-opacity" />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                <h3 className="relative z-20 text-xl md:text-2xl font-extrabold text-white mb-2 group-hover:scale-105 group-hover:text-brand-neon transition-all duration-300">{study.city}</h3>
                <p className="relative z-20 text-brand-neon text-[10px] md:text-xs font-bold tracking-widest uppercase bg-black/50 px-3 py-1 rounded-full border border-brand-neon/30 backdrop-blur-md">{study.label}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ━━ TESTIMONIALS ━━ */}
      <Testimonials testimonialsData={customTestimonials} />

      {/* ━━ FAQ ━━ */}
      <section className="py-12 md:py-16 bg-black border-t border-white/5">
        <div className="container mx-auto px-6 max-w-4xl">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.p variants={fadeUp} className="text-brand-neon text-xs font-bold tracking-[0.4em] uppercase mb-3">Support</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-extrabold tracking-tight">Frequently Asked Questions</motion.h2>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.07 }} className={`rounded-2xl border transition-all duration-300 overflow-hidden ${isOpen ? "border-brand-neon/40 bg-brand-neon/5" : "border-white/10 bg-[#0a0a0a] hover:border-white/20"}`}>
                  <button onClick={() => setOpenFaq(isOpen ? null : i)} className="w-full flex items-center justify-between px-6 py-5 text-left group">
                    <span className={`font-semibold text-sm md:text-base transition-colors ${isOpen ? "text-brand-neon" : "text-white group-hover:text-brand-neon"}`}>{faq.q}</span>
                    <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center ml-4 transition-all ${isOpen ? "bg-brand-neon text-white shadow-[0_0_10px_rgba(247,54,168,0.4)]" : "bg-white/10 text-white/60 group-hover:bg-white/20"}`}>
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </div>
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div key="c" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: "easeInOut" }} className="overflow-hidden">
                        <p className="px-6 pb-6 text-white/60 text-sm leading-relaxed border-t border-white/5 pt-4">{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ━━ CONTACT ━━ */}
      <Contact />

    </div>
  );
}

