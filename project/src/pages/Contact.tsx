import { useState } from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Mail, Send, CircleCheck as CheckCircle, ChevronDown } from 'lucide-react';
import Logo from '../components/Logo';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1 },
  }),
};

function SocialSvg({ path }: { path: string }) {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d={path} />
    </svg>
  );
}

const socialLinks = [
  { label: 'Instagram', handle: '@inhimdaily', href: 'https://instagram.com/inhimdaily', path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z' },
  { label: 'Facebook', handle: 'In Him Daily', href: 'https://facebook.com/inhimdaily', path: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z' },
  { label: 'YouTube', handle: 'In Him Daily', href: 'https://youtube.com/inhimdaily', path: 'M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z' },
];

const subjects = ['General Inquiry', 'Ministry Partnership', 'Church / Group Order', 'Technical Support', 'Media Request', 'Other'];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <section className="relative bg-cream-100 pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: 'radial-gradient(circle at 70% 40%, #0F5C5C 0%, transparent 60%)' }} />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }} className="mb-8 flex justify-center">
            <Logo size="2xl" glow />
          </motion.div>
          <motion.h1 initial="hidden" animate="visible" variants={fadeUp} custom={0} className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-5">
            We Would Love to Hear from You
          </motion.h1>
          <motion.p initial="hidden" animate="visible" variants={fadeUp} custom={1} className="text-gray-500 text-lg leading-relaxed max-w-xl mx-auto">
            Whether you have a question, a partnership inquiry, or just want to share how In Him Daily has impacted your family — we'd love to connect.
          </motion.p>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Sidebar */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="lg:col-span-1 space-y-8">
              <div>
                <h3 className="font-display font-bold text-gray-900 text-lg mb-4">Contact</h3>
                <div className="space-y-3">
                  {[
                    { label: 'General', email: 'hello@inhimdaily.com' },
                    { label: 'Ministry', email: 'ministry@inhimdaily.com' },
                  ].map((c) => (
                    <a key={c.label} href={`mailto:${c.email}`} className="flex items-center gap-3 group">
                      <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center flex-shrink-0 group-hover:bg-teal-100 transition-colors">
                        <Mail className="w-4 h-4 text-teal-600" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">{c.label}</p>
                        <p className="text-sm text-gray-700 font-medium group-hover:text-teal-600 transition-colors">{c.email}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-display font-bold text-gray-900 text-lg mb-4">Follow Us</h3>
                <div className="space-y-3">
                  {socialLinks.map((s) => (
                    <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 group">
                      <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center flex-shrink-0 group-hover:bg-teal-100 transition-colors text-teal-600">
                        <SocialSvg path={s.path} />
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">{s.label}</p>
                        <p className="text-sm text-gray-700 font-medium group-hover:text-teal-600 transition-colors">{s.handle}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1} className="lg:col-span-2">
              <div className="bg-cream-100 rounded-2xl p-8 border border-cream-200">
                {submitted ? (
                  <div className="text-center py-12">
                    <CheckCircle className="w-16 h-16 text-teal-600 mx-auto mb-5" />
                    <h3 className="font-display text-2xl font-bold text-gray-900 mb-2">Message Sent!</h3>
                    <p className="text-gray-500 leading-relaxed max-w-sm mx-auto">Thank you for reaching out. We'll respond within 1–2 business days.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">Name</label>
                        <input type="text" name="name" value={form.name} onChange={handleChange} required placeholder="Your full name"
                          className="w-full px-4 py-3.5 rounded-xl bg-white border border-gray-200 text-gray-800 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-200 focus:border-teal-400 transition-all" />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">Email</label>
                        <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="your@email.com"
                          className="w-full px-4 py-3.5 rounded-xl bg-white border border-gray-200 text-gray-800 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-200 focus:border-teal-400 transition-all" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">Subject</label>
                      <div className="relative">
                        <select name="subject" value={form.subject} onChange={handleChange} required
                          className="w-full appearance-none px-4 py-3.5 rounded-xl bg-white border border-gray-200 text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-teal-200 focus:border-teal-400 transition-all">
                          <option value="" disabled>Select a subject...</option>
                          {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">Message</label>
                      <textarea name="message" value={form.message} onChange={handleChange} required rows={5} placeholder="Share your question or message..."
                        className="w-full px-4 py-3.5 rounded-xl bg-white border border-gray-200 text-gray-800 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-200 focus:border-teal-400 transition-all resize-none" />
                    </div>
                    <button type="submit" disabled={loading}
                      className="w-full py-4 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-sm transition-all shadow-sm hover:shadow-md flex items-center justify-center gap-2 active:scale-[0.98] disabled:opacity-70">
                      {loading ? <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Send className="w-4 h-4" />}
                      {loading ? 'Sending...' : 'Send Your Message'}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Church section */}
      <section className="py-20 bg-cream-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.h2 variants={fadeUp} custom={0} className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Using In Him Daily with Your Church or Ministry?</motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-gray-500 leading-relaxed max-w-2xl mx-auto mb-8">
              In Him Daily is already being used in churches, small groups, Sunday schools, and youth ministries around the world. For group subscriptions or bulk orders, reach out to{' '}
              <a href="mailto:ministry@inhimdaily.com" className="text-teal-600 hover:underline font-medium">ministry@inhimdaily.com</a>.
            </motion.p>
            <motion.div variants={fadeUp} custom={2} className="grid sm:grid-cols-3 gap-5">
              {[
                { label: 'Churches', desc: 'Congregation-wide devotional programs' },
                { label: 'Small Groups', desc: 'Weekly group study and discussion' },
                { label: 'Youth Ministry', desc: "Teen and children's combined programs" },
              ].map((item) => (
                <div key={item.label} className="bg-white rounded-xl p-5 shadow-sm border border-cream-200">
                  <h4 className="font-display font-bold text-gray-800 mb-1.5">{item.label}</h4>
                  <p className="text-gray-500 text-sm">{item.desc}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
