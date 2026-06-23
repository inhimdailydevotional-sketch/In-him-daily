import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';

function SocialIcon({ path, href, label }: { path: string; href: string; label: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer"
      className="flex items-center gap-2.5 text-teal-200 hover:text-gold-400 text-sm transition-colors group">
      <div className="w-8 h-8 rounded-lg bg-white/10 group-hover:bg-white/20 flex items-center justify-center transition-colors">
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d={path} />
        </svg>
      </div>
      {label}
    </a>
  );
}

const socialLinks = [
  {
    label: 'Instagram', href: 'https://instagram.com/inhimdaily',
    path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z',
  },
  {
    label: 'Facebook', href: 'https://facebook.com/inhimdaily',
    path: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z',
  },
  {
    label: 'YouTube', href: 'https://youtube.com/inhimdaily',
    path: 'M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
  },
];

const footerLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Devotionals', path: '/devotionals' },
  { label: 'Churches & Schools', path: '/churches-schools' },
  { label: 'Free Sample', path: '/free-sample' },
  { label: 'Contact', path: '/contact' },
];

export default function Footer() {
  return (
    <footer className="bg-teal-600 text-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="md:col-span-3">
            <Link to="/" className="flex items-center gap-3 mb-5 group">
              <img src="/ChatGPT_Image_Jun_12,_2026,_11_01_49_PM.png" alt="In Him Daily" className="w-14 h-14 object-contain" loading="lazy" />
              <div>
                <div className="font-display font-bold text-xl text-white leading-tight">In Him Daily</div>
                <div className="text-[10px] tracking-[0.18em] uppercase text-gold-400 font-semibold">Every Generation. One Jesus.</div>
              </div>
            </Link>
            <p className="text-teal-100/80 text-sm leading-relaxed max-w-xs">
              Daily devotionals for the whole family — adults, teenagers, and children — all reading the same scripture together.
            </p>
          </div>

          {/* Links */}
          <div className="md:col-span-2 md:col-start-5">
            <h5 className="text-xs font-bold tracking-widest uppercase text-gold-400 mb-5">Navigate</h5>
            <ul className="space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-teal-100/80 hover:text-white text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Series */}
          <div className="md:col-span-2">
            <h5 className="text-xs font-bold tracking-widest uppercase text-gold-400 mb-5">Devotionals</h5>
            <ul className="space-y-2.5">
              <li><Link to="/devotionals" className="text-teal-100/80 hover:text-white text-sm transition-colors">Series One — I AM</Link></li>
              <li><Link to="/devotionals" className="text-teal-100/80 hover:text-white text-sm transition-colors">Series Two — Grace and Truth</Link></li>
              <li><Link to="/free-sample" className="text-gold-400 hover:text-gold-300 text-sm font-medium transition-colors">Free 7-Day Sample →</Link></li>
            </ul>
          </div>

          {/* Partner */}
          <div className="md:col-span-2">
            <h5 className="text-xs font-bold tracking-widest uppercase text-gold-400 mb-5">Partner</h5>
            <ul className="space-y-2.5">
              <li><Link to="/pray" className="text-teal-100/80 hover:text-white text-sm transition-colors">Prayer Partner</Link></li>
              <li><Link to="/give" className="text-teal-100/80 hover:text-white text-sm transition-colors">Give</Link></li>
              <li><Link to="/churches-schools" className="text-teal-100/80 hover:text-white text-sm transition-colors">Churches & Schools</Link></li>
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-2">
            <h5 className="text-xs font-bold tracking-widest uppercase text-gold-400 mb-5">Connect</h5>
            <div className="space-y-2.5">
              {socialLinks.map((s) => (
                <SocialIcon key={s.label} {...s} />
              ))}
              <a href="mailto:hello@inhimdaily.com"
                className="flex items-center gap-2.5 text-teal-200 hover:text-gold-400 text-sm transition-colors group">
                <div className="w-8 h-8 rounded-lg bg-white/10 group-hover:bg-white/20 flex items-center justify-center transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                hello@inhimdaily.com
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-teal-500/60 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-display italic text-teal-100/70 text-sm text-center sm:text-left">
            "Full of grace and truth." — John 1:14
          </p>
          <p className="text-teal-200/60 text-xs">© 2025 In Him Daily. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
