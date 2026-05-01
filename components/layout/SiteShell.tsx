"use client";

import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingWidgets from "@/components/ui/FloatingWidgets";
import Loader from "@/components/ui/Loader";

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [showWidgets, setShowWidgets] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowWidgets(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (pathname.startsWith("/admin") || pathname.startsWith("/portal")) {
    return <>{children}</>;
  }

  return (
    <>
      {pathname === "/" && <Loader />}
      <Navbar />
      <main className="flex-grow flex flex-col relative z-10">{children}</main>
      {showWidgets[0] && <FloatingWidgets />}
      <Footer />
    </>
  );
}
