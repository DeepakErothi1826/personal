import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { VintageButterfly } from './ScrapbookElements';
import { soundEngine } from '../utils/soundEngine';

const BUTTERFLY_NOTES = [
  'You still give me butterflies after 3,652 days, Jana ♡',
  'A little 3D flutter from Dec 13, 2016, Jana ✨',
  'My heart still skips a beat when you smile, Jana',
  '10 years later, still my favorite feeling, Jana ♡',
  'Jana, every flutter whispers: always & forever',
  'Caught a butterfly, Jana! Make a tiny wish ✨',
];

const FLUTTER_PATHS = [
  {
    id: 'bf-1',
    variant: 'monarch',
    size: 76,
    top: '12%',
    left: '3%',
    dx: [0, 85, 32, -28, 0],
    dy: [0, -40, 26, -18, 0],
    duration: 16,
  },
  {
    id: 'bf-2',
    variant: 'blush',
    size: 68,
    top: '26%',
    left: '87%',
    dx: [0, -90, -35, 22, 0],
    dy: [0, 44, -28, 22, 0],
    duration: 19,
  },
  {
    id: 'bf-3',
    variant: 'crimson',
    size: 72,
    top: '50%',
    left: '2%',
    dx: [0, 65, 115, 42, 0],
    dy: [0, -52, -14, 38, 0],
    duration: 21,
  },
  {
    id: 'bf-4',
    variant: 'midnight',
    size: 74,
    top: '68%',
    left: '86%',
    dx: [0, -76, -110, -32, 0],
    dy: [0, -40, 24, -14, 0],
    duration: 18,
  },
  {
    id: 'bf-5',
    variant: 'monarch',
    size: 64,
    top: '84%',
    left: '10%',
    dx: [0, 92, 42, -24, 0],
    dy: [0, -30, -58, -16, 0],
    duration: 22,
  },
];

export function ButterflyLayer({ darkSection = false }) {
  const [whisper, setWhisper] = useState(null);
  const [twirlingId, setTwirlingId] = useState(null);

  const handleButterflyClick = useCallback((e, bf, index) => {
    soundEngine.playButterflyChime();
    setTwirlingId(bf.id);
    window.setTimeout(() => {
      setTwirlingId((curr) => (curr === bf.id ? null : curr));
    }, 900);

    const rect = e.currentTarget.getBoundingClientRect();
    const originX = (rect.left + rect.width / 2) / window.innerWidth;
    const originY = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 28,
      spread: 68,
      startVelocity: 20,
      scalar: 0.85,
      ticks: 95,
      origin: { x: originX, y: originY },
      colors: ['#B8925A', '#C86D6D', '#FAF7F2', '#7A2E2E'],
    });

    setWhisper({
      id: Date.now(),
      text: BUTTERFLY_NOTES[index % BUTTERFLY_NOTES.length],
      x: Math.min(Math.max(rect.left, 20), window.innerWidth - 280),
      y: Math.max(rect.top - 58, 24),
    });

    window.setTimeout(() => {
      setWhisper((prev) => (prev && Date.now() - prev.id >= 2900 ? null : prev));
    }, 3100);
  }, []);

  return (
    <>
      <div
        className="fixed inset-0 pointer-events-none z-30 overflow-hidden perspective-1200"
        aria-hidden="true"
      >
        {FLUTTER_PATHS.map((bf, idx) => {
          const isTwirling = twirlingId === bf.id;
          return (
            <motion.button
              key={bf.id}
              type="button"
              onClick={(e) => handleButterflyClick(e, bf, idx)}
              aria-label="Catch a 3D fluttering butterfly"
              style={{ top: bf.top, left: bf.left }}
              animate={
                isTwirling
                  ? {
                      rotateY: [0, 360],
                      rotateZ: [0, 22, -16, 0],
                      scale: [1, 1.32, 1],
                    }
                  : {
                      x: bf.dx,
                      y: bf.dy,
                      rotateZ: [-10, 14, -12, 9, -10],
                      rotateY: [-18, 16, -12, 14, -18],
                      rotateX: [10, -8, 12, -6, 10],
                    }
              }
              transition={
                isTwirling
                  ? { duration: 0.85, ease: 'easeOut' }
                  : {
                      duration: bf.duration,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }
              }
              whileHover={{ scale: 1.24, rotateY: 22 }}
              whileTap={{ scale: 0.92 }}
              className="pointer-events-auto absolute cursor-pointer focus:outline-none opacity-90 hover:opacity-100 transition-opacity preserve-3d hidden sm:block"
            >
              <VintageButterfly
                variant={darkSection && bf.variant === 'midnight' ? 'monarch' : bf.variant}
                size={bf.size}
                flap
              />
            </motion.button>
          );
        })}
      </div>

      {/* Floating Butterfly Whisper Toast */}
      <AnimatePresence>
        {whisper && (
          <motion.div
            key={whisper.id}
            initial={{ opacity: 0, y: 12, scale: 0.88, rotateX: -20 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, y: -14, scale: 0.92 }}
            style={{ left: whisper.x, top: whisper.y }}
            className="fixed z-50 pointer-events-none max-w-[260px] bg-[#FAF7F2]/95 border border-[#C8B296] px-4 py-2.5 rounded-sm shadow-paper-sheet"
          >
            <p className="font-script text-xl leading-snug text-[#7A2E2E]">
              {whisper.text}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/**
 * Decorative large 3D fluttering butterflies framing pop-up modals
 */
export function ModalButterflies() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-visible perspective-1000"
      aria-hidden="true"
    >
      <motion.div
        initial={{ opacity: 0, x: -30, y: 20, rotate: -20 }}
        animate={{
          opacity: 1,
          x: [-6, 8, -6],
          y: [-8, 5, -8],
          rotateZ: [-16, -6, -16],
          rotateY: [-14, 14, -14],
        }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-9 -left-7 z-20 preserve-3d"
      >
        <VintageButterfly variant="monarch" size={68} flap />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: 30, y: -20, rotate: 20 }}
        animate={{
          opacity: 1,
          x: [6, -8, 6],
          y: [6, -6, 6],
          rotateZ: [18, 8, 18],
          rotateY: [14, -14, 14],
        }}
        transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-8 -right-7 z-20 preserve-3d"
      >
        <VintageButterfly variant="blush" size={62} flap />
      </motion.div>
    </div>
  );
}
