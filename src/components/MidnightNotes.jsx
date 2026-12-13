import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, RotateCcw, Heart } from 'lucide-react';
import { PolaroidCard } from './PolaroidCard';
import {
  BabysBreathSprig,
  BrassPaperclip,
  WashiTape,
  VintageButterfly,
} from './ScrapbookElements';
import { soundEngine } from '../utils/soundEngine';

const STARFIELD = [
  { top: '8%', left: '12%', size: 12, delay: 0 },
  { top: '14%', left: '46%', size: 9, delay: 0.8 },
  { top: '22%', left: '84%', size: 14, delay: 1.4 },
  { top: '38%', left: '18%', size: 10, delay: 0.4 },
  { top: '48%', left: '91%', size: 11, delay: 1.1 },
  { top: '66%', left: '8%', size: 13, delay: 0.6 },
  { top: '78%', left: '72%', size: 10, delay: 1.7 },
  { top: '89%', left: '28%', size: 12, delay: 0.2 },
];

export function MidnightNotes({ data, onInspectMemory }) {
  const { midnightSection } = data;
  const [cardIndex, setCardIndex] = useState(0);
  const [drawCount, setDrawCount] = useState(1);

  const totalReasons = midnightSection.reasons.length;
  const currentReason = midnightSection.reasons[cardIndex];

  const handleDrawNext = () => {
    soundEngine.playPaperFlip();
    setCardIndex((prev) => (prev + 1) % totalReasons);
    setDrawCount((c) => c + 1);
  };

  const handleReset = () => {
    soundEngine.playButterflyChime();
    setCardIndex(0);
    setDrawCount(1);
  };

  return (
    <section
      id="midnight-notes"
      className="relative bg-midnight text-[#FAF7F2] py-20 sm:py-28 px-4 sm:px-8 overflow-hidden"
    >
      {/* Twinkling Starlight Particles (Ref 9) */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {STARFIELD.map((star, idx) => (
          <motion.div
            key={idx}
            style={{ top: star.top, left: star.left }}
            animate={{ opacity: [0.25, 0.95, 0.25], scale: [0.85, 1.18, 0.85] }}
            transition={{
              duration: 3.2,
              delay: star.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute text-[#E8C58B]"
          >
            <Sparkles style={{ width: star.size, height: star.size }} />
          </motion.div>
        ))}
      </div>

      {/* Dried Baby's Breath Sprigs on Sides (Ref 9) */}
      <BabysBreathSprig
        light
        className="hidden lg:block w-24 absolute top-14 left-6 opacity-80"
        rotation={-16}
      />
      <BabysBreathSprig
        light
        className="hidden lg:block w-24 absolute bottom-16 right-8 opacity-80"
        rotation={12}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Top Midnight Header + Black Tape Strip (Reference 9) */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 mb-14">
          <div>
            <div className="inline-block bg-[#222933] border border-[#353E4B] px-4 py-1.5 -rotate-2 mb-4 shadow-md">
              <span className="font-typewriter text-xs tracking-[0.2em] text-[#D8CDB8]">
                {midnightSection.tapeQuote}
              </span>
            </div>
            <h2 className="leading-[0.95]">
              <span className="block font-serif text-4xl sm:text-5xl text-[#E8DFD1]">
                {midnightSection.headingTop}
              </span>
              <span className="block font-apple text-4xl sm:text-6xl text-[#E8C58B] my-1">
                {midnightSection.headingScript}
              </span>
              <span className="block font-serif text-4xl sm:text-5xl text-[#E8DFD1]">
                {midnightSection.headingBottom} <span className="text-[#C86D6D]">♡</span>
              </span>
            </h2>
          </div>

          <div className="text-left md:text-right">
            <p className="font-serif text-xl sm:text-2xl text-[#E8DFD1]">
              {midnightSection.centerQuoteTop}
            </p>
            <p className="font-apple text-3xl text-[#C86D6D] mt-1">
              {midnightSection.centerQuoteScript}
            </p>
          </div>
        </div>

        {/* Two-Column Layout: Left Reference 9 Collage | Right Interactive "Tap to Draw a Reason" Deck */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* LEFT: Midnight Polaroid Collage (Reference 9 + Reference 4) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-7 items-center">
            <PolaroidCard
              variant="midnight"
              item={{ ...midnightSection.midnightPolaroids[0], rotation: 2.5 }}
              onInspect={onInspectMemory}
            />

            {/* Lined Note Held by Brass Paperclip (Ref 9: "good things take time") */}
            <div className="space-y-7">
              <div className="relative bg-lined-note torn-scrap-edge p-6 text-[#2B2623] shadow-[0_14px_30px_rgba(0,0,0,0.45)] rotate-2 max-w-[240px] mx-auto">
                <BrassPaperclip
                  className="w-6 h-12 absolute -top-5 right-5"
                  rotation={12}
                />
                <p className="font-script text-2xl sm:text-3xl text-center">
                   good things take time, Jana
                </p>
                <p className="text-center text-[#7A2E2E] mt-1">♡</p>
              </div>

              <PolaroidCard
                variant="midnight"
                item={{ ...midnightSection.midnightPolaroids[1], rotation: -3 }}
                onInspect={onInspectMemory}
              />
            </div>

            {/* Spiral-Punched Lined Sheet (Ref 9 bottom-left: "memories — keep the good moments close.") */}
            <div className="relative bg-lined-note p-6 pl-9 text-[#2B2623] shadow-[0_16px_36px_rgba(0,0,0,0.45)] -rotate-2">
              <WashiTape
                className="w-20 h-5 absolute -top-2.5 left-1/2 -translate-x-1/2"
                rotation={-2}
              />
              {/* Spiral binder holes */}
              <div
                aria-hidden="true"
                className="absolute left-2.5 top-4 bottom-4 flex flex-col justify-between"
              >
                {Array.from({ length: 7 }).map((_, i) => (
                  <span
                    key={i}
                    className="w-2.5 h-2.5 rounded-full bg-[#141B24] opacity-85"
                  />
                ))}
              </div>
              <p className="font-apple text-2xl text-[#2B2623] text-center mb-2">
                {midnightSection.spiralNoteTitle}
              </p>
              <p className="font-typewriter text-xs text-center text-[#6E6259]">
                {midnightSection.spiralNoteBody}
              </p>
              <div className="flex justify-center mt-3">
                <VintageButterfly variant="midnight" size={32} flap={false} />
              </div>
            </div>

            <PolaroidCard
              variant="grunge-dark"
              item={{ ...midnightSection.midnightPolaroids[2], rotation: 2 }}
              onInspect={onInspectMemory}
            />
          </div>

          {/* RIGHT: Interactive "Tap to Draw a Reason I Love You" Card Stack */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="text-center mb-6">
              <span className="font-typewriter text-[11px] uppercase tracking-[0.22em] text-[#E8C58B]">
                Interactive Keepsake Deck
              </span>
              <h3 className="font-script text-4xl sm:text-5xl text-[#FAF7F2] mt-1">
                {midnightSection.reasonsDeckTitle}
              </h3>
              <p className="font-typewriter text-xs text-[#C8B296] mt-2">
                Tap the card to draw reason {cardIndex + 1} of {totalReasons}
              </p>
            </div>

            {/* Stacked Cards Container */}
            <div className="relative w-full max-w-sm h-[320px] sm:h-[340px]">
              {/* Background stacked cards for physical depth */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[#E8DFD1] rounded-sm translate-x-3 translate-y-3 rotate-3 shadow-xl opacity-75"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[#F4EFE6] rounded-sm -translate-x-2 translate-y-2 -rotate-2 shadow-xl opacity-90"
              />

              {/* Active Top Card */}
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={`${cardIndex}-${drawCount}`}
                  initial={{ opacity: 0, y: -32, rotate: -6, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, rotate: -1, scale: 1 }}
                  exit={{ opacity: 0, x: 110, rotate: 10, scale: 0.9 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  whileHover={{ rotate: 0, y: -4 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleDrawNext}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleDrawNext();
                    }
                  }}
                  aria-label="Tap to draw next reason I love you"
                  className="relative h-full bg-lined-note torn-scrap-edge p-7 sm:p-8 text-[#2B2623] shadow-[0_24px_50px_rgba(0,0,0,0.5)] cursor-pointer flex flex-col justify-between select-none"
                >
                  <WashiTape
                    variant="kraft"
                    className="w-20 h-5 absolute -top-2 left-1/2 -translate-x-1/2"
                    rotation={2}
                  />
                  <BrassPaperclip
                    className="w-6 h-12 absolute -top-4 right-5"
                    rotation={8}
                  />

                  <div className="flex items-center justify-between pt-2">
                    <span className="font-typewriter text-xs uppercase tracking-[0.2em] text-[#7A2E2E]">
                      Reason #{currentReason.number}
                    </span>
                    <Heart className="w-4 h-4 text-[#C86D6D] fill-[#C86D6D] animate-heartbeat" />
                  </div>

                  <div className="my-auto">
                    <h4 className="font-serif italic font-semibold text-2xl sm:text-3xl text-[#2B2623] mb-3">
                      {currentReason.title}
                    </h4>
                    <p className="font-script text-2xl sm:text-[27px] leading-snug text-[#3A322D]">
                      “{currentReason.note}”
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[#C8B296]/50">
                    <span className="font-typewriter text-[11px] text-[#6E6259]">
                      Tap card for next note →
                    </span>
                    <VintageButterfly variant="blush" size={28} flap={false} />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Deck Controls */}
            <div className="mt-8 flex items-center gap-3">
              <button
                type="button"
                onClick={handleDrawNext}
                className="px-5 py-2.5 bg-[#B8925A] hover:bg-[#A37D47] text-[#141B24] font-typewriter text-xs font-bold uppercase tracking-wider rounded-sm shadow-md transition-colors cursor-pointer"
              >
                Draw Another Note ({cardIndex + 1}/{totalReasons})
              </button>
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset deck to Reason 1"
                className="p-2.5 bg-[#1F2937] hover:bg-[#2B3748] text-[#E8DFD1] border border-[#374151] rounded-sm cursor-pointer transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            <p className="font-script text-2xl text-[#C8B296] mt-6">
              {midnightSection.bottomWhisper}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
