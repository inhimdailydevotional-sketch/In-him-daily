import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import {
  Church, GraduationCap, Heart,
  ChevronRight, CircleCheck as CheckCircle, Star,
  Mail, Send, CircleCheck,
} from 'lucide-react';
import Logo from '../components/Logo';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1 },
  }),
};

const churchBenefits = [
  'Congregation-wide devotional programs',
  'Same scripture read by every age group simultaneously',
  'Family discipleship built into weekly rhythms',
  'Small group and Sunday school ready',
  'Youth ministry integration',
  'Sermon series companion resource',
];

const schoolBenefits = [
  'Morning devotional program for all grades',
  'Staff and student devotional alignment',
  'Bible class supplementary material',
  'Chapel and assembly resource',
  'Parent engagement tool',
  'Academically structured and age-appropriate',
];

const ministryBenefits = [
  'Family camp and retreat programs',
  'Parent discipleship alongside children',
  'Multi-generational small group tool',
  'Home fellowship group resource',
  'Weekend family ministry program',
  'Ongoing family follow-up tool',
];

const partnerTestimonials = [
  {
    name: 'Pastor James O.',
    role: 'Senior Pastor',
    location: 'Lagos, Nigeria',
    quote: "We introduced In Him Daily across our entire congregation and it transformed our family discipleship culture. Parents tell me their children are now leading morning devotions.",
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&fit=crop',
  },
  {
    name: 'Principal Ruth A.',
    role: 'Christian School Principal',
    location: 'Nairobi, Kenya',
    quote: "Our school uses In Him Daily as our morning devotional. Every student — from kindergarten to Grade 12 — reads from the same scripture. It has changed our school culture completely.",
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&fit=crop',
  },
  {
    name: 'Minister Tunde B.',
    role: 'Family Ministry Director',
    location: 'Abuja, Nigeria',
    quote: "In Him Daily gave us a tool that actually brings families together. The three-version system is genius — parents and kids are finally having real conversations about scripture.",
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&fit=crop',
  },
];

const subjects = ['Church Partnership', 'School Program', 'Family Ministry', 'Bulk Order Inquiry', 'Book a Conversation', 'Other'];

export default function ChurchesSchools() {
  const [form, setForm] = useState({ name: '', email: '', organization: '', subject: '', message: '' });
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
      <section className="relative bg-teal-600 pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle at 80% 20%, #D4A65A 0%, transparent 50%), radial-gradient(circle at 10% 80%, #ffffff 0%, transparent 40%)',
        }} />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }} className="mb-8 flex justify-center">
            <Logo size="2xl" glow />
          </motion.div>
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0} className="flex justify-center gap-3 mb-6">
            <span className="px-3 py-1.5 bg-white/15 rounded-full text-teal-100 text-xs font-semibold border border-white/20">For Churches</span>
            <span className="px-3 py-1.5 bg-white/15 rounded-full text-teal-100 text-xs font-semibold border border-white/20">For Schools</span>
            <span className="px-3 py-1.5 bg-white/15 rounded-full text-teal-100 text-xs font-semibold border border-white/20">For Ministries</span>
          </motion.div>
          <motion.h1 initial="hidden" animate="visible" variants={fadeUp} custom={1} className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-5 text-balance leading-[1.1]">
            Equip Your Entire Community with One Daily Encounter
          </motion.h1>
          <motion.p initial="hidden" animate="visible" variants={fadeUp} custom={2} className="text-teal-100 text-lg leading-relaxed max-w-2xl mx-auto mb-8">
            In Him Daily is already being used by churches, Christian schools, and family ministries around the world — bringing every generation together around the same scripture, every day.
          </motion.p>
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={3} className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="#inquiry"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gold-400 hover:bg-gold-500 text-teal-900 font-bold rounded-xl text-sm transition-all shadow-md hover:shadow-lg">
              Book a Conversation <ChevronRight className="w-4 h-4" />
            </a>
            <Link to="/free-sample"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl text-sm border border-white/20 hover:border-white/40 transition-all">
              Download Free Sample
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-teal-700 py-5">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: '100+', label: 'Partner Churches' },
              { value: '50+', label: 'Partner Schools' },
              { value: '10,000+', label: 'Families Reached' },
              { value: '6', label: 'Countries' },
            ].map((s) => (
              <div key={s.label}>
                <div className="font-display font-bold text-xl text-white">{s.value}</div>
                <div className="text-teal-300 text-xs tracking-wide mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
            <motion.p variants={fadeUp} custom={0} className="text-teal-600 text-xs font-bold tracking-widest uppercase mb-3">Three Contexts</motion.p>
            <motion.h2 variants={fadeUp} custom={1} className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Built for Every Ministry Context
            </motion.h2>
            <motion.p variants={fadeUp} custom={2} className="text-gray-500 max-w-xl mx-auto">
              Whether you lead a congregation, a school, or a family ministry — In Him Daily adapts to your context and community.
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Church, title: 'For Churches', desc: 'Build a congregation-wide devotional culture where every family — from nursery to seniors — reads the same scripture every day.', benefits: churchBenefits, accent: 'teal' },
              { icon: GraduationCap, title: 'For Schools', desc: 'Give your students a structured, age-appropriate morning devotional that aligns every classroom with the same Word of God.', benefits: schoolBenefits, accent: 'gold' },
              { icon: Heart, title: 'For Family Ministries', desc: "Empower your family ministry with a tool designed to disciple parents, teenagers, and children simultaneously — at home and in church.", benefits: ministryBenefits, accent: 'teal' },
            ].map((block, i) => (
              <motion.div
                key={block.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i * 0.15}
                className="bg-cream-50 rounded-2xl border border-cream-200 overflow-hidden hover:shadow-lg transition-all duration-300"
              >
                <div className={`p-7 ${block.accent === 'gold' ? 'bg-gold-50 border-b border-gold-200' : 'bg-teal-50 border-b border-teal-100'}`}>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${block.accent === 'gold' ? 'bg-gold-100' : 'bg-teal-100'}`}>
                    <block.icon className={`w-6 h-6 ${block.accent === 'gold' ? 'text-gold-600' : 'text-teal-600'}`} />
                  </div>
                  <h3 className="font-display font-bold text-xl text-gray-900 mb-2">{block.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{block.desc}</p>
                </div>
                <div className="p-7">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">What's included</p>
                  <ul className="space-y-2.5">
                    {block.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <CheckCircle className="w-4 h-4 text-teal-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-600 text-sm">{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works for churches */}
      <section className="py-24 bg-cream-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
              <p className="text-teal-600 text-xs font-bold tracking-widest uppercase mb-4">The Partnership Model</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-5 leading-tight">
                A congregation that reads together grows together.
              </h2>
              <div className="space-y-5 mb-8">
                {[
                  { num: '01', title: 'Choose your program', desc: 'Select Series One, Series Two, or both. We can customize a starting plan for your congregation size.' },
                  { num: '02', title: 'Equip your families', desc: 'Each family receives all three generational versions — adult, teen, and child — for the same daily reading.' },
                  { num: '03', title: 'Build the rhythm', desc: 'Daily devotionals naturally become a family tradition. Small group discussions, sermon series, and Sunday services all align.' },
                  { num: '04', title: 'Watch your community transform', desc: 'Families report deeper conversations, stronger faith foundations, and an increased hunger for scripture.' },
                ].map((step) => (
                  <div key={step.num} className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-teal-600 text-white flex items-center justify-center text-xs font-bold">{step.num}</div>
                    <div>
                      <h4 className="font-semibold text-gray-800 text-sm mb-1">{step.title}</h4>
                      <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <a href="#inquiry"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-sm transition-all shadow-sm hover:shadow-md">
                Start a Partnership <ChevronRight className="w-4 h-4" />
              </a>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}>
              <img
                src="https://images.pexels.com/photos/8815047/pexels-photo-8815047.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Church family together"
                width="800"
                height="533"
                className="rounded-2xl shadow-lg w-full object-cover h-[420px]"
                loading="lazy"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-12">
            <motion.p variants={fadeUp} custom={0} className="text-teal-600 text-xs font-bold tracking-widest uppercase mb-3">Partner Stories</motion.p>
            <motion.h2 variants={fadeUp} custom={1} className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              What Ministry Leaders Are Saying
            </motion.h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {partnerTestimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i * 0.15}
                className="bg-cream-50 rounded-2xl p-7 border border-cream-200 hover:shadow-md transition-shadow"
              >
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 text-gold-400 fill-current" />)}
                </div>
                <p className="text-gray-700 leading-relaxed italic mb-6 text-sm">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} width="44" height="44" className="w-11 h-11 rounded-full object-cover ring-2 ring-teal-100" loading="lazy" />
                  <div>
                    <div className="font-semibold text-gray-800 text-sm">{t.name}</div>
                    <div className="text-gray-400 text-xs">{t.role}</div>
                    <div className="text-teal-500 text-xs">{t.location}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry Form */}
      <section id="inquiry" className="py-24 bg-cream-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-12">
            <motion.p variants={fadeUp} custom={0} className="text-teal-600 text-xs font-bold tracking-widest uppercase mb-3">Get in Touch</motion.p>
            <motion.h2 variants={fadeUp} custom={1} className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Book a Conversation
            </motion.h2>
            <motion.p variants={fadeUp} custom={2} className="text-gray-500 max-w-xl mx-auto leading-relaxed">
              Whether you're a pastor exploring a congregation-wide program, a school principal, or a ministry leader — we'd love to learn about your community and explore how In Him Daily can serve you.
            </motion.p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}
            className="bg-white rounded-2xl p-8 sm:p-10 border border-cream-200 shadow-sm">
            {submitted ? (
              <div className="text-center py-12">
                <CircleCheck className="w-16 h-16 text-teal-600 mx-auto mb-5" />
                <h3 className="font-display text-2xl font-bold text-gray-900 mb-2">Message Received!</h3>
                <p className="text-gray-500 leading-relaxed max-w-sm mx-auto">Thank you for reaching out. We'll be in touch within 1–2 business days to schedule a conversation.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">Your Name</label>
                    <input type="text" name="name" value={form.name} onChange={handleChange} required placeholder="Your full name"
                      className="w-full px-4 py-3.5 rounded-xl bg-cream-50 border border-gray-200 text-gray-800 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-200 focus:border-teal-400 transition-all" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">Email Address</label>
                    <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="your@email.com"
                      className="w-full px-4 py-3.5 rounded-xl bg-cream-50 border border-gray-200 text-gray-800 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-200 focus:border-teal-400 transition-all" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">Organization / Church / School</label>
                  <input type="text" name="organization" value={form.organization} onChange={handleChange} placeholder="Name of your church or institution"
                    className="w-full px-4 py-3.5 rounded-xl bg-cream-50 border border-gray-200 text-gray-800 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-200 focus:border-teal-400 transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">How can we help?</label>
                  <div className="relative">
                    <select name="subject" value={form.subject} onChange={handleChange} required
                      className="w-full appearance-none px-4 py-3.5 rounded-xl bg-cream-50 border border-gray-200 text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-teal-200 focus:border-teal-400 transition-all">
                      <option value="" disabled>Select a category...</option>
                      {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                    <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none rotate-90" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">Tell us about your community</label>
                  <textarea name="message" value={form.message} onChange={handleChange} required rows={4} placeholder="Share a bit about your church, school, or ministry and what you're hoping In Him Daily could do for your community..."
                    className="w-full px-4 py-3.5 rounded-xl bg-cream-50 border border-gray-200 text-gray-800 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-200 focus:border-teal-400 transition-all resize-none" />
                </div>
                <button type="submit" disabled={loading}
                  className="w-full py-4 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-sm transition-all shadow-sm hover:shadow-md flex items-center justify-center gap-2 active:scale-[0.98] disabled:opacity-70">
                  {loading ? <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Send className="w-4 h-4" />}
                  {loading ? 'Sending...' : 'Book a Conversation'}
                </button>
                <div className="flex items-center justify-center gap-1.5 pt-1">
                  <Mail className="w-3.5 h-3.5 text-gray-400" />
                  <p className="text-xs text-gray-400 text-center">
                    Or email us directly at <a href="mailto:ministry@inhimdaily.com" className="text-teal-600 hover:underline">ministry@inhimdaily.com</a>
                  </p>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-teal-600 text-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.h2 variants={fadeUp} custom={0} className="font-display text-3xl font-bold text-white mb-4">
              Start with the free 7-day sample.
            </motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-teal-100 mb-8 leading-relaxed">
              Download all three versions and experience In Him Daily with your team before committing to a partnership program.
            </motion.p>
            <motion.div variants={fadeUp} custom={2}>
              <Link to="/free-sample" className="inline-flex items-center gap-2 px-8 py-4 bg-gold-400 hover:bg-gold-500 text-teal-900 font-bold rounded-xl text-sm transition-all shadow-md hover:shadow-lg">
                Download Free Sample <ChevronRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
