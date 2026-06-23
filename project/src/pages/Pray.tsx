import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { HandHeart, BookOpen, Download, Printer, ChevronRight } from 'lucide-react';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1 },
  }),
};

const prayerAreas = [
  {
    number: '01',
    title: 'The Anointing on the Author',
    scripture: '1 John 2:27',
    detail: 'Pray that the Holy Spirit would rest upon the author with a fresh anointing for writing, wisdom, and revelation as each devotional is crafted.',
  },
  {
    number: '02',
    title: 'The Word Will Not Return Empty',
    scripture: 'Isaiah 55:11',
    detail: 'Pray that every devotional sent out would accomplish exactly what God intends — that no word written in faith would fall to the ground without bearing fruit.',
  },
  {
    number: '03',
    title: 'Families and Family Altars',
    scripture: 'Deuteronomy 6:6–7',
    detail: 'Pray for the restoration of family altars in every home that receives In Him Daily. Pray that parents would lead with boldness and children would hunger for God.',
  },
  {
    number: '04',
    title: 'The Launch and Open Doors',
    scripture: 'Revelation 3:8',
    detail: 'Pray for divine connections, open doors into churches, schools, and communities. Pray for strategic partnerships that amplify the reach of the ministry.',
  },
  {
    number: '05',
    title: 'Financial Provision',
    scripture: 'Philippians 4:19',
    detail: 'Pray that God would raise up generous partners, open unexpected channels of provision, and ensure the ministry is fully resourced to fulfill its calling.',
  },
  {
    number: '06',
    title: 'Spiritual Warfare',
    scripture: 'Ephesians 6:12',
    detail: 'Pray for protection over the ministry, the author, the team, and every family reading. Bind every assignment of the enemy against family unity and spiritual growth.',
  },
  {
    number: '07',
    title: 'The Nations',
    scripture: 'Psalm 22:27',
    detail: 'Pray for In Him Daily to reach beyond borders — into homes in Africa, Asia, the Americas, and beyond. Pray for translation, distribution, and global impact.',
  },
  {
    number: '08',
    title: 'Future Vision',
    scripture: 'Habakkuk 2:2–3',
    detail: 'Pray for clarity on the future — new series, new formats, new partnerships, and new generations reached. Pray for courage to steward the vision God has given.',
  },
  {
    number: '09',
    title: 'The Glory of God',
    scripture: 'Isaiah 42:8',
    detail: 'Pray above all else that every fruit of this ministry would bring glory to God alone — that families would be transformed, and Jesus would be exalted in every home.',
  },
];

export default function Pray() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-teal-600 pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle at 20% 80%, #D4A65A 0%, transparent 50%), radial-gradient(circle at 80% 10%, #ffffff 0%, transparent 40%)',
        }} />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="mb-8 flex justify-center"
          >
            <div className="w-24 h-24 rounded-full bg-white/15 border border-white/25 flex items-center justify-center">
              <HandHeart className="w-12 h-12 text-white" />
            </div>
          </motion.div>
          <motion.p initial="hidden" animate="visible" variants={fadeUp} custom={0} className="text-teal-200 text-xs font-bold tracking-widest uppercase mb-4">Ministry Partnership</motion.p>
          <motion.h1 initial="hidden" animate="visible" variants={fadeUp} custom={1} className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 text-balance leading-[1.1]">
            Intercessory Prayer Guidelines
          </motion.h1>
          <motion.p initial="hidden" animate="visible" variants={fadeUp} custom={2} className="text-teal-100 text-lg leading-relaxed max-w-xl mx-auto mb-8">
            Your prayers are a vital part of what God is doing through In Him Daily.
          </motion.p>
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={3} className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="/documents/InHimDaily_Series1_FreeSample_ADULT.docx"
              download
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-gold-400 hover:bg-gold-500 text-teal-900 font-bold rounded-xl text-sm transition-all shadow-md hover:shadow-lg"
            >
              <Download className="w-4 h-4" />
              Download Prayer Guidelines
            </a>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl text-sm border border-white/20 hover:border-white/40 transition-all"
            >
              <Printer className="w-4 h-4" />
              Print This Page
            </button>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.div variants={fadeUp} custom={0} className="bg-cream-50 border-l-4 border-gold-400 p-6 rounded-r-2xl mb-8">
              <p className="font-display italic text-gray-700 text-lg leading-relaxed">
                "The effective, fervent prayer of a righteous man avails much."
              </p>
              <cite className="block mt-2 text-gold-500 text-sm font-semibold not-italic">— James 5:16</cite>
            </motion.div>

            <motion.h2 variants={fadeUp} custom={1} className="font-display text-2xl font-bold text-gray-900 mb-4">Welcome, Prayer Partner</motion.h2>
            <motion.div variants={fadeUp} custom={2} className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                In Him Daily is not just a devotional ministry — it is a prayer-sustained mission. Every word written, every family reached, and every door opened has been the result of faithful intercession by people who believe that God's Word will not return void.
              </p>
              <p>
                As a Prayer Partner, you are stepping into one of the most strategic roles in the ministry. You are not simply supporting a program — you are standing at the gate, holding up the work, and partnering with the Holy Spirit to ensure that what God has ordained comes to pass.
              </p>
              <p>
                These prayer guidelines are designed to give you direction and focus. Use them daily, weekly, or as the Spirit leads. There is no pressure — only an invitation to pray as you feel led.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Prayer focus areas */}
      <section className="py-16 bg-cream-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-12">
            <motion.p variants={fadeUp} custom={0} className="text-teal-600 text-xs font-bold tracking-widest uppercase mb-3">Nine Areas of Focus</motion.p>
            <motion.h2 variants={fadeUp} custom={1} className="font-display text-3xl font-bold text-gray-900 mb-3">Prayer Focus Areas</motion.h2>
            <motion.p variants={fadeUp} custom={2} className="text-gray-500 max-w-xl mx-auto">
              Pray through these areas in any order, at any frequency. Let the Spirit guide your intercession.
            </motion.p>
          </motion.div>

          <div className="space-y-5">
            {prayerAreas.map((area, i) => (
              <motion.div
                key={area.number}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i * 0.06}
                className="bg-white rounded-2xl border border-cream-200 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden group"
              >
                <div className="flex gap-0 items-stretch">
                  {/* Number accent */}
                  <div className="flex-shrink-0 w-14 bg-teal-600 group-hover:bg-teal-700 transition-colors flex items-center justify-center">
                    <span className="text-white text-xs font-bold writing-mode-vertical">{area.number}</span>
                  </div>
                  {/* Content */}
                  <div className="flex-1 p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
                      <h3 className="font-display font-bold text-gray-900 text-lg">{area.title}</h3>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gold-50 text-gold-600 text-xs font-semibold border border-gold-100 sm:ml-auto">
                        <BookOpen className="w-3 h-3" />
                        {area.scripture}
                      </span>
                    </div>
                    <p className="text-gray-500 text-sm leading-relaxed">{area.detail}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vital statement */}
      <section className="py-16 bg-teal-600 text-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.div variants={fadeUp} custom={0} className="w-14 h-14 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mx-auto mb-6">
              <HandHeart className="w-7 h-7 text-white" />
            </motion.div>
            <motion.p variants={fadeUp} custom={1} className="font-display italic text-white text-xl sm:text-2xl leading-relaxed mb-4">
              "Your prayers are a vital part of what God is doing through In Him Daily."
            </motion.p>
            <motion.p variants={fadeUp} custom={2} className="text-teal-100 text-sm leading-relaxed">
              Thank you for standing with us. Your faithfulness in prayer is seen by God and felt in the ministry.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Download / Print */}
      <section className="py-16 bg-white text-center">
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.h3 variants={fadeUp} custom={0} className="font-display text-2xl font-bold text-gray-900 mb-3">
              Take These Guidelines With You
            </motion.h3>
            <motion.p variants={fadeUp} custom={1} className="text-gray-500 mb-8 leading-relaxed">
              Download or print these prayer guidelines to keep in your Bible, on your desk, or anywhere you pray.
            </motion.p>
            <motion.div variants={fadeUp} custom={2} className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="/documents/InHimDaily_Series1_FreeSample_ADULT.docx"
                download
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-sm transition-all shadow-md hover:shadow-lg"
              >
                <Download className="w-4 h-4" />
                Download PDF
              </a>
              <button
                onClick={() => window.print()}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 border-2 border-teal-200 hover:border-teal-400 text-teal-700 font-semibold rounded-xl text-sm transition-all"
              >
                <Printer className="w-4 h-4" />
                Print Page
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Partnership prompt */}
      <section className="py-12 bg-cream-100 border-t border-cream-200 text-center">
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.p variants={fadeUp} custom={0} className="font-display italic text-gray-500 text-base leading-relaxed mb-6">
              Partnership is a personal commitment of prayer and finances as you are directed by the Lord. It is not a monthly financial obligation.
            </motion.p>
            <motion.div variants={fadeUp} custom={1} className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/give"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-gold-400 hover:bg-gold-500 text-teal-900 font-bold rounded-xl text-sm transition-all shadow-sm hover:shadow-md">
                Also Give Financially <ChevronRight className="w-4 h-4" />
              </Link>
              <Link to="/"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border-2 border-cream-300 hover:border-teal-300 text-gray-600 hover:text-teal-700 font-semibold rounded-xl text-sm transition-all">
                Back to Home
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
