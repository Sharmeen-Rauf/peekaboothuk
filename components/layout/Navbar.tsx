"use client";

import { useState, useEffect } from "react";
import { motion, useMotionValueEvent, useScroll, AnimatePresence } from "framer-motion";
import { Menu, X, Facebook, Instagram, ChevronDown, Phone, Mail, Youtube, ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import Image from "next/image";

interface DropdownItem {
  name: string;
  href: string;
  desc?: string;
  image?: string;
}

interface NavLink {
  name: string;
  href: string;
  hasDropdown?: boolean;
  dropdownItems?: DropdownItem[];
  icon?: boolean;
}

const boothDropdown = [
  {
    name: "Open Air Photo Booth",
    href: "/open-air-photo-booth-rental",
    desc: "Sleek, modern, open-concept booth for any event.",
    image: "/booth-setup-3.jpg",
  },
  {
    name: "360° Photo Booth",
    href: "/360-photo-booth-rental",
    desc: "Viral slow-motion 360° video experience.",
    image: "/booth-setup-4.jpg",
  },
  {
    name: "Vogue Magazine Box",
    href: "/vogue-magazine-photo-booth-rental",
    desc: "Life-size magazine cover — the ultimate showstopper.",
    image: "/booth-setup-5.jpg",
  },
  {
    name: "Digital Photo Booth",
    href: "/digital-photo-booth-rental",
    desc: "Instant GIFs, boomerangs & digital delivery.",
    image: "/booth-setup-6.jpg",
  },
];

const locationsDropdown: DropdownItem[] = [
  { name: "London", href: "/photo-booth-rental-london" },
  { name: "Birmingham", href: "/photo-booth-rental-birmingham" },
  { name: "Manchester", href: "/photo-booth-rental-manchester" },
  { name: "Leeds", href: "/photo-booth-rental-leeds" },
];

const navLinks: NavLink[] = [
  { name: "HOME", href: "/" },
  { name: "PHOTO BOOTHS", href: "/photo-booths", hasDropdown: true, dropdownItems: boothDropdown },
  { name: "LOCATIONS", href: "/locations", hasDropdown: true, dropdownItems: locationsDropdown },
  { name: "AI STUDIO", href: "/ai-studio", icon: true },
  { name: "EVENTS", href: "/events" },
  { name: "PRICING", href: "/pricing" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeMobileSubmenu, setActiveMobileSubmenu] = useState<string | null>(null);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const { scrollY } = useScroll();

  const supabase = createClient();
  const [user, setUser] = useState<any>(null);
  const [role, setRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        setUser(session.user);
        const { data: profile } = await supabase
          .from("users")
          .select("role")
          .eq("id", session.user.id)
          .single();
        setRole(profile?.role || "client");
      }
      setLoading(false);
    };
    getSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser(session.user);
        supabase
          .from("users")
          .select("role")
          .eq("id", session.user.id)
          .single()
          .then(({ data: profile }) => {
            setRole(profile?.role || "client");
          });
      } else {
        setUser(null);
        setRole(null);
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex flex-col">
      {/* TOP BAR */}
      <div 
        className={`w-full bg-[#0d0d0d] transition-all duration-300 overflow-hidden flex items-center border-b border-white/5 ${
          isScrolled ? "h-0 opacity-0 pointer-events-none" : "h-10 opacity-100"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex justify-between items-center h-full">
          <div className="flex items-center gap-6 text-[11px] md:text-xs text-white/80 font-medium tracking-wide">
            <a href="tel:+447700900077" className="flex items-center gap-2 hover:text-brand-neon transition-colors" aria-label="Call us at +44 7700 900077">
              <Phone size={12} className="text-brand-neon" />
              +44 7700 900077
            </a>
            <a href="mailto:info@peekaboothuk.com" className="hidden sm:flex items-center gap-2 hover:text-brand-neon transition-colors" aria-label="Email us at info@peekaboothuk.com">
              <Mail size={12} className="text-brand-neon" />
              info@peekaboothuk.com
            </a>
          </div>
          <div className="flex items-center h-full">
            <div className="flex items-center gap-2 mr-4">
              <a href="https://www.facebook.com/peekaboothuk" target="_blank" rel="noopener noreferrer" className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-brand-neon text-white flex items-center justify-center hover:bg-white hover:text-brand-neon transition-colors" aria-label="Follow us on Facebook">
                <Facebook size={10} className="md:w-3 md:h-3" />
              </a>
              <a href="https://www.instagram.com/peekaboothuk" target="_blank" rel="noopener noreferrer" className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-brand-neon text-white flex items-center justify-center hover:bg-white hover:text-brand-neon transition-colors" aria-label="Follow us on Instagram">
                <Instagram size={10} className="md:w-3 md:h-3" />
              </a>
              <a href="#" className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-brand-neon text-white flex items-center justify-center hover:bg-white hover:text-brand-neon transition-colors" aria-label="Follow us on Youtube">
                <Youtube size={10} className="md:w-3 md:h-3" />
              </a>
            </div>
            <a 
              href="/get-a-quote" 
              className="h-full px-4 md:px-6 bg-brand-neon flex items-center justify-center text-[10px] md:text-xs font-bold text-white hover:bg-white hover:text-brand-neon transition-colors tracking-widest uppercase"
              aria-label="Get a free quote"
            >
              Get A Quote
            </a>
          </div>
        </div>
      </div>

      {/* MAIN NAVBAR */}
      <div 
        className={`w-full transition-all duration-300 ${
          isScrolled ? "bg-black/95 backdrop-blur-md shadow-lg py-2 md:py-3 border-b border-white/10" : "bg-transparent py-4 md:py-6"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center">
            {/* Logo */}
            <Link href="/" className="flex items-center hover:scale-105 transition-transform duration-300 mr-12 xl:mr-16 shrink-0" aria-label="Peek-A-Booth UK Home">
              <Image 
                src="/1.png" 
                alt="Peek-A-Booth UK Logo" 
                width={300}
                height={106}
                className="h-9 md:h-12 lg:h-14 w-auto object-contain transition-all duration-300"
                id="navbar-logo"
                priority
              />
            </Link>

            {/* Desktop Nav - Right Aligned */}
            <nav className="hidden lg:flex items-center gap-6 xl:gap-8 ml-auto">
              {navLinks.map((link) => (
                link.hasDropdown ? (
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => setActiveDropdown(link.name)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <Link href={link.href} className="text-[11px] xl:text-xs font-extrabold tracking-[0.2em] text-white/90 hover:text-brand-neon transition-colors flex items-center gap-1 group relative py-2">
                      {link.name}
                      <ChevronDown size={14} className={`mt-0.5 transition-transform duration-300 ${activeDropdown === link.name ? "rotate-180 text-brand-neon" : ""}`} />
                      <span className={`absolute bottom-0 left-0 h-[2px] bg-brand-neon transition-all duration-300 ${activeDropdown === link.name ? "w-full" : "w-0 group-hover:w-full"}`}></span>
                    </Link>
                    <AnimatePresence>
                      {activeDropdown === link.name && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.18, ease: "easeOut" }}
                          className="absolute top-full left-0 mt-3 w-72 bg-[#0d0d0d] border border-white/10 rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.8)] overflow-hidden z-50 py-2"
                        >
                          {link.dropdownItems?.map((item, i) => (
                            <Link key={item.name} href={item.href} onClick={() => setActiveDropdown(null)}
                              className={`flex items-center justify-between px-5 py-3.5 text-sm font-semibold text-white/70 hover:text-white hover:bg-white/5 transition-all group ${i !== (link.dropdownItems?.length || 0) - 1 ? "border-b border-white/5" : ""}`}
                            >
                              <span className="group-hover:text-brand-neon transition-colors tracking-wide">{item.name}</span>
                              <ArrowRight className="w-3.5 h-3.5 text-white/20 group-hover:text-brand-neon group-hover:translate-x-0.5 transition-all" />
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="text-[11px] xl:text-xs font-extrabold tracking-[0.2em] text-white/90 hover:text-brand-neon transition-colors flex items-center gap-1 group relative py-2"
                  >
                    {link.name} {link.icon && <Sparkles className="w-3 h-3 text-brand-neon" />}
                    <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-brand-neon transition-all duration-300 group-hover:w-full"></span>
                  </Link>
                )
              ))}
            </nav>

            {/* Right side widgets */}
            <div className="hidden lg:flex items-center gap-4 ml-8 xl:ml-12">
              {!loading && (
                user ? (
                  <div className="flex items-center gap-4">
                    <Link
                      href={role === "admin" ? "/admin" : "/portal"}
                      className="px-4 py-2 bg-brand-neon hover:bg-white text-white hover:text-brand-neon text-[10px] md:text-xs font-bold rounded-full transition-colors tracking-widest uppercase shadow-[0_0_15px_rgba(0,242,254,0.3)]"
                    >
                      Dashboard
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="text-white/60 hover:text-brand-neon text-[10px] md:text-xs font-bold tracking-widest uppercase transition-colors"
                    >
                      Log Out
                    </button>
                  </div>
                ) : (
                  <Link
                    href="/login"
                    className="px-5 py-2 border border-white/20 hover:border-brand-neon text-white hover:text-brand-neon text-[10px] md:text-xs font-bold rounded-full transition-all tracking-widest uppercase"
                  >
                    Client Login
                  </Link>
                )
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <div className="lg:hidden flex items-center gap-4 ml-auto">
              {!loading && user && (
                <Link
                  href={role === "admin" ? "/admin" : "/portal"}
                  className="px-3 py-1.5 bg-brand-neon text-white text-[10px] font-bold rounded-full tracking-widest uppercase"
                >
                  Portal
                </Link>
              )}
              <button
                className="relative z-10 text-white hover:text-brand-neon transition-colors p-2"
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                aria-label={isMobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMobileOpen}
              >
                {isMobileOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      <motion.div
        initial="hidden"
        animate={isMobileOpen ? "show" : "hidden"}
        variants={{
          hidden: { opacity: 0, y: "-100%", transition: { duration: 0.3 } },
          show: { 
            opacity: 1, 
            y: 0, 
            transition: { 
              duration: 0.4,
              staggerChildren: 0.08,
              delayChildren: 0.2
            } 
          }
        }}
        className="absolute top-0 left-0 w-full h-screen bg-black z-40 flex flex-col overflow-y-auto pt-28 pb-12 px-8 lg:hidden"
        style={{ pointerEvents: isMobileOpen ? "auto" : "none" }}
      >
        <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
          <span className="text-white/60 text-sm font-bold tracking-widest uppercase">Navigation Menu</span>
          <X size={24} className="text-white/40" onClick={() => setIsMobileOpen(false)} />
        </div>

        {navLinks.map((link) => (
          <motion.div
            key={link.name}
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.4 } } }}
            className="border-b border-white/5"
          >
            {link.hasDropdown ? (
              <div>
                <div className="w-full py-5 flex items-center justify-between">
                  <Link
                    href={link.href}
                    onClick={() => setIsMobileOpen(false)}
                    className="text-xl font-bold tracking-widest text-white hover:text-brand-neon transition-colors uppercase"
                  >
                    {link.name}
                  </Link>
                  <button
                    onClick={() => setActiveMobileSubmenu(activeMobileSubmenu === link.name ? null : link.name)}
                    className="text-white/80 hover:text-brand-neon transition-colors"
                    aria-label={`Toggle ${link.name} submenu`}
                  >
                    <ChevronDown size={20} className={`transition-transform duration-300 ${activeMobileSubmenu === link.name ? "rotate-180 text-brand-neon" : ""}`} />
                  </button>
                </div>
                <AnimatePresence>
                  {activeMobileSubmenu === link.name && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                      <div className="pb-4 pl-4 flex flex-col gap-1">
                        {link.dropdownItems?.map((item: DropdownItem) => (
                          <Link key={item.name} href={item.href}
                            onClick={() => { setIsMobileOpen(false); setActiveMobileSubmenu(null); }}
                            className="flex items-center gap-3 py-3 px-3 rounded-xl hover:bg-white/5 transition-colors group"
                          >
                            {item.image && (
                              <div className="relative w-10 h-10 rounded-lg overflow-hidden border border-white/10 shrink-0">
                                <Image src={item.image} alt={item.name} fill sizes="40px" className="object-cover" />
                              </div>
                            )}
                            <span className="text-white/70 group-hover:text-white font-semibold text-sm transition-colors">{item.name}</span>
                            <ArrowRight className="w-4 h-4 text-white/20 group-hover:text-brand-neon ml-auto transition-colors" />
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            ) : (
              <Link
                href={link.href}
                onClick={() => setIsMobileOpen(false)}
                className="block py-5 text-xl font-bold tracking-widest text-white hover:text-brand-neon transition-colors uppercase flex items-center gap-2"
              >
                {link.name} {link.icon && <Sparkles className="w-5 h-5 text-brand-neon" />}
              </Link>
            )}
          </motion.div>
        ))}
        
        <motion.div 
          variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.4 } } }}
          className="mt-10 flex flex-col items-center gap-6"
        >
          {!loading && (
            user ? (
              <div className="flex flex-col items-center gap-4 w-full px-4">
                <Link
                  href={role === "admin" ? "/admin" : "/portal"}
                  onClick={() => setIsMobileOpen(false)}
                  className="w-full py-3 bg-brand-neon text-center text-white text-xs font-bold rounded-xl tracking-widest uppercase shadow-lg"
                >
                  Go To Dashboard
                </Link>
                <button
                  onClick={() => { handleLogout(); setIsMobileOpen(false); }}
                  className="text-white/60 hover:text-brand-neon text-xs font-bold tracking-widest uppercase transition-colors"
                >
                  Log Out
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                onClick={() => setIsMobileOpen(false)}
                className="w-full py-3 border border-white/20 text-center text-white hover:text-brand-neon text-xs font-bold rounded-xl tracking-widest uppercase transition-all"
              >
                Client Login
              </Link>
            )
          )}
          <div className="flex flex-col text-center leading-tight">
            <span className="text-sm font-medium text-white/60 mb-2 uppercase tracking-widest">Call Us Today</span>
            <a href="tel:+447700900077" className="text-brand-neon font-bold text-2xl tracking-wide">
              +44 7700 900077
            </a>
          </div>
          <div className="flex items-center gap-4 mt-4">
             <a href="https://www.facebook.com/peekaboothuk" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 text-white flex items-center justify-center hover:bg-brand-neon hover:text-white transition-colors" aria-label="Facebook">
               <Facebook size={18} />
             </a>
             <a href="https://www.instagram.com/peekaboothuk" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 text-white flex items-center justify-center hover:bg-brand-neon hover:text-white transition-colors" aria-label="Instagram">
               <Instagram size={18} />
             </a>
             <a href="#" className="w-10 h-10 rounded-full bg-white/5 text-white flex items-center justify-center hover:bg-brand-neon hover:text-white transition-colors" aria-label="Youtube">
               <Youtube size={18} />
             </a>
          </div>
        </motion.div>
      </motion.div>
    </header>
  );
}
