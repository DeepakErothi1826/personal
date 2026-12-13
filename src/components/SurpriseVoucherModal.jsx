import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { X, Sparkles, Gift, MessageCircle, Mail } from 'lucide-react';
import { WashiTape, WaxSeal, VintagePostmark } from './ScrapbookElements';
import { ModalButterflies } from './ButterflyLayer';
import { soundEngine } from '../utils/soundEngine';

const WHATSAPP_NUMBERS = ['919121578460', '919819392379'];

export function SurpriseVoucherModal({ isOpen, onClose, data }) {
  const [candleLit, setCandleLit] = useState(true);
  const [wishMade, setWishMade] = useState(false);
  const [smokeVisible, setSmokeVisible] = useState(false);
  const [wishText, setWishText] = useState('');
  const { surpriseVoucher } = data;

  const canSend = wishText.trim().length > 0;

  useEffect(() => {
    if (!isOpen) return;
    setCandleLit(true);
    setWishMade(false);
    setSmokeVisible(false);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!smokeVisible) return;
    const timer = setTimeout(() => setSmokeVisible(false), 1200);
    return () => clearTimeout(timer);
  }, [smokeVisible]);

  const handleBlowOut = () => {
    if (!candleLit) return;
    setCandleLit(false);
    setWishMade(true);
    setSmokeVisible(true);
    soundEngine.playCelebrationChord();

    confetti({
      particleCount: 110,
      spread: 95,
      origin: { y: 0.55 },
      colors: ['#B8925A', '#C86D6D', '#7A2E2E', '#FAF7F2', '#F7D08A'],
    });
  };

  const handleRelight = () => {
    setCandleLit(true);
    setWishMade(false);
    setSmokeVisible(false);
  };

  const buildWishMessage = () =>
    `🕯️✨ *Jana's 10th Anniversary Wish for Year 11:*\n\n"${wishText.trim()}"\n\n— Sent from our 10th Anniversary Scrapbook ❤️`;

  const sendWhatsApp = (number) => {
    if (!canSend) return;
    const text = encodeURIComponent(buildWishMessage());
    window.open(`https://wa.me/${number}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  const sendEmail = async () => {
    if (!canSend) return;
    const message = buildWishMessage();
    try {
      await navigator.clipboard.writeText(message);
    } catch {
      /* clipboard unavailable — mailto still opens */
    }
    const subject = encodeURIComponent("Jana's 11th Year Anniversary Wish");
    window.location.href = `mailto:deepakdeepakprothi7@gmail.com?subject=${subject}&body=${encodeURIComponent(message)}`;
  };

  const actionButtonClass =
    'inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#7A2E2E] hover:bg-[#622121] disabled:opacity-45 disabled:cursor-not-allowed text-[#FAF7F2] font-typewriter text-[11px] tracking-[0.08em] uppercase rounded-sm shadow-wax-seal transition-colors cursor-pointer';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#141B24]/80 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 250, damping: 22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto bg-cotton-cardstock deckle-edge-sheet p-7 sm:p-10 shadow-[0_30px_70px_rgba(0,0,0,0.55)] text-center"
          >
            <ModalButterflies />
            <WashiTape className="w-24 h-6 mx-auto -mt-10 mb-3" rotation={-2} />

            <button
              type="button"
              onClick={onClose}
              aria-label="Close wish modal"
              className="absolute top-4 right-4 p-2 rounded-full text-[#6E6259] hover:text-[#7A2E2E] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="font-typewriter text-[11px] uppercase tracking-[0.22em] text-[#7A2E2E]">
              Year 11 Celebration
            </span>
            <h3 className="font-apple text-3xl sm:text-4xl text-[#2B2623] mt-1 mb-3">
              Make a Wish for Year 11, Jana
            </h3>

            {/* Interactive Candle */}
            <div className="my-5 flex flex-col items-center">
              <div className="relative flex flex-col items-center">
                {/* Soft, contained glow (only while lit) */}
                {candleLit && (
                  <div
                    aria-hidden="true"
                    className="absolute -top-2 w-14 h-14 rounded-full bg-[#F7D08A]/30 blur-lg pointer-events-none"
                  />
                )}

                {/* Flame / Smoke / Extinguished wick */}
                <div className="relative h-12 flex items-end justify-center">
                  {candleLit ? (
                    <svg
                      viewBox="0 0 40 56"
                      role="img"
                      aria-label="Lit candle flame"
                      className="w-8 h-11 animate-candle-flame drop-shadow-[0_0_6px_rgba(247,208,138,0.7)]"
                    >
                      <path
                        d="M20 6 C26 18, 31 27, 29 37 C28 45, 24 50, 20 50 C16 50, 12 45, 11 37 C9 27, 14 18, 20 6 Z"
                        fill="#F4A236"
                      />
                      <path
                        d="M20 18 C24 26, 25 32, 23 38 C22 42, 21 44, 20 44 C19 44, 18 42, 17 38 C15 32, 16 26, 20 18 Z"
                        fill="#FFF3B8"
                      />
                    </svg>
                  ) : (
                    <div className="flex flex-col items-center">
                      <span className="font-typewriter text-[10px] uppercase tracking-[0.14em] text-[#7A2E2E]/75">
                        Candle out
                      </span>
                      <div className="w-0.5 h-3 bg-[#2B2623]" />
                    </div>
                  )}

                  {smokeVisible && (
                    <div className="absolute bottom-1 left-1/2 -translate-x-1/2 pointer-events-none">
                      {[0, 1, 2].map((i) => (
                        <motion.span
                          key={i}
                          initial={{ opacity: 0.65, y: 0, x: 0, scale: 0.5 }}
                          animate={{ opacity: 0, y: -48, x: [-4, 5, -1][i], scale: 1.6 }}
                          transition={{ duration: 1.1, delay: i * 0.1, ease: 'easeOut' }}
                          className="absolute bottom-0 left-1/2 w-2 h-2 rounded-full bg-[#6E6259]/45 blur-[2px]"
                        />
                      ))}
                    </div>
                  )}
                </div>

                {/* Beeswax Candle Body */}
                <div className="w-12 h-24 rounded-t-md bg-gradient-to-r from-[#E6D6BC] via-[#FAF3E6] to-[#D2BE9D] border border-[#B8925A]/50 shadow-md relative overflow-hidden">
                  <div className="absolute top-0 inset-x-0 h-3 bg-[#FAF7F2] rounded-b-full opacity-80" />
                  <div className="mt-8 text-center font-serif font-bold text-sm text-[#7A2E2E]">
                    11
                  </div>
                </div>
                {/* Brass Candle Holder Dish */}
                <div className="w-20 h-3 rounded-full bg-gradient-to-r from-[#8B6B40] via-[#DFC089] to-[#8B6B40] shadow-md" />
              </div>

              {candleLit ? (
                <button
                  type="button"
                  onClick={handleBlowOut}
                  className="mt-3 inline-flex items-center gap-1.5 px-4 py-2 bg-[#7A2E2E] hover:bg-[#622121] text-[#FAF7F2] font-typewriter text-[10px] uppercase tracking-[0.16em] rounded-sm shadow-md transition-colors cursor-pointer"
                >
                  Blow out the candle, Jana
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleRelight}
                  className="mt-3 font-typewriter text-[10px] uppercase tracking-[0.16em] text-[#7A2E2E] underline underline-offset-4 decoration-[#B8925A] hover:text-[#622121] cursor-pointer"
                >
                  Relight candle
                </button>
              )}
            </div>

            {!wishMade ? (
              <p className="font-serif italic text-lg text-[#6E6259]">
                {surpriseVoucher.wishPrompt}
              </p>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="space-y-3 text-left"
              >
                <label
                  htmlFor="year11-wish"
                  className="block font-typewriter text-[10px] uppercase tracking-[0.18em] text-[#7A2E2E]"
                >
                  Your wish for Year 11, Jana
                </label>
                <textarea
                  id="year11-wish"
                  value={wishText}
                  onChange={(e) => setWishText(e.target.value)}
                  rows={3}
                  placeholder="Type your wish for our 11th year, Jana..."
                  className="w-full px-4 py-3 bg-[#F4EFE6] border border-[#C8B296] rounded-sm font-typewriter text-xs sm:text-sm text-[#2B2623] placeholder:text-[#6E6259]/70 focus:outline-none focus:border-[#7A2E2E] resize-none"
                />

                <div className="flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => sendWhatsApp(WHATSAPP_NUMBERS[0])}
                    disabled={!canSend}
                    className={actionButtonClass}
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send on WhatsApp (Number 1)
                  </button>
                  <button
                    type="button"
                    onClick={() => sendWhatsApp(WHATSAPP_NUMBERS[1])}
                    disabled={!canSend}
                    className={actionButtonClass}
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send on WhatsApp (Number 2)
                  </button>
                  <button
                    type="button"
                    onClick={sendEmail}
                    disabled={!canSend}
                    className={actionButtonClass}
                  >
                    <Mail className="w-4 h-4" />
                    Send via Email
                  </button>
                </div>

                {!canSend && (
                  <p className="font-typewriter text-[10px] text-[#6E6259]/80 text-center">
                    Write your wish above, Jana, to unlock the send buttons.
                  </p>
                )}
              </motion.div>
            )}

            {wishMade && (
              /* Unlocked Surprise Date-Night Voucher Card */
              <motion.div
                initial={{ opacity: 0, y: 18, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.45 }}
                className="mt-4 text-left bg-[#F4EFE6] border-2 border-dashed border-[#B8925A] p-5 sm:p-6 shadow-md relative"
              >
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <p className="font-typewriter text-[10px] tracking-[0.2em] text-[#7A2E2E] uppercase flex items-center gap-1">
                      <Gift className="w-3.5 h-3.5" /> {surpriseVoucher.headerLabel}
                    </p>
                    <h4 className="font-serif font-bold text-2xl text-[#2B2623] mt-1">
                      {surpriseVoucher.title}
                    </h4>
                  </div>
                  <WaxSeal variant="crimson" label="heart" size={44} />
                </div>

                {wishText && (
                  <p className="font-script text-xl text-[#7A2E2E] mb-2">
                     Wish sealed, Jana: “{wishText}” ✨
                  </p>
                )}

                <p className="font-typewriter text-xs sm:text-sm font-bold text-[#2B2623] bg-[#FAF7F2] px-3 py-2 border border-[#D8CBB8] mb-3">
                  {surpriseVoucher.redeemableFor}
                </p>

                <p className="font-serif italic text-base text-[#6E6259] mb-4">
                  {surpriseVoucher.details}
                </p>

                <div className="flex items-center justify-between pt-2 border-t border-[#C8B296]/50">
                  <span className="font-typewriter text-[10px] text-[#6E6259]">
                    {surpriseVoucher.dateIssued}
                  </span>
                  <VintagePostmark
                    city="YEAR 11"
                    subtext="UNLOCKED"
                    className="w-24 -my-3"
                    rotation={-5}
                  />
                </div>
              </motion.div>
            )}

            {wishMade && (
              <p className="mt-4 inline-flex items-center gap-1.5 font-typewriter text-xs text-[#7A2E2E]">
                <Sparkles className="w-3.5 h-3.5" />
                {surpriseVoucher.wishConfirmedMessage}
              </p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
