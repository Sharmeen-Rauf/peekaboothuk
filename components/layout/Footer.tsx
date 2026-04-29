"use client";

import Link from "next/link";
import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-background overflow-hidden border-t border-white/[0.06] pt-12 md:pt-14">
      <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-brand-neon/10 via-brand-neon/5 to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="rounded-[28px] border border-white/[0.06] bg-white/[0.02] backdrop-blur-sm p-8 md:p-12 lg:p-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div className="lg:col-span-1">
              <h3 className="text-3xl md:text-4xl font-extrabold text-foreground leading-tight">
                Peek-A-Booth, making every event unforgettable.
              </h3>
              <p className="mt-8 text-sm text-foreground/45 leading-relaxed">
                Premium photo booth setups for weddings, corporate events, birthdays, and private parties.
              </p>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-foreground/40 mb-5">Explore</p>
              <div className="space-y-3 text-sm">
                <Link href="/" className="block text-foreground/80 hover:text-brand-neon transition-colors">Home</Link>
                <Link href="/pricing" className="block text-foreground/80 hover:text-brand-neon transition-colors">Pricing</Link>
                <Link href="/events" className="block text-foreground/80 hover:text-brand-neon transition-colors">Events</Link>
                <Link href="/gallery" className="block text-foreground/80 hover:text-brand-neon transition-colors">Gallery</Link>
              </div>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-foreground/40 mb-5">Company</p>
              <div className="space-y-3 text-sm">
                <Link href="/about-us" className="block text-foreground/80 hover:text-brand-neon transition-colors">About</Link>
                <Link href="/blogs" className="block text-foreground/80 hover:text-brand-neon transition-colors">Blog</Link>
                <Link href="/privacy-policy" className="block text-foreground/80 hover:text-brand-neon transition-colors">Privacy Policy</Link>
                <Link href="/terms-and-conditions" className="block text-foreground/80 hover:text-brand-neon transition-colors">Terms &amp; Conditions</Link>
              </div>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-foreground/40 mb-5">Social</p>
              <div className="space-y-3 text-sm">
                <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" className="block text-foreground/80 hover:text-brand-neon transition-colors">YouTube</a>
                <a href="https://www.instagram.com/peekaboothpk" target="_blank" rel="noopener noreferrer" className="block text-foreground/80 hover:text-brand-neon transition-colors">Instagram</a>
                <a href="https://www.facebook.com/peekaboothpk" target="_blank" rel="noopener noreferrer" className="block text-foreground/80 hover:text-brand-neon transition-colors">Facebook</a>
                <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" className="block text-foreground/80 hover:text-brand-neon transition-colors">LinkedIn</a>
              </div>
              <Link href="/contact-us" className="inline-block mt-8 text-sm font-semibold text-foreground hover:text-brand-neon underline underline-offset-4 decoration-white/30 hover:decoration-brand-neon transition-colors">
                Contact us
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-sm border-t border-white/[0.06] pt-5">
          <p className="text-foreground/55">All rights reserved.</p>
          <div className="flex items-center gap-6 text-foreground/70">
            <Link href="/" className="hover:text-brand-neon transition-colors">Home</Link>
            <Link href="/events" className="hover:text-brand-neon transition-colors">Events</Link>
            <Link href="/corporate-event-photo-booth-rental" className="hover:text-brand-neon transition-colors">Corporate</Link>
            <Link href="/pricing" className="hover:text-brand-neon transition-colors">Pricing</Link>
          </div>
          <div className="flex items-center gap-4 text-foreground/70">
            <a href="https://www.instagram.com/peekaboothpk" target="_blank" rel="noopener noreferrer" className="hover:text-brand-neon transition-colors"><Instagram className="w-4 h-4" /></a>
            <a href="https://www.facebook.com/peekaboothpk" target="_blank" rel="noopener noreferrer" className="hover:text-brand-neon transition-colors"><Facebook className="w-4 h-4" /></a>
            <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" className="hover:text-brand-neon transition-colors"><Youtube className="w-4 h-4" /></a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" className="hover:text-brand-neon transition-colors"><Linkedin className="w-4 h-4" /></a>
          </div>
        </div>

        <div className="mt-4 md:mt-6 select-none relative overflow-hidden">
          <h2 className="text-center uppercase whitespace-nowrap font-black tracking-[-0.045em] leading-[0.88] text-[17vw] md:text-[12vw] lg:text-[10vw] bg-gradient-to-r from-white via-white/90 to-brand-neon bg-clip-text text-transparent [text-shadow:0_16px_34px_rgba(0,0,0,0.9),0_6px_18px_rgba(247,54,168,0.35)]">
            PEEK A BOOTH
          </h2>
          <h2
            aria-hidden
            className="pointer-events-none absolute left-0 right-0 top-[56%] text-center uppercase whitespace-nowrap font-black tracking-[-0.045em] leading-[0.88] text-[17vw] md:text-[12vw] lg:text-[10vw] bg-gradient-to-r from-brand-neon/60 via-white/25 to-transparent bg-clip-text text-transparent scale-y-[-1] blur-[1.5px] opacity-50 [mask-image:linear-gradient(to_bottom,rgba(255,255,255,0.85),transparent)]"
          >
            PEEK A BOOTH
          </h2>
        </div>

        <div className="-mt-1 h-28 md:h-32 rounded-t-xl border-t border-white/[0.06] bg-[repeating-linear-gradient(-45deg,rgba(255,255,255,0.06)_0px,rgba(255,255,255,0.06)_2px,transparent_2px,transparent_12px)]" />

        <p className="pt-2 pb-4 text-center text-[10px] md:text-xs text-foreground/35">
          Copyright © {new Date().getFullYear()} Peek-A-Booth PK
        </p>
      </div>
    </footer>
  );
}
