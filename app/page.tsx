import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Hero from "@/components/sections/Hero";

export const metadata: Metadata = {
  title: "Peek-A-Booth PK | #1 Photo Booth Rental in Karachi & Lahore",
  description: "Pakistan's most trusted photo booth rental company. We offer premium 360 Video, Vogue Magazine, and Open Air photo booths for weddings, birthdays & corporate events in Karachi, Lahore, Islamabad & Multan. Book now!",
  alternates: {
    canonical: "https://peekaboothpk.com",
  }
};

// Dynamic imports for below-the-fold components
const Stats = dynamic(() => import("@/components/sections/Stats"));
const BrandLogos = dynamic(() => import("@/components/sections/BrandLogos"));
const WhyChooseUs = dynamic(() => import("@/components/sections/WhyChooseUs"));
const Services = dynamic(() => import("@/components/sections/Services"));
const AvailabilityChecker = dynamic(() => import("@/components/sections/AvailabilityChecker"));
const Events = dynamic(() => import("@/components/sections/Events"));
const Gallery = dynamic(() => import("@/components/sections/Gallery"));
const Testimonials = dynamic(() => import("@/components/sections/Testimonials"));
const Contact = dynamic(() => import("@/components/sections/Contact"));

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <BrandLogos />
      <WhyChooseUs />
      <Services />
      <AvailabilityChecker />
      <Events />
      <Gallery />
      <Testimonials />
      <Contact />
    </>
  );
}
