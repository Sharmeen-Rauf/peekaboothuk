"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Instagram, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Magnetic from "@/components/ui/Magnetic";

const images = [
  { src: "/open-air-hero.jpg",                  alt: "Premium Open Air Photo Booth" },
  { src: "/Magazine Box/vogue-magazine-picture.jpg", alt: "Vogue Magazine Photo Booth" },
  { src: "/Open Air/IMG_0643.JPG",              alt: "Party Fun with Props" },
  { src: "/Magazine Box/vogue-models-picture.jpg", alt: "Magazine Style Shoot" },
  { src: "/Open Air/IMG_0435.JPG",              alt: "Elegant Event Setup" },
  { src: "/Magazine Box/vogue-magazine-models.jpg", alt: "Celebrity Experience" },
  { src: "/Open Air/IMG_0654.JPG",              alt: "Group Photoshoot" },
  { src: "/Magazine Box/vogue-magazine-photoshot.jpg", alt: "Fashion Cover Shoot" },
];

import Magnetic from "@/components/ui/Magnetic";

export default function Gallery() {
  return (
    <section id="gallery" className="py-12 md:py-16 relative overflow-hidden">
       {/* Decorative Background Glow */}
       <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-neon/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <SectionHeader
            title="Caught on Camera"
            subtitle="Browse a glimpse of unforgettable moments from our photo booth events nationwide."
            align="left"
            className="mb-0"
          />
          <Magnetic>
            <a
              href="https://instagram.com/peekaboothpk"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-card border border-border hover:border-brand-neon hover:bg-foreground/5 transition-all shrink-0 text-foreground group"
              data-cursor="FOLLOW"
            >
              <Instagram className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span>@peekaboothpk</span>
            </a>
          </Magnetic>
        </div>

        {/* Bento grid with stagger */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.8, 
                delay: i * 0.05,
                ease: [0.16, 1, 0.3, 1]
              }}
              className={`relative rounded-3xl overflow-hidden group cursor-none ${
                i === 0 ? "md:col-span-2 md:row-span-2 aspect-[16/9] md:aspect-auto" : "aspect-square"
              }`}
              data-cursor="VIEW"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-white text-[10px] font-black uppercase tracking-widest">{img.alt}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View Full Gallery CTA */}
        <div className="flex justify-center">
          <Magnetic>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-4 bg-white text-black hover:bg-brand-neon hover:text-white px-10 py-4 rounded-full font-black text-sm tracking-widest uppercase transition-all shadow-[0_20px_40px_rgba(0,0,0,0.3)] hover:shadow-[0_20px_40px_rgba(247,54,168,0.3)] group"
            >
              Explore Full Gallery 
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </Link>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
