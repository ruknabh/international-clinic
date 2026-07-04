'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Camera } from 'lucide-react';
import { GALLERY } from '@/constants/data';

export default function Gallery() {
  return (
    <section id="gallery" className="relative py-24 lg:py-32 bg-white overflow-hidden">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-100/70 border border-cyan-200">
            <Camera className="w-3.5 h-3.5 text-cyan-600" />
            <span className="text-xs font-semibold tracking-wider text-cyan-700 uppercase">Our Clinic</span>
          </div>
          <h2 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05]">
            A Space Designed for <span className="gradient-text">Your Comfort</span>
          </h2>
          <p className="mt-5 text-lg text-slate-600">Modern facilities, state-of-the-art equipment and a warm, welcoming environment.</p>
        </div>

        <div className="mt-14 grid grid-flow-dense grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 auto-rows-[140px] sm:auto-rows-[170px] md:auto-rows-[200px] lg:auto-rows-[220px] gap-3 md:gap-4">
          {GALLERY.map((g, i) => {
            // Map each span type to responsive col/row spans so squares, verticals,
            // horizontals and big tiles all rearrange cleanly on any screen size.
            const spanClasses =
              g.span === 'big'
                ? 'col-span-2 row-span-2'
                : g.span === 'wide'
                ? 'col-span-2 row-span-1'
                : g.span === 'tall'
                ? 'col-span-1 row-span-2'
                : 'col-span-1 row-span-1';

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: (i % 6) * 0.06 }}
                className={`group relative rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-shadow ${spanClasses}`}
              >
                <Image
                  src={g.src}
                  alt={g.label}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/0 to-black/0 opacity-70 group-hover:opacity-90 transition-opacity" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-white/95 text-slate-800 shadow">
                    {g.label}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}