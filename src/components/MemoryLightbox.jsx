import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, RotateCw, MapPin, Calendar, Heart } from 'lucide-react';
import { WashiTape, VintagePostmark, WaxSeal } from './ScrapbookElements';
import { ModalButterflies } from './ButterflyLayer';
import { soundEngine } from '../utils/soundEngine';

/**
 * Tactile Scrapbook Lightbox Pop-Up
 * Clicking the Polaroid flips it 180deg like a physical print to reveal
 * the handwritten memory story, date, and location on the reverse.
 */
export function MemoryLightbox({ memory, onClose }) {
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    setIsFlipped(false);
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [memory, onClose]);

  const handleFlip = () => {
    soundEngine.playPaperFlip();
    setIsFlipped((prev) => !prev);
  };

  return (
    <AnimatePresence>
      {memory && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#141B24]/75 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 24, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 16 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md perspective-1200"
          >
            {/* Fluttering butterflies framing the pop-up */}
            <ModalButterflies />

            {/* Top Controls */}
            <div className="flex items-center justify-between mb-3 px-1">
              <button
                type="button"
                onClick={handleFlip}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm bg-[#FAF7F2] text-[#2B2623] font-typewriter text-xs shadow-md hover:bg-[#F4EFE6] transition-colors cursor-pointer"
              >
                <RotateCw className="w-3.5 h-3.5 text-[#7A2E2E]" />
                {isFlipped ? 'View Photo Front' : 'Flip Over for Memory Story'}
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close memory lightbox"
                className="p-2 rounded-full bg-[#FAF7F2] text-[#2B2623] shadow-md hover:bg-[#7A2E2E] hover:text-[#FAF7F2] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 3D Flippable Physical Polaroid Container */}
            <motion.div
              onClick={handleFlip}
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{ type: 'spring', stiffness: 210, damping: 22 }}
              className="relative w-full preserve-3d cursor-pointer"
              style={{ minHeight: 470 }}
            >
              {/* FRONT FACE: Physical Polaroid Print */}
              <div className="backface-hidden absolute inset-0 bg-[#FAF7F2] p-4 sm:p-5 pb-12 shadow-[0_26px_55px_rgba(0,0,0,0.45)] border border-[#E4D9C7] flex flex-col justify-between">
                <WashiTape
                  className="w-24 h-6 absolute -top-3 left-1/2 -translate-x-1/2 z-10"
                  rotation={-2}
                />

                <div className="relative w-full aspect-[4/4.2] bg-[#2B2623] overflow-hidden">
                  <img
                    src={memory.image}
                    alt={memory.caption}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="pt-4 text-center">
                  <p className="font-script text-3xl text-[#2B2623]">
                    {memory.caption}
                  </p>
                  <div className="mt-1.5 flex items-center justify-center gap-3 font-typewriter text-xs text-[#6E6259]">
                    {memory.date && (
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-[#B8925A]" />
                        {memory.date}
                      </span>
                    )}
                    {memory.location && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#7A2E2E]" />
                        {memory.location}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 font-typewriter text-[10px] uppercase tracking-widest text-[#B8925A]">
                    Tap print to flip over ↻
                  </p>
                </div>
              </div>

              {/* BACK FACE: Handwritten Story & Postmark */}
              <div className="backface-hidden rotate-y-180 absolute inset-0 bg-lined-note p-6 sm:p-8 shadow-[0_26px_55px_rgba(0,0,0,0.45)] border border-[#D8CBB6] flex flex-col justify-between">
                <div className="flex items-start justify-between border-b border-[#C8B296]/50 pb-3">
                  <div>
                    <p className="font-typewriter text-[11px] uppercase tracking-[0.18em] text-[#7A2E2E]">
                      Back of Photograph
                    </p>
                    <p className="font-serif italic text-lg text-[#2B2623]">
                      {memory.date || 'December 13'} — {memory.location || 'With Jana'}
                    </p>
                  </div>
                  <VintagePostmark
                    city="KEEPSAKE"
                    subtext="10 YEARS"
                    className="w-24 -mt-2"
                    rotation={8}
                  />
                </div>

                <div className="my-auto py-4">
                  <p className="font-script text-2xl sm:text-[27px] leading-[1.45] text-[#2B2623]">
                    “
                    {memory.backNote ||
                      memory.summary ||
                      'Every time I look at this photograph, I fall in love with that moment—and with you, Jana—all over again.'}
                    ”
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#C8B296]/50">
                  <span className="inline-flex items-center gap-1.5 font-typewriter text-xs text-[#6E6259]">
                    <Heart className="w-3.5 h-3.5 text-[#C86D6D] fill-[#C86D6D]" />
                    Tap to flip back
                  </span>
                  <WaxSeal variant="crimson" label="heart" size={44} />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
