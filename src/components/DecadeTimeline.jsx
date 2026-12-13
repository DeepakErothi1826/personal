import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Sparkles, X, Eye } from 'lucide-react';
import {
  GoldThumbtack,
  BrassPaperclip,
  WashiTape,
  WaxSeal,
} from './ScrapbookElements';
import { ModalButterflies } from './ButterflyLayer';
import { soundEngine } from '../utils/soundEngine';

export function DecadeTimeline({ data, onInspectMemory }) {
  const [expandedYear, setExpandedYear] = useState(1);
  const [secretChapter, setSecretChapter] = useState(null);

  const handleToggleYear = (year) => {
    soundEngine.playPaperFlip();
    setExpandedYear((prev) => (prev === year ? null : year));
  };

  const handleOpenSecret = (chapter) => {
    soundEngine.playButterflyChime();
    setSecretChapter(chapter);
  };

  return (
    <section
      id="timeline"
      className="relative py-16 sm:py-24 px-4 sm:px-8 max-w-5xl mx-auto"
    >
      {/* Section Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-14"
      >
        <span className="font-typewriter text-xs uppercase tracking-[0.25em] text-[#7A2E2E]">
          2016 — 2026
        </span>
        <h2 className="font-apple text-3xl sm:text-5xl text-[#2B2623] mt-2 mb-3">
          10 Years, 10 Chapters
        </h2>
        <p className="font-serif italic text-lg sm:text-xl text-[#6E6259] max-w-xl mx-auto">
          Tap any pinned milestone along our ink trail, Jana, to unfold the chapter and
          unlock its hidden confession.
        </p>
      </motion.div>

      {/* Winding Dotted Ink Path + 10 Milestone Cards */}
      <div className="relative">
        {/* Vertical Dotted Ink Spine */}
        <div
          aria-hidden="true"
          className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-px -translate-x-1/2 border-l-2 border-dashed border-[#7A2E2E]/40"
        />

        <div className="space-y-10 sm:space-y-12">
          {data.timelineChapters.map((chapter, idx) => {
            const isLeft = idx % 2 === 0;
            const isExpanded = expandedYear === chapter.year;

            return (
              <motion.div
                key={chapter.year}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
                className={`relative flex flex-col sm:flex-row items-start ${
                  isLeft ? 'sm:flex-row' : 'sm:flex-row-reverse'
                }`}
              >
                {/* Ink Node Marker on Spine */}
                <button
                  type="button"
                  onClick={() => handleToggleYear(chapter.year)}
                  aria-label={`Toggle Year ${chapter.year}: ${chapter.title}`}
                  className={`absolute left-6 sm:left-1/2 -translate-x-1/2 top-5 z-20 w-10 h-10 rounded-full flex items-center justify-center font-typewriter text-xs font-bold transition-all cursor-pointer shadow-md ${
                    isExpanded
                      ? 'bg-[#7A2E2E] text-[#FAF7F2] scale-110 ring-4 ring-[#C86D6D]/25'
                      : 'bg-[#FAF7F2] text-[#2B2623] border-2 border-[#B8925A] hover:bg-[#F4EFE6]'
                  }`}
                >
                  Y{chapter.year}
                </button>

                {/* Spacer on opposite side for Desktop */}
                <div className="hidden sm:block sm:w-1/2" />

                {/* Card Container */}
                <div
                  className={`w-full sm:w-1/2 pl-14 sm:pl-0 ${
                    isLeft ? 'sm:pr-10' : 'sm:pl-10'
                  }`}
                >
                  <div
                    className={`relative bg-cotton-cardstock border border-[#DDD0BC] shadow-paper-sheet transition-all ${
                      isExpanded ? 'torn-scrap-edge p-5 sm:p-6' : 'p-4 sm:p-5'
                    }`}
                  >
                    {/* Alternating Pin: Gold Thumbtack or Brass Paperclip */}
                    {idx % 2 === 0 ? (
                      <GoldThumbtack
                        size="w-5 h-5"
                        className="absolute -top-2.5 right-6 z-10"
                      />
                    ) : (
                      <BrassPaperclip
                        className="w-6 h-12 absolute -top-5 right-5 z-10"
                        rotation={8}
                      />
                    )}

                    {/* Clickable Header */}
                    <button
                      type="button"
                      onClick={() => handleToggleYear(chapter.year)}
                      className="w-full text-left cursor-pointer focus:outline-none group"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-typewriter text-[11px] uppercase tracking-[0.18em] text-[#B8925A]">
                          Year {chapter.year} • {chapter.calendarYear}
                        </span>
                        <span className="font-typewriter text-[11px] text-[#7A2E2E] group-hover:underline">
                          {isExpanded ? 'Fold ▲' : 'Unfold ▼'}
                        </span>
                      </div>
                      <h3 className="font-serif font-semibold text-2xl text-[#2B2623] mt-1">
                        {chapter.title}
                      </h3>
                      <p className="font-typewriter text-xs text-[#6E6259]">
                        {chapter.date}
                      </p>
                    </button>

                    {/* Expanded Torn-Paper Journal Body */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.35 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-4 pt-4 border-t border-dashed border-[#C8B296] space-y-4">
                            {/* Mini Polaroid Photo */}
                            <div
                              onClick={() =>
                                onInspectMemory({
                                  image: chapter.image,
                                  caption: `Year ${chapter.year}: ${chapter.title}`,
                                  date: chapter.date,
                                  location: chapter.calendarYear,
                                  backNote: chapter.summary,
                                })
                              }
                              role="button"
                              tabIndex={0}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  onInspectMemory({
                                    image: chapter.image,
                                    caption: `Year ${chapter.year}: ${chapter.title}`,
                                    date: chapter.date,
                                    location: chapter.calendarYear,
                                    backNote: chapter.summary,
                                  });
                                }
                              }}
                              className="relative bg-[#FAF7F2] p-2 pb-4 border border-[#E5DAC8] shadow-sm -rotate-1 hover:rotate-0 transition-transform cursor-pointer group"
                            >
                              <WashiTape
                                className="w-16 h-4 absolute -top-2 left-1/2 -translate-x-1/2"
                                rotation={2}
                              />
                              <div className="aspect-[16/10] overflow-hidden bg-[#2B2623]">
                                <img
                                  src={chapter.image}
                                  alt={chapter.title}
                                  loading="lazy"
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                              </div>
                              <p className="font-typewriter text-[10px] text-center text-[#6E6259] mt-1.5 flex items-center justify-center gap-1">
                                <Eye className="w-3 h-3" /> Tap photo to inspect
                              </p>
                            </div>

                            <p className="font-serif text-lg text-[#2B2623] leading-relaxed">
                              {chapter.summary}
                            </p>

                            {/* Hidden "Secret Note" Pop-Up Trigger */}
                            <button
                              type="button"
                              onClick={() => handleOpenSecret(chapter)}
                              className="inline-flex items-center gap-2 px-4 py-2 bg-[#F4EFE6] hover:bg-[#7A2E2E] text-[#7A2E2E] hover:text-[#FAF7F2] border border-[#C8B296] font-typewriter text-xs transition-colors rounded-sm shadow-sm cursor-pointer"
                            >
                              <Lock className="w-3.5 h-3.5" />
                              Open Year {chapter.year} Secret Note ✨
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Secret Note Pop-Up Modal */}
      <AnimatePresence>
        {secretChapter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSecretChapter(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#141B24]/70 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.86, y: 20, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 280, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md bg-lined-note deckle-edge-sheet p-7 sm:p-9 shadow-[0_25px_60px_rgba(0,0,0,0.45)]"
            >
              <ModalButterflies />
              <WashiTape className="w-20 h-5 mx-auto -mt-9 mb-4" rotation={-2} />

              <button
                type="button"
                onClick={() => setSecretChapter(null)}
                aria-label="Close secret note"
                className="absolute top-4 right-4 p-1.5 rounded-full text-[#6E6259] hover:text-[#7A2E2E] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2 text-[#7A2E2E] font-typewriter text-xs uppercase tracking-widest mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                Year {secretChapter.year} • Private Note
              </div>
              <h3 className="font-serif italic text-2xl text-[#2B2623] mb-4">
                {secretChapter.title}
              </h3>
              <p className="font-script text-2xl sm:text-[26px] leading-relaxed text-[#2B2623] mb-6">
                “{secretChapter.secretNote}”
              </p>

              <div className="flex justify-end">
                <WaxSeal variant="crimson" label="heart" size={48} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
