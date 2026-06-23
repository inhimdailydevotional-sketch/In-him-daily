import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import {
  BookOpen, Users, Heart, Star, CircleCheck as CheckCircle,
  MessageSquare, Shield, BookMarked, Church, ArrowRight,
} from 'lucide-react';
import EmailForm from '../components/EmailForm';
import Logo from '../components/Logo';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1 },
  }),
};

const included = [
  { icon: BookOpen, label: '7 Complete Devotional Days' },
  { icon: Users, label: 'Adult Version (all 7 days)' },
  { icon: Users, label: 'Teen Version (all 7 days)' },
  { icon: Heart, label: 'Child Version (all 7 days)' },
  { icon: MessageSquare, label: 'Reflection Questions' },
  { icon: BookMarked, label: 'Written Prayers' },
  { icon: CheckCircle, label: 'Daily Confessions' },
];

const trustBadges = [
  { icon: Shield, label: 'Secure Signup' },
  { icon: BookMarked, label: 'Scripture-Centered' },
  { icon: Heart, label: 'Family Discipleship' },
  { icon: Church, label: 'Pastor Approved' },
];

const previewCards = [
  {
    version: 'Adult',
    bg: 'bg-teal-50',
    border: 'border-teal-200',
    badge: 'bg-teal-600 text-white',
    excerpt: 'When Jesus calls himself the Good Shepherd, he is invoking the most radical claim a first-century Jew could make — one that echoes the Lord of Psalm 23...',
  },
  {
    version: 'Teen',
    bg: 'bg-gold-50',
    border: 'border-gold-200',
    badge: 'bg-gold-400 text-teal-900',
    excerpt: "Ever felt like everyone expects you to follow a script you didn't write? Jesus says he's a completely different kind of leader — one who actually lays down his life for you...",
  },
  {
    version: 'Child',
    bg: 'bg-cream-100',
    border: 'border-cream-200',
    badge: 'bg-cream-200 text-teal-700',
    excerpt: "Did you know shepherds in Bible times would sleep at the gate to protect their sheep? That means Jesus stands guard over you every single night...",
  },
];

export default function FreeSample() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-teal-600 pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 80% 20%, #D4A65A 0%, transparent 50%), radial-gradient(circle at 10% 80%, #ffffff 0%, transparent 40%)' }} />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }} className="mb-8 flex justify-center">
            <Logo size="2xl" glow />
          </motion.div>
          <motion.h1 initial="hidden" animate="visible" variants={fadeUp} custom={1} className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 text-balance leading-[1.1]">
            Seven Days of Encountering Jesus Together
          </motion.h1>
          <motion.p initial="hidden" animate="visible" variants={fadeUp} custom={2} className="text-teal-100 text-lg leading-relaxed max-w-xl mx-auto">
            Enter your name and email below — we'll send all three versions straight to your inbox. No payment. No commitment.
          </motion.p>
        </div>
      </section>

      {/* What's included strip */}
      <section className="bg-teal-700 py-4 overflow-x-auto">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-6 justify-center flex-wrap">
            {included.map((item) => (
              <div key={item.label} className="flex items-center gap-2 flex-shrink-0">
                <CheckCircle className="w-4 h-4 text-gold-400" />
                <span className="text-teal-100 text-xs font-medium whitespace-nowrap">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main */}
      <section className="py-20 bg-cream-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">

            {/* Left — what you'll receive */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <motion.h2 variants={fadeUp} custom={0} className="font-display text-2xl sm:text-3xl font-bold text-gray-900 mb-2">What You'll Receive</motion.h2>
              <motion.p variants={fadeUp} custom={1} className="text-gray-500 mb-8 leading-relaxed">
                Your free 7-day sample is a complete experience — not a teaser. Every day includes all three generational versions plus all supporting materials.
              </motion.p>

              <div className="space-y-3 mb-10">
                {included.map((item, i) => (
                  <motion.div key={item.label} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i * 0.08}
                    className="flex items-center gap-4 bg-white rounded-xl p-4 shadow-sm border border-cream-200 hover:shadow-md transition-shadow">
                    <div className="w-9 h-9 rounded-xl bg-teal-50 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-[18px] h-[18px] text-teal-600" />
                    </div>
                    <span className="text-gray-700 text-sm font-medium">{item.label}</span>
                    <CheckCircle className="w-4 h-4 text-teal-400 ml-auto flex-shrink-0" />
                  </motion.div>
                ))}
              </div>

              {/* Sample previews */}
              <motion.div variants={fadeUp} custom={1}>
                <h3 className="font-display font-bold text-gray-900 text-lg mb-4">Preview: Day 1 — The Good Shepherd</h3>
                <div className="space-y-3">
                  {previewCards.map((card, i) => (
                    <motion.div key={card.version} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i * 0.1}
                      className={`rounded-xl border ${card.border} ${card.bg} p-4`}>
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide ${card.badge}`}>{card.version}</span>
                        <span className="text-gray-400 text-xs">John 10:11</span>
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed italic">{card.excerpt}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Right — form */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1} className="lg:sticky lg:top-28 space-y-5">

              {/* Urgency */}
              <div className="bg-gold-50 border border-gold-200 rounded-2xl p-5 text-center">
                <h3 className="font-display text-xl font-bold text-gray-900 mb-1">Start Tonight.</h3>
                <p className="text-gray-600 text-sm leading-relaxed">Your family could have its first shared devotional experience <strong>today</strong>. All three versions arrive in your inbox immediately.</p>
              </div>

              {/* Form card */}
              <div className="bg-teal-600 rounded-2xl p-8 shadow-xl">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2">Yes — Send Me the Free Sample</h2>
                <p className="text-teal-100 text-sm mb-7 leading-relaxed">Join thousands of families encountering Jesus together every day.</p>
                <EmailForm buttonText="Send My Free 7-Day Sample" variant="dark" />

                {/* Trust badges */}
                <div className="mt-5 pt-5 border-t border-teal-500 grid grid-cols-2 gap-2">
                  {trustBadges.map((b) => (
                    <div key={b.label} className="flex items-center gap-1.5">
                      <b.icon className="w-3.5 h-3.5 text-teal-300 flex-shrink-0" />
                      <span className="text-teal-200 text-xs">{b.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social proof */}
              <div className="bg-white rounded-xl p-5 shadow-sm border border-cream-200 text-center">
                <div className="flex justify-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 text-gold-400 fill-current" />)}
                </div>
                <p className="text-gray-600 text-sm italic leading-relaxed">"I downloaded the free sample thinking we'd just try it — we're now on Day 87 as a family."</p>
                <p className="text-gray-400 text-xs mt-2 font-medium">— Parent, Nashville</p>
              </div>

              {/* More info CTA */}
              <div className="text-center">
                <Link to="/devotionals" className="inline-flex items-center gap-1.5 text-teal-600 hover:text-teal-700 text-sm font-medium transition-colors">
                  Learn about the full devotional series <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Scripture */}
      <section className="py-16 bg-white text-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.div variants={fadeUp} custom={0} className="w-10 h-0.5 bg-gold-400 mx-auto mb-6" />
            <motion.blockquote variants={fadeUp} custom={1} className="font-display text-xl sm:text-2xl italic text-gray-700 leading-relaxed">
              "Your word is a lamp to my feet and a light to my path."
            </motion.blockquote>
            <motion.cite variants={fadeUp} custom={2} className="block mt-3 text-gold-500 text-sm font-semibold not-italic">— Psalm 119:105</motion.cite>
          </motion.div>
        </div>
      </section>
    </>
  );
}
