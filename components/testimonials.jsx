'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Star, Quote, BadgeCheck, Users } from 'lucide-react';
import { TESTIMONIALS } from '@/constants/data';

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 lg:py-32 overflow-hidden bg-gradient-to-b from-white via-violet-50/40 to-white">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-24 right-1/4 w-96 h-96 rounded-full bg-violet-200/30 blur-3xl" />
        <div className="absolute bottom-24 left-1/4 w-96 h-96 rounded-full bg-blue-200/30 blur-3xl" />
      </div>

      <div className="container">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-100/70 border border-rose-200">
            <Star className="w-3.5 h-3.5 text-rose-500 fill-current" />
            <span className="text-xs font-semibold tracking-wider text-rose-600 uppercase">Patient Stories</span>
          </div>
          <h2 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05]">
            Loved by <span className="gradient-text">Thousands</span> of Patients
          </h2>

          {/* overall rating */}
          <div className="mt-8 inline-flex items-center gap-6 px-6 py-4 rounded-3xl bg-white border border-slate-100 shadow-md">
            <div className="text-left">
              <div className="text-3xl font-extrabold text-slate-900">4.9<span className="text-lg text-slate-400">/5</span></div>
              <div className="flex items-center gap-1 text-amber-400 mt-0.5">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-current" />)}
              </div>
            </div>
            <div className="h-10 w-px bg-slate-200" />
            <div className="text-left">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-lg"><Users className="w-4 h-4 text-blue-600" />2,500+</div>
              <div className="text-xs text-slate-500">Verified Reviews</div>
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="group relative rounded-3xl p-7 bg-white/70 backdrop-blur-xl border border-white shadow-lg shadow-blue-500/5 hover:shadow-2xl hover:-translate-y-1 transition-all overflow-hidden"
            >
              {/* gradient border */}
              <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-blue-200/60 via-transparent to-violet-200/60 -z-10 opacity-60 group-hover:opacity-100 transition-opacity" />

              {/* verified badge */}
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200">
                  <BadgeCheck className="w-3.5 h-3.5" /> Verified Patient
                </span>
                <Quote className="w-8 h-8 text-blue-100" />
              </div>

              <p className="mt-4 text-slate-700 leading-relaxed">{t.review}</p>

              <div className="mt-6 flex items-center gap-3">
                <div className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-white shadow">
                  <Image src={t.image} alt={t.name} fill className="object-cover" sizes="48px" />
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-slate-900">{t.name}</div>
                  <div className="text-xs text-slate-500">{t.treatment}</div>
                </div>
                <div className="flex text-amber-400">
                  {Array.from({ length: t.rating }).map((_, k) => <Star key={k} className="w-3.5 h-3.5 fill-current" />)}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
