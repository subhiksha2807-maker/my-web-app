import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import PasscodeScreen from './components/PasscodeScreen';
import LandingHero from './components/LandingHero';
import CountdownReveal from './components/CountdownReveal';
import LetterSection from './components/LetterSection';
import QuestionsSection from './components/QuestionsSection';
import SuccessScreen from './components/SuccessScreen';
import FinalMessage from './components/FinalMessage';
import AdminDashboard from './components/AdminDashboard';
import { saveResponse } from './firebase';

export default function App() {
  // Stages: 'passcode', 'hero', 'countdown', 'letter', 'questions', 'success', 'final-message', 'admin'
  const [stage, setStage] = useState('passcode');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasSubmittedBefore, setHasSubmittedBefore] = useState(false);

  // Check if they have already submitted on load
  useEffect(() => {
    const submitted = localStorage.getItem('letter_submitted') === 'true';
    if (submitted) {
      setHasSubmittedBefore(true);
    }
  }, []);

  const handlePasscodeSuccess = (role) => {
    if (role === 'admin') {
      setStage('admin');
    } else {
      // If user has already submitted, redirect straight to Success screen to prevent duplicates
      if (hasSubmittedBefore) {
        setStage('success');
      } else {
        setStage('hero');
      }
    }
  };

  const handleOpenLetter = () => {
    setStage('countdown');
  };

  const handleCountdownComplete = () => {
    setStage('letter');
  };

  const handleReadLetterComplete = () => {
    setStage('questions');
  };

  // Submit answers to database
  const handleAnswersSubmit = async (answersList) => {
    setIsSubmitting(true);
    try {
      await saveResponse(answersList);
      // Set submit flag in localStorage
      localStorage.setItem('letter_submitted', 'true');
      setHasSubmittedBefore(true);
      setStage('success');
    } catch (error) {
      console.error('Submission failed:', error);
      alert('Oh no! Something went wrong sealing your envelope. Please try sending again ❤️');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleShowFinalMessage = () => {
    setStage('final-message');
  };

  const handleAdminLogout = () => {
    setStage('passcode');
  };

  // Animation configuration for screen transitions
  const pageVariants = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 }
  };

  return (
    <div className="min-h-screen bg-[#FFD6E0] font-sans antialiased text-gray-800">
      <AnimatePresence mode="wait">
        {stage === 'passcode' && (
          <motion.div key="passcode" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.4 }}>
            <PasscodeScreen onSuccess={handlePasscodeSuccess} />
          </motion.div>
        )}

        {stage === 'hero' && (
          <motion.div key="hero" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.4 }}>
            <LandingHero onOpen={handleOpenLetter} />
          </motion.div>
        )}

        {stage === 'countdown' && (
          <motion.div key="countdown" className="fixed inset-0 z-50">
            <CountdownReveal onComplete={handleCountdownComplete} />
          </motion.div>
        )}

        {stage === 'letter' && (
          <motion.div key="letter" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.4 }}>
            <LetterSection onNext={handleReadLetterComplete} />
          </motion.div>
        )}

        {stage === 'questions' && (
          <motion.div key="questions" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.4 }}>
            <QuestionsSection onSubmit={handleAnswersSubmit} isSubmitting={isSubmitting} />
          </motion.div>
        )}

        {stage === 'success' && (
          <motion.div key="success" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.4 }}>
            <SuccessScreen onNext={handleShowFinalMessage} />
          </motion.div>
        )}

        {stage === 'final-message' && (
          <motion.div key="final-message" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.4 }}>
            <FinalMessage />
          </motion.div>
        )}

        {stage === 'admin' && (
          <motion.div key="admin" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.4 }}>
            <AdminDashboard onLogout={handleAdminLogout} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
