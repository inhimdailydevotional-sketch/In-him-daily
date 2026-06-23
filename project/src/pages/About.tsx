import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { ChevronRight, Heart, BookOpen, Users, Shield } from 'lucide-react';
import Logo from '../components/Logo';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1 },
  }),
};

const beliefs = [
  { icon: BookOpen, title: 'Scripture is Living and Active', desc: 'We believe that the Word of God is alive, active, and sharper than any two-edged sword. Every devotional begins and ends with scripture.' },
  { icon: Heart, title: 'The Family is Sacred', desc: "We believe the family is God's first and most enduring institution. Our mission is to help families grow in Christ together, not in parallel." },
  { icon: Users, title: 'Every Generation Matters', desc: 'From the youngest child to the oldest grandparent, every generation carries unique capacity to encounter Jesus in transformative ways.' },
  { icon: Shield, title: 'Jesus is Enough', desc: 'Our devotionals have one aim: to introduce every reader to the person of Jesus Christ — his names, his encounters, his grace, and his truth.' },
];

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-teal-600 pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 20% 80%, #D4A65A 0%, transparent 50%)' }} />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }} className="mb-8 flex justify-center">
            <Logo size="2xl" glow />
          </motion.div>
          <motion.h1 initial="hidden" animate="visible" variants={fadeUp} custom={1} className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-5 text-balance">
            A Ministry Built for Every Generation
          </motion.h1>
          <motion.p initial="hidden" animate="visible" variants={fadeUp} custom={2} className="text-teal-100 text-lg leading-relaxed max-w-2xl mx-auto">
            In Him Daily began with a single conviction: that families who encounter Jesus together are changed together.
          </motion.p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
              <img
                src="https://images.pexels.com/photos/3791136/pexels-photo-3791136.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Family reading together"
                width="800"
                height="533"
                className="rounded-2xl shadow-lg w-full object-cover h-80 lg:h-96"
                loading="lazy"
              />
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}>
              <p className="text-teal-600 text-xs font-bold tracking-widest uppercase mb-3">How It Began</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-5">How In Him Daily Began</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>It started with a family table — and a problem many families know well. An eight-year-old with a children's Bible. A teenager barely tolerating a devotional written for adults. Parents hungry for depth. Three generations in the same room, but worlds apart spiritually.</p>
                <p>We believed there had to be a better way — a devotional system that could hold theological depth, adolescent relevance, and childhood wonder at the same time, shaped around the same scripture, the same Jesus, the same day.</p>
                <p>In Him Daily was born. One encounter. Three generations. Every day.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Beliefs */}
      <section className="py-20 bg-cream-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-14">
            <motion.h2 variants={fadeUp} custom={0} className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-3">What We Believe</motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-gray-500 max-w-xl mx-auto">These convictions shape every devotional we write.</motion.p>
          </motion.div>
          <div className="grid sm:grid-cols-2 gap-6">
            {beliefs.map((b, i) => (
              <motion.div key={b.title} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i * 0.1}
                className="bg-white rounded-2xl p-7 shadow-sm border border-cream-200 hover:shadow-md transition-shadow flex gap-5">
                <div className="w-11 h-11 rounded-xl bg-teal-50 flex items-center justify-center flex-shrink-0">
                  <b.icon className="w-5 h-5 text-teal-600" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-gray-900 text-lg mb-1.5">{b.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{b.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Library */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-14">
            <motion.h2 variants={fadeUp} custom={0} className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-3">The In Him Daily Library</motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-gray-500 max-w-xl mx-auto">Two complete series. 240 days of encountering Jesus together.</motion.p>
          </motion.div>
          <div className="grid sm:grid-cols-2 gap-6 mb-10">
            {[
              { count: '120 Devotionals', title: 'I AM — 120 Names of Jesus', desc: 'A journey through every name of Jesus in scripture.', accent: 'bg-teal-50 text-teal-600' },
              { count: '120 Encounters', title: 'Full of Grace and Truth', desc: 'Real people who met Jesus — and were changed forever.', accent: 'bg-gold-50 text-gold-600' },
            ].map((s, i) => (
              <motion.div key={s.title} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i}
                className="bg-cream-100 rounded-2xl p-7 border border-cream-200">
                <span className={`text-xs font-semibold tracking-wide uppercase px-2.5 py-1 rounded-full ${s.accent}`}>{s.count}</span>
                <h3 className="font-display font-bold text-xl text-gray-900 mt-3 mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center">
            <Link to="/devotionals" className="inline-flex items-center gap-2 px-8 py-4 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-sm transition-all shadow-md hover:shadow-lg">
              Explore the Devotionals <ChevronRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-teal-600 text-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.h2 variants={fadeUp} custom={0} className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">Begin today — completely free.</motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-teal-100 mb-8 leading-relaxed">Experience seven days of In Him Daily with your family before committing. All three versions included.</motion.p>
            <motion.div variants={fadeUp} custom={2}>
              <Link to="/free-sample" className="inline-flex items-center gap-2 px-8 py-4 bg-gold-400 hover:bg-gold-500 text-teal-900 font-bold rounded-xl text-sm transition-all shadow-md hover:shadow-lg">
                Get Your Free 7-Day Sample <ChevronRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
