"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import Image from "next/image";
import Link from "next/link";
import Magnetic from "@/components/ui/Magnetic";

const services = [
  {
    title: "Open Air Photo Booth",
    description: "A spacious, elegant setup perfect for large groups. Ideal for wedding receptions, corporate dinners, and Eid gatherings.",
    image: "/booth-setup-13.jpg",
    features: ["DSLR Camera & Studio Lighting", "Custom Backdrop & Props", "Unlimited Instant Prints", "WhatsApp Sharing"],
    href: "/open-air-photo-booth-rental"
  },
  {
    title: "360 Photo Booth",
    description: "Experience Pakistan's most exciting trend! Captures slow-motion video from every angle — perfect for weddings and brand launches.",
    image: "/photo-booth-rental-360-cover.png",
    features: ["Slow-Mo Video Capture", "Branded Video Overlays", "Instant WhatsApp Sharing", "On-site Director"],
    href: "/360-photo-booth-rental"
  },
  {
    title: "Vogue Magazine Photo Booth",
    description: "Make your guests feel like they're on a magazine cover. Life-sized, custom magazine covers — a show-stopping addition to any event.",
    image: "/magazine-booth.png",
    features: ["Life-sized Custom Box", "Personalized Headings", "Red Carpet Experience", "High-Resolution Prints"],
    href: "/vogue-magazine-photo-booth-rental"
  },
  {
    title: "Digital Photo Booth",
    description: "Sleek, modern, and incredibly fun. GIFs, boomerangs, and instant digital sharing — perfect for birthdays and corporate activations.",
    image: "/booth-setup-15.jpg",
    features: ["GIFs & Boomerangs", "Instant Digital Filters", "SMS & Email Delivery", "Modern Portable Setup"],
    href: "/digital-photo-booth-rental"
  },
];

import { useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Magnetic from "@/components/ui/Magnetic";

export default function Services() {
  return (
    <section id="services" className="py-12 md:py-32 relative overflow-hidden bg-black">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-neon/5 to-transparent pointer-events-none"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <SectionHeader 
          title="Choose the Perfect Booth for Your Event" 
          subtitle="Every event is unique — and so is every Peek-A-Booth experience. Explore our premium options curated for Pakistan."
        />

        <div className="flex flex-col gap-12 lg:gap-40">
          {services.map((service, index) => {
            const itemRef = useRef(null);
            const { scrollYProgress } = useScroll({
              target: itemRef,
              offset: ["start end", "end start"]
            });

            const rotate = useTransform(scrollYProgress, [0, 1], [15, -15]);
            const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 1, 0.85]);

            return (
              <motion.div 
                key={index}
                ref={itemRef}
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 lg:gap-24`}
              >
                {/* Image Side with 3D scroll */}
                <div className="w-full lg:w-1/2 relative group" style={{ perspective: "1000px" }}>
                  <motion.div 
                    style={{ rotateY: rotate, scale }}
                    className="relative rounded-[3rem] overflow-hidden aspect-[4/3] border border-white/10 bg-[#0a0a0a] shadow-[0_40px_100px_rgba(0,0,0,0.5)] group-hover:shadow-brand-neon/20 transition-all duration-1000 cursor-none"
                    data-cursor="VIEW"
                  >
                    <Image 
                      src={service.image} 
                      alt={service.title} 
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-1000 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60"></div>
                  </motion.div>
                </div>

                {/* Text Side */}
                <div className="w-full lg:w-1/2 space-y-8">
                  <div className="space-y-4 text-center lg:text-left">
                    <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-brand-neon/10 border border-brand-neon/20 text-brand-neon text-[10px] font-black tracking-[0.4em] uppercase">
                      Experience Series • 0{index + 1}
                    </div>
                    <h3 className="text-4xl md:text-7xl font-black text-white leading-[0.9] uppercase tracking-tighter italic">
                      {service.title.split(' ').map((word, i) => (
                        <span key={i} className={i % 2 === 1 ? "text-transparent stroke-text" : ""}>{word} </span>
                      ))}
                    </h3>
                    <p className="text-xl text-white/40 font-light leading-relaxed max-w-xl">
                      {service.description}
                    </p>
                  </div>
                  
                  <ul className="grid grid-cols-2 gap-y-4 gap-x-8">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-white/50 text-[11px] font-black uppercase tracking-widest">
                        <div className="w-1 h-1 rounded-full bg-brand-neon mr-3 shadow-[0_0_10px_rgba(247,54,168,1)]"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <div className="pt-4 flex justify-center lg:justify-start">
                    <Magnetic>
                      <Link href={service.href}>
                        <button className="px-12 py-6 bg-white text-black hover:bg-brand-neon hover:text-white rounded-full font-black text-xs tracking-widest uppercase transition-all shadow-[0_20px_40px_rgba(0,0,0,0.3)] hover:shadow-[0_20px_40px_rgba(247,54,168,0.3)] group cursor-none" data-cursor="GO">
                          Explore Experience
                        </button>
                      </Link>
                    </Magnetic>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
