"use client";

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Phone, Calendar, MapPin, ChevronDown } from "lucide-react";
import Contact from "@/components/sections/Contact";
import OpenAirPageClient from "./OpenAirPageClient";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import { FAQSchema, BreadcrumbSchema } from "@/components/seo/Schema";

const faqs = [
  { q: "What is an Open Air Photo Booth?", a: "Unlike traditional enclosed booths with curtains, an Open Air Photo Booth consists of a freestanding camera tower and a separate backdrop. This allows more people to fit into a single photo and provides a highly engaging, social experience for other guests watching." },
  { q: "Do you provide props and backdrops?", a: "Yes, every Open Air package includes a premium shimmery backdrop and a wide selection of fun, high-quality party props tailored to your event type (wedding, birthday, etc.)." },
  { q: "Are prints included?", a: "Yes, our packages include instant, high-quality 2x6 or 4x6 prints for your guests to take home as keepsakes." },
];

const breadcrumbs = [
  { name: "Home", item: "https://peekaboothpk.com" },
  { name: "Photo Booth Rentals", item: "https://peekaboothpk.com/events" },
  { name: "Open Air Photo Booth", item: "https://peekaboothpk.com/open-air-photo-booth-rental" }
];

const pricingPlans = [
  {
    hours: "2 Hour",
    price: "Rs. 35,000",
    features: [
      "Unlimited Pictures",
      "Instant 2x6 Prints",
      "Personalized Pictures",
      "Party Themed Props",
      "Standard Lighting Kit",
      "Standard Backdrop",
      "Friendly Attendant",
    ],
  },
  {
    hours: "3 Hour",
    price: "Rs. 45,000",
    popular: true,
    features: [
      "Unlimited Pictures",
      "Instant 2x6 Prints",
      "Personalized Pictures",
      "Party Themed Props",
      "Standard Lighting Kit",
      "Standard Backdrop",
      "Friendly Attendant",
    ],
  },
  {
    hours: "4 Hour",
    price: "Rs. 55,000",
    features: [
      "Unlimited Pictures",
      "Instant 2x6 Prints",
      "Personalized Pictures",
      "Party Themed Props",
      "Standard Lighting Kit",
      "Standard Backdrop",
      "Friendly Attendant",
    ],
  },
];

const highlights = [
  "/booth-setup-12.jpg",
  "/booth-setup-13.jpg",
  "/booth-setup-14.jpg",
  "/booth-setup-15.jpg",
];

export default function OpenAirPage() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <>
      <BreadcrumbSchema items={breadcrumbs} />
      <FAQSchema faqs={faqs} />
      <main className="min-h-screen bg-black text-white">

      {/* ━━ HERO SECTION ━━ */}
      <section ref={ref} className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <Image
            src="/premium-photobooth.png"
            alt="Open Air Photo Booth Rental With Prints"
            fill
            priority
            className="object-cover opacity-40"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-background" />
        </div>

        <motion.div 
          style={{ y, opacity }}
          className="container mx-auto px-6 relative z-10 text-center"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-brand-neon text-xs font-bold tracking-[0.4em] uppercase mb-6"
          >
            Classic Social Fun
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-[1.1]"
          >
            Open Air Photo Booth <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-brand-glow to-brand-neon">Rental in Pakistan</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-base md:text-xl text-foreground/80 mb-10 max-w-3xl mx-auto font-light leading-relaxed"
          >
            Looking for a spacious, fun, and stylish photo booth for your next event? Our Open Air Photo Booth Rental is Pakistan&apos;s most popular choice for weddings, corporate events, and family gatherings.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <Link href="/get-a-quote" className="w-full sm:w-auto">
              <button className="w-full bg-brand-neon text-white font-bold text-base px-8 py-3 md:px-10 md:py-4 rounded-full hover:bg-brand-glow transition-all shadow-[0_0_30px_rgba(247,54,168,0.4)] group flex items-center justify-center">
                Book Your Open Air Booth
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <a href="tel:+923260760786" className="w-full sm:w-auto">
              <button className="w-full bg-transparent border border-white/20 text-white font-bold text-base px-8 py-3 md:px-10 md:py-4 rounded-full hover:bg-white/10 transition-all flex items-center justify-center">
                <Phone className="w-5 h-5 mr-2" /> +92 326 0760786
              </button>
            </a>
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

      {/* ━━ ABOUT / CLASSIC FUN ━━ */}
      <section className="py-12 md:py-16 bg-black">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            {/* Image side */}
            <div className="relative">
              <div className="relative aspect-[4/3.8] rounded-[2.5rem] overflow-hidden">
                <Image
                  src="/booth-setup-17.jpg"
                  alt="Open Air Photo Booth"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              </div>
              {/* Floating stat card */}
              <div className="absolute -bottom-6 -right-4 md:-right-8 bg-brand-neon px-6 py-4 rounded-2xl shadow-[0_0_30px_rgba(247,54,168,0.5)]">
                <p className="text-white text-3xl font-extrabold leading-none">500+</p>
                <p className="text-white/80 text-xs tracking-widest uppercase mt-1">Events Covered</p>
              </div>
            </div>
            {/* Text side */}
            <div>
              <p className="text-brand-neon text-xs font-bold tracking-[0.3em] uppercase mb-3">About The Booth</p>
              <h2 className="text-2xl md:text-3xl font-extrabold mb-5 tracking-tight leading-tight">
                What is an Open Air Photo Booth?
              </h2>
              <p className="text-white/60 text-sm leading-relaxed mb-8">
                An Open Air Photo Booth is a freestanding photo station — without an enclosed cabinet — that uses a professional-grade camera, studio lighting, and a custom backdrop to capture stunning photos of your guests. Unlike traditional enclosed booths, the open air design is spacious enough for large groups and feels more like a professional photoshoot. Our open air photo booth rental in Pakistan comes fully equipped with everything your event needs: custom backdrops, fun props, branded print templates, and a professional attendant.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {["Instant Photo Prints", "Customizable Backdrops", "Fun Party Props", "Friendly Attendant", "Unlimited Sessions", "Digital Gallery"].map((f) => (
                  <div key={f} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-brand-neon/20 border border-brand-neon/50 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-brand-neon" />
                    </div>
                    <span className="text-white/80 text-sm font-medium">{f}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ━━ PRICING ━━ */}
      <section id="pricing" className="py-12 md:py-16 bg-[#050505] border-y border-white/5">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-12">
            <p className="text-brand-neon text-xs font-bold tracking-[0.3em] uppercase mb-3">All Inclusive Packages</p>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-3">Open Air Photo Booth Rental Pricing</h2>
            <p className="text-white/50 text-sm max-w-2xl mx-auto leading-relaxed">
              Peek-A-Booth's open air photo booths come packed with features like instant printing, customizable templates, professional lighting, and fun props. Choose the package that fits your event.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pricingPlans.map((plan) => (
              <div
                key={plan.hours}
                className={`relative rounded-[2rem] p-6 md:p-7 border transition-all group ${
                  plan.popular
                    ? "bg-brand-neon/10 border-brand-neon shadow-[0_0_40px_rgba(247,54,168,0.2)]"
                    : "bg-[#0a0a0a] border-white/10 hover:border-white/20"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-brand-neon text-white text-[10px] font-extrabold tracking-widest uppercase px-4 py-1.5 rounded-full shadow-[0_0_20px_rgba(247,54,168,0.5)]">
                    Most Popular
                  </div>
                )}
                <p className="text-white/50 text-sm font-semibold tracking-widest uppercase mb-2">{plan.hours} Rental</p>
                <div className="flex items-end gap-1 mb-8">
                  <span className={`text-5xl font-extrabold ${plan.popular ? "text-brand-neon" : "text-white"}`}>{plan.price}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${plan.popular ? "bg-brand-neon/30 border border-brand-neon" : "bg-white/10 border border-white/20"}`}>
                        <Check className={`w-3 h-3 ${plan.popular ? "text-brand-neon" : "text-white/60"}`} />
                      </div>
                      <span className="text-white/70 text-sm">{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/get-a-quote"
                  className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-full font-bold text-sm transition-all ${
                    plan.popular
                      ? "bg-brand-neon hover:bg-brand-glow text-white shadow-[0_0_20px_rgba(247,54,168,0.4)]"
                      : "bg-white/10 hover:bg-white/20 border border-white/20 text-white"
                  }`}
                >
                  Book Now <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ΓöÇΓöÇ NEED MORE HOURS BANNER ΓöÇΓöÇ */}
      <section className="py-10 md:py-12 bg-black">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="relative bg-[#0a0a0a] border border-white/10 rounded-[2rem] px-8 md:px-14 py-10 md:py-14 overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="absolute inset-0 bg-gradient-to-r from-brand-neon/5 via-transparent to-transparent pointer-events-none" />
            <div className="absolute left-0 top-0 h-full w-1 bg-brand-neon rounded-l-[2rem]" />
            <div className="relative z-10 text-center md:text-left">
              <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-2 tracking-tight">Need More Hours?</h3>
              <p className="text-white/60 text-sm md:text-base max-w-lg leading-relaxed">
                Peek-A-Booth can add more hours and more fun for you! Contact us today to customize your package.
              </p>
            </div>
            <a
              href="tel:+923260760786"
              className="relative z-10 shrink-0 flex items-center gap-3 bg-brand-neon hover:bg-brand-glow text-white px-8 py-4 rounded-full font-bold text-sm transition-all shadow-[0_0_30px_rgba(247,54,168,0.4)] whitespace-nowrap"
            >
              <Phone className="w-4 h-4" /> +92 326 0760786
            </a>
          </div>
        </div>
      </section>

      {/* ━━ RESERVE YOUR DATE ━━ */}
      <section id="reserve" className="py-12 md:py-16 bg-[#050505] border-t border-white/5">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-brand-neon text-xs font-bold tracking-[0.3em] uppercase mb-3">Book Your Event</p>
              <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-4 leading-tight">Reserve Your Date</h2>
              <p className="text-white/60 text-sm leading-relaxed mb-8">
                Choose Peek-A-Booth for open air photo booth rentals, exceptional service, and nationwide coverage in Karachi, Lahore, Islamabad, and Multan. With customizable backdrops, unlimited prints, and fun props, our booths create unforgettable memories for any event!
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/get-a-quote"
                  className="inline-flex items-center justify-center gap-2 bg-brand-neon hover:bg-brand-glow text-white px-8 py-4 rounded-full font-bold text-sm transition-all shadow-[0_0_30px_rgba(247,54,168,0.4)] group"
                >
                  Check Availability <Calendar className="w-4 h-4 group-hover:scale-110 transition-transform" />
                </Link>
                <a
                  href="tel:+923260760786"
                  className="inline-flex items-center justify-center gap-2 border border-white/20 hover:border-brand-neon/50 text-white px-8 py-4 rounded-full font-bold text-sm transition-all hover:bg-brand-neon/10"
                >
                  <Phone className="w-4 h-4" /> Call to Reserve
                </a>
              </div>
            </div>
            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { val: "Karachi", label: "Available for all events", img: "/karachi_cityscape_photo_booth_1777593495920.png", href: "/photo-booth-rental-karachi" },
                { val: "Lahore", label: "Pakistan's party capital", img: "/lahore_cityscape_photo_booth_1777593523477.png", href: "/lahore-photo-booth-rental" },
                { val: "Islamabad", label: "Corporate & private events", img: "/islamabad_cityscape_photo_booth_1777593552039.png", href: "/islamabad-photo-booth-rental" },
                { val: "Multan", label: "Now available!", img: "/multan_cityscape_photo_booth_1777593576583.png", href: "/photo-booth-rental-multan" },
              ].map((stat) => (
                <Link key={stat.label} href={stat.href} className="relative h-32 rounded-2xl overflow-hidden border border-white/10 hover:border-brand-neon/30 transition-all group flex flex-col items-center justify-center text-center p-4">
                  <Image src={stat.img} alt={stat.val} fill className="object-cover opacity-20 group-hover:opacity-40 transition-opacity" />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                  <p className="relative z-10 text-lg font-extrabold text-white group-hover:text-brand-neon transition-colors mb-0.5">{stat.val}</p>
                  <p className="relative z-10 text-white/50 text-[9px] tracking-wide uppercase font-bold">{stat.label}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ━━ HIGHLIGHTS GALLERY ━━ */}
      <section className="py-12 md:py-16 bg-black border-t border-white/5">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-10">
            <p className="text-brand-neon text-xs font-bold tracking-[0.3em] uppercase mb-3">Event Clips</p>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-3">Photo Booth Rental With Prints Highlights</h2>
            <p className="text-white/50 text-sm max-w-2xl mx-auto leading-relaxed">
              Take a look at past event clips to see how our open air photo booth brings guests together with fun props, instant prints, and picture-perfect memories everyone loves.
            </p>
          </div>

          {/* Asymmetric image grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-12">
            {highlights.map((src, i) => (
              <div
                key={i}
                className={`relative rounded-2xl overflow-hidden group cursor-pointer ${i === 0 ? "md:col-span-2 md:row-span-2 aspect-square" : "aspect-square"}`}
              >
                <Image
                  src={src}
                  alt={`Event highlight ${i + 1}`}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
                <div className="absolute inset-0 border border-white/0 group-hover:border-brand-neon/40 rounded-2xl transition-colors duration-300" />
              </div>
            ))}
          </div>

          <div className="flex justify-center">
            <Link
              href="/get-a-quote"
              className="inline-flex items-center gap-2 bg-white text-black hover:bg-brand-neon hover:text-white px-10 py-4 rounded-full font-extrabold text-sm transition-all shadow-[0_0_20px_rgba(255,255,255,0.15)] hover:shadow-[0_0_30px_rgba(247,54,168,0.4)] group"
            >
              Get Started <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* ━━ FAQ ━━ */}
      <section className="py-12 md:py-16 bg-[#050505] border-t border-white/5">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-10">
            <p className="text-brand-neon text-xs font-bold tracking-[0.3em] uppercase mb-3">Support</p>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-3">Frequently Asked Questions</h2>
            <p className="text-white/50 text-sm max-w-xl mx-auto leading-relaxed">
              Find quick answers to the most common questions about our open air photo booth rentals.
            </p>
          </div>
          <OpenAirPageClient />
        </div>
      </section>

      {/* ΓöÇΓöÇ CONTACT ΓöÇΓöÇ */}
      <Contact />
    </main>
    </>
  );
}
