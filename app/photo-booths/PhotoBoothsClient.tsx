"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";

const boothServices = [
  {
    title: "Open Air Photo Booth",
    description:
      "Our most popular option. Open Air Photo Booth gives a spacious, elegant setup that is perfect for group photos, large events, and corporate functions.",
    bullets: [
      "High-resolution DSLR camera with studio-grade lighting",
      "Custom backdrop and branded print templates",
      "Unlimited instant photo prints for guests",
      "Digital sharing via WhatsApp and email",
      "Suitable for indoor and outdoor events",
      "Ideal for weddings, corporate events, and Eid celebrations",
    ],
    cta: "Explore Open Air Booth",
    href: "/open-air-photo-booth-rental",
  },
  {
    title: "360 Photo Booth",
    description:
      "Pakistan's most exciting photobooth experience. A rotating arm captures slow-motion video from every angle for highly shareable social content.",
    bullets: [
      "360-degree slow-motion video capture",
      "Custom overlays, music, and branded templates",
      "Instant sharing via WhatsApp and AirDrop",
      "Dedicated on-site director for smooth operation",
      "Platform available for all guests - kids and adults",
      "Ideal for mehndi nights, brand activations, and galas",
    ],
    cta: "Explore 360 Booth",
    href: "/360-photo-booth-rental",
  },
  {
    title: "Vogue Magazine Photo Booth",
    description:
      "Step into the spotlight with life-sized custom magazine covers that place your guests on their own personalized cover.",
    bullets: [
      "Life-sized illuminated magazine box",
      "Fully customized cover headings and event branding",
      "Instant high-quality prints as keepsakes",
      "Red carpet vibe and glamorous aesthetic",
      "Popular at weddings, mehndi nights, and brand events",
      "Also known as mirror photo booth or magic mirror booth",
    ],
    cta: "Explore Vogue Booth",
    href: "/vogue-magazine-photo-booth-rental",
  },
  {
    title: "Digital Photo Booth",
    description:
      "A smart, modern selfie booth solution for all event types. Guests create GIFs, boomerangs, and photos delivered instantly to phones.",
    bullets: [
      "DSLR or iPad-based digital booth setup",
      "GIFs, boomerangs, and instant digital photos",
      "Text-to-phone and WhatsApp sharing",
      "Fully portable and mobile photo booth setup",
      "Great for corporate events, university functions, and parties",
      "No waiting - guests get their media instantly",
    ],
    cta: "Explore Digital Booth",
    href: "/digital-photo-booth-rental",
  },
];

const decisionGuide = [
  "Want group photos with prints? -> Open Air Photo Booth",
  "Want viral-worthy video content? -> 360 Photo Booth",
  "Want a glamorous, high-fashion experience? -> Vogue Magazine Booth",
  "Want digital-only, no printing needed? -> Digital Photo Booth",
];

const inclusions = [
  "Professional on-site attendant throughout the event",
  "Custom branded print design or digital overlay",
  "Premium props, signage, and accessories",
  "Full setup and teardown handled by our team",
  "Unlimited photo sessions during your rental period",
  "Digital gallery of all event photos sent after the event",
  "WhatsApp and email sharing for all guests",
];

const eventTypes = [
  "Wedding and Shaadi Photo Booth Rental",
  "Birthday Party Photo Booth",
  "Corporate Event and Brand Activation Photo Booth",
  "Mehndi Night and Baraat Photo Booth",
  "Eid Gatherings and Family Functions",
  "University Events and Graduations",
  "Baby Showers and Bridal Showers",
  "Private Parties and House Parties",
];

const locations = [
  "Photo Booth Rental Karachi - Pakistan's largest city",
  "Photo Booth Rental Lahore - The city of culture and celebrations",
  "Photo Booth Rental Islamabad - Premium corporate and private events",
  "Photo Booth Rental Multan - Now serving the City of Saints",
];

const faqs = [
  {
    q: "What types of photo booths does Peek-A-Booth PK offer?",
    a: "We offer Open Air Photo Booth, 360 Photo Booth, Vogue Magazine Photo Booth, and Digital Photo Booth for events across Karachi, Lahore, Islamabad, and Multan.",
  },
  {
    q: "Do your photo booths include a print option?",
    a: "Yes. Open Air and Vogue Magazine booths include instant photo prints. Digital Photo Booth is digital-only with instant WhatsApp sharing.",
  },
  {
    q: "How long does setup take?",
    a: "Our team usually arrives 60 to 90 minutes before your event for setup. Teardown is handled by our team after the event.",
  },
  {
    q: "Can photo booths be customized with our event theme?",
    a: "Absolutely. Every booth can be customized with your theme, including overlays, print templates, backdrops, and props.",
  },
];

export default function PhotoBoothsClient() {
  return (
    <main className="bg-background">
      <section className="relative overflow-hidden pt-36 md:pt-44 pb-16 md:pb-20 border-b border-white/[0.05]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(247,54,168,0.16),transparent_40%),radial-gradient(circle_at_20%_80%,rgba(247,54,168,0.08),transparent_35%)] pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10 max-w-6xl">
          <p className="text-brand-neon text-xs tracking-[0.2em] uppercase font-bold mb-4">Photo Booths (All)</p>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight max-w-5xl">
            Photo Booths in Pakistan - Find the Perfect Booth for Your Event
          </h1>
          <p className="mt-6 text-white/70 text-sm md:text-lg leading-relaxed max-w-4xl">
            Looking for the best photo booths in Pakistan? At Peek-A-Booth PK, we offer premium photobooth options for weddings, mehndi nights, corporate launches, birthday parties, and university events. Whether you need a portable photo booth for an intimate setup or a fully immersive mobile photo booth experience, we have you covered.
          </p>
          <Link
            href="/get-a-quote"
            className="inline-flex items-center gap-2 mt-8 bg-brand-neon hover:bg-brand-glow text-white px-7 py-3.5 rounded-full font-bold text-sm transition-all shadow-[0_0_30px_rgba(247,54,168,0.45)]"
          >
            Get a Free Quote <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-6 max-w-6xl">
          <SectionHeader
            title="Our Photo Booth Services in Pakistan"
            subtitle="Browse our complete range of photo booth services and explore features, pricing, and availability in your city."
            align="left"
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {boothServices.map((service, idx) => (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="rounded-3xl border border-white/[0.07] bg-card p-6 md:p-8"
              >
                <p className="text-brand-neon text-xs font-bold tracking-[0.18em] uppercase mb-3">Service 0{idx + 1}</p>
                <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                <p className="text-white/65 text-sm leading-relaxed mb-5">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.bullets.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm text-white/80">
                      <Check className="w-4 h-4 text-brand-neon mt-0.5 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={service.href}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-brand-neon transition-colors"
                >
                  {service.cta} <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 border-y border-white/[0.05]">
        <div className="container mx-auto px-6 max-w-6xl">
          <SectionHeader
            title="Not Sure Which Photo Booth is Right for You?"
            subtitle="Quick guide to choose the perfect photo booth near me setup for your event."
            align="left"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {decisionGuide.map((item) => (
              <div key={item} className="rounded-2xl border border-white/[0.06] bg-white/[0.02] px-5 py-4 text-sm text-white/85">
                {item}
              </div>
            ))}
          </div>
          <p className="mt-6 text-white/65 text-sm">
            Still not sure? Our team helps you choose based on event type, guest count, venue, and budget.
          </p>
          <Link href="/contact-us" className="inline-flex items-center gap-2 mt-5 bg-white/10 hover:bg-brand-neon text-white px-6 py-3 rounded-full text-sm font-bold transition-colors">
            Talk to Our Team <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-6 max-w-6xl">
          <SectionHeader title="Every Photo Booth Comes with Premium Inclusions" align="left" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {inclusions.map((item) => (
              <div key={item} className="flex items-start gap-2 rounded-xl px-4 py-3 bg-white/[0.02] border border-white/[0.06] text-sm text-white/80">
                <Sparkles className="w-4 h-4 text-brand-neon mt-0.5 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
          <Link href="/pricing" className="inline-flex items-center gap-2 mt-6 bg-brand-neon hover:bg-brand-glow text-white px-6 py-3 rounded-full text-sm font-bold transition-colors">
            View Pricing Packages <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <section className="py-12 md:py-16 border-y border-white/[0.05]">
        <div className="container mx-auto px-6 max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <SectionHeader title="Photo Booths for Every Occasion in Pakistan" align="left" />
            <ul className="space-y-2">
              {eventTypes.map((item) => (
                <li key={item} className="text-sm text-white/80">
                  - {item}
                </li>
              ))}
            </ul>
            <Link href="/events" className="inline-flex items-center gap-2 mt-6 text-sm font-bold text-brand-neon hover:text-white transition-colors">
              Explore Events We Cover <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div>
            <SectionHeader title="Photo Booth Services Available Across Pakistan" align="left" />
            <ul className="space-y-2">
              {locations.map((item) => (
                <li key={item} className="text-sm text-white/80">
                  - {item}
                </li>
              ))}
            </ul>
            <p className="text-sm text-white/65 mt-4">Planning an event in another city? We travel. Get in touch.</p>
            <Link href="/get-a-quote" className="inline-flex items-center gap-2 mt-5 text-sm font-bold text-brand-neon hover:text-white transition-colors">
              Check Your City <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-6 max-w-6xl">
          <SectionHeader title="What Our Clients Say About Our Photo Booths" align="left" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl border border-white/[0.06] bg-card p-6">
              <p className="text-white font-semibold mb-2">"Absolutely worth every rupee!"</p>
              <p className="text-sm text-white/70">
                The 360 booth was the star of our wedding. Every single guest was lining up to use it. Peek-A-Booth PK's team was very professional and managed setup perfectly.
              </p>
              <p className="mt-4 text-brand-neon text-xs font-bold">- Nadia K., Lahore</p>
            </div>
            <div className="rounded-2xl border border-white/[0.06] bg-card p-6">
              <p className="text-white font-semibold mb-2">"The best photo booth company in Karachi!"</p>
              <p className="text-sm text-white/70">
                We used the open air photo booth for our corporate event and it was a hit. The branded prints were a great giveaway for clients. We will book again.
              </p>
              <p className="mt-4 text-brand-neon text-xs font-bold">- Usman T., Corporate Client, Karachi</p>
            </div>
          </div>
          <Link href="/get-a-quote" className="inline-flex items-center gap-2 mt-6 bg-brand-neon hover:bg-brand-glow text-white px-6 py-3 rounded-full text-sm font-bold transition-colors">
            Get a Free Quote Today <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <section className="py-12 md:py-16 border-t border-white/[0.05]">
        <div className="container mx-auto px-6 max-w-6xl">
          <SectionHeader title="Frequently Asked Questions About Our Photo Booths" align="left" />
          <div className="space-y-4">
            {faqs.map((item) => (
              <div key={item.q} className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
                <h3 className="font-semibold text-white mb-2">{item.q}</h3>
                <p className="text-sm text-white/70">{item.a}</p>
              </div>
            ))}
          </div>
          <Link href="/get-a-quote" className="inline-flex items-center gap-2 mt-6 bg-white/10 hover:bg-brand-neon text-white px-6 py-3 rounded-full text-sm font-bold transition-colors">
            Book Your Photo Booth Now <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <section className="py-10 border-t border-white/[0.05] bg-black">
        <div className="container mx-auto px-6 max-w-5xl">
          <p className="text-white/35 text-[11px] leading-relaxed text-center">
            Peek-A-Booth PK offers the widest range of photo booths in Pakistan - from classic open air photo booths to immersive 360 experiences, glamorous Vogue magazine booths, and modern digital selfie booths. Our portable, mobile photo booth services are available for weddings, corporate events, birthdays, and private parties across Karachi, Lahore, Islamabad, and Multan. Book your photo booth today and give your guests an experience they'll never forget.
          </p>
        </div>
      </section>
    </main>
  );
}
