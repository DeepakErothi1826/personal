import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import {
  BrassPaperclip,
  BabysBreathSprig,
  WashiTape,
  WaxSeal,
  VintageButterfly,
} from './ScrapbookElements';

/**
 * Final Love Letter Sheet (Faithful Replica of Reference 11)
 * - Kraft Paper Backdrop (#A48B70 / #C8B296)
 * - Torn vintage typed book scrap at top-left
 * - Deckle-edge handmade cotton sheet clipped with a brass paperclip at top-right
 * - Dried baby's breath sprig taped on the left edge
 * - Torn graph paper peeking at bottom-left
 * - Torn kraft corner note at bottom-right ("there is beauty in small things. ♡")
 */
export function LoveLetter({ data, onOpenWishModal }) {
  const { loveLetter } = data;

  return (
    <section
      id="love-letter"
      className="relative bg-kraft-texture py-20 sm:py-28 px-4 sm:px-8 overflow-hidden"
    >
      {/* Subtle Paper Grain */}
      <div className="paper-grain-overlay absolute inset-0" />

      <div className="relative z-10 max-w-3xl mx-auto">
        {/* Top-left torn vintage typed book scrap (Ref 11) */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute -top-10 -left-10 w-56 bg-[#B99F7E] torn-scrap-edge p-4 shadow-md -rotate-6 opacity-90 select-none"
        >
          <p className="font-typewriter text-[10px] leading-relaxed text-[#3B2E22]/75">
            ...brought back to life, every quiet morning, every shared glance,
            every chapter written side by side since December thirteenth...
          </p>
        </div>

        {/* Bottom-left torn graph paper peeking behind letter (Ref 11) */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute -bottom-8 -left-6 w-52 h-44 bg-grid-note torn-scrap-edge shadow-md -rotate-12 z-0"
        />

        {/* MAIN DECKLE-EDGE COTTON LETTER SHEET */}
        <motion.article
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 bg-cotton-cardstock deckle-edge-sheet px-7 py-12 sm:px-14 sm:py-16 shadow-[0_24px_60px_rgba(43,38,35,0.28)]"
        >
          {/* Brass Paperclip on Top-Right Corner (Ref 11) */}
          <BrassPaperclip
            className="w-8 sm:w-10 h-20 absolute -top-5 right-8 sm:right-14 z-20"
            rotation={14}
          />

          {/* Dried Baby's Breath Sprig Taped to Left Edge (Ref 11) */}
          <div className="hidden sm:block absolute -left-12 top-24 z-20">
            <BabysBreathSprig className="w-28" rotation={6} />
            <WashiTape
              className="w-20 h-6 absolute bottom-6 left-4"
              rotation={12}
            />
          </div>

          {/* Letter Header */}
          <div className="mb-8 border-b border-[#D8CBB8] pb-4 flex items-center justify-between">
            <div>
              <p className="font-typewriter text-[11px] uppercase tracking-[0.22em] text-[#7A2E2E]">
                Letter • {data.anniversaryDateLabel}
              </p>
              <h2 className="font-script text-4xl sm:text-5xl text-[#2B2623] mt-1">
                {loveLetter.salutation}
              </h2>
            </div>
            <VintageButterfly
              variant="monarch"
              size={44}
              flap
              className="hidden sm:block"
            />
          </div>

          {/* Letter Body with Staggered Fade-In Reading Reveal */}
          <div className="space-y-5 font-serif text-lg sm:text-[21px] leading-[1.75] text-[#2B2623]">
            {loveLetter.paragraphs.map((paragraph, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.55, delay: idx * 0.12 }}
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          {/* Letter Sign-off */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 pt-6 flex flex-col sm:flex-row sm:items-end justify-between gap-6"
          >
            <div>
              <p className="font-serif italic text-xl text-[#6E6259]">
                {loveLetter.closing}
              </p>
              <p className="font-apple text-2xl sm:text-3xl text-[#7A2E2E] mt-2">
                {loveLetter.signature}
              </p>
            </div>

            <WaxSeal variant="crimson" label="10" size={64} />
          </motion.div>

          {/* Interactive Finale CTA Button */}
          <div className="mt-12 text-center">
            <motion.button
              type="button"
              onClick={onOpenWishModal}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2.5 px-8 py-4 bg-[#7A2E2E] hover:bg-[#622121] text-[#FAF7F2] font-script text-2xl sm:text-3xl rounded-sm shadow-wax-seal transition-colors cursor-pointer"
            >
              <Sparkles className="w-5 h-5 text-[#E8C58B]" />
              {loveLetter.finaleButtonText}
            </motion.button>
          </div>
        </motion.article>

        {/* Bottom-Right Torn Kraft Corner Note (Ref 11: "there is beauty in small things. ♡") */}
        <motion.div
          initial={{ opacity: 0, rotate: 4 }}
          whileInView={{ opacity: 1, rotate: -2 }}
          viewport={{ once: true }}
          className="relative sm:absolute sm:-bottom-8 sm:-right-6 z-20 mt-6 sm:mt-0 mx-auto w-56 bg-[#B99B76] torn-scrap-edge px-6 py-5 shadow-lg"
        >
          <p className="font-script text-2xl text-[#2B2623] text-center leading-snug">
            {loveLetter.kraftCornerNote}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
