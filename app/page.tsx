import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Hero from "@/components/sections/Hero";

export const metadata: Metadata = {
  title: "Pakistan's #1 Photo Booth Rental | Peek-A-Booth PK",
  description: "Pakistan's top photo booth rentals for weddings, birthday & events across all major cities. Premium 360 & digital booths. Instant prints & sharing.",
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

const LiveCameraPreview = dynamic(() => import("@/components/ui/LiveCameraPreview"));

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <BrandLogos />
      <WhyChooseUs />
      <Services />
      <LiveCameraPreview />
      <AvailabilityChecker />
      <Events />
      <Gallery />
      <Testimonials />
      <Contact />
    </>
  );
}
