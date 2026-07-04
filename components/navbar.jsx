"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NAV_LINKS, LOGO_URL } from "@/constants/data";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-white/80 backdrop-blur-xl shadow-[0_4px_30px_rgba(37,99,235,0.08)]"
          : "bg-transparent",
      )}
    >
      <nav className="container flex items-center justify-between h-20">
        <a href="#home" className="flex items-center gap-2">
          <div className="relative h-11 w-11 rounded-2xl overflow-hidden bg-white ring-1 ring-blue-100 shadow-sm">
            <Image
              src={LOGO_URL}
              alt="SmileCare"
              fill
              className="object-contain p-1"
              sizes="74px"
            />
          </div>
          <div className="leading-tight">
            <div className="text-lg font-bold tracking-tight text-[#0F172A]">
              Smile<span className="text-teal-500">Care</span>
            </div>
            <div className="text-[10px] tracking-[0.2em] text-slate-500 font-medium">
              DENTAL CLINIC
            </div>
          </div>
        </a>

        <ul className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors rounded-full hover:bg-blue-50"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-3">
          <Button
            asChild
            className="rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white shadow-lg shadow-blue-500/25 hover:shadow-xl hover:-translate-y-0.5 transition-all h-11 px-6"
          >
            <a href="#appointment">
              <CalendarDays className="w-4 h-4 mr-2" />
              Book Appointment
            </a>
          </Button>
        </div>

        <button
          className="lg:hidden p-2 rounded-full bg-white/80 backdrop-blur border border-slate-200"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden mx-4 mb-4 rounded-3xl bg-white/95 backdrop-blur-xl shadow-xl border border-slate-100 p-6"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block px-4 py-3 rounded-2xl text-slate-700 font-medium hover:bg-blue-50 hover:text-blue-600 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <Button
              asChild
              className="w-full mt-4 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white h-12"
            >
              <a href="#appointment" onClick={() => setOpen(false)}>
                <CalendarDays className="w-4 h-4 mr-2" />
                Book Appointment
              </a>
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
