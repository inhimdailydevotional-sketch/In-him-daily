import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Check, ChevronRight, Download, ChevronDown } from 'lucide-react';
import Logo from '../components/Logo';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1 },
  }),
};

const seriesOneFeatures = ['120 daily devotionals', 'Adult, Teen, and Child versions', 'Deep theological reflection', 'Reflection questions per generation', 'Daily confessions of faith', 'Written prayers'];
const seriesTwoFeatures = ['120 Gospel encounter narratives', 'Adult, Teen, and Child versions', 'Five-part daily structure', 'Grace and Truth themes', 'Reflection and application', 'Written prayers'];

const seriesOneNames = ['Bread of Life', 'Good Shepherd', 'Lamb of God', 'Prince of Peace', 'Resurrection and the Life', 'Light of the World', 'True Vine', 'Alpha and Omega'];
const seriesTwoEncounters = ['The Samaritan Woman', 'Jairus and His Daughter', 'Lazarus', 'The Crucifixion', "Peter's Restoration", 'Zacchaeus', 'The Rich Young Ruler', 'Mary Magdalene'];

const sampleDevotional = {
  title: 'The Good Shepherd',
  scripture: 'John 10:11',
  verse: '"I am the good shepherd. The good shepherd lays down his life for the sheep."',
  adult: {
    text: "The image of a shepherd was not romantic in Jesus's time — it was dangerous, lowly work. Shepherds slept at the gate to protect their flocks. When Jesus says 'I am the Good Shepherd,' he is claiming something radical: that he will lay down his life for those in his care.",
    reflection: 'Where in your life are you being called to hear and follow the voice of the Good Shepherd over the noise of the world?',
    prayer: 'Lord Jesus, You are my Good Shepherd. Teach me to recognize Your voice above all others, and give me the courage to follow wherever You lead...',
  },
  teen: {
    text: 'Have you ever felt like you were just following the crowd — not even sure why? Jesus describes himself as a completely different kind of leader. Not one who sends you into danger, but one who goes first.',
    reflection: "Be real: what 'voices' are you following right now — social media, friends, fear? What would it look like to choose Jesus's voice instead?",
    prayer: "Jesus, I want to hear Your voice clearly today. There's so much noise around me. Help me tune it out and follow You...",
  },
  child: {
    text: "Do you know what a shepherd does? They make sure every single sheep is safe, fed, and never lost. Jesus says that's exactly how He loves you — He knows your name and He always takes care of you!",
    reflection: 'A shepherd takes care of every single sheep. How does it feel to know Jesus takes care of YOU like that?',
    prayer: 'Dear Jesus, thank You for being my shepherd. Thank You for always knowing where I am and always keeping me safe...',
  },
};

function FeatureCheck({ text, accent = 'teal' }: { text: string; accent?: 'teal' | 'gold' }) {
  return (
    <div className="flex items-center gap-3">
      <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${accent === 'gold' ? 'bg-gold-50' : 'bg-teal-50'}`}>
        <Check className={`w-3 h-3 ${accent === 'gold' ? 'text-gold-500' : 'text-teal-600'}`} />
      </div>
      <span className="text-gray-700 text-sm">{text}</span>
    </div>
  );
}

function ExpandableDevotional() {
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'adult' | 'teen' | 'child'>('adult');

  const tabs: { key: 'adult' | 'teen' | 'child'; label: string; badge: string; bg: string }[] = [
    { key: 'adult', label: 'Adult', badge: 'bg-teal-600 text-white', bg: 'bg-teal-50' },
    { key: 'teen', label: 'Teen', badge: 'bg-gold-400 text-teal-900', bg: 'bg-gold-50' },
    { key: 'child', label: 'Child', badge: 'bg-cream-200 text-teal-700', bg: 'bg-cream-100' },
  ];

  const content = sampleDevotional[activeTab];

  return (
    <div className="rounded-2xl border border-cream-200 overflow-hidden shadow-sm">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-5 bg-cream-50 hover:bg-cream-100 transition-colors text-left"
      >
        <div>
          <span className="text-xs font-bold text-teal-600 uppercase tracking-widest">Sample Devotional</span>
          <h4 className="font-display font-bold text-gray-900 text-lg mt-0.5">Day 1 — {sampleDevotional.title}</h4>
          <p className="text-gray-400 text-xs">{sampleDevotional.scripture} · {sampleDevotional.verse.slice(0, 60)}...</p>
        </div>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }}>
          <ChevronDown className="w-5 h-5 text-gray-400 ml-4 flex-shrink-0" />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <div className="bg-white border-t border-cream-200 p-6">
              {/* Scripture */}
              <div className="bg-cream-50 border-l-4 border-gold-400 p-4 rounded-r-xl mb-6">
                <p className="text-gray-500 text-xs font-bold uppercase tracking-wide mb-1">{sampleDevotional.scripture}</p>
                <p className="font-display italic text-gray-700 leading-relaxed">{sampleDevotional.verse}</p>
              </div>

              {/* Version tabs */}
              <div className="flex gap-2 mb-5">
                {tabs.map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wide transition-all ${
                      activeTab === tab.key ? tab.badge : 'bg-cream-100 text-gray-500 hover:bg-cream-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className={`rounded-xl p-5 ${tabs.find(t => t.key === activeTab)?.bg}`}>
                <div className="space-y-4">
                  <div>
                    <p className="text-[10px] font-bold text-teal-600 uppercase tracking-widest mb-1.5">Devotional</p>
                    <p className="text-gray-700 text-sm leading-relaxed">{content.text}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-teal-600 uppercase tracking-widest mb-1.5">Reflection Question</p>
                    <p className="text-gray-600 text-sm leading-relaxed">{content.reflection}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-teal-600 uppercase tracking-widest mb-1.5">Prayer</p>
                    <p className="text-gray-500 text-sm leading-relaxed italic">{content.prayer}</p>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-5 border-t border-cream-200 text-center">
                <Link to="/free-sample" className="inline-flex items-center gap-2 px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-sm transition-all shadow-sm hover:shadow-md">
                  <Download className="w-4 h-4" /> Get All 7 Days Free
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Devotionals() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-cream-100 pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'radial-gradient(circle at 60% 40%, #0F5C5C 0%, transparent 60%)' }} />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }} className="mb-8 flex justify-center">
            <Logo size="2xl" glow />
          </motion.div>
          <motion.h1 initial="hidden" animate="visible" variants={fadeUp} custom={0} className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-5">
            The In Him Daily Devotionals
          </motion.h1>
          <motion.p initial="hidden" animate="visible" variants={fadeUp} custom={1} className="text-gray-500 text-lg leading-relaxed max-w-2xl mx-auto mb-8">
            Two complete series. 240 days of scripture. Three generations encountering Jesus together.
          </motion.p>
          {/* Journey timeline */}
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={2} className="inline-flex items-center gap-3 bg-white rounded-2xl px-6 py-4 shadow-sm border border-cream-200">
            <div className="text-center">
              <div className="font-display font-bold text-teal-600 text-lg">Days 1–120</div>
              <div className="text-gray-400 text-xs">Series One — I AM</div>
            </div>
            <div className="h-8 w-px bg-cream-300" />
            <div className="text-center">
              <div className="font-display font-bold text-gold-500 text-lg">Days 121–240</div>
              <div className="text-gray-400 text-xs">Series Two — Grace & Truth</div>
            </div>
            <div className="h-8 w-px bg-cream-300" />
            <div className="text-center">
              <div className="font-display font-bold text-gray-900 text-lg">240</div>
              <div className="text-gray-400 text-xs">Total Days</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Visual progression bar */}
      <section className="py-8 bg-white border-b border-cream-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <span className="text-xs font-bold text-teal-600 uppercase tracking-wide whitespace-nowrap">Day 1</span>
            <div className="flex-1 h-3 bg-cream-100 rounded-full overflow-hidden border border-cream-200">
              <div className="h-full w-1/2 bg-gradient-to-r from-teal-500 to-teal-400 rounded-full" />
            </div>
            <div className="flex-1 h-3 bg-cream-100 rounded-full overflow-hidden border border-cream-200">
              <div className="h-full w-0 bg-gradient-to-r from-gold-400 to-gold-300 rounded-full" />
            </div>
            <span className="text-xs font-bold text-gold-500 uppercase tracking-wide whitespace-nowrap">Day 240</span>
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-xs text-teal-600 font-medium">Series One: I AM</span>
            <span className="text-xs text-gray-400">Day 120</span>
            <span className="text-xs text-gold-500 font-medium">Series Two: Grace & Truth</span>
          </div>
        </div>
      </section>

      {/* Series One */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-block px-3.5 py-1.5 rounded-full bg-teal-50 text-teal-600 text-xs font-semibold tracking-wide uppercase">Series One</span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-cream-100 text-gray-500 text-xs font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-400 inline-block" /> Days 1–120
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-4">I AM — 120 Names of Jesus</h2>
              <p className="text-gray-500 leading-relaxed mb-8">
                A 120-day journey through the names, titles, and descriptions of Jesus found throughout all of scripture — from Genesis to Revelation. Every name reveals a facet of his character, his mission, and his love.
              </p>
              <div className="grid grid-cols-2 gap-2.5 mb-8">
                {seriesOneFeatures.map((f) => <FeatureCheck key={f} text={f} accent="teal" />)}
              </div>
              <Link to="/free-sample" className="inline-flex items-center gap-2 px-7 py-3.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-sm transition-all shadow-md hover:shadow-lg">
                Get Series One Sample <ChevronRight className="w-4 h-4" />
              </Link>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1} className="space-y-4">
              <div className="bg-cream-100 rounded-2xl p-7 border border-cream-200">
                <h3 className="font-display font-semibold text-gray-800 mb-5 text-lg">Sample Names of Jesus</h3>
                <div className="grid grid-cols-2 gap-3">
                  {seriesOneNames.map((name) => (
                    <div key={name} className="bg-white rounded-xl px-4 py-3 text-sm text-gray-700 font-medium border border-cream-200 shadow-sm hover:border-teal-200 hover:text-teal-700 hover:shadow-md transition-all cursor-default">{name}</div>
                  ))}
                </div>
                <p className="text-xs text-gray-400 mt-4 text-center">...and 112 more names</p>
              </div>

              {/* Expandable sample */}
              <ExpandableDevotional />
            </motion.div>
          </div>
        </div>
      </section>

      <div className="h-px bg-cream-200 max-w-7xl mx-auto" />

      {/* Series Two */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="order-2 lg:order-1">
              <div className="bg-cream-100 rounded-2xl p-7 border border-cream-200">
                <h3 className="font-display font-semibold text-gray-800 mb-5 text-lg">Sample Encounters</h3>
                <div className="grid grid-cols-2 gap-3">
                  {seriesTwoEncounters.map((enc) => (
                    <div key={enc} className="bg-white rounded-xl px-4 py-3 text-sm text-gray-700 font-medium border border-cream-200 shadow-sm hover:border-gold-200 hover:text-gold-600 hover:shadow-md transition-all cursor-default">{enc}</div>
                  ))}
                </div>
                <p className="text-xs text-gray-400 mt-4 text-center">...and 112 more encounters</p>
              </div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1} className="order-1 lg:order-2">
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-block px-3.5 py-1.5 rounded-full bg-gold-50 text-gold-600 text-xs font-semibold tracking-wide uppercase">Series Two</span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-cream-100 text-gray-500 text-xs font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-400 inline-block" /> Days 121–240
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Full of Grace and Truth</h2>
              <p className="text-gray-500 leading-relaxed mb-8">
                120 encounters Jesus had with real people throughout scripture. Each devotional follows a five-part structure exploring the grace and truth dimensions of every interaction — from blind Bartimaeus to the woman caught in adultery.
              </p>
              <div className="grid grid-cols-2 gap-2.5 mb-8">
                {seriesTwoFeatures.map((f) => <FeatureCheck key={f} text={f} accent="gold" />)}
              </div>
              <Link to="/free-sample" className="inline-flex items-center gap-2 px-7 py-3.5 bg-gold-400 hover:bg-gold-500 text-teal-900 font-semibold rounded-xl text-sm transition-all shadow-md hover:shadow-lg">
                Get Series Two Sample <ChevronRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What's inside every day */}
      <section className="py-20 bg-cream-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-12">
            <motion.h2 variants={fadeUp} custom={0} className="font-display text-3xl font-bold text-gray-900 mb-3">What's Inside Every Devotional Day</motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-gray-500 max-w-xl mx-auto">Each of the 240 devotionals follows the same structure — written in three distinct voices.</motion.p>
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-5">
            {[
              { step: '01', title: 'Scripture Passage', desc: 'Every day begins with the same verse — shared by all three generations.' },
              { step: '02', title: 'Devotional Reading', desc: 'Each version has its own devotional text tailored to that generation\'s language and worldview.' },
              { step: '03', title: 'Reflection Question', desc: 'A single, age-appropriate question that invites personal response and family conversation.' },
              { step: '04', title: 'Written Prayer', desc: 'A short, heartfelt prayer in the voice of each generation — ready to read aloud or silently.' },
              { step: '05', title: 'Daily Confession', desc: 'A powerful short declaration of faith to speak over the day, written for each age group.' },
              { step: '06', title: 'Family Discussion', desc: 'Optional questions to spark multi-generational conversation over meals or at bedtime.' },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i * 0.1}
                className="bg-white rounded-2xl p-6 border border-cream-200 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-8 h-8 rounded-full bg-teal-600 text-white flex items-center justify-center text-xs font-bold mb-4">{item.step}</div>
                <h4 className="font-display font-bold text-gray-900 mb-2">{item.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-teal-600 text-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.h2 variants={fadeUp} custom={0} className="font-display text-2xl sm:text-3xl font-bold text-white mb-4">Not sure where to begin? Start for free.</motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-teal-100 mb-7 leading-relaxed">Download a free 7-day sample and experience In Him Daily with your family before committing to a full series.</motion.p>
            <motion.div variants={fadeUp} custom={2}>
              <Link to="/free-sample" className="inline-flex items-center gap-2 px-8 py-4 bg-gold-400 hover:bg-gold-500 text-teal-900 font-bold rounded-xl text-sm transition-all shadow-md hover:shadow-lg">
                <Download className="w-4 h-4" /> Download Free Sample
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
