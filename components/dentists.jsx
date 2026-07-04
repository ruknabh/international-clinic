'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Award, Users, Clock, Star, GraduationCap, Facebook, Linkedin, Instagram, ArrowRight, Bluetooth as Tooth, Sparkles, Activity, Smile } from 'lucide-react';
import { DENTISTS } from '@/constants/data';
import { Button } from '@/components/ui/button';

const iconMap = { Tooth, Sparkles, Activity, Smile };

export default function Dentists() {
  return (
    <section id="dentists" className="relative py-24 lg:py-32 overflow-hidden">
      {/* soft radial gradients */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-sky-50/60 via-violet-50/40 to-white" />
        <div className="absolute top-40 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full bg-violet-200/30 blur-3xl" />
      </div>

      {/* floating badges */}
      <div className="pointer-events-none absolute inset-0 -z-0">
        <FloatingBadge className="top-24 left-6 md:left-16" icon={<Clock className="w-5 h-5 text-violet-500" />} title="20+" subtitle="Years of Excellence" delay={0.1} />
        <FloatingBadge className="top-32 right-6 md:right-16" icon={<Award className="w-5 h-5 text-blue-500" />} title="10000+" subtitle="Happy Patients" delay={0.2} />
      </div>

      <div className="container relative">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-100/70 border border-violet-200">
            <Users className="w-3.5 h-3.5 text-violet-600" />
            <span className="text-xs font-semibold tracking-wider text-violet-700 uppercase">Our Experts</span>
          </div>
          <h2 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05]">
            Meet Our
            <span className="block bg-gradient-to-r from-violet-600 via-blue-600 to-blue-500 bg-clip-text text-transparent italic font-black">Dental Specialists</span>
          </h2>
          <p className="mt-5 text-lg text-slate-600">
            Our team of highly qualified and experienced dentists is dedicated to providing you with the best possible care.
          </p>
          <div className="mt-6 mx-auto w-24 h-1.5 rounded-full bg-gradient-to-r from-violet-500 to-blue-500" />
        </div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {DENTISTS.map((d, i) => {
            const BadgeIcon = iconMap[d.icon] || Sparkles;
            return (
              <motion.div
                key={d.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group rounded-3xl bg-white border border-slate-100 shadow-md hover:shadow-2xl hover:shadow-violet-500/10 hover:-translate-y-2 transition-all duration-500 overflow-hidden"
              >
                <div className={`relative aspect-[4/5] rounded-t-3xl bg-gradient-to-br ${d.cardTint} overflow-hidden`}>
                  <Image
                    src={d.image}
                    alt={d.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* top-right badge */}
                  <div className={`absolute top-4 right-4 w-11 h-11 rounded-full bg-gradient-to-br ${d.badgeGradient} text-white flex items-center justify-center shadow-lg shadow-black/10`}>
                    <BadgeIcon className="w-5 h-5" />
                  </div>
                  {/* bottom-left specialization pill */}
                  <div className={`absolute bottom-4 left-4 px-4 py-1.5 rounded-full text-xs font-semibold text-white bg-gradient-to-r ${d.badgeGradient} shadow-lg`}>
                    {d.badge}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900">{d.name}</h3>
                  <p className={`mt-1 font-medium bg-gradient-to-r ${d.badgeGradient} bg-clip-text text-transparent`}>{d.role}</p>

                  <ul className="mt-5 space-y-3 text-sm text-slate-600">
                    <li className="flex items-center gap-3"><IconPill accent={d.accent}><Clock className="w-3.5 h-3.5" /></IconPill>{d.experience}</li>
                    <li className="flex items-center gap-3"><IconPill accent={d.accent}><Star className="w-3.5 h-3.5" /></IconPill>{d.specialty}</li>
                    <li className="flex items-center gap-3"><IconPill accent={d.accent}><GraduationCap className="w-3.5 h-3.5" /></IconPill>{d.education}</li>
                  </ul>

                  <div className="mt-6 flex items-center gap-2">
                    {[Facebook, Linkedin, Instagram].map((Ic, k) => (
                      <button key={k} className={`w-9 h-9 rounded-full bg-slate-50 hover:bg-gradient-to-br ${d.badgeGradient} text-slate-500 hover:text-white flex items-center justify-center transition-all`}>
                        <Ic className="w-4 h-4" />
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* bottom banner CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-14 rounded-3xl bg-gradient-to-r from-violet-500/90 via-blue-500/90 to-cyan-500/90 p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl shadow-violet-500/20"
        >
          <div className="flex items-center gap-4 text-white">
            <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <div className="font-bold text-lg">Personalized care from specialists who truly care.</div>
              <div className="text-white/80 text-sm">Book a consultation with our expert team today.</div>
            </div>
          </div>
          <Button asChild className="rounded-full bg-white hover:bg-slate-50 text-blue-600 h-12 px-6 shadow-lg">
            <a href="#appointment">Book Appointment <ArrowRight className="w-4 h-4 ml-2" /></a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

function FloatingBadge({ className, icon, title, subtitle, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6 }}
      className={`absolute hidden md:flex flex-col items-center gap-1 px-5 py-4 rounded-3xl bg-white/80 backdrop-blur-xl border border-white shadow-xl ${className}`}
    >
      <div className="w-9 h-9 rounded-xl bg-violet-100 flex items-center justify-center">{icon}</div>
      <div className="font-bold text-slate-900 text-lg leading-none mt-1">{title}</div>
      <div className="text-[11px] text-slate-500 leading-tight text-center">{subtitle}</div>
    </motion.div>
  );
}

function IconPill({ children, accent }) {
  const colors = {
    violet: 'bg-violet-100 text-violet-600',
    blue: 'bg-blue-100 text-blue-600',
  };
  return <span className={`w-7 h-7 rounded-full flex items-center justify-center ${colors[accent] || colors.blue}`}>{children}</span>;
}
