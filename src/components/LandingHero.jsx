import React from 'react';
import { motion } from 'framer-motion';
import { Heart, MailOpen } from 'lucide-react';
import FloatingHearts from './FloatingHearts';

export default function LandingHero({ onOpen }) {
  return (
    <div className="relative min-h-screen w-full bg-rose-gradient flex flex-col items-center justify-center px-4 overflow-hidden select-none">
      {/* Floating Hearts Particle Background */}
      <FloatingHearts count={30} />

      {/* Decorative Blur Spheres */}
      <div className="absolute top-1/3 left-10 w-64 h-64 bg-pure-white/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/3 right-10 w-72 h-72 bg-primary-red/15 rounded-full blur-3xl pointer-events-none"></div>

      {/* Hero Content Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, cubicBezier: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-lg glass-card-darker p-8 sm:p-12 rounded-[2.5rem] border border-pure-white/50 text-center shadow-xl flex flex-col items-center justify-center"
      >
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="inline-flex p-4 bg-primary-red/10 rounded-full border border-primary-red/15 mb-6 text-primary-red relative"
        >
          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          >
            <MailOpen className="w-10 h-10 text-primary-red" />
          </motion.div>
          <Heart className="w-4 h-4 text-primary-red fill-primary-red absolute top-3 right-3 animate-ping" />
        </motion.div>

        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="font-serif font-black text-4xl sm:text-5xl text-primary-red leading-tight tracking-tight mb-4"
        >
          A Letter For You ❤️
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="font-sans text-gray-700 text-lg sm:text-xl font-light max-w-sm leading-relaxed mb-10"
        >
          "There's something I've always wanted to tell you..."
        </motion.p>

        <motion.button
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6, type: 'spring' }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onOpen}
          className="w-full sm:w-auto px-10 py-5 bg-gradient-to-r from-primary-red to-soft-pink text-pure-white rounded-full font-bold text-lg tracking-wide shadow-lg hover:shadow-primary-red/30 focus:outline-none flex items-center justify-center gap-3 cursor-pointer group transition-all duration-300"
        >
          Open My Letter
          <motion.span
            animate={{ x: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          >
            ❤️
          </motion.span>
        </motion.button>
      </motion.div>
    </div>
  );
}
