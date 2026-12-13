import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera } from 'lucide-react';
import { PolaroidCard } from './PolaroidCard';
import {
  BrassPaperclip,
  BabysBreathSprig,
  WaxSeal,
  VintagePostmark,
  VintageButterfly,
  GoldThumbtack,
} from './ScrapbookElements';

export function CollectGallery({ data, onInspectMemory }) {
  const [selectedEra, setSelectedEra] = useState(data.galleryEras[0]);

  const filteredMemories = useMemo(() => {
    if (selectedEra === 'All 10 Years') {
      return data.galleryMemories;
    }
    return data.galleryMemories.filter((m) => m.era === selectedEra);
  }, [selectedEra, data.galleryMemories]);

  return (
    <section
      id="gallery"
      className="relative py-16 sm:py-24 px-4 sm:px-8 max-w-6xl mx-auto"
    >
      {/* Header inspired by Reference 10 ("You + Me ♡ FOREVER & ALWAYS") */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-10 sm:mb-14 relative"
      >
        <div className="inline-flex items-center gap-2 justify-center">
          <h2 className="font-script text-5xl sm:text-6xl text-[#2B2623]">
            Jana + Me
          </h2>
          <span className="text-[#7A2E2E] text-3xl animate-heartbeat inline-block">
            ♡
          </span>
        </div>

        <div className="mt-2 flex justify-center">
          <span className="bg-[#C8B296]/45 px-5 py-1 font-typewriter text-xs sm:text-sm tracking-[0.26em] text-[#2B2623] uppercase torn-scrap-edge">
            FOREVER &amp; ALWAYS • COLLECT BEAUTIFUL MOMENTS
          </span>
        </div>

        {/* Era Filter Pills styled like torn paper tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          {data.galleryEras.map((era) => {
            const active = selectedEra === era;
            return (
              <button
                key={era}
                type="button"
                onClick={() => setSelectedEra(era)}
                className={`px-4 py-2 font-typewriter text-xs sm:text-sm transition-all cursor-pointer torn-scrap-edge ${
                  active
                    ? 'bg-[#7A2E2E] text-[#FAF7F2] shadow-md -translate-y-0.5'
                    : 'bg-[#FAF7F2] text-[#6E6259] hover:text-[#2B2623] border border-[#D8CBB8] shadow-sm'
                }`}
              >
                {era}
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Main Mixed Scrapbook Spread (Reference 7 + Reference 10 aesthetic) */}
      <div className="relative bg-[#EDE3D3]/65 border border-[#D8C7AF] rounded-sm p-5 sm:p-10 shadow-paper-sheet">
        {/* Decorative Vintage Accents along the board */}
        <VintagePostmark
          city="2016–2026"
          subtext="COLLECTED"
          className="hidden lg:block w-36 absolute top-4 right-8 z-0"
          rotation={10}
        />
        <BabysBreathSprig
          className="hidden md:block w-20 absolute -left-7 top-16 z-20"
          rotation={-12}
        />
        <BabysBreathSprig
          className="hidden md:block w-24 absolute -right-7 bottom-20 z-20"
          rotation={15}
        />

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 items-center relative z-10"
        >
          <AnimatePresence mode="popLayout">
            {filteredMemories.map((item, idx) => (
              <React.Fragment key={item.id}>
                {/* Insert torn grid-paper quote card before index 1 (Reference 10) */}
                {idx === 1 && (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="relative bg-grid-note torn-scrap-edge p-6 sm:p-7 shadow-md -rotate-2 max-w-xs mx-auto"
                  >
                    <BrassPaperclip
                      className="w-7 h-14 absolute -top-5 left-5"
                      rotation={-8}
                    />
                    <p className="font-typewriter text-sm sm:text-base text-[#2B2623] text-center leading-relaxed pt-2">
                      Some moments become memories, and memories become forever, Jana.
                    </p>
                    <p className="text-center text-[#7A2E2E] mt-2 text-lg">♡</p>
                  </motion.div>
                )}

                {/* Polaroid Card */}
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 20, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35 }}
                >
                  <PolaroidCard
                    item={item}
                    variant={item.frameStyle === 'kraft-flower' ? 'kraft-flower' : 'classic'}
                    onInspect={onInspectMemory}
                  />
                </motion.div>

                {/* Insert lined journal note scrap after index 2 (Reference 7 & 9) */}
                {idx === 2 && (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="relative bg-lined-note torn-scrap-edge p-6 shadow-md rotate-2 max-w-xs mx-auto"
                  >
                    <GoldThumbtack
                      size="w-5 h-5"
                      className="absolute -top-2 left-1/2 -translate-x-1/2"
                    />
                    <div className="flex items-center justify-center gap-1.5 text-[#6E6259] mb-2">
                      <Camera className="w-4 h-4" />
                      <span className="font-typewriter text-[10px] uppercase tracking-widest">
                        Scrapbook Note
                      </span>
                    </div>
                    <p className="font-script text-2xl sm:text-3xl text-[#2B2623] text-center leading-snug">
                      Every picture has a story to tell.
                    </p>
                    <p className="font-typewriter text-xs text-center text-[#7A2E2E] mt-2">
                      (Click any photo to flip it over!)
                    </p>
                  </motion.div>
                )}
              </React.Fragment>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Scrapbook Trio: Kraft Wax Seal Note + Grid Paper Note + Butterfly (Ref 10) */}
        <div className="mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Torn Kraft Card with Crimson Heart & Wax Seal (Ref 10 bottom-left) */}
          <div className="relative bg-kraft-texture torn-scrap-edge px-7 py-5 shadow-md -rotate-3 max-w-[230px]">
            <p className="font-script text-2xl text-[#2B2623] text-center leading-snug">
              ♡<br />
              Thank you for being you, Jana.
            </p>
            <div className="absolute -bottom-4 -left-3">
              <WaxSeal variant="crimson" label="heart" size={48} />
            </div>
            <div
              aria-hidden="true"
              className="absolute -bottom-2 -right-3 w-8 h-8 bg-[#7A2E2E] rotate-12 shadow-sm flex items-center justify-center text-[#FAF7F2] rounded-full text-sm"
            >
              ♥
            </div>
          </div>

          {/* Center Fluttering Monarch Butterfly */}
          <div className="flex flex-col items-center">
            <VintageButterfly variant="monarch" size={48} flap />
            <p className="font-typewriter text-[11px] text-[#6E6259] mt-1">
              dream a little dream of me, Jana
            </p>
          </div>

          {/* Grid-paper "Better together" Note with Brass Paperclip (Ref 10 bottom-right) */}
          <div className="relative bg-grid-note torn-scrap-edge px-7 py-5 shadow-md rotate-2">
            <BrassPaperclip
              className="w-6 h-12 absolute -top-4 right-5"
              rotation={10}
            />
            <p className="font-script text-2xl sm:text-3xl text-[#2B2623]">
              Better together, Jana <span className="text-[#7A2E2E]">♡</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
