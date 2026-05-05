"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import TextReveal from "@/components/ui/TextReveal";
import Magnetic from "@/components/ui/Magnetic";

export default function Hero() {
  const ref = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "70%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={ref} className="relative h-[90vh] md:h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        {/* Background Image */}
        <motion.div style={{ y, scale }} className="absolute inset-0 z-0">
          <Image 
            src="/photo-booth-rental-herro.png" 
            alt="Wedding Photo Booth"
            fill
            priority
            fetchPriority="high"
            quality={80}
            sizes="(max-width: 768px) 100vw, 100vw"
            className="object-cover opacity-40 grayscale-[0.2]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black"></div>
        </motion.div>
        
        {/* Anti-gravity floating elements */}
        <div className="hidden md:block">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-brand-neon/10 backdrop-blur-sm border border-white/5"
              style={{
                width: Math.random() * 80 + 40,
                height: Math.random() * 80 + 40,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -50, 0],
                x: [0, Math.random() * 40 - 20, 0],
                rotate: [0, 180, 360],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: Math.random() * 15 + 15,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          ))}
        </div>
      </div>

      <motion.div 
        style={!isMobile ? { opacity } : {}}
        className="container mx-auto px-6 relative z-10 text-center"
      >
        <div className="flex flex-col items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="px-6 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8 inline-flex items-center gap-2"
            >
               <span className="w-2 h-2 rounded-full bg-brand-neon animate-pulse"></span>
               <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/80">Available in Karachi • Lahore • Islamabad</span>
            </motion.div>

            <h1 className="text-5xl md:text-8xl lg:text-[10rem] font-black tracking-tighter mb-8 leading-[0.85] uppercase text-white cursor-none" data-cursor="PEEK">
              <TextReveal text="Elevate Your" className="justify-center" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-neon via-brand-glow to-brand-neon animate-shimmer bg-[length:200%_auto]">Events</span>
            </h1>
            
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="text-lg md:text-2xl text-white/60 mb-12 max-w-2xl mx-auto font-light leading-relaxed tracking-wide"
            >
              Turn Your Event Into an Unforgettable Experience — From Shaadi Nights to Corporate Galas, We Deliver Perfection.
            </motion.p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-8 items-center">
              <Magnetic>
                <Link href="/get-a-quote">
                  <button className="relative px-12 py-6 bg-white text-black hover:bg-brand-neon hover:text-white rounded-full font-black text-sm tracking-[0.2em] uppercase transition-all duration-500 shadow-[0_20px_60px_rgba(0,0,0,0.4)] hover:shadow-[0_20px_60px_rgba(247,54,168,0.3)] group cursor-none" data-cursor="BOOK">
                    Start Your Experience
                    <ArrowRight className="inline-block w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
                  </button>
                </Link>
              </Magnetic>

              <Magnetic>
                <Link href="/pricing" className="text-white/40 hover:text-white transition-all font-bold tracking-widest uppercase text-xs cursor-none" data-cursor="VIEW">
                   Explore Packages
                </Link>
              </Magnetic>
            </div>
        </div>
      </motion.div>
    </section>
  );
}
