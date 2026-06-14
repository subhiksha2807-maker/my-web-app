import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Check, Heart } from 'lucide-react';
import FloatingHearts from './FloatingHearts';

const CONFETTI_COLORS = ['#E63946', '#FFB3C6', '#FFD6E0', '#FF85A2', '#FF4D6D', '#FFB5A7'];

export default function SuccessScreen({ onNext }) {
  // Generate 80 custom confetti particles radiating outwards
  const confetti = useMemo(() => {
    return Array.from({ length: 80 }).map((_, i) => {
      const angle = Math.random() * 360;
      const distance = Math.random() * 250 + 120; // Explosion radius
      const x = Math.cos((angle * Math.PI) / 180) * distance;
      const y = Math.sin((angle * Math.PI) / 180) * distance - 80; // Explode upward
      const color = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
      const size = Math.random() * 10 + 6;
      const delay = Math.random() * 0.3;
      const rotation = Math.random() * 720;
      const isCircle = Math.random() > 0.5;

      return { id: i, x, y, color, size, delay, rotation, isCircle };
    });
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-rose-gradient flex flex-col items-center justify-center px-4 overflow-hidden select-none">
      {/* Background Hearts drifting */}
      <FloatingHearts count={35} />

      {/* Confetti Explosion Layer */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
        {confetti.map((c) => (
          <motion.div
            key={c.id}
            initial={{ scale: 0, x: 0, y: 0, opacity: 1, rotate: 0 }}
            animate={{
              scale: [0, 1, 1, 0],
              x: c.x,
              y: [0, c.y, c.y + 200], // Fall down after explosion
              opacity: [1, 1, 0.7, 0],
              rotate: c.rotation
            }}
            transition={{
              duration: Math.random() * 1.5 + 2,
              delay: c.delay,
              ease: [0.1, 0.8, 0.3, 1]
            }}
            className="absolute"
            style={{
              width: `${c.size}px`,
              height: `${c.size}px`,
              backgroundColor: c.color,
              borderRadius: c.isCircle ? '50%' : '2px',
            }}
          />
        ))}
      </div>

      {/* Card Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, type: 'spring', damping: 20 }}
        className="relative z-10 w-full max-w-md glass-card-darker p-8 sm:p-12 rounded-[2.5rem] border border-pure-white/50 text-center shadow-2xl flex flex-col items-center justify-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.2, 1] }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center border-4 border-pure-white shadow-lg shadow-green-500/20 mb-8"
        >
          <Check className="w-10 h-10 text-pure-white stroke-[3px]" />
        </motion.div>

        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="font-serif font-black text-3xl sm:text-4xl text-primary-red mb-4"
        >
          Thank You ❤️
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="font-sans text-gray-700 text-base sm:text-lg max-w-xs leading-relaxed mb-10"
        >
          "Your words mean more to me than you know."
        </motion.p>

        <motion.button
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onNext}
          className="w-full py-4 bg-primary-red text-pure-white rounded-full font-bold shadow-lg hover:shadow-primary-red/30 cursor-pointer flex items-center justify-center gap-2 group transition-all text-sm sm:text-base border border-primary-red/10"
        >
          Read Final Message
          <Heart className="w-4 h-4 fill-pure-white text-pure-white animate-pulse" />
        </motion.button>
      </motion.div>
    </div>
  );
}
