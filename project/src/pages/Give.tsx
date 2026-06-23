import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Heart, HandHeart, BookOpen, Globe, Users, Sparkles, Library, ChevronRight, Lock } from 'lucide-react';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1 },
  }),
};

const donationAreas = [
  { icon: Library, title: 'Resource Development', desc: 'Fund the writing, editing, and design of new devotional series and generational content.' },
  { icon: Globe, title: 'Digital Distribution', desc: 'Cover server, platform, and email delivery costs to ensure every family receives their devotionals reliably.' },
  { icon: Users, title: 'Family Ministry Outreach', desc: 'Support community programs, workshops, and campaigns that introduce In Him Daily to new families.' },
  { icon: BookOpen, title: 'Church & School Partnerships', desc: 'Enable discounted and sponsored programs for churches and schools in underserved communities.' },
  { icon: Sparkles, title: 'Future Devotional Series', desc: 'Invest in the next 120 days — new themes, new voices, new generations reached for Jesus.' },
];

export default function Give() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-teal-600 pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle at 80% 20%, #D4A65A 0%, transparent 50%), radial-gradient(circle at 10% 80%, #ffffff 0%, transparent 40%)',
        }} />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="mb-8 flex justify-center"
          >
            <div className="w-24 h-24 rounded-full bg-white/15 border border-white/25 flex items-center justify-center">
              <Heart className="w-12 h-12 text-white" />
            </div>
          </motion.div>
          <motion.p initial="hidden" animate="visible" variants={fadeUp} custom={0} className="text-teal-200 text-xs font-bold tracking-widest uppercase mb-4">Generosity</motion.p>
          <motion.h1 initial="hidden" animate="visible" variants={fadeUp} custom={1} className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 text-balance leading-[1.1]">
            Support the Mission
          </motion.h1>
          <motion.p initial="hidden" animate="visible" variants={fadeUp} custom={2} className="text-teal-100 text-lg leading-relaxed max-w-2xl mx-auto">
            Your generosity helps us place Christ-centered devotional resources into homes, churches, schools, and communities.
          </motion.p>
        </div>
      </section>

      {/* What your gift does */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-12">
            <motion.p variants={fadeUp} custom={0} className="text-teal-600 text-xs font-bold tracking-widest uppercase mb-3">Where It Goes</motion.p>
            <motion.h2 variants={fadeUp} custom={1} className="font-display text-3xl font-bold text-gray-900 mb-3">Donation Areas</motion.h2>
            <motion.p variants={fadeUp} custom={2} className="text-gray-500 max-w-xl mx-auto">Every gift, no matter the size, directly supports one of these vital areas of the ministry.</motion.p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {donationAreas.map((area, i) => (
              <motion.div
                key={area.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i * 0.1}
                className="bg-cream-50 rounded-2xl border border-cream-200 p-6 hover:shadow-md transition-shadow group"
              >
                <div className="w-12 h-12 rounded-xl bg-teal-50 group-hover:bg-teal-100 transition-colors flex items-center justify-center mb-4">
                  <area.icon className="w-6 h-6 text-teal-600" />
                </div>
                <h3 className="font-display font-bold text-gray-900 mb-2">{area.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{area.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ways to give */}
      <section className="py-20 bg-cream-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-10">
            <motion.p variants={fadeUp} custom={0} className="text-teal-600 text-xs font-bold tracking-widest uppercase mb-3">How to Give</motion.p>
            <motion.h2 variants={fadeUp} custom={1} className="font-display text-3xl font-bold text-gray-900 mb-3">Ways to Give</motion.h2>
            <motion.p variants={fadeUp} custom={2} className="text-gray-500 max-w-lg mx-auto">
              Secure giving details will be available here soon. We are setting up the most accessible giving channels for partners around the world.
            </motion.p>
          </motion.div>

          {/* Coming soon card */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={1}
            className="bg-white rounded-2xl border-2 border-dashed border-cream-300 p-10 text-center shadow-sm"
          >
            <div className="w-16 h-16 rounded-full bg-gold-50 border border-gold-100 flex items-center justify-center mx-auto mb-5">
              <Lock className="w-7 h-7 text-gold-400" />
            </div>
            <h3 className="font-display text-xl font-bold text-gray-900 mb-2">Account Details Coming Soon</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-6 max-w-sm mx-auto">
              We are finalizing our secure giving infrastructure. This space will soon include:
            </p>

            <div className="grid sm:grid-cols-3 gap-4 mb-6 text-left">
              {[
                { label: 'Bank Transfer', placeholder: 'Bank name, account number, and branch details will appear here.' },
                { label: 'Mobile Money', placeholder: 'Mobile money operator, number, and name will appear here.' },
                { label: 'International Giving', placeholder: 'International wire and online giving platform details will appear here.' },
              ].map((method) => (
                <div key={method.label} className="bg-cream-50 rounded-xl p-4 border border-cream-200">
                  <p className="text-xs font-bold text-teal-600 uppercase tracking-wide mb-2">{method.label}</p>
                  <p className="text-gray-400 text-xs leading-relaxed italic">{method.placeholder}</p>
                </div>
              ))}
            </div>

            <div className="bg-gold-50 border border-gold-100 rounded-xl p-4">
              <p className="text-gold-700 text-sm font-medium">
                In the meantime, reach out to us at{' '}
                <a href="mailto:give@inhimdaily.com" className="text-teal-600 hover:underline font-semibold">give@inhimdaily.com</a>
                {' '}and we will guide you personally.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Scripture + vision */}
      <section className="py-16 bg-teal-600 text-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.div variants={fadeUp} custom={0} className="w-14 h-14 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mx-auto mb-6">
              <Heart className="w-7 h-7 text-white" />
            </motion.div>
            <motion.blockquote variants={fadeUp} custom={1} className="font-display italic text-white text-xl sm:text-2xl leading-relaxed mb-3">
              "Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver."
            </motion.blockquote>
            <motion.cite variants={fadeUp} custom={2} className="block text-gold-400 text-sm font-semibold not-italic mb-8">
              — 2 Corinthians 9:7
            </motion.cite>
            <motion.p variants={fadeUp} custom={3} className="text-teal-100 text-sm leading-relaxed">
              Your gift is not just a financial transaction — it is an act of faith and partnership with what God is doing through this ministry.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Partnership statement */}
      <section className="py-12 bg-white border-t border-cream-200 text-center">
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.p variants={fadeUp} custom={0} className="font-display italic text-gray-500 text-base leading-relaxed mb-6">
              Partnership is a personal commitment of prayer and finances as you are directed by the Lord. It is not a monthly financial obligation.
            </motion.p>
            <motion.div variants={fadeUp} custom={1} className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/pray"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-sm transition-all shadow-sm hover:shadow-md">
                <HandHeart className="w-4 h-4" />
                Also Become a Prayer Partner
              </Link>
              <Link to="/"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border-2 border-cream-300 hover:border-teal-300 text-gray-600 hover:text-teal-700 font-semibold rounded-xl text-sm transition-all">
                Back to Home <ChevronRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
