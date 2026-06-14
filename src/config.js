// Letter Content and Application Configuration
export const CONFIG = {
  // Passcode Protection
  recipientCode: import.meta.env.VITE_ACCESS_CODE || 'LOVE2026',
  adminCode: import.meta.env.VITE_ADMIN_CODE || 'ADMIN2026',
  
  // Custom hints for passcode screens
  passcodeHint: 'Hint: Enter the secret code to open the envelope (try LOVE2026)',
  
  // Letter Details
  letter: {
    // Elegant typewriter line that starts when letter is revealed
    typewriterOpening: 'To the one who makes my world brighter every single day...',
    
    // Body paragraphs of the letter (supports HTML or standard formatting)
    paragraphs: [
      'I wanted to write this letter to tell you things I don’t say often enough. Life moves so fast, but every moment I spend with you stands completely still. Your laugh is my favorite sound, and your presence is my safe haven.',
      'From the small conversations that turn into midnight thoughts, to the quiet moments we share—everything with you has a special kind of magic. You inspire me to be a better person, and your kindness is a constant reminder of how beautiful the world can be.',
      'Thank you for being you. Thank you for your warmth, your smile, and the effortless way you bring joy into my life. This letter is just a small token of my appreciation for having you by my side.',
    ],
    
    // Sign-off details
    signaturePrefix: 'With all my heart,',
    signatureName: 'Yours Truly ❤️',
  },

  // Final Personal Message (after success submission page)
  finalPersonalMessage: 'Thank you for taking the time to read this. No matter what happens, I will always cherish our memories ❤️'
};
