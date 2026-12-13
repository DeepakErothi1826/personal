import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles, Heart } from 'lucide-react';
import {
  WaxSeal,
  VintagePostmark,
  BabysBreathSprig,
  VintageButterfly,
  WashiTape,
} from './ScrapbookElements';
import { soundEngine } from '../utils/soundEngine';

export function EnvelopeIntro({ data, onUnlock }) {
  const [sealCracked, setSealCracked] = useState(false);
  const [showQuestionModal, setShowQuestionModal] = useState(false);
  const [dodgeOffset, setDodgeOffset] = useState({ x: 0, y: 0 });
  const [dodgeCount, setDodgeCount] = useState(0);
  const [toastMessage, setToastMessage] = useState('');
  const [isExiting, setIsExiting] = useState(false);

  const { opening } = data;

  const handleCrackSeal = () => {
    if (sealCracked) return;
    soundEngine.playWaxCrack();
    setSealCracked(true);

    window.setTimeout(() => {
      soundEngine.playButterflyChime();
      setShowQuestionModal(true);
    }, 650);
  };

  const handleDodge = () => {
    const nextCount = dodgeCount + 1;
    setDodgeCount(nextCount);
    const rx = (Math.random() > 0.5 ? 1 : -1) * (55 + Math.random() * 75);
    const ry = (Math.random() > 0.5 ? 1 : -1) * (25 + Math.random() * 45);
    setDodgeOffset({ x: rx, y: ry });
    setToastMessage(opening.dodgeToasts[(nextCount - 1) % opening.dodgeToasts.length]);
  };

  const handleConfirm = () => {
    soundEngine.playCelebrationChord();
    soundEngine.startAmbient(data.backgroundMusicUrl);

    // Warm gold, blush & crimson confetti burst
    const colors = ['#B8925A', '#C86D6D', '#7A2E2E', '#FAF7F2', '#E8C58B'];
    confetti({
      particleCount: 95,
      spread: 85,
      origin: { y: 0.55 },
      colors,
    });
    window.setTimeout(() => {
      confetti({
        particleCount: 55,
        angle: 60,
        spread: 55,
        origin: { x: 0.15, y: 0.6 },
        colors,
      });
      confetti({
        particleCount: 55,
        angle: 120,
        spread: 55,
        origin: { x: 0.85, y: 0.6 },
        colors,
      });
    }, 220);

    setIsExiting(true);
    window.setTimeout(() => {
      onUnlock();
    }, 680);
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: isExiting ? 0 : 1, scale: isExiting ? 1.03 : 1 }}
      transition={{ duration: 0.65, ease: 'easeInOut' }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2B2623]/55 backdrop-blur-md overflow-hidden"
    >
      {/* Subtle Paper Grain */}
      <div className="paper-grain-overlay fixed inset-0" />

      {/* Ambient Floating Butterflies on Opening Overlay */}
      <motion.div
        animate={{ x: [0, 30, -10, 0], y: [0, -24, 14, 0], rotate: [-12, 8, -12] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-[14%] left-[12%] hidden sm:block"
      >
        <VintageButterfly variant="monarch" size={50} flap />
      </motion.div>
      <motion.div
        animate={{ x: [0, -28, 12, 0], y: [0, 22, -16, 0], rotate: [15, -8, 15] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-[15%] right-[12%] hidden sm:block"
      >
        <VintageButterfly variant="blush" size={46} flap />
      </motion.div>

      {/* Step A: Sealed Vintage Kraft Envelope */}
      <AnimatePresence mode="wait">
        {!showQuestionModal ? (
          <motion.div
            key="envelope"
            initial={{ opacity: 0, y: 30, rotate: -1.5 }}
            animate={{ opacity: 1, y: 0, rotate: -1 }}
            exit={{ opacity: 0, scale: 0.94, y: -20 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="relative w-full max-w-xl"
          >
            {/* Dried baby's breath tucked behind envelope */}
            <BabysBreathSprig
              className="w-20 sm:w-24 absolute -top-12 -left-8 z-0 opacity-90"
              rotation={-22}
              light
            />

            {/* Main Kraft Envelope Body */}
            <div className="relative bg-kraft-texture rounded-sm border border-[#A68D6F] shadow-[0_28px_60px_rgba(20,16,12,0.5)] overflow-hidden p-6 sm:p-10 min-h-[340px] sm:min-h-[380px] flex flex-col justify-between">
              {/* Inner envelope diagonal fold lines */}
              <svg
                aria-hidden="true"
                viewBox="0 0 600 380"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full pointer-events-none opacity-35"
              >
                <path
                  d="M0 0 L300 205 L600 0"
                  fill="rgba(250,247,242,0.16)"
                  stroke="#7E6548"
                  strokeWidth="1.5"
                />
                <path d="M0 380 L235 160" stroke="#7E6548" strokeWidth="1" />
                <path d="M600 380 L365 160" stroke="#7E6548" strokeWidth="1" />
              </svg>

              {/* Top row: Vintage Postmark + Postage Stamp */}
              <div className="relative z-10 flex items-start justify-between">
                <VintagePostmark
                  city={opening.postmarkLocation}
                  subtext={opening.postmarkSubtext}
                  className="w-36 sm:w-44"
                  rotation={-6}
                />

                {/* Vintage Stamp */}
                <div className="relative bg-[#FAF7F2] p-1.5 border border-[#8E775B] shadow-sm rotate-3">
                  <div className="w-14 h-16 border border-dashed border-[#B8925A] flex flex-col items-center justify-center bg-[#F4EFE6] px-1 text-center">
                    <Heart className="w-4 h-4 text-[#7A2E2E] fill-[#7A2E2E]/80 mb-0.5" />
                    <span className="font-typewriter text-[8px] tracking-wider text-[#2B2623]">
                      10 YRS
                    </span>
                    <span className="font-serif italic text-[9px] text-[#6E6259]">
                      Air Mail
                    </span>
                  </div>
                </div>
              </div>

              {/* Center Interactive Crimson Wax Seal */}
              <div className="relative z-20 flex flex-col items-center my-4">
                <WaxSeal
                  onClick={handleCrackSeal}
                  cracked={sealCracked}
                  pulsing={!sealCracked}
                  size={94}
                  label="10"
                />
                <motion.p
                  animate={{ opacity: [0.65, 1, 0.65] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="mt-3 font-typewriter text-xs sm:text-sm tracking-wide text-[#2B2623] bg-[#FAF7F2]/80 px-3 py-1 rounded-sm shadow-sm"
                >
                  {sealCracked ? 'Breaking the seal...' : opening.sealHint}
                </motion.p>
              </div>

              {/* Addressee Typewriter Strip */}
              <div className="relative z-10 self-center mt-2">
                <WashiTape className="w-16 h-4 mx-auto -mb-2 relative z-10" rotation={-2} />
                <div className="bg-[#FAF7F2] px-5 py-3 shadow-md border border-[#D8CCB8] torn-scrap-edge">
                  <p className="font-typewriter text-sm sm:text-base text-[#2B2623] text-center">
                    {opening.envelopeAddressee}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          /* Step B: Interactive Unlock Pop-Up Modal */
          <motion.div
            key="question-modal"
            initial={{ opacity: 0, scale: 0.88, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            className="relative w-full max-w-lg bg-cotton-cardstock deckle-edge-sheet p-7 sm:p-10 shadow-paper-sheet text-center"
          >
            {/* Corner Washi Tape */}
            <WashiTape className="w-24 h-6 absolute -top-2 left-6" rotation={-8} />
            <WashiTape className="w-20 h-6 absolute -top-2 right-6" rotation={10} />

            {/* Decorative Butterflies */}
            <motion.div
              animate={{ y: [-4, 5, -4], rotate: [-12, -4, -12] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
              className="mx-auto w-fit mb-3"
            >
              <VintageButterfly variant="crimson" size={54} flap />
            </motion.div>

            <span className="inline-flex items-center gap-1.5 font-typewriter text-[11px] uppercase tracking-[0.2em] text-[#7A2E2E] mb-3">
              <Sparkles className="w-3.5 h-3.5" /> Chapter 11 Unlock
            </span>

            <h2 className="font-serif italic text-2xl sm:text-3xl text-[#2B2623] leading-snug mb-6">
              “{opening.modalQuestion}”
            </h2>

            {/* Witty Typewriter Toast when "Let me think..." dodges */}
            <AnimatePresence mode="wait">
              {toastMessage && (
                <motion.div
                  key={toastMessage}
                  initial={{ opacity: 0, y: 8, rotate: -1 }}
                  animate={{ opacity: 1, y: 0, rotate: 0 }}
                  exit={{ opacity: 0 }}
                  className="mb-5 mx-auto max-w-sm bg-[#F4EFE6] border border-[#C86D6D]/50 px-4 py-2.5 shadow-sm"
                >
                  <p className="font-typewriter text-xs sm:text-sm text-[#7A2E2E]">
                    {toastMessage}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2 min-h-[84px]">
              <motion.button
                type="button"
                onClick={handleConfirm}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
                className="px-7 py-3.5 bg-[#7A2E2E] hover:bg-[#642222] text-[#FAF7F2] font-script text-2xl tracking-wide rounded-sm shadow-wax-seal transition-colors cursor-pointer"
              >
                {opening.confirmButtonText}
              </motion.button>

              <motion.button
                type="button"
                onMouseEnter={handleDodge}
                onClick={handleDodge}
                animate={{
                  x: dodgeOffset.x,
                  y: dodgeOffset.y,
                  rotate: dodgeCount % 2 === 0 ? -3 : 3,
                }}
                transition={{ type: 'spring', stiffness: 420, damping: 18 }}
                className="px-5 py-2.5 bg-[#EFE8DC] border border-[#C8B296] text-[#6E6259] font-typewriter text-xs sm:text-sm rounded-sm shadow-sm cursor-pointer select-none"
              >
                {opening.dodgeButtonText}
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
