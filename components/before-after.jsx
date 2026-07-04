'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BEFORE_AFTER, BEFORE_AFTER_CATEGORIES } from '@/constants/data';

export default function BeforeAfter() {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? BEFORE_AFTER : BEFORE_AFTER.filter((b) => b.category === active);

  return (
    <section className="relative py-24 lg:py-32 bg-gradient-to-b from-white to-sky-50/60 overflow-hidden">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-100/70 border border-teal-200">
            <Sparkles className="w-3.5 h-3.5 text-teal-600" />
            <span className="text-xs font-semibold tracking-wider text-teal-700 uppercase">Real Results</span>
          </div>
          <h2 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05]">
            Before & After <span className="gradient-text">Transformations</span>
          </h2>
          <p className="mt-5 text-lg text-slate-600">Real patients. Real transformations. See what's possible with our expert dental care.</p>
        </div>

        {/* category pills */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {BEFORE_AFTER_CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                active === c
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/25'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-300 hover:text-blue-600'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {filtered.map((b) => (
              <div
                key={b.title}
                className="group rounded-2xl bg-white border border-slate-100 shadow-md hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-1 transition-all overflow-hidden"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={b.image}
                    alt={b.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* split labels */}
                  <div className="absolute inset-0 flex items-end justify-between p-3">
                    <span className="px-2.5 py-1 rounded-full bg-white/90 backdrop-blur text-[10px] font-semibold text-slate-700">
                      BEFORE
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-[10px] font-semibold shadow">
                      AFTER
                    </span>
                  </div>
                  {/* slider indicator */}
                  <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-0.5 bg-white/80">
                    <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white shadow-lg flex items-center justify-center">
                      <div className="w-4 h-0.5 bg-slate-300" />
                    </div>
                  </div>
                </div>
                <div className="p-4 flex flex-col gap-3">
                  <div>
                    <div className="text-[11px] text-blue-600 font-semibold uppercase tracking-wider">
                      {b.category}
                    </div>
                    <h3 className="text-base font-bold text-slate-900 mt-1">{b.title}</h3>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2">{b.desc}</p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-full border-blue-200 text-blue-600 hover:bg-blue-50 hover:text-blue-700 w-full"
                  >
                    <Eye className="w-3.5 h-3.5 mr-2" /> View Details
                  </Button>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-14 rounded-[32px] bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-500 p-10 md:p-14 text-center overflow-hidden relative shadow-2xl shadow-blue-500/30"
        >
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-cyan-300/20 blur-2xl" />
          <h3 className="relative text-3xl md:text-4xl font-extrabold text-white">Ready for your Smile Transformation?</h3>
          <p className="relative mt-3 text-white/90 max-w-xl mx-auto">Book a free consultation with our specialists and let's craft your perfect smile together.</p>
          <Button asChild className="relative mt-8 rounded-full h-14 px-8 bg-white text-blue-600 hover:bg-slate-50 shadow-xl">
            <a href="#appointment">Get Started <ArrowRight className="w-4 h-4 ml-2" /></a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}