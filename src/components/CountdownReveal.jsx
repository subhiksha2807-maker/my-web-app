import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const steps = ['3', '2', '1', '❤️'];

export default function CountdownReveal({ onComplete }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < steps.length) {
      const timer = setTimeout(() => {
        setIndex((prev) => prev + 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      const completeTimer = setTimeout(() => {
        onComplete();
      }, 800);
      return () => clearTimeout(completeTimer);
    }
  }, [index, onComplete]);

  return (
    <div className="fixed inset-0 z-50 bg-rose-gradient flex items-center justify-center select-none overflow-hidden">
      {/* Background soft glowing lights */}
      <div className="absolute w-80 h-80 rounded-full bg-pure-white/10 blur-3xl animate-pulse"></div>

      <AnimatePresence mode="wait">
        {index < steps.length && (
          <motion.div
            key={steps[index]}
            initial={{ scale: 0.3, opacity: 0, rotate: -20 }}
            animate={{ 
              scale: [0.3, 1.3, 1], 
              opacity: 1, 
              rotate: [0, 5, 0] 
            }}
            exit={{ scale: 2, opacity: 0, rotate: 20 }}
            transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
            className={`text-8xl sm:text-9xl md:text-[12rem] font-serif font-black select-none drop-shadow-2xl ${
              steps[index] === '❤️' ? 'text-primary-red fill-primary-red' : 'text-pure-white'
            }`}
          >
            {steps[index]}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
