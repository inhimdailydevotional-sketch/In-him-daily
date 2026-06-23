import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import {
  Star, BookOpen, Users, Heart, Shield, ChevronRight,
  CircleCheck as CheckCircle, ArrowRight, BookMarked,
  MessageSquare, Sparkles, Church,
} from 'lucide-react';
import EmailForm from '../components/EmailForm';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1 },
  }),
};

const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: (i = 0) => ({
    opacity: 1,
    transition: { duration: 0.5, delay: i * 0.08 },
  }),
};

const testimonials = [
  {
    name: 'Sarah M.',
    role: 'Mother of Three',
    location: 'Nashville, TN',
    quote: 'These devotionals transformed our family prayer time. We finally found something that works for all ages at once.',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&fit=crop',
    category: 'Parent',
  },
  {
    name: 'Pastor David K.',
    role: 'Father & Lead Pastor',
    location: 'Atlanta, GA',
    quote: "My teenagers actually look forward to reading them. I recommend In Him Daily to every family in my congregation.",
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&fit=crop',
    category: 'Pastor',
  },
  {
    name: 'Grace W.',
    role: 'Grandmother',
    location: 'Lagos, Nigeria',
    quote: 'Simple, biblical and encouraging every morning. It brings our whole family together even from a distance.',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&fit=crop',
    category: 'Grandparent',
  },
  {
    name: 'Marcus T.',
    role: 'Youth Leader',
    location: 'Dallas, TX',
    quote: "We use In Him Daily in our youth group — the teens version is honest, relevant, and deeply scriptural.",
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&fit=crop',
    category: 'Teenager',
  },
];

const metrics = [
  { value: '10,000+', label: 'Families Reached' },
  { value: '50,000+', label: 'Downloads' },
  { value: '240', label: 'Days of Devotionals' },
];

const howItWorks = [
  { step: '01', icon: BookOpen, title: 'Read the same scripture passage', desc: 'Every family member opens to the same passage that morning — one scripture, one focus, one Jesus.' },
  { step: '02', icon: Users, title: 'Adults read the adult devotional', desc: 'Deep theological reflection written for mature faith, with rich context and application.' },
  { step: '03', icon: Sparkles, title: 'Teens read the teen devotional', desc: 'Relevant, honest, age-appropriate truth that meets teenagers exactly where they are.' },
  { step: '04', icon: Heart, title: 'Children read the child devotional', desc: 'Wonder-filled language that makes Jesus real and exciting for young hearts and minds.' },
  { step: '05', icon: MessageSquare, title: 'Reflect, pray, and discuss together', desc: 'Guided questions, written prayers, and daily confessions bring the whole family into one conversation.' },
];

const previewDays = [
  {
    version: 'Adult',
    accent: 'teal',
    badge: 'bg-teal-600 text-white',
    border: 'border-teal-200',
    bg: 'bg-teal-50',
    scripture: 'John 10:11',
    verse: '"I am the good shepherd. The good shepherd lays down his life for the sheep."',
    reflection: 'Where in your life are you being called to follow the voice of the Good Shepherd over the noise of the world?',
    prayer: 'Lord Jesus, You are my Good Shepherd. Teach me to hear Your voice above all others...',
    text: 'The image of a shepherd was not romantic in Jesus\'s time — it was dangerous, lowly work. When Jesus says "I am the Good Shepherd," he is claiming something radical...',
  },
  {
    version: 'Teen',
    accent: 'gold',
    badge: 'bg-gold-400 text-teal-900',
    border: 'border-gold-200',
    bg: 'bg-gold-50',
    scripture: 'John 10:11',
    verse: '"I am the good shepherd. The good shepherd lays down his life for the sheep."',
    reflection: 'Be real: what "voices" are you following right now — social media, friends, fear? What would it look like to choose Jesus\'s voice instead?',
    prayer: 'Jesus, I want to hear Your voice clearly today. Help me tune out the noise...',
    text: 'Have you ever felt like you were just following the crowd — not even sure why? Jesus claims to be a completely different kind of leader...',
  },
  {
    version: 'Child',
    accent: 'cream',
    badge: 'bg-cream-200 text-teal-700',
    border: 'border-cream-200',
    bg: 'bg-cream-100',
    scripture: 'John 10:11',
    verse: '"I am the good shepherd. The good shepherd lays down his life for the sheep."',
    reflection: 'A shepherd takes care of every single sheep. How does it feel to know Jesus takes care of YOU like that?',
    prayer: 'Dear Jesus, thank You for being my shepherd. Help me follow You every day...',
    text: "Do you know what a shepherd does? They make sure every single sheep is safe, fed, and never lost. Jesus says that's exactly how He loves you!",
  },
];

const trustBadges = [
  { icon: Shield, label: 'Secure Signup' },
  { icon: BookMarked, label: 'Scripture-Centered' },
  { icon: Heart, label: 'Family Discipleship' },
  { icon: Church, label: 'Pastor Approved' },
];

const benefits = [
  'One scripture passage — three generational versions',
  'Reflection questions for every age group',
  'Written prayers and daily confessions',
  '120 devotionals per series',
];

export default function Home() {
  return (
    <>
      {/* ─── HERO ─── */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-teal-700 via-teal-600 to-teal-500 pt-20 pb-10">
        <div className="absolute inset-0 opacity-[0.06]" style={{
          backgroundImage: 'radial-gradient(circle at 15% 85%, #D4A65A 0%, transparent 50%), radial-gradient(circle at 85% 10%, #ffffff 0%, transparent 40%), radial-gradient(circle at 50% 50%, #0A4747 0%, transparent 70%)',
        }} />
        {/* Decorative cross */}
        <div className="absolute right-0 top-0 bottom-0 w-1/2 pointer-events-none hidden lg:block">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 opacity-[0.04]">
            <div className="absolute inset-x-[46%] inset-y-0 bg-white rounded-full" />
            <div className="absolute inset-y-[46%] inset-x-0 bg-white rounded-full" />
          </div>
        </div>

        <div className="relative w-full max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-120px)]">
            {/* Left */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-teal-100 text-xs font-semibold tracking-wide mb-6"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-gold-400 inline-block" />
                Every Generation. One Jesus. Every Day.
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="font-display text-4xl sm:text-5xl xl:text-6xl font-bold text-white mb-6 leading-[1.1]"
              >
                Daily devotionals for your whole family — every generation together.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-teal-100 text-lg leading-relaxed mb-8 max-w-xl"
              >
                Written for adults, teenagers, and children from the same scripture passage — so every member of your family grows together in Christ, every single day.
              </motion.p>

              {/* Trust indicators */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="grid grid-cols-2 gap-2 mb-8 max-w-sm"
              >
                {['Scripture-Centered', 'Family-Focused', 'Church-Friendly', 'Free Sample Available'].map((t) => (
                  <div key={t} className="flex items-center gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-gold-400 flex-shrink-0" />
                    <span className="text-teal-100 text-xs font-medium">{t}</span>
                  </div>
                ))}
              </motion.div>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex flex-col sm:flex-row gap-3"
              >
                <Link
                  to="/free-sample"
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-gold-400 hover:bg-gold-500 text-teal-900 font-bold text-sm rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 active:scale-[0.97]"
                >
                  Get Free 7-Day Sample
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/devotionals"
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm rounded-xl border border-white/20 hover:border-white/40 transition-all duration-200"
                >
                  Explore Devotionals
                </Link>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="text-teal-300 text-xs mt-3"
              >
                No spam. Unsubscribe anytime. Free forever.
              </motion.p>
            </div>

            {/* Right — logo + product stack */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="hidden lg:flex flex-col items-center justify-center gap-8"
            >
              {/* Logo hero mark */}
              <motion.div
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex items-center justify-center"
              >
                <div className="absolute inset-0 rounded-full bg-white/10 blur-3xl scale-150 pointer-events-none" />
                <img
                  src="/ChatGPT_Image_Jun_12,_2026,_11_01_49_PM.png"
                  alt="In Him Daily"
                  className="relative w-56 h-56 object-contain drop-shadow-2xl"
                />
              </motion.div>

              <div className="relative w-full max-w-md">
                {/* Child card (back) */}
                <div className="absolute top-8 -right-4 left-8 bg-cream-100 rounded-2xl p-5 shadow-xl border border-cream-200 z-10">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2.5 py-1 bg-cream-200 text-teal-700 text-[10px] font-bold rounded-full uppercase tracking-wide">Child Version</span>
                  </div>
                  <p className="text-gray-700 text-xs font-semibold mb-1">John 10:11</p>
                  <p className="text-gray-500 text-xs leading-relaxed italic">"I am the good shepherd..."</p>
                </div>
                {/* Teen card (middle) */}
                <div className="absolute top-4 -right-2 left-4 bg-gold-50 rounded-2xl p-5 shadow-xl border border-gold-200 z-20">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2.5 py-1 bg-gold-400 text-teal-900 text-[10px] font-bold rounded-full uppercase tracking-wide">Teen Version</span>
                  </div>
                  <p className="text-gray-700 text-xs font-semibold mb-1">John 10:11</p>
                  <p className="text-gray-500 text-xs leading-relaxed italic">"I am the good shepherd..."</p>
                </div>
                {/* Adult card (front) */}
                <div className="relative bg-white rounded-2xl p-6 shadow-2xl border border-cream-200 z-30">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="px-2.5 py-1 bg-teal-600 text-white text-[10px] font-bold rounded-full uppercase tracking-wide">Adult Version</span>
                    <div className="flex gap-0.5 ml-auto">
                      {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 text-gold-400 fill-current" />)}
                    </div>
                  </div>
                  <h4 className="font-display font-bold text-gray-900 text-base mb-1">I Am the Good Shepherd</h4>
                  <p className="text-teal-600 text-xs font-semibold mb-3">John 10:11</p>
                  <p className="text-gray-500 text-xs leading-relaxed mb-4">
                    "The image of a shepherd was not romantic in Jesus's time — it was dangerous, lowly work. When Jesus says 'I am the Good Shepherd,' he is claiming something radical..."
                  </p>
                  <div className="border-t border-cream-200 pt-3 flex gap-4">
                    <div className="text-center">
                      <div className="text-[10px] text-teal-600 font-bold uppercase tracking-wide">Reflection</div>
                      <div className="text-[10px] text-gray-500 mt-0.5">1 question</div>
                    </div>
                    <div className="text-center">
                      <div className="text-[10px] text-teal-600 font-bold uppercase tracking-wide">Prayer</div>
                      <div className="text-[10px] text-gray-500 mt-0.5">Written</div>
                    </div>
                    <div className="text-center">
                      <div className="text-[10px] text-teal-600 font-bold uppercase tracking-wide">Confession</div>
                      <div className="text-[10px] text-gray-500 mt-0.5">Daily</div>
                    </div>
                  </div>
                </div>
                {/* Three versions label */}
                <div className="mt-6 flex justify-center">
                  <div className="flex items-center gap-3 bg-white/10 rounded-full px-5 py-2.5 border border-white/20">
                    <span className="w-2 h-2 rounded-full bg-teal-300" />
                    <span className="text-teal-100 text-xs font-medium">3 versions • Same scripture • Every day</span>
                    <span className="w-2 h-2 rounded-full bg-gold-400" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-5 h-8 rounded-full border-2 border-white/30 flex items-start justify-center pt-1.5">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
              className="w-1 h-1.5 bg-white/60 rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* ─── METRICS BAR ─── */}
      <section className="bg-teal-700 py-5 border-b border-teal-600">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: '10,000+', label: 'Daily Readers' },
              { value: 'Family-Focused', label: 'Content' },
              { value: 'Biblically', label: 'Grounded' },
              { value: 'Free Weekly', label: 'Encouragement' },
            ].map((s) => (
              <div key={s.label}>
                <div className="font-display font-bold text-xl text-white">{s.value}</div>
                <div className="text-teal-300 text-xs tracking-wide mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
            <motion.p variants={fadeUp} custom={0} className="text-teal-600 text-xs font-bold tracking-widest uppercase mb-3">Simple by Design</motion.p>
            <motion.h2 variants={fadeUp} custom={1} className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              How In Him Daily Works
            </motion.h2>
            <motion.p variants={fadeUp} custom={2} className="text-gray-500 text-lg max-w-xl mx-auto">
              One Scripture. Three Generations. One Daily Encounter.
            </motion.p>
          </motion.div>

          <div className="relative">
            {/* Connector line desktop */}
            <div className="hidden lg:block absolute top-10 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-teal-200 to-transparent z-0" />

            <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6 relative z-10">
              {howItWorks.map((step, i) => (
                <motion.div
                  key={step.step}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  custom={i * 0.12}
                  className="flex flex-col items-center text-center group"
                >
                  <div className="relative mb-5">
                    <div className="w-20 h-20 rounded-2xl bg-teal-50 border-2 border-teal-100 group-hover:border-teal-300 group-hover:bg-teal-100 transition-all duration-300 flex items-center justify-center shadow-sm group-hover:shadow-md">
                      <step.icon className="w-8 h-8 text-teal-600" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-teal-600 flex items-center justify-center">
                      <span className="text-white text-[9px] font-bold">{step.step}</span>
                    </div>
                  </div>
                  <h3 className="font-display font-bold text-gray-900 text-sm mb-2 leading-snug">{step.title}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed">{step.desc}</p>

                  {/* Arrow connector (between cards, not after last) */}
                  {i < howItWorks.length - 1 && (
                    <div className="hidden md:block lg:hidden absolute right-0 top-10 translate-x-1/2">
                      <ChevronRight className="w-4 h-4 text-teal-300" />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={1}
            className="mt-12 text-center"
          >
            <Link
              to="/free-sample"
              className="inline-flex items-center gap-2 px-8 py-4 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-sm transition-all shadow-md hover:shadow-lg"
            >
              Start Your Family's Journey <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ─── PRODUCT PREVIEW ─── */}
      <section className="py-24 bg-cream-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
            <motion.p variants={fadeUp} custom={0} className="text-teal-600 text-xs font-bold tracking-widest uppercase mb-3">Real Content</motion.p>
            <motion.h2 variants={fadeUp} custom={1} className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              See What One Day Looks Like
            </motion.h2>
            <motion.p variants={fadeUp} custom={2} className="text-gray-500 text-lg max-w-xl mx-auto">
              Three versions. Same scripture. Tailored for every stage of faith.
            </motion.p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-6 mb-10">
            {previewDays.map((card, i) => (
              <motion.div
                key={card.version}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i * 0.15}
                className={`rounded-2xl border ${card.border} overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group`}
              >
                {/* Header */}
                <div className={`${card.bg} border-b ${card.border} p-5`}>
                  <div className="flex items-center justify-between mb-3">
                    <span className={`px-3 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wide ${card.badge}`}>
                      {card.version} Version
                    </span>
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, j) => <Star key={j} className="w-3 h-3 text-gold-400 fill-current" />)}
                    </div>
                  </div>
                  <p className="text-teal-600 text-xs font-bold uppercase tracking-wide mb-1">{card.scripture}</p>
                  <p className="text-gray-700 text-sm font-display italic leading-relaxed">
                    {card.verse}
                  </p>
                </div>

                {/* Body */}
                <div className="bg-white p-5 space-y-4">
                  <div>
                    <p className="text-[10px] font-bold text-teal-600 uppercase tracking-widest mb-1.5">Devotional</p>
                    <p className="text-gray-600 text-sm leading-relaxed">{card.text}</p>
                  </div>
                  <div className={`rounded-xl ${card.bg} border ${card.border} p-4`}>
                    <p className="text-[10px] font-bold text-teal-600 uppercase tracking-widest mb-1.5">Reflection Question</p>
                    <p className="text-gray-700 text-sm leading-relaxed">{card.reflection}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-teal-600 uppercase tracking-widest mb-1.5">Prayer</p>
                    <p className="text-gray-500 text-sm leading-relaxed italic">{card.prayer}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center">
            <Link
              to="/free-sample"
              className="inline-flex items-center gap-2.5 px-9 py-4 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl text-sm transition-all shadow-md hover:shadow-lg"
            >
              Download the Free 7-Day Sample <ArrowRight className="w-4 h-4" />
            </Link>
            <p className="text-gray-400 text-xs mt-3">All three versions included. No payment required.</p>
          </motion.div>
        </div>
      </section>

      {/* ─── TESTIMONIALS + METRICS ─── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Metrics */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid sm:grid-cols-3 gap-6 mb-16">
            {metrics.map((m, i) => (
              <motion.div
                key={m.label}
                variants={fadeUp}
                custom={i * 0.15}
                className="bg-cream-50 border border-cream-200 rounded-2xl p-8 text-center"
              >
                <div className="font-display text-4xl sm:text-5xl font-bold text-teal-600 mb-2">{m.value}</div>
                <div className="text-gray-500 text-sm font-medium">{m.label}</div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-12">
            <motion.p variants={fadeUp} custom={0} className="text-teal-600 text-xs font-bold tracking-widest uppercase mb-3">Real Families</motion.p>
            <motion.h2 variants={fadeUp} custom={1} className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
              Families Encountering Jesus Together
            </motion.h2>
            <motion.p variants={fadeUp} custom={2} className="text-gray-500 max-w-xl mx-auto">
              From Nashville to Nairobi, families are using In Him Daily to grow in faith together.
            </motion.p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i * 0.12}
                className="bg-cream-50 rounded-2xl p-6 shadow-sm border border-cream-200 hover:shadow-md transition-shadow flex flex-col"
              >
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-3.5 h-3.5 text-gold-400 fill-current" />)}
                </div>
                <p className="text-gray-700 leading-relaxed italic mb-5 text-sm flex-1">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    width="44"
                    height="44"
                    className="w-11 h-11 rounded-full object-cover ring-2 ring-teal-100"
                    loading="lazy"
                  />
                  <div>
                    <div className="font-semibold text-gray-800 text-sm">{t.name}</div>
                    <div className="text-gray-400 text-xs">{t.role}</div>
                    <div className="text-teal-500 text-xs">{t.location}</div>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-cream-200">
                  <span className="text-[10px] font-bold uppercase tracking-wide text-teal-600 bg-teal-50 px-2 py-0.5 rounded-full">{t.category}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOW IT HELPS (3 generations) ─── */}
      <section className="py-24 bg-cream-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-14">
            <motion.p variants={fadeUp} custom={0} className="text-teal-600 text-xs font-bold tracking-widest uppercase mb-3">Written for Everyone</motion.p>
            <motion.h2 variants={fadeUp} custom={1} className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
              A Devotional for Every Member of Your Family
            </motion.h2>
            <motion.p variants={fadeUp} custom={2} className="text-gray-500 max-w-2xl mx-auto">
              Each day, your entire family reads the same scripture — but each in a version written specifically for their age and stage of faith.
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: BookOpen, title: 'Adults', color: 'teal', desc: 'Deep theological reflection rooted in scripture — devotionals written for mature faith with rich historical context and personal application.' },
              { icon: Users, title: 'Teenagers', color: 'gold', desc: 'Relevant, honest, age-appropriate truth that meets teens where they actually are — addressing real-world questions from scripture.' },
              { icon: Heart, title: 'Children', color: 'cream', desc: 'Wonder-filled devotionals that make Jesus real and exciting for young hearts, with language every child can understand and love.' },
            ].map((f, i) => (
              <motion.div
                key={f.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i * 0.15}
                className="bg-white rounded-2xl p-8 border border-cream-200 hover:shadow-lg transition-all duration-300 text-center group"
              >
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5 transition-all duration-300 ${
                  f.color === 'teal' ? 'bg-teal-50 group-hover:bg-teal-100' :
                  f.color === 'gold' ? 'bg-gold-50 group-hover:bg-gold-100' :
                  'bg-cream-100 group-hover:bg-cream-200'
                }`}>
                  <f.icon className={`w-7 h-7 ${
                    f.color === 'teal' ? 'text-teal-600' :
                    f.color === 'gold' ? 'text-gold-500' :
                    'text-teal-500'
                  }`} />
                </div>
                <h3 className="font-display font-bold text-2xl text-gray-900 mb-3">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="bg-teal-600 rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row items-center gap-8"
          >
            <div className="flex-1">
              <h3 className="font-display text-2xl font-bold text-white mb-4">Everything your family needs</h3>
              <ul className="space-y-2.5">
                {benefits.map((b) => (
                  <li key={b} className="flex items-center gap-3">
                    <CheckCircle className="w-4 h-4 text-gold-400 flex-shrink-0" />
                    <span className="text-teal-100 text-sm">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex-shrink-0">
              <Link
                to="/devotionals"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-teal-700 font-bold rounded-xl hover:bg-cream-50 transition-all shadow-md hover:shadow-lg text-sm"
              >
                Explore the Devotionals <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── FOUNDER STORY ─── */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={0}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="https://images.pexels.com/photos/3791136/pexels-photo-3791136.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Family reading devotionals together"
                  width="800"
                  height="533"
                  className="w-full object-cover h-80 lg:h-[420px]"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-5 -right-5 bg-teal-600 text-white rounded-2xl p-5 shadow-xl hidden sm:block">
                <div className="font-display text-3xl font-bold">10+</div>
                <div className="text-teal-100 text-xs mt-0.5">Years of Ministry</div>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={1}
            >
              <p className="text-teal-600 text-xs font-bold tracking-widest uppercase mb-4">Why In Him Daily Exists</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-6 leading-tight">
                Born from a burden for families who wanted to grow together.
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed mb-8">
                <p>
                  It started with a family table — and a problem many families know well. An eight-year-old with a children's Bible. A teenager barely tolerating a devotional written for adults. Parents hungry for depth. Three generations in the same room, but worlds apart spiritually.
                </p>
                <p>
                  After years of ministry, leading families and discipling multiple generations, one conviction became clear: the Church had plenty of age-segmented content but very little that could hold a family together at the same table, around the same Jesus.
                </p>
                <p>
                  In Him Daily was born out of that conviction — and today, thousands of families around the world are encountering Jesus together, every single day.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-8 p-5 bg-cream-100 rounded-xl border border-cream-200">
                {[
                  { val: '10+', label: 'Years Ministry' },
                  { val: '2', label: 'Complete Series' },
                  { val: '240', label: 'Daily Devotionals' },
                ].map((s) => (
                  <div key={s.label} className="text-center">
                    <div className="font-display font-bold text-2xl text-teal-600">{s.val}</div>
                    <div className="text-gray-500 text-xs mt-0.5">{s.label}</div>
                  </div>
                ))}
              </div>

              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-sm transition-all shadow-sm hover:shadow-md"
              >
                Read Our Story <ChevronRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── EMAIL CAPTURE ─── */}
      <section className="py-24 bg-cream-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-10">
            <motion.p variants={fadeUp} custom={0} className="text-teal-600 text-xs font-bold tracking-widest uppercase mb-3">Start Today — It's Free</motion.p>
            <motion.h2 variants={fadeUp} custom={1} className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Get Your Free 7-Day Sample
            </motion.h2>
            <motion.p variants={fadeUp} custom={2} className="text-gray-500 leading-relaxed max-w-xl mx-auto">
              Seven complete days of In Him Daily — adult, teen, and child versions all included. No payment required.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={1}
            className="bg-white rounded-2xl p-8 sm:p-10 shadow-md border border-cream-200"
          >
            <EmailForm buttonText="Send My Free 7-Day Sample" variant="light" />

            {/* Trust badges */}
            <div className="mt-6 pt-5 border-t border-cream-200 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {trustBadges.map((b) => (
                <div key={b.label} className="flex items-center gap-2">
                  <b.icon className="w-3.5 h-3.5 text-teal-500 flex-shrink-0" />
                  <span className="text-xs text-gray-500">{b.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── WHAT WE BELIEVE ─── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-14">
            <motion.h2 variants={fadeUp} custom={0} className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-3">What We Believe</motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-gray-500 max-w-xl mx-auto">These convictions shape every devotional we write.</motion.p>
          </motion.div>
          <div className="grid sm:grid-cols-2 gap-5">
            {[
              { icon: BookOpen, title: 'Scripture is Living and Active', desc: 'Every devotional begins and ends with the Word of God — alive, active, and sharper than any two-edged sword.' },
              { icon: Heart, title: 'The Family is Sacred', desc: "We believe the family is God's first and most enduring institution. Families who encounter Jesus together change together." },
              { icon: Users, title: 'Every Generation Matters', desc: 'From the youngest child to the oldest grandparent — every generation carries unique capacity to encounter Jesus.' },
              { icon: Shield, title: 'Jesus is Enough', desc: 'Our devotionals have one aim: to introduce every reader to the person of Jesus Christ — his names, his grace, and his truth.' },
            ].map((b, i) => (
              <motion.div
                key={b.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i * 0.1}
                className="bg-cream-50 rounded-2xl p-7 shadow-sm border border-cream-200 hover:shadow-md transition-shadow flex gap-5"
              >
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

      {/* ─── CHURCHES CTA ─── */}
      <section className="py-16 bg-cream-100 border-y border-cream-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex flex-col sm:flex-row items-center gap-6 justify-between">
            <motion.div variants={fadeUp} custom={0}>
              <div className="flex items-center gap-2 mb-2">
                <Church className="w-5 h-5 text-teal-600" />
                <span className="text-teal-600 text-xs font-bold tracking-widest uppercase">For Ministries</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-gray-900">Using In Him Daily with your church?</h3>
              <p className="text-gray-500 text-sm mt-1">Discover how churches and schools are using In Him Daily for congregation-wide discipleship.</p>
            </motion.div>
            <motion.div variants={fadeUp} custom={1} className="flex-shrink-0">
              <Link
                to="/churches-schools"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-sm transition-all shadow-sm hover:shadow-md whitespace-nowrap"
              >
                Churches &amp; Schools <ChevronRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ─── CLOSING CTA ─── */}
      <section className="py-24 bg-teal-600 text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.div variants={fadeIn} custom={0} className="flex justify-center mb-6">
              <img src="/ChatGPT_Image_Jun_12,_2026,_11_01_49_PM.png" alt="In Him Daily" className="w-16 h-16 object-contain opacity-90" loading="lazy" />
            </motion.div>
            <motion.h2 variants={fadeUp} custom={1} className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
              Begin your family's journey today.
            </motion.h2>
            <motion.p variants={fadeUp} custom={2} className="text-teal-100 leading-relaxed mb-8 max-w-xl mx-auto">
              Experience seven complete days of In Him Daily — adults, teens, and children together. Completely free.
            </motion.p>
            <motion.div variants={fadeUp} custom={3} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/free-sample"
                className="inline-flex items-center justify-center gap-2 px-9 py-4 bg-gold-400 hover:bg-gold-500 text-teal-900 font-bold rounded-xl text-sm transition-all shadow-md hover:shadow-lg"
              >
                Get Your Free 7-Day Sample <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/devotionals"
                className="inline-flex items-center justify-center gap-2 px-9 py-4 border-2 border-white/30 hover:border-white/60 text-white font-semibold rounded-xl text-sm transition-all"
              >
                View All Devotionals
              </Link>
            </motion.div>
            <motion.blockquote variants={fadeUp} custom={4} className="mt-12 font-display italic text-teal-200 text-lg">
              "Your word is a lamp to my feet and a light to my path." — Psalm 119:105
            </motion.blockquote>
          </motion.div>
        </div>
      </section>
    </>
  );
}
