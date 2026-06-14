import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle } from 'lucide-react';

const QUESTIONS = [
  { id: 'q1', text: 'What was your first impression of me?' },
  { id: 'q2', text: 'What is your favorite memory with me?' },
  { id: 'q3', text: 'What do you like most about me?' },
  { id: 'q4', text: 'What is something you\'ve never told me?' },
  { id: 'q5', text: 'If you could say one thing to me right now, what would it be?' }
];

export default function QuestionsSection({ onSubmit, isSubmitting }) {
  const [answers, setAnswers] = useState({
    q1: '',
    q2: '',
    q3: '',
    q4: '',
    q5: ''
  });
  
  const [errors, setErrors] = useState({});

  const handleTextChange = (id, val) => {
    setAnswers(prev => ({ ...prev, [id]: val }));
    if (errors[id]) {
      setErrors(prev => ({ ...prev, [id]: false }));
    }
  };

  // Calculate percentage of completion
  const progressPercent = useMemo(() => {
    const filledCount = Object.values(answers).filter(val => val.trim().length > 0).length;
    return Math.round((filledCount / QUESTIONS.length) * 100);
  }, [answers]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate that all questions are answered
    const newErrors = {};
    let hasError = false;
    QUESTIONS.forEach(q => {
      if (!answers[q.id].trim()) {
        newErrors[q.id] = true;
        hasError = true;
      }
    });

    if (hasError) {
      setErrors(newErrors);
      // Scroll to the first error card
      const firstErrorId = QUESTIONS.find(q => newErrors[q.id])?.id;
      if (firstErrorId) {
        document.getElementById(firstErrorId)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    // Convert object answers map to list of objects with text question
    const formattedAnswers = QUESTIONS.map(q => ({
      question: q.text,
      answer: answers[q.id].trim()
    }));

    onSubmit(formattedAnswers);
  };

  return (
    <div className="min-h-screen py-16 px-4 bg-rose-gradient-soft relative select-none">
      {/* Sticky Top Progress Bar */}
      <div className="fixed top-0 left-0 w-full z-40 bg-pure-white/85 backdrop-blur-md border-b border-soft-pink/40 px-4 py-3 shadow-sm flex items-center justify-between">
        <span className="text-xs sm:text-sm font-bold font-sans text-primary-red">
          Completing your thoughts...
        </span>
        <div className="flex items-center gap-3 w-1/2 max-w-[200px]">
          <div className="h-2.5 w-full bg-light-pink rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-primary-red to-soft-pink"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          <span className="text-xs font-bold text-gray-600 font-sans w-8 text-right">
            {progressPercent}%
          </span>
        </div>
      </div>

      <div className="max-w-xl mx-auto mt-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="font-serif font-black text-3xl sm:text-4xl text-primary-red mb-3">
            Before You Leave...
          </h2>
          <p className="text-gray-600 font-sans text-sm sm:text-base max-w-sm mx-auto">
            Please share your thoughts with me. They will be sent directly to my heart.
          </p>
        </motion.div>

        {/* Questions Cards Form */}
        <form onSubmit={handleSubmit} className="space-y-8">
          {QUESTIONS.map((q, idx) => {
            const isCompleted = answers[q.id].trim().length > 0;
            const hasError = errors[q.id];

            return (
              <motion.div
                key={q.id}
                id={q.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5 }}
                className={`glass-card rounded-3xl p-6 sm:p-8 transition-all duration-300 relative border ${
                  hasError 
                    ? 'border-primary-red/50 shadow-lg shadow-primary-red/5' 
                    : isCompleted 
                      ? 'border-green-300 bg-pure-white/45' 
                      : 'border-pure-white/50'
                }`}
              >
                {/* Header card indicator */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs uppercase font-bold tracking-wider text-primary-red/70 font-sans">
                    Question {idx + 1} of 5
                  </span>
                  {isCompleted && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="text-green-500 flex items-center gap-1 text-xs font-semibold font-sans"
                    >
                      <CheckCircle className="w-4 h-4 fill-green-100" />
                      Completed
                    </motion.div>
                  )}
                </div>

                <label className="block text-gray-800 text-lg sm:text-xl font-bold font-sans mb-4 leading-snug">
                  {q.text}
                </label>

                <textarea
                  value={answers[q.id]}
                  onChange={(e) => handleTextChange(q.id, e.target.value)}
                  placeholder="Tap here to write your thoughts..."
                  rows={4}
                  className={`w-full p-4 bg-pure-white/70 border-2 rounded-2xl focus:outline-none focus:bg-pure-white text-gray-800 transition-all font-sans text-base shadow-inner ${
                    hasError 
                      ? 'border-primary-red focus:border-primary-red' 
                      : isCompleted 
                        ? 'border-green-300 focus:border-primary-red' 
                        : 'border-soft-pink/60 focus:border-primary-red'
                  }`}
                />
                
                {hasError && (
                  <p className="text-primary-red text-xs font-bold font-sans mt-2">
                    Please take a moment to answer this question ❤️
                  </p>
                )}
              </motion.div>
            );
          })}

          {/* Submit Button */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="pt-6"
          >
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-5 bg-gradient-to-r from-primary-red to-soft-pink text-pure-white font-bold rounded-2xl text-lg hover:shadow-xl active:scale-95 transition-all shadow-md shadow-primary-red/10 cursor-pointer flex items-center justify-center gap-2 group"
            >
              <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              Send Your Thoughts ❤️
            </button>
          </motion.div>
        </form>
      </div>

      {/* Loading Overlay */}
      {isSubmitting && (
        <div className="fixed inset-0 z-50 bg-pure-white/80 backdrop-blur-md flex flex-col items-center justify-center">
          <div className="relative flex items-center justify-center">
            {/* Pulsing heart ring */}
            <motion.div
              animate={{ scale: [1, 2, 1], opacity: [0.6, 0, 0.6] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute w-28 h-28 border-2 border-primary-red rounded-full"
            />
            {/* Inner heart icon */}
            <motion.div
              animate={{ scale: [1, 1.25, 1] }}
              transition={{ repeat: Infinity, duration: 1 }}
              className="bg-primary-red text-pure-white p-6 rounded-full shadow-lg z-10"
            >
              <svg className="w-12 h-12 fill-pure-white text-pure-white" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </motion.div>
          </div>
          <motion.p 
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="text-primary-red font-bold font-sans text-lg mt-8"
          >
            Sealing with love...
          </motion.p>
        </div>
      )}
    </div>
  );
}
