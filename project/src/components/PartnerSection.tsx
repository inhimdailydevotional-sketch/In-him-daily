import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { HandHeart, Heart, ChevronRight } from 'lucide-react';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1 },
  }),
};

export default function PartnerSection() {
  return (
    <section id="partner" className="bg-cream-50 border-t border-cream-200 py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <motion.div variants={fadeUp} custom={0} className="w-10 h-0.5 bg-gold-400 mx-auto mb-6" />
          <motion.p variants={fadeUp} custom={1} className="text-teal-600 text-xs font-bold tracking-widest uppercase mb-3">
            Ministry Partnership
          </motion.p>
          <motion.h2 variants={fadeUp} custom={2} className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-4 leading-tight">
            Become a Ministry Partner
          </motion.h2>
          <motion.p variants={fadeUp} custom={3} className="text-gold-600 font-semibold text-base mb-4">
            Help us bring families together around God's Word through prayer and generous support.
          </motion.p>
          <motion.p variants={fadeUp} custom={4} className="text-gray-500 leading-relaxed max-w-2xl mx-auto">
            In Him Daily exists to help adults, teenagers, and children encounter Jesus together through the same Scripture every day. This mission is sustained through faithful prayer and Spirit-led generosity.
          </motion.p>
        </motion.div>

        {/* Two cards */}
        <div className="grid sm:grid-cols-2 gap-6 mb-12">

          {/* Prayer Card */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="group relative bg-white rounded-2xl border border-cream-200 shadow-sm hover:shadow-xl transition-all duration-400 overflow-hidden"
          >
            {/* Top accent bar */}
            <div className="h-1.5 bg-gradient-to-r from-teal-500 to-teal-400" />

            <div className="p-8">
              {/* Icon */}
              <div className="w-16 h-16 rounded-2xl bg-teal-50 group-hover:bg-teal-100 transition-colors duration-300 flex items-center justify-center mb-6">
                <HandHeart className="w-8 h-8 text-teal-600" />
              </div>

              <h3 className="font-display text-2xl font-bold text-gray-900 mb-3">Prayer Partner</h3>
              <p className="text-gray-500 leading-relaxed text-sm mb-8">
                Stand with us in prayer as God uses In Him Daily to strengthen families, restore family altars, and raise a generation grounded in His Word.
              </p>

              {/* Prayer focus preview */}
              <div className="bg-teal-50 rounded-xl p-4 mb-8 border border-teal-100">
                <p className="text-teal-700 text-xs font-bold uppercase tracking-widest mb-3">Prayer Focus Areas</p>
                <ul className="space-y-1.5">
                  {[
                    'The Anointing on the Author',
                    'Families and Family Altars',
                    'The Launch and Open Doors',
                    'Financial Provision',
                    'The Nations',
                  ].map((area) => (
                    <li key={area} className="flex items-center gap-2 text-teal-700 text-xs">
                      <span className="w-1 h-1 rounded-full bg-gold-400 flex-shrink-0 inline-block" />
                      {area}
                    </li>
                  ))}
                  <li className="text-teal-500 text-xs italic">...and 4 more areas</li>
                </ul>
              </div>

              <Link
                to="/pray"
                className="group/btn inline-flex w-full items-center justify-center gap-2.5 px-6 py-4 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-sm transition-all duration-200 shadow-sm hover:shadow-md"
              >
                Become a Prayer Partner
                <ChevronRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
              </Link>
            </div>
          </motion.div>

          {/* Give Card */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={1}
            className="group relative bg-white rounded-2xl border border-cream-200 shadow-sm hover:shadow-xl transition-all duration-400 overflow-hidden"
          >
            {/* Top accent bar */}
            <div className="h-1.5 bg-gradient-to-r from-gold-400 to-gold-500" />

            <div className="p-8">
              {/* Icon */}
              <div className="w-16 h-16 rounded-2xl bg-gold-50 group-hover:bg-gold-100 transition-colors duration-300 flex items-center justify-center mb-6">
                <Heart className="w-8 h-8 text-gold-500" />
              </div>

              <h3 className="font-display text-2xl font-bold text-gray-900 mb-3">Give</h3>
              <p className="text-gray-500 leading-relaxed text-sm mb-8">
                Support the mission of helping families encounter Jesus together. Your gift enables the creation, distribution, and expansion of Scripture-centered resources for every generation.
              </p>

              {/* Donation areas preview */}
              <div className="bg-gold-50 rounded-xl p-4 mb-8 border border-gold-100">
                <p className="text-gold-700 text-xs font-bold uppercase tracking-widest mb-3">Your Gift Supports</p>
                <ul className="space-y-1.5">
                  {[
                    'Resource Development',
                    'Digital Distribution',
                    'Family Ministry Outreach',
                    'Church & School Partnerships',
                    'Future Devotional Series',
                  ].map((area) => (
                    <li key={area} className="flex items-center gap-2 text-gold-700 text-xs">
                      <span className="w-1 h-1 rounded-full bg-gold-400 flex-shrink-0 inline-block" />
                      {area}
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to="/give"
                className="group/btn inline-flex w-full items-center justify-center gap-2.5 px-6 py-4 bg-gold-400 hover:bg-gold-500 text-teal-900 font-bold rounded-xl text-sm transition-all duration-200 shadow-sm hover:shadow-md"
              >
                Give Now
                <ChevronRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Partnership statement */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={1}
          className="text-center"
        >
          <div className="w-16 h-px bg-cream-300 mx-auto mb-6" />
          <p className="font-display italic text-gray-500 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            Partnership is a personal commitment of prayer and finances as you are directed by the Lord. It is not a monthly financial obligation.
          </p>
        </motion.div>

        {/* Final CTA */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={2}
          className="mt-14 text-center"
        >
          <div className="bg-gradient-to-br from-teal-600 to-teal-700 rounded-2xl px-8 py-12 shadow-lg">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-3">
              Together, We Can Help Families Encounter Jesus Every Day
            </h3>
            <p className="text-teal-100 leading-relaxed mb-8 max-w-xl mx-auto">
              Whether through prayer or generosity, your partnership helps us reach families, churches, and schools with God's Word.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to="/pray"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white hover:bg-cream-50 text-teal-700 font-bold rounded-xl text-sm transition-all shadow-md hover:shadow-lg"
              >
                <HandHeart className="w-4 h-4" />
                Become a Prayer Partner
              </Link>
              <Link
                to="/give"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gold-400 hover:bg-gold-500 text-teal-900 font-bold rounded-xl text-sm transition-all shadow-md hover:shadow-lg"
              >
                <Heart className="w-4 h-4" />
                Partner With Us Today
              </Link>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
