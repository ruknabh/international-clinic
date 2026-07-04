'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { CalendarDays, Phone, Sparkles, Gift } from 'lucide-react';
import { CTA_IMAGE } from '@/constants/data';

export default function AppointmentCTA() {
  return (
    <section id="appointment" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-[40px] overflow-hidden bg-gradient-to-br from-blue-600 via-violet-600 to-cyan-500 shadow-2xl shadow-blue-500/30"
        >
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-cyan-300/20 blur-3xl" />

          <div className="relative grid lg:grid-cols-2 gap-10 items-center p-10 md:p-16">
            <div className="text-white">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur border border-white/20">
                <Sparkles className="w-3.5 h-3.5" />
                <span className="text-xs font-semibold tracking-wider uppercase">Book Now</span>
              </div>
              <h2 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.05]">
                Your Perfect Smile <span className="italic">Starts Here.</span>
              </h2>
              <p className="mt-5 text-lg text-white/85 max-w-xl">
                Take the first step toward the smile you deserve. Book your free consultation today and experience premium dental care at its finest.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Button asChild size="lg" className="rounded-full h-14 px-8 bg-white text-blue-600 hover:bg-slate-50 hover:-translate-y-0.5 transition-all shadow-xl">
                  <a href="#"><CalendarDays className="w-5 h-5 mr-2" />Book Appointment</a>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-full h-14 px-8 bg-transparent border-2 border-white/60 text-white hover:bg-white/10 hover:text-white hover:border-white">
                  <a href="#"><Phone className="w-5 h-5 mr-2" />Call Clinic</a>
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="relative aspect-[4/5] rounded-[32px] overflow-hidden shadow-2xl">
                <Image src={CTA_IMAGE} alt="Happy patient" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
              </div>
              {/* floating badge */}
              <div className="absolute -top-4 -left-4 md:-left-8 flex items-center gap-3 px-5 py-3 rounded-2xl bg-white shadow-xl">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white">
                  <Gift className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-slate-900 text-sm">Free Consultation</div>
                  <div className="text-xs text-slate-500">For all new patients</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
