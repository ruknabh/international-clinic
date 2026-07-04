'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, MessageSquare, Globe2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const CONTACT_CARDS = [
  {
    icon: MapPin,
    title: 'Visit Our Clinic',
    lines: ['100 Queen St W, Suite 400', 'Toronto, ON M5H 2N2, Canada'],
    color: 'from-blue-500 to-blue-600',
    shadow: 'shadow-blue-500/30',
  },
  {
    icon: Phone,
    title: 'Call Us',
    lines: ['+1 (416) 555-0198', 'Mon – Sat, 9:00 AM – 8:00 PM EST'],
    color: 'from-teal-500 to-cyan-500',
    shadow: 'shadow-teal-500/30',
  },
  {
    icon: Mail,
    title: 'Email Us',
    lines: ['hello@smilecare.com', 'international@smilecare.com'],
    color: 'from-violet-500 to-purple-500',
    shadow: 'shadow-violet-500/30',
  },
  {
    icon: Globe2,
    title: 'International Patients',
    lines: ['Virtual consults available', 'Fly-in treatment plans welcome'],
    color: 'from-rose-500 to-pink-500',
    shadow: 'shadow-rose-500/30',
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', phone: '', message: '' });
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32 bg-gradient-to-b from-sky-50/50 to-white overflow-hidden">
      {/* soft background glows */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-0 -right-24 w-96 h-96 rounded-full bg-cyan-200/30 blur-3xl" />
        <div className="absolute bottom-0 -left-24 w-96 h-96 rounded-full bg-violet-200/30 blur-3xl" />
      </div>

      <div className="container">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-100/70 border border-blue-200">
            <MessageSquare className="w-3.5 h-3.5 text-blue-600" />
            <span className="text-xs font-semibold tracking-wider text-blue-700 uppercase">Get In Touch</span>
          </div>
          <h2 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05]">
            Let's Start Your <span className="gradient-text">Smile Journey</span>
          </h2>
          <p className="mt-5 text-lg text-slate-600">
            Based in the Greater Toronto Area and proud to welcome patients from around the world. Reach out and our team will get back to you within 24 hours.
          </p>
        </div>

        {/* compact combined contact info card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="mt-12 rounded-2xl bg-white border border-slate-100 shadow-md px-5 py-4 sm:px-6 sm:py-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 divide-x divide-slate-100"
        >
          {CONTACT_CARDS.map((c) => (
            <div key={c.title} className="flex items-center gap-3 pl-8 first:pl-0">
              <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${c.color} text-white flex items-center justify-center flex-shrink-0 shadow-sm ${c.shadow}`}>
                <c.icon className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-semibold text-slate-900">{c.title}</div>
                <div className="text-xs text-slate-500">{c.lines[0]}</div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* form + map */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-5 gap-8 items-stretch">
          {/* form, wrapped in a theme gradient box */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 rounded-3xl bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-500 p-[2px] shadow-xl shadow-blue-500/20"
          >
            <div className="h-full rounded-[22px] bg-white/95 backdrop-blur p-6 sm:p-8">
              <h3 className="text-xl font-bold text-slate-900">Send Us a Message</h3>
              <p className="mt-1.5 text-sm text-slate-500">
                Local or visiting from abroad — tell us what you need and we'll reply within 24 hours.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-sm font-medium text-slate-700">Full Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Jane Doe"
                    className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-400 transition-all"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-sm font-medium text-slate-700">Email Address</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="jane@example.com"
                    className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-400 transition-all"
                  />
                </div>

                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <label htmlFor="phone" className="text-sm font-medium text-slate-700">Phone Number (with country code)</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+1 416 555 0198"
                    className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-400 transition-all"
                  />
                </div>

                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <label htmlFor="message" className="text-sm font-medium text-slate-700">Your Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your dental concern or the treatment you're interested in..."
                    className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-400 transition-all resize-none"
                  />
                </div>

                <div className="sm:col-span-2 flex flex-col sm:flex-row items-center gap-4 mt-1">
                  <Button
                    type="submit"
                    className="w-full sm:w-auto rounded-full h-12 px-7 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white shadow-lg shadow-blue-500/30 hover:-translate-y-0.5 transition-all"
                  >
                    <Send className="w-4 h-4 mr-2" /> Send Message
                  </Button>
                  {submitted && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-sm font-medium text-teal-600"
                    >
                      Thanks! We'll be in touch shortly.
                    </motion.span>
                  )}
                </div>
              </form>
            </div>
          </motion.div>

          {/* map */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2 rounded-3xl overflow-hidden shadow-xl shadow-blue-500/5 border border-slate-100 relative min-h-[320px] lg:min-h-0"
          >
            <iframe
              title="SmileCare Dental Clinic location in Toronto, GTA"
              src="https://maps.google.com/maps?q=100%20Queen%20St%20W%2C%20Toronto%2C%20ON%2C%20Canada&t=&z=14&ie=UTF8&iwloc=&output=embed"
              className="absolute inset-0 w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="absolute top-4 left-4 right-4 flex items-center gap-2 pointer-events-none">
              <div className="glass rounded-full border border-white shadow-lg px-4 py-2 flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-blue-600" />
                <span className="text-xs font-semibold text-slate-800">Greater Toronto Area, Canada</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}