import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';
import { CONFIG } from '../config';

// Typewriter Component
function Typewriter({ text, speed = 60, onComplete }) {
  const [displayedText, setDisplayedText] = useState('');
  
  React.useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < text.length) {
        // Correct way to append
        setDisplayedText((prev) => prev + text.charAt(index));
        index++;
      } else {
        clearInterval(interval);
        if (onComplete) onComplete();
      }
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);

  return <span className="font-script text-2xl sm:text-3xl text-primary-red leading-relaxed">{displayedText}</span>;
}

export default function LetterSection({ onNext }) {
  const [openingFinished, setOpeningFinished] = useState(false);

  return (
    <div className="min-h-screen py-12 px-4 bg-rose-gradient-soft flex flex-col items-center justify-center relative select-none">
      {/* Falling rose-pink decorative SVGs or circles */}
      <div className="absolute top-10 left-10 w-24 h-24 bg-soft-pink/20 rounded-full blur-xl animate-float-slow"></div>
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-primary-red/10 rounded-full blur-xl animate-float-slow" style={{ animationDelay: '3s' }}></div>

      {/* Main Letter Container */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-xl bg-pure-white rounded-3xl p-6 sm:p-10 shadow-2xl border-4 border-double border-soft-pink relative overflow-hidden"
      >
        {/* Lined paper texture overlay */}
        <div className="absolute inset-0 paper-line pointer-events-none opacity-30 mt-20"></div>

        {/* Decorative Corner Hearts */}
        <div className="absolute top-4 left-4 text-soft-pink opacity-40">
          <Heart className="w-5 h-5 fill-soft-pink" />
        </div>
        <div className="absolute top-4 right-4 text-soft-pink opacity-40">
          <Heart className="w-5 h-5 fill-soft-pink" />
        </div>

        {/* Letter Content */}
        <div className="relative z-10 font-sans text-gray-800">
          {/* Opening Greeting with Typewriter */}
          <div className="mb-6 min-h-[50px] border-b border-soft-pink/30 pb-4">
            <Typewriter 
              text={CONFIG.letter.typewriterOpening} 
              onComplete={() => setOpeningFinished(true)} 
            />
            {openingFinished && <span className="animate-ping ml-1 text-primary-red font-bold">|</span>}
          </div>

          {/* Letter Body - Fades in after greeting is printed */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: openingFinished ? 1 : 0 }}
            transition={{ duration: 1 }}
            className="space-y-6 text-base sm:text-lg font-serif leading-relaxed text-left text-gray-700 font-medium italic"
          >
            {CONFIG.letter.paragraphs.map((para, index) => (
              <p key={index} className="indent-4 leading-loose">
                {para}
              </p>
            ))}

            {/* Signature Section */}
            <div className="pt-8 flex flex-col items-end border-t border-soft-pink/30 mt-8">
              <span className="font-sans text-sm text-gray-400 not-italic uppercase tracking-wider">
                {CONFIG.letter.signaturePrefix}
              </span>
              <span className="font-script text-3xl text-primary-red font-bold mt-1">
                {CONFIG.letter.signatureName}
              </span>
            </div>
          </motion.div>
        </div>

        {/* Decorative Sticker: Rose */}
        <div className="absolute bottom-4 left-6 pointer-events-none opacity-20 sm:opacity-40">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM13 17H11V15H13V17ZM13 13H11V7H13V13Z" fill="#FFB3C6" />
            <path d="M12 1.5C9.25 1.5 6.75 2.5 4.8 4.3C4.1 3.5 3.3 2.9 2.5 2.5C1.8 4.2 2.2 6.2 3.4 7.7C2.5 9 2 10.5 2 12.2C2 15.1 3.8 17.6 6.3 18.7C6.1 19.3 6 19.9 6 20.5C6 21.3 6.7 22 7.5 22C8.3 22 9 21.3 9 20.5V19.9C9.9 20.2 10.9 20.4 12 20.4C14.8 20.4 17.3 19.4 19.2 17.7C19.9 18.5 20.7 19.1 21.5 19.5C22.2 17.8 21.8 15.8 20.6 14.3C21.5 13 22 11.5 22 9.8C22 6.9 20.2 4.4 17.7 3.3C17.9 2.7 18.0 2.1 18.0 1.5C18.0 0.7 17.3 0 16.5 0C15.7 0 15 0.7 15 1.5V2.1C14.1 1.8 13.1 1.6 12 1.6V1.5Z" fill="#E63946" opacity="0.3"/>
          </svg>
        </div>
      </motion.div>

      {/* Button to proceed - Appears once typewriter finishes */}
      <AnimatePresence>
        {openingFinished && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="mt-10 relative z-20"
          >
            <button
              onClick={onNext}
              className="px-8 py-4 bg-primary-red hover:bg-primary-red/90 text-pure-white rounded-full font-bold shadow-lg hover:shadow-primary-red/30 focus:outline-none transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer border border-primary-red/20 text-sm sm:text-base"
            >
              Reply To My Letter ❤️
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
