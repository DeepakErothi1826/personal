import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { anniversaryData } from './data/anniversaryData';
import { EnvelopeIntro } from './components/EnvelopeIntro';
import { HeroCalendar } from './components/HeroCalendar';
import { CollectGallery } from './components/CollectGallery';
import { DecadeTimeline } from './components/DecadeTimeline';
import { MidnightNotes } from './components/MidnightNotes';
import { LoveLetter } from './components/LoveLetter';
import { MemoryLightbox } from './components/MemoryLightbox';
import { SurpriseVoucherModal } from './components/SurpriseVoucherModal';
import { AudioVinylToggle } from './components/AudioVinylToggle';
import { ButterflyLayer } from './components/ButterflyLayer';

export function App() {
  const [unlocked, setUnlocked] = useState(false);
  const [activeMemory, setActiveMemory] = useState(null);
  const [wishModalOpen, setWishModalOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-parchment-texture text-[#2B2623] overflow-x-hidden">
      {/* Global Subtle SVG Paper-Grain Noise Overlay */}
      <div className="paper-grain-overlay fixed inset-0 z-40" aria-hidden="true" />

      {/* Step 1: Sealed Vintage Envelope & Playful Unlock Sequence */}
      {!unlocked && (
        <EnvelopeIntro
          data={anniversaryData}
          onUnlock={() => setUnlocked(true)}
        />
      )}

      {/* Main Scrapbook Canvas */}
      {unlocked && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="relative"
        >
          {/* Floating Interactive Butterflies */}
          <ButterflyLayer />

          {/* Subtle Top Keepsake Navigation Strip */}
          <header className="sticky top-0 z-30 bg-[#F4EFE6]/85 backdrop-blur-md border-b border-[#C8B296]/45">
            <nav
              aria-label="Scrapbook sections"
              className="max-w-6xl mx-auto px-4 py-2.5 flex items-center justify-between gap-4"
            >
              <span className="font-script text-2xl text-[#7A2E2E] flex items-center gap-1.5 shrink-0">
                <Heart className="w-4 h-4 fill-[#7A2E2E] animate-heartbeat" />
                {anniversaryData.coupleNames}
              </span>

              <div className="flex items-center gap-3 sm:gap-6 overflow-x-auto no-scrollbar font-typewriter text-[11px] sm:text-xs text-[#6E6259]">
                <a href="#top" className="hover:text-[#7A2E2E] whitespace-nowrap transition-colors">
                  Keepsake
                </a>
                <a href="#gallery" className="hover:text-[#7A2E2E] whitespace-nowrap transition-colors">
                  Moments
                </a>
                <a href="#timeline" className="hover:text-[#7A2E2E] whitespace-nowrap transition-colors">
                  10 Chapters
                </a>
                <a href="#midnight-notes" className="hover:text-[#7A2E2E] whitespace-nowrap transition-colors">
                  Midnight Notes
                </a>
                <a href="#love-letter" className="hover:text-[#7A2E2E] whitespace-nowrap transition-colors">
                  Love Letter
                </a>
              </div>
            </nav>
          </header>

          <main id="top">
            {/* Section 2: Hero Keepsake Poster + Live Counter + Dec 2026 Calendar + Signature Spreads */}
            <HeroCalendar
              data={anniversaryData}
              onInspectMemory={setActiveMemory}
            />

            {/* Section 3: Interactive "Collect Beautiful Moments" Polaroid Gallery */}
            <CollectGallery
              data={anniversaryData}
              onInspectMemory={setActiveMemory}
            />

            {/* Section 4: "10 Years, 10 Chapters" Interactive Ink-Trail Timeline */}
            <DecadeTimeline
              data={anniversaryData}
              onInspectMemory={setActiveMemory}
            />

            {/* Section 5: Deep Midnight Ink Section + "Reasons I Love You" Interactive Deck */}
            <MidnightNotes
              data={anniversaryData}
              onInspectMemory={setActiveMemory}
            />

            {/* Section 6: Final Deckle-Edge Love Letter + Year 11 Wish Trigger */}
            <LoveLetter
              data={anniversaryData}
              onOpenWishModal={() => setWishModalOpen(true)}
            />
          </main>

          {/* Footer Colophon */}
          <footer className="bg-[#231F1D] text-[#D8CDB8] py-8 px-4 text-center border-t border-[#B8925A]/30">
            <p className="font-script text-2xl text-[#FAF7F2]">
              Ten years down, forever to go, Jana ♡
            </p>
            <p className="font-typewriter text-[11px] tracking-[0.2em] uppercase text-[#C8B296] mt-1">
              2016 — {anniversaryData.anniversaryDateLabel} •               Handcrafted Digital Keepsake for Jana
            </p>
          </footer>

          {/* Floating Spinning Vinyl Mute/Unmute Control */}
          <AudioVinylToggle data={anniversaryData} />
        </motion.div>
      )}

      {/* 3D Flip Polaroid Lightbox Modal */}
      <MemoryLightbox
        memory={activeMemory}
        onClose={() => setActiveMemory(null)}
      />

      {/* Year 11 Wish & Surprise Gift Voucher Modal */}
      <SurpriseVoucherModal
        isOpen={wishModalOpen}
        onClose={() => setWishModalOpen(false)}
        data={anniversaryData}
      />
    </div>
  );
}

export default App;
