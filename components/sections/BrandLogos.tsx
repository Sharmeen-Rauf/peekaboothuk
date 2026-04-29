"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const brandLogos = [
  "/cocacolaone.png",
  "/Foodpanda-Logo.wine_-768x512.webp",
  "/mg-motor-pakistan-logo.svg",
  "/redbullcom-logo_double-with-text.svg",
  "/Spotify_Primary_Logo_RGB_Green.png",
  "/kia-logo-png_seeklogo-614437.png",
  "/1648210285NewTapmadLogo-01@2x.png",
  "/png-clipart-kfc-logo-brand-fast-food-creative-gold-medal-food-text-thumbnail.png",
  "/two.png",
  "/three.png",
  "/four.png",
  "/five.png",
  "/six.png",
  "/seven.png",
  "/eight.png",
  "/nine.png",
  "/tenth.png",
  "/eleven.png",
  "/twelve.png",
  "/thirteen.png",
];

export default function BrandLogos() {
  return (
    <section className="py-10 border-y border-white/[0.03] bg-foreground/[0.03] overflow-hidden relative">
      <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-background to-transparent z-10 pointer-events-none"></div>
      <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-background to-transparent z-10 pointer-events-none"></div>
      
      <div className="container mx-auto px-6 mb-8 text-center">
        <p className="text-sm font-medium tracking-widest text-foreground/40 uppercase">Proud Photo Booth Partner For Top Brands</p>
      </div>

      <div className="flex whitespace-nowrap">
        <motion.div 
          className="flex items-center gap-16 md:gap-24 px-12"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 60, ease: "linear", repeat: Infinity }}
        >
          {/* Double array to ensure seamless looping */}
          {[...brandLogos, ...brandLogos].map((src, i) => (
            <div 
              key={i}
              className="relative w-36 md:w-48 h-20 flex-shrink-0 flex items-center justify-center opacity-60 hover:opacity-100 transition-opacity duration-500"
            >
              <Image 
                src={src} 
                alt={`Brand partner ${i}`}
                fill
                sizes="160px"
                className="object-contain"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
