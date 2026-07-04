'use client';

import Image from 'next/image';
import { Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin, Clock } from 'lucide-react';
import { LOGO_URL, NAV_LINKS, SERVICES } from '@/constants/data';

export default function Footer() {
  return (
    <footer id="footer" className="relative bg-white border-t border-slate-100 overflow-hidden">
      {/* top accent line */}
      <div className="h-1 w-full bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-500" />

      {/* soft background glow, theme-matched */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-blue-100/50 blur-3xl" />
        <div className="absolute -bottom-24 right-0 w-96 h-96 rounded-full bg-cyan-100/50 blur-3xl" />
        <div className="absolute inset-0 bg-gradient-to-b from-sky-50/40 via-white to-white" />
      </div>

      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1: Logo & about */}
          <div>
            <div className="flex items-center gap-2">
              <div className="relative h-11 w-11 rounded-2xl overflow-hidden bg-white ring-1 ring-blue-100">
                <Image src={LOGO_URL} alt="SmileCare" fill className="object-contain p-1" sizes="44px" />
              </div>
              <div className="leading-tight">
                <div className="text-lg font-bold">Smile<span className="text-teal-500">Care</span></div>
                <div className="text-[10px] tracking-[0.2em] text-slate-500 font-medium">DENTAL CLINIC</div>
              </div>
            </div>
            <p className="mt-5 text-sm text-slate-600 leading-relaxed">
              Premium dental care combining advanced technology with a gentle, personal approach. Building healthier, brighter smiles for every family.
            </p>
            <div className="mt-5 flex items-center gap-2">
              {[Facebook, Instagram, Linkedin, Twitter].map((Ic, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-slate-50 hover:bg-gradient-to-br hover:from-blue-600 hover:to-cyan-500 text-slate-500 hover:text-white flex items-center justify-center transition-all">
                  <Ic className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Quick links */}
          <div>
            <h4 className="font-bold text-slate-900 mb-5 relative inline-block">
              Quick Links
              <span className="absolute -bottom-1.5 left-0 h-0.5 w-8 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500" />
            </h4>
            <ul className="space-y-3 text-sm">
              {NAV_LINKS.map((l) => (
                <li key={l.href}><a href={l.href} className="text-slate-600 hover:text-blue-600 transition-colors">{l.label}</a></li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services */}
          <div>
            <h4 className="font-bold text-slate-900 mb-5 relative inline-block">
              Services
              <span className="absolute -bottom-1.5 left-0 h-0.5 w-8 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500" />
            </h4>
            <ul className="space-y-3 text-sm">
              {SERVICES.slice(0, 6).map((s) => (
                <li key={s.title}><a href="#services" className="text-slate-600 hover:text-blue-600 transition-colors">{s.title}</a></li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div>
            <h4 className="font-bold text-slate-900 mb-5 relative inline-block">
              Get In Touch
              <span className="absolute -bottom-1.5 left-0 h-0.5 w-8 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500" />
            </h4>
            <ul className="space-y-4 text-sm text-slate-600">
              <li className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 text-white flex items-center justify-center flex-shrink-0 shadow-sm shadow-blue-500/30"><MapPin className="w-4 h-4" /></span>
                <span>123 Wellness Avenue, Suite 400</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-500 to-cyan-500 text-white flex items-center justify-center flex-shrink-0 shadow-sm shadow-teal-500/30"><Phone className="w-4 h-4" /></span>
                <span>+1 (800) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-purple-500 text-white flex items-center justify-center flex-shrink-0 shadow-sm shadow-violet-500/30"><Mail className="w-4 h-4" /></span>
                <span>hello@smilecare.com</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-gradient-to-br from-rose-500 to-pink-500 text-white flex items-center justify-center flex-shrink-0 shadow-sm shadow-rose-500/30"><Clock className="w-4 h-4" /></span>
                <span>Mon – Sat: 9:00 AM – 8:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <div>© {new Date().getFullYear()} SmileCare Dental Clinic. All rights reserved.</div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}