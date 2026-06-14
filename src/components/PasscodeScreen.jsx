import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Lock, KeyRound } from 'lucide-react';
import { CONFIG } from '../config';

export default function PasscodeScreen({ onSuccess }) {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [isLocked, setIsLocked] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanCode = code.trim();

    if (cleanCode.toUpperCase() === CONFIG.recipientCode.toUpperCase()) {
      setIsLocked(false);
      setTimeout(() => onSuccess('user'), 800);
    } else if (cleanCode.toUpperCase() === CONFIG.adminCode.toUpperCase()) {
      setIsLocked(false);
      setTimeout(() => onSuccess('admin'), 800);
    } else {
      setError('The key doesn\'t seem to fit... ❤️');
      // Shake effect can be done easily via Framer Motion
      setTimeout(() => setError(''), 3000);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-rose-gradient relative overflow-hidden select-none">
      {/* Background glowing circles */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-soft-pink/30 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary-red/25 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1.5s' }}></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md glass-card-darker rounded-3xl p-8 text-center relative z-10 border border-pure-white/40"
      >
        <div className="mb-6 flex justify-center relative">
          <motion.div
            animate={isLocked ? { y: [0, -6, 0] } : { scale: 1.2, rotate: 360 }}
            transition={isLocked ? { repeat: Infinity, duration: 3 } : { duration: 0.8 }}
            className="w-20 h-20 bg-primary-red/10 rounded-full flex items-center justify-center border border-primary-red/20 shadow-inner"
          >
            {isLocked ? (
              <Heart className="w-10 h-10 text-primary-red fill-primary-red" />
            ) : (
              <KeyRound className="w-10 h-10 text-primary-red" />
            )}
          </motion.div>
          {isLocked && (
            <motion.div 
              className="absolute -top-1 right-[38%] bg-primary-red text-pure-white text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full shadow"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              Locked
            </motion.div>
          )}
        </div>

        <h1 className="font-sans font-bold text-3xl text-primary-red mb-2 tracking-tight">
          A Letter For You
        </h1>
        <p className="text-gray-600 text-sm mb-8 font-sans max-w-xs mx-auto">
          An emotional letter is waiting for you. Please enter the passcode to unlock the envelope.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <input
              type="text"
              pattern="[A-Za-z0-9]*"
              inputMode="text"
              autoComplete="off"
              value={code}
              onChange={(e) => {
                setCode(e.target.value);
                if (error) setError('');
              }}
              placeholder="Enter Access Code"
              className="w-full px-5 py-4 bg-pure-white/80 border-2 border-soft-pink text-gray-800 rounded-2xl focus:outline-none focus:border-primary-red focus:bg-pure-white transition-all text-center tracking-widest uppercase font-bold text-lg placeholder:tracking-normal placeholder:font-normal placeholder:text-gray-400 shadow-sm"
            />
          </div>

          <AnimatePresence mode="wait">
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-primary-red font-semibold text-sm mt-1"
              >
                {error}
              </motion.p>
            )}
          </AnimatePresence>

          <button
            type="submit"
            className="w-full py-4 bg-primary-red hover:bg-primary-red/90 active:scale-95 text-pure-white rounded-2xl font-bold font-sans transition-all shadow-md shadow-primary-red/20 flex items-center justify-center gap-2 cursor-pointer mt-4"
          >
            <Lock className="w-5 h-5" />
            Open Letter
          </button>
        </form>

        <div className="mt-8 text-xs text-gray-500 italic font-sans">
          {CONFIG.passcodeHint}
        </div>
      </motion.div>
    </div>
  );
}
