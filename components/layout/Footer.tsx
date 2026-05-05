"use client";

import Link from "next/link";
import { Facebook, Instagram, Youtube, Sparkles } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-background overflow-hidden border-t border-white/[0.06] pt-12 md:pt-14">
      <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-brand-neon/10 via-brand-neon/5 to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="rounded-[28px] border border-white/[0.06] bg-white/[0.02] backdrop-blur-sm p-8 md:p-12 lg:p-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div className="lg:col-span-1">
              <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-brand-neon mb-3 font-semibold">
                <span className="h-px w-5 bg-brand-neon/70" />
                Peek-A-Booth
              </p>
              <p className="text-sm text-foreground/55 leading-relaxed">
                Peek A Booth PK offers premium photo booth rental setups for weddings, corporate events, birthdays, and private parties.
              </p>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-foreground/40 mb-5">Explore</p>
              <div className="space-y-3 text-sm">
                <Link href="/" className="block text-foreground/80 hover:text-brand-neon transition-colors">Home</Link>
                <Link href="/pricing" className="block text-foreground/80 hover:text-brand-neon transition-colors">Pricing</Link>
                <Link href="/events" className="block text-foreground/80 hover:text-brand-neon transition-colors">Events</Link>
                <Link href="/gallery" className="block text-foreground/80 hover:text-brand-neon transition-colors">Gallery</Link>
                <Link href="/locations" className="block text-foreground/80 hover:text-brand-neon transition-colors">Locations</Link>
              </div>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-foreground/40 mb-5">Company</p>
              <div className="space-y-3 text-sm">
                <Link href="/about-us" className="block text-foreground/80 hover:text-brand-neon transition-colors">About</Link>
                <Link href="/blogs" className="block text-foreground/80 hover:text-brand-neon transition-colors">Blog</Link>
                <Link href="/faqs" className="block text-foreground/80 hover:text-brand-neon transition-colors">FAQs</Link>
                <Link href="/privacy-policy" className="block text-foreground/80 hover:text-brand-neon transition-colors">Privacy Policy</Link>
                <Link href="/terms-and-conditions" className="block text-foreground/80 hover:text-brand-neon transition-colors">Terms &amp; Conditions</Link>
              </div>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-foreground/40 mb-5">Social</p>
              <div className="flex items-center gap-3 text-foreground/75">
                <a href="https://www.instagram.com/peekaboothpk" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-white/10 bg-white/[0.02] flex items-center justify-center hover:text-brand-neon hover:border-brand-neon/40 hover:bg-brand-neon/10 transition-all" aria-label="Follow us on Instagram"><Instagram className="w-4 h-4" /></a>
                <a href="https://www.facebook.com/peekaboothpk" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-white/10 bg-white/[0.02] flex items-center justify-center hover:text-brand-neon hover:border-brand-neon/40 hover:bg-brand-neon/10 transition-all" aria-label="Follow us on Facebook"><Facebook className="w-4 h-4" /></a>
                <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-white/10 bg-white/[0.02] flex items-center justify-center hover:text-brand-neon hover:border-brand-neon/40 hover:bg-brand-neon/10 transition-all" aria-label="Follow us on Youtube"><Youtube className="w-4 h-4" /></a>
              </div>
              <Link href="/contact-us" className="inline-block mt-6 text-sm font-semibold text-foreground hover:text-brand-neon underline underline-offset-4 decoration-white/30 hover:decoration-brand-neon transition-colors">
                Contact us
              </Link>
              <Link href="/portal/dashboard" className="block mt-4 text-sm text-foreground/80 hover:text-brand-neon transition-colors">
                Client Portal
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-2 md:mt-3 select-none relative overflow-hidden group">
          <h2 className="text-center uppercase whitespace-nowrap font-black tracking-[-0.045em] leading-[0.88] text-[17vw] md:text-[12vw] lg:text-[10vw] bg-[linear-gradient(90deg,rgba(255,255,255,1)_0%,rgba(255,255,255,0.88)_40%,rgba(247,54,168,1)_75%,rgba(255,255,255,0.95)_100%)] bg-[length:220%_100%] bg-[position:0%_50%] group-hover:bg-[position:100%_50%] bg-clip-text text-transparent transition-[background-position,transform,text-shadow] duration-700 ease-out group-hover:scale-[1.015] [text-shadow:0_16px_34px_rgba(0,0,0,0.9),0_6px_18px_rgba(247,54,168,0.35)] group-hover:[text-shadow:0_18px_38px_rgba(0,0,0,0.95),0_8px_22px_rgba(247,54,168,0.55)]">
            PEEK A BOOTH
          </h2>
          <h2
            aria-hidden
            className="pointer-events-none absolute left-0 right-0 top-[56%] text-center uppercase whitespace-nowrap font-black tracking-[-0.045em] leading-[0.88] text-[17vw] md:text-[12vw] lg:text-[10vw] bg-gradient-to-r from-brand-neon/60 via-white/25 to-transparent bg-clip-text text-transparent scale-y-[-1] blur-[1.5px] opacity-50 [mask-image:linear-gradient(to_bottom,rgba(255,255,255,0.85),transparent)]"
          >
            PEEK A BOOTH
          </h2>
        </div>

        <div className="-mt-3 h-[5.5rem] md:h-24 rounded-t-xl border-t border-white/[0.06] bg-[repeating-linear-gradient(-45deg,rgba(255,255,255,0.06)_0px,rgba(255,255,255,0.06)_2px,transparent_2px,transparent_12px)]" />

        <p className="pt-1 pb-2 text-center text-[10px] md:text-xs text-foreground/35">
          Copyright © {new Date().getFullYear()} Peek-A-Booth PK
        </p>
      </div>
    </footer>
  );
}
