"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Plus, Minus, HelpCircle, CalendarCheck, Settings, Image as ImageIcon, CreditCard } from "lucide-react";
import Contact from "@/components/sections/Contact";

const faqs = [
  {
    category: "General Questions",
    icon: <HelpCircle className="w-5 h-5" />,
    items: [
      { q: "What is Peek-A-Booth UK?", a: "Peek-A-Booth UK is the UK's leading photo booth rental company, offering premium photo booth experiences for weddings, birthday parties, corporate events, and private gatherings. We operate across London, Birmingham, Manchester, and Leeds." },
      { q: "What types of photo booths do you offer?", a: "We offer four main types of photo booths: Open Air Photo Booth, 360 Photo Booth, Vogue Magazine Photo Booth, and Digital Photo Booth. Each is designed for different event styles and guest experiences." },
      { q: "What cities do you serve?", a: "We currently serve London, Birmingham, Manchester, and Leeds. We also travel for events in other cities — contact us for availability and travel charges." },
      { q: "Are your photo booths suitable for outdoor events?", a: "Yes! Our photo booths can be set up at indoor and outdoor venues. For outdoor events, we'll assess the weather conditions and venue setup to ensure the best possible experience." }
    ]
  },
  {
    category: "Booking & Availability",
    icon: <CalendarCheck className="w-5 h-5" />,
    items: [
      { q: "How do I book a photo booth?", a: "Simply fill out our Get a Quote form on the website, or contact us via WhatsApp or email. Our team will respond within 24 hours with a custom quote and booking details." },
      { q: "How far in advance should I book?", a: "We recommend booking at least 4–8 weeks in advance, and 8–12 weeks for weddings during peak summer season. Popular dates fill up quickly — book early to avoid disappointment!" },
      { q: "Do I need to pay a deposit?", a: "Yes. A deposit is required to confirm your booking. The remaining balance is due on or before the event date. Full details are provided with your booking confirmation." },
      { q: "Can I change my booking date after confirming?", a: "Date changes are subject to availability and our booking terms. Contact us as early as possible if you need to reschedule and we'll do our best to accommodate you." }
    ]
  },
  {
    category: "Setup, Operation & Logistics",
    icon: <Settings className="w-5 h-5" />,
    items: [
      { q: "How long does setup take?", a: "Our team typically arrives 60–90 minutes before your event to set up the booth. All setup and teardown is handled entirely by our team — you don't need to do anything!" },
      { q: "Does the photo booth come with an attendant?", a: "Yes! Every rental includes a dedicated professional attendant who manages the booth, assists guests, and ensures non-stop fun throughout the event." },
      { q: "What happens if there is a technical issue during the event?", a: "Our team is trained to handle any technical issues quickly. We bring backup equipment to every event to ensure minimal disruption. Your event experience is our top priority." },
      { q: "How much space does the photo booth require?", a: "Space requirements vary by booth type. The Open Air booth typically requires approximately 3m x 3m. The 360 booth requires a slightly larger circular area. Our team will confirm exact space requirements during the booking process." }
    ]
  },
  {
    category: "Photos, Prints & Digital Sharing",
    icon: <ImageIcon className="w-5 h-5" />,
    items: [
      { q: "Do guests get printed photos?", a: "Printed photos are included with our Open Air and Vogue Magazine Photo Booth rentals. Our Digital Photo Booth is digital-only, with instant sharing. The 360 booth delivers video clips digitally." },
      { q: "How quickly do guests receive their photos?", a: "Printed photos are ready within seconds of taking the shot. Digital photos and videos are shared via QR code, AirDrop, or email instantly — usually within seconds of being taken." },
      { q: "Can the prints and digital photos be customised with our event branding?", a: "Absolutely! Every booth includes custom branded print templates or digital overlays featuring your event name, date, theme, and any branding you require." },
      { q: "Will we receive a digital gallery after the event?", a: "Yes! We send a complete digital gallery of all photos and videos taken at your event after the night is over. The gallery is available for download for a set period after the event." }
    ]
  },
  {
    category: "Pricing & Payments",
    icon: <CreditCard className="w-5 h-5" />,
    items: [
      { q: "How much does a photo booth rental cost in the UK?", a: "Our pricing varies based on booth type, rental duration, city, and customisation. Visit our Pricing page for package overviews, or contact us for a custom quote starting from £250." },
      { q: "Are there any hidden charges?", a: "None. Our quotes are fully transparent and itemised. Any optional add-ons or travel charges are communicated before booking confirmation." },
      { q: "What payment methods do you accept?", a: "We accept bank transfers, credit/debit cards, and Stripe payments. Full payment details are provided with your booking confirmation." }
    ]
  }
];

export default function FaqsClient() {
  const [openFaq, setOpenFaq] = useState<string | null>(faqs[0].items[0].q);

  return (
    <div className="bg-[#050505] min-h-screen text-white selection:bg-brand-neon/30 pt-24 pb-16">
      
      {/* ━━━ HERO SECTION ━━━ */}
      <section className="relative overflow-hidden py-20 border-b border-white/5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-neon/5 blur-[150px] rounded-full pointer-events-none" />
        
        <div className="container mx-auto px-6 max-w-4xl relative z-10 text-center">
          <motion.h3 
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="text-brand-neon font-bold tracking-[0.4em] uppercase text-xs mb-4"
          >
            Got Questions?
          </motion.h3>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight"
          >
            Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-brand-glow to-brand-neon">Questions</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="text-white/70 text-lg md:text-xl font-light leading-relaxed mb-10 max-w-2xl mx-auto">
            Everything you need to know about renting a photo booth from Peek-A-Booth UK. If you don&apos;t find what you&apos;re looking for, we&apos;re always happy to help.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}>
            <Link 
              href="/contact-us" 
              className="inline-flex items-center gap-3 px-8 py-4 bg-white/10 hover:bg-white/20 text-white rounded-full font-bold text-sm tracking-widest uppercase transition-all shadow-lg border border-white/10"
            >
              Still Have Questions? Contact Us <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ━━━ FAQS SECTION ━━━ */}
      <section className="py-20 relative z-10">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="space-y-16">
            {faqs.map((section, sectionIdx) => (
              <motion.div 
                key={section.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-8"
              >
                <div className="flex items-center gap-4 border-b border-white/10 pb-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-neon/10 text-brand-neon flex items-center justify-center">
                    {section.icon}
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold tracking-tight">{section.category}</h2>
                </div>

                <div className="grid gap-4">
                  {section.items.map((faq, itemIdx) => {
                    const isOpen = openFaq === faq.q;
                    return (
                      <div key={itemIdx} className={`rounded-2xl border transition-all duration-300 overflow-hidden ${isOpen ? "border-brand-neon/40 bg-brand-neon/5" : "border-white/10 bg-[#0a0a0a] hover:border-white/20"}`}>
                        <button 
                          onClick={() => setOpenFaq(isOpen ? null : faq.q)} 
                          className="w-full flex items-center justify-between px-6 py-5 text-left group"
                        >
                          <span className={`font-semibold text-sm md:text-base transition-colors ${isOpen ? "text-brand-neon" : "text-white group-hover:text-brand-neon"}`}>{faq.q}</span>
                          <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center ml-4 transition-all ${isOpen ? "bg-brand-neon text-white" : "bg-white/10 text-white/60"}`}>
                            {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                          </div>
                        </button>
                        <AnimatePresence>
                          {isOpen && (
                            <motion.div 
                              initial={{ height: 0, opacity: 0 }} 
                              animate={{ height: "auto", opacity: 1 }} 
                              exit={{ height: 0, opacity: 0 }} 
                              transition={{ duration: 0.3 }} 
                              className="overflow-hidden"
                            >
                              <p className="px-6 pb-6 text-white/60 text-sm leading-relaxed border-t border-white/5 pt-4">
                                {faq.a}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-20 text-center flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/get-a-quote" 
              className="inline-flex w-full sm:w-auto items-center justify-center gap-3 px-8 py-5 bg-brand-neon text-white rounded-full font-bold text-sm tracking-widest uppercase hover:bg-brand-glow transition-all shadow-[0_10px_30px_rgba(247,54,168,0.3)] group"
            >
              Get a Free Quote <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              href="/contact-us" 
              className="inline-flex w-full sm:w-auto items-center justify-center gap-3 px-8 py-5 bg-white/10 hover:bg-white/20 text-white rounded-full font-bold text-sm tracking-widest uppercase transition-all shadow-lg border border-white/10"
            >
              Contact Us <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <Contact />
    </div>
  );
}
