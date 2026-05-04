"use client";

import { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";
import Image from "next/image";
import { ArrowRight, Heart, PartyPopper, Briefcase, Users, Star } from "lucide-react";

const allEvents = [
  { 
    id: "wedding",
    title: "Weddings & Shaadi", 
    desc: "From Mehndi to Walima, our photo booths are the most popular addition to Pakistani weddings.", 
    image: "/wedding-photo-booth-rental-usa.png",
    icon: <Heart className="w-5 h-5" />,
    color: "rgba(247,54,168,1)", // Brand Neon
    gridClass: "lg:col-span-6 lg:row-span-1",
    exploreLink: "/wedding-photo-booth-rental"
  },
  { 
    id: "birthday",
    title: "Birthday Parties", 
    desc: "Add a splash of fun to any birthday. From kids' parties to glamorous adult celebrations.", 
    image: "/booth-setup-12.jpg",
    icon: <PartyPopper className="w-5 h-5" />,
    color: "rgba(255,184,0,1)", // Amber
    gridClass: "lg:col-span-6 lg:row-span-1",
    exploreLink: "/birthday-photo-booth-rental"
  },
  { 
    id: "corporate",
    title: "Corporate & Brand", 
    desc: "Elevate your product launch or office party with branded experiences.", 
    image: "/corporate-gala.png",
    icon: <Briefcase className="w-5 h-5" />,
    color: "rgba(0,184,255,1)", // Cyan
    gridClass: "lg:col-span-6 lg:row-span-1",
    exploreLink: "/corporate-event-photo-booth-rental"
  },
  { 
    id: "parties",
    title: "Parties & Gatherings", 
    desc: "Eid, farewell parties, and university events — instant entertainment for all gatherings.", 
    image: "/private-party.png",
    icon: <Users className="w-5 h-5" />,
    color: "rgba(0,255,133,1)", // Spring Green
    gridClass: "lg:col-span-6 lg:row-span-1",
    exploreLink: "/party-photo-booth-rental"
  },
];

const TiltCard = ({ event }: { event: typeof allEvents[0] }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative group ${event.gridClass} h-[300px] lg:h-auto min-h-[300px] rounded-[2.5rem] overflow-hidden border border-white/5 transition-all duration-500 hover:border-white/20`}
    >
      {/* Background Image */}
      <Image 
        src={event.image}
        alt={event.title}
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
      />
      
      {/* Gradient & Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" 
           style={{ background: `radial-gradient(circle at center, ${event.color}15 0%, transparent 70%)` }} />

      {/* Content Container */}
      <div className="absolute inset-0 p-8 flex flex-col justify-end translate-z-20" style={{ transform: "translateZ(50px)" }}>
        <div className="bg-black/20 backdrop-blur-md border border-white/10 rounded-3xl p-6 transform transition-transform duration-500 group-hover:-translate-y-2">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-lg" 
                 style={{ backgroundColor: event.color }}>
              {event.icon}
            </div>
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <Star className="w-4 h-4 text-white fill-white" />
              <span className="text-[10px] font-black tracking-widest uppercase">Premium Choice</span>
            </div>
          </div>
          
          <h3 className="text-2xl font-black text-white mb-2 tracking-tight">{event.title}</h3>
          <p className="text-white/60 text-xs md:text-sm leading-relaxed mb-6 font-light line-clamp-2">{event.desc}</p>
          
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Link href={event.exploreLink}>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-5 py-2 rounded-full bg-white text-black text-[10px] font-black tracking-widest uppercase transition-colors hover:bg-white/90"
                >
                  Explore Now
                </motion.button>
              </Link>
              <Link href="/get-a-quote">
                <motion.div 
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-2 text-[10px] font-black tracking-[0.2em] uppercase text-white"
                >
                  Book Now <ArrowRight className="w-4 h-4" />
                </motion.div>
              </Link>
            </div>
            <div className="h-1 w-12 rounded-full bg-white/20 overflow-hidden hidden sm:block">
              <motion.div 
                className="h-full" 
                style={{ backgroundColor: event.color }}
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                transition={{ duration: 1, delay: 0.5 }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Floating Border Light */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />
        <div className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-white/50 to-transparent" />
        <div className="absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-white/50 to-transparent" />
      </div>
    </motion.div>
  );
};

export default function Events() {
  return (
    <section className="py-12 md:py-20 relative bg-[#050505] overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-brand-neon/5 blur-[120px] rounded-full -translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-brand-glow/5 blur-[120px] rounded-full translate-x-1/2 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 text-brand-neon font-black tracking-[0.4em] uppercase text-xs mb-4"
          >
            <div className="w-8 h-px bg-brand-neon" />
            Event Categories
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black tracking-tight mb-6"
          >
            The Perfect Booth for<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-brand-glow to-brand-neon">Every Pakistani Event</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/50 text-base md:text-lg max-w-2xl font-light leading-relaxed"
          >
            Whether it&apos;s a grand wedding or an intimate birthday, we bring premium photo experiences that your guests will talk about for years.
          </motion.p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 auto-rows-fr">
          {allEvents.map((event, idx) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className={event.gridClass}
            >
              <TiltCard event={event} />
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 flex justify-center"
        >
          <Link href="/get-a-quote">
            <motion.button
              whileHover={{ scale: 1.05, borderColor: "rgba(247,54,168,0.5)" }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-white/60 hover:text-brand-neon transition-all duration-300 font-bold tracking-widest uppercase text-[9px] group"
            >
              Don&apos;t see your event? Get a custom quote 
              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

