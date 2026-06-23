import { useState } from 'react';
import { Send, CircleCheck as CheckCircle, Shield, BookMarked, Heart, Church } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface EmailFormProps {
  buttonText?: string;
  className?: string;
  variant?: 'light' | 'dark';
  showTrustBadges?: boolean;
}

const trustBadges = [
  { icon: Shield, label: 'Secure Signup' },
  { icon: BookMarked, label: 'Scripture-Centered' },
  { icon: Heart, label: 'Family Discipleship' },
  { icon: Church, label: 'Pastor Approved' },
];

export default function EmailForm({
  buttonText = 'Send My Free 7-Day Sample',
  className = '',
  variant = 'light',
  showTrustBadges = false,
}: EmailFormProps) {
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

      const res = await fetch(`${supabaseUrl}/functions/v1/send-free-sample`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${supabaseAnonKey}`,
          'Apikey': supabaseAnonKey,
        },
        body: JSON.stringify({ firstName, email }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error ?? `Request failed (${res.status})`);
      }

      setSubmitted(true);
    } catch (err) {
      setError('Something went wrong. Please try again or email us at hello@inhimdaily.com');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const inputBase = `w-full px-4 py-3.5 rounded-xl text-sm font-medium border transition-all duration-200 outline-none focus:ring-2`;
  const inputLight = `bg-white border-gray-200 text-gray-800 placeholder-gray-400 focus:border-teal-400 focus:ring-teal-100`;
  const inputDark = `bg-teal-600 border-teal-400 text-white placeholder-teal-200 focus:border-gold-400 focus:ring-teal-400/30`;

  return (
    <div className={className}>
      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-6"
          >
            <CheckCircle className={`w-14 h-14 mx-auto mb-4 ${variant === 'dark' ? 'text-gold-400' : 'text-teal-500'}`} />
            <h3 className={`font-display text-2xl font-semibold mb-2 ${variant === 'dark' ? 'text-white' : 'text-teal-600'}`}>
              Your devotional sample is on its way!
            </h3>
            <p className={`text-sm leading-relaxed ${variant === 'dark' ? 'text-teal-100' : 'text-gray-600'}`}>
              Check your inbox for your free 7-day sample — adult, teen, and kids versions all included. We can't wait for your family to begin this journey with Jesus.
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-3"
          >
            <input
              type="text"
              placeholder="First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
              className={`${inputBase} ${variant === 'dark' ? inputDark : inputLight}`}
            />
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className={`${inputBase} ${variant === 'dark' ? inputDark : inputLight}`}
            />
            {error && (
              <p className={`text-xs leading-relaxed px-1 ${variant === 'dark' ? 'text-red-300' : 'text-red-500'}`}>
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-4 rounded-xl font-semibold text-sm tracking-wide transition-all duration-200 flex items-center justify-center gap-2 shadow-sm hover:shadow-md active:scale-[0.98] disabled:opacity-70 ${
                variant === 'dark'
                  ? 'bg-gold-400 hover:bg-gold-500 text-teal-900'
                  : 'bg-teal-600 hover:bg-teal-700 text-white'
              }`}
            >
              {loading ? (
                <span className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
              {loading ? 'Sending...' : buttonText}
            </button>
            <p className={`text-xs text-center leading-relaxed ${variant === 'dark' ? 'text-teal-200' : 'text-gray-500'}`}>
              No spam. Unsubscribe anytime.
            </p>
            {showTrustBadges && (
              <div className={`grid grid-cols-2 gap-2 pt-3 border-t ${variant === 'dark' ? 'border-teal-500' : 'border-cream-200'}`}>
                {trustBadges.map((b) => (
                  <div key={b.label} className="flex items-center gap-1.5">
                    <b.icon className={`w-3.5 h-3.5 flex-shrink-0 ${variant === 'dark' ? 'text-teal-300' : 'text-teal-500'}`} />
                    <span className={`text-xs ${variant === 'dark' ? 'text-teal-200' : 'text-gray-500'}`}>{b.label}</span>
                  </div>
                ))}
              </div>
            )}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
