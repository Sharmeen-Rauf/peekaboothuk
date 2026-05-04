"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import Image from "next/image";

const initialTestimonials = [
  {
    id: 1,
    name: "Fatima R., Karachi",
    avatar: "https://i.pravatar.cc/150?u=fatima",
    text: "We had Peek-A-Booth's 360 booth at our baraat night and it was the highlight of the evening. Every guest was lining up for their turn. Absolutely professional team!",
  },
  {
    id: 2,
    name: "Ahmed Z., Marketing Manager, Lahore",
    avatar: "https://i.pravatar.cc/150?u=ahmed",
    text: "We used Peek-A-Booth PK for our annual brand launch and the branded photo booth was incredible. Guests were sharing photos all night. Highly recommend!",
  },
  {
    id: 3,
    name: "Sara M., Islamabad",
    avatar: "https://i.pravatar.cc/150?u=sara",
    text: "The Vogue Magazine booth at my daughter's birthday was a dream. Every child wanted to be on the cover! The team was so patient and professional.",
  },
];

export interface TestimonialItem {
  id: number;
  name: string;
  avatar: string;
  text: string;
}

export default function Testimonials({ testimonialsData = initialTestimonials }: { testimonialsData?: TestimonialItem[] }) {
  const [items, setItems] = useState(testimonialsData);

  const next = () => {
    setItems((prev) => {
      const newItems = [...prev];
      const first = newItems.shift();
      if (first) newItems.push(first);
      return newItems;
    });
  };

  const prev = () => {
    setItems((prev) => {
      const newItems = [...prev];
      const last = newItems.pop();
      if (last) newItems.unshift(last);
      return newItems;
    });
  };

  return (
    <section id="testimonials" className="py-12 md:py-16 relative bg-background overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col items-center justify-center text-center mb-16">
          <span className="text-brand-neon font-bold tracking-wide mb-4 text-sm md:text-base">What Our Clients Are Saying</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 tracking-tight">
            Rated 5 Stars by <br /><span className="text-foreground/50">hundreds of happy clients across Pakistan.</span>
          </h2>
        </div>

        {/* Carousel Section */}
        <div className="relative flex items-center justify-center w-full max-w-6xl mx-auto h-[450px] mb-12">
          
          {/* Left Arrow */}
          <button 
            onClick={prev} 
            className="absolute left-0 md:left-4 z-30 w-12 h-12 rounded-full border border-brand-neon flex items-center justify-center text-brand-neon hover:bg-brand-neon/10 transition-colors hidden md:flex"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          {/* Right Arrow */}
          <button 
            onClick={next} 
            className="absolute right-0 md:right-4 z-30 w-12 h-12 rounded-full border border-brand-neon flex items-center justify-center text-brand-neon hover:bg-brand-neon/10 transition-colors hidden md:flex"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
 
          {/* Cards */}
          <div className="relative w-full h-full flex items-center justify-center">
            <AnimatePresence>
              {items.map((item, index) => {
                const isCenter = index === 1;
                const isLeft = index === 0;
                const isRight = index === 2;
 
                let xOffset = 0;
                if (isLeft) xOffset = -300;
                if (isRight) xOffset = 300;
 
                return (
                  <motion.div
                    key={item.id}
                    layout
                    initial={false}
                    animate={{
                      x: xOffset,
                      scale: isCenter ? 1 : 0.85,
                      opacity: isCenter ? 1 : 0.4,
                      zIndex: isCenter ? 20 : 10,
                    }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className={`absolute w-full max-w-[340px] md:max-w-[400px] p-8 md:p-10 rounded-2xl flex flex-col items-center text-center ${
                      isCenter 
                        ? "bg-card border border-border backdrop-blur-xl shadow-2xl" 
                        : "bg-surface border border-border"
                    }`}
                  >
                    <Image src={item.avatar} alt={item.name} width={64} height={64} className="rounded-full mb-4 object-cover border border-border" />
                    <h4 className="text-foreground font-bold mb-4">{item.name}</h4>
                    <p className="text-sm text-foreground/70 mb-8 leading-relaxed h-[100px] overflow-hidden">
                      {item.text}
                    </p>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="flex justify-center">
          <button className="inline-flex items-center gap-2 bg-card hover:bg-surface border border-border px-6 py-3 rounded-full text-foreground text-sm font-medium transition-colors group">
            See more testimonials <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
}
