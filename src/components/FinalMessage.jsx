import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { CONFIG } from '../config';

export default function FinalMessage() {
  return (
    <div className="relative min-h-screen w-full bg-rose-gradient flex flex-col items-center justify-center px-4 overflow-hidden select-none">
      {/* Background soft glowing lights */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-80 h-80 bg-primary-red/10 rounded-full blur-3xl pointer-events-none animate-pulse-slow"></div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-md bg-pure-white rounded-[2rem] p-8 sm:p-10 border-4 border-double border-soft-pink text-center shadow-2xl flex flex-col items-center justify-center"
      >
        {/* Floating Heart Icon above text */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
          className="mb-8 p-4 bg-primary-red/5 rounded-full border border-primary-red/10 text-primary-red"
        >
          <Heart className="w-10 h-10 text-primary-red fill-primary-red" />
        </motion.div>

        {/* Heartfelt Note Body */}
        <p className="font-serif italic text-lg sm:text-xl text-gray-700 leading-relaxed max-w-sm mb-6">
          "{CONFIG.finalPersonalMessage}"
        </p>

        {/* Small Elegant Divider */}
        <div className="flex items-center justify-center gap-2 mb-6 w-full">
          <div className="h-[1px] bg-soft-pink w-10"></div>
          <Heart className="w-3.5 h-3.5 text-primary-red fill-primary-red opacity-60" />
          <div className="h-[1px] bg-soft-pink w-10"></div>
        </div>

        {/* Subtitle / Closing Sign-off */}
        <span className="font-sans text-xs uppercase tracking-widest text-gray-400 font-bold">
          Forever & Always
        </span>
      </motion.div>
    </div>
  );
}
