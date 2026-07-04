"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  Star,
  Users,
  ShieldCheck,
  Clock,
  CalendarDays,
  Phone,
  Sparkles,
  Heart,
} from "lucide-react";
import {
  HERO_IMAGE,
  HERO_STATS,
  HERO_AVATARS,
  FEATURE_STRIP,
} from "@/constants/data";

const iconMap = {
  Star,
  Users,
  ShieldCheck,
  Clock,
  Sparkles,
  Heart,
  CalendarDays,
};
const statColors = {
  blue: "bg-blue-100 text-blue-600",
  teal: "bg-teal-100 text-teal-600",
  violet: "bg-violet-100 text-violet-600",
  rose: "bg-rose-100 text-rose-600",
};

export default function Hero() {
  return (
    <section id="home" className="relative pt-28 lg:pt-32 overflow-hidden">
      {/* background blobs */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-24 -left-24 w-96 h-96 rounded-full bg-blue-200/40 blur-3xl" />
        <div className="absolute top-40 right-0 w-[500px] h-[500px] rounded-full bg-cyan-200/40 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] rounded-full bg-violet-200/30 blur-3xl" />
      </div>

      <div className="container grid lg:grid-cols-2 gap-12 lg:gap-8 items-center pb-16">
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 backdrop-blur border border-blue-100 shadow-sm">
            <div className="flex text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
            </div>
            <span className="text-xs font-semibold tracking-wider text-slate-700 uppercase">
              Trusted Dental Care
            </span>
          </div>

          <h1 className="mt-6 text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] text-balance">
            Exceptional Dental Care,
            <span className="block gradient-text">Every Smile Matters.</span>
          </h1>

          <p className="mt-6 text-lg text-slate-600 max-w-xl leading-relaxed">
            We combine advanced technology with a gentle, personal approach to
            deliver comfortable, high-quality dental care for you and your
            family.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button
              asChild
              size="lg"
              className="rounded-full h-14 px-8 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white shadow-xl shadow-blue-500/30 hover:-translate-y-0.5 transition-all"
            >
              <a href="#appointment">
                <CalendarDays className="w-5 h-5 mr-2" />
                Book Appointment
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full h-14 px-8 bg-white border-2 border-blue-200 text-blue-600 hover:bg-blue-50 hover:text-blue-700 hover:-translate-y-0.5 transition-all"
            >
              <a href="#dentists">
                <Phone className="w-5 h-5 mr-2" />
                Meet Our Specialists
              </a>
            </Button>
          </div>

          {/* social proof */}
          <div className="mt-10 flex items-center gap-4">
            <div className="flex -space-x-3">
              {HERO_AVATARS.map((a, i) => (
                <div
                  key={i}
                  className="relative w-11 h-11 rounded-full ring-4 ring-white overflow-hidden"
                >
                  <Image
                    src={a}
                    alt="patient"
                    fill
                    className="object-cover"
                    sizes="44px"
                  />
                </div>
              ))}
              <div className="w-11 h-11 rounded-full ring-4 ring-white bg-gradient-to-br from-blue-600 to-cyan-500 text-white flex items-center justify-center text-xs font-bold">
                15K+
              </div>
            </div>
            <div>
              <div className="font-semibold text-slate-900">
                15,000+ Happy Patients
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <div className="flex text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <span>4.9 (2,500+ Reviews)</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* RIGHT — image + floating stat cards */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative mx-auto lg:mx-0 lg:ml-auto w-full max-w-xs sm:max-w-sm lg:max-w-md"
        >
          <div className="relative w-full aspect-[4/5] rounded-[32px] overflow-hidden shadow-2xl shadow-blue-500/20">
            <Image
              src={HERO_IMAGE}
              alt="Happy dental patient"
              fill
              priority
              sizes="(max-width: 1024px) 45vw, 24vw"
              className="object-cover"
            />

            {/* Google purple-to-blue gradient sweeping up from the bottom-left across the frame */}
            <svg
              className="absolute inset-0 w-full h-full opacity-50"
              viewBox="0 0 300 375"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient
                  id="googleCurveGradient"
                  x1="0%"
                  y1="100%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.55" />
                  <stop offset="20%" stopColor="#6366F1" stopOpacity="0.42" />
                  <stop offset="45%" stopColor="#4285F4" stopOpacity="0.22" />
                  <stop offset="70%" stopColor="#4285F4" stopOpacity="0.10" />
                  <stop offset="90%" stopColor="#4285F4" stopOpacity="0.03" />
                  <stop offset="100%" stopColor="#4285F4" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0,375 L0,0 C90,10 130,90 165,160 C205,240 240,300 300,375 Z"
                fill="url(#googleCurveGradient)"
              />
            </svg>
          </div>

          {/* floating cards, vertically centered against the image */}
          <div className="absolute -right-3 sm:-right-4 lg:-right-8 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-20">
            {HERO_STATS.map((s, i) => {
              const Icon = iconMap[s.icon] || Star;
              return (
                <motion.div
                  key={s.id}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.12 }}
                  className="glass rounded-2xl border border-white shadow-xl px-3.5 py-2.5 flex items-center gap-2.5 min-w-[150px]"
                >
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${statColors[s.color]}`}
                  >
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 leading-tight text-sm">
                      {s.value}
                    </div>
                    <div className="text-[11px] text-slate-500">{s.label}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* feature strip */}
      <div className="container -mt-6 pb-16">
        <div className="bg-white rounded-3xl shadow-xl shadow-blue-500/5 border border-slate-100 grid grid-cols-2 md:grid-cols-4 divide-x divide-slate-100 overflow-hidden">
          {FEATURE_STRIP.map((f, i) => {
            const Icon = iconMap[f.icon] || Sparkles;
            const colors = [
              "bg-blue-100 text-blue-600",
              "bg-teal-100 text-teal-600",
              "bg-violet-100 text-violet-600",
              "bg-rose-100 text-rose-600",
            ];
            return (
              <div
                key={f.title}
                className="p-6 flex flex-col md:flex-row items-center md:items-start gap-4 text-center md:text-left"
              >
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${colors[i % 4]}`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-semibold text-slate-900">{f.title}</div>
                  <div className="text-sm text-slate-500">{f.desc}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
