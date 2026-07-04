'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles, Wrench, Star, Activity, Smile, HeartHandshake, Layers, AlarmClock } from 'lucide-react';
import { SERVICES } from '@/constants/data';

const iconMap = { Sparkles, Wrench, Star, Activity, Smile, HeartHandshake, Layers, AlarmClock };

export default function Services() {
  return (
    <section id="services" className="relative py-24 lg:py-32 overflow-hidden bg-gradient-to-b from-white via-sky-50/50 to-white">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span className="text-xs font-semibold tracking-wider text-blue-700 uppercase">Our Services</span>
          </div>
          <h2 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
            Complete Care For Your <span className="gradient-text">Perfect Smile</span>
          </h2>
          <p className="mt-5 text-lg text-slate-600">
            From routine check-ups to advanced cosmetic dentistry, we offer a full spectrum of premium dental treatments under one roof.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((s, i) => {
            const Icon = iconMap[s.icon] || Sparkles;
            return (
              <motion.a
                key={s.title}
                href="#appointment"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
                className="group relative rounded-3xl bg-white p-7 border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-1.5 transition-all duration-300 overflow-hidden"
              >
                {/* gradient border glow on hover */}
                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${s.gradient} opacity-0 group-hover:opacity-[0.06] transition-opacity`} />
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${s.gradient} flex items-center justify-center text-white shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-slate-900">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{s.desc}</p>
                <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 group-hover:text-blue-700">
                  Learn more
                  <div className="w-8 h-8 rounded-full bg-blue-50 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center transition-all">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
