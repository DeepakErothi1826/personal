import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, RotateCw, Expand } from 'lucide-react';
import {
  WashiTape,
  GoldThumbtack,
  PressedFlower,
  SatinRibbonBow,
  VintageButterfly,
  HeartPaperclip,
} from './ScrapbookElements';
import { soundEngine } from '../utils/soundEngine';

/**
 * Reusable Tactile Polaroid Card with:
 * - Controlled tilt (-2.5deg to +2.5deg) inside aligned grid cells
 * - 3D perspective hover tilt & glossy specular sweep
 * - In-place 3D card flip (rotateY 180deg) via corner button OR full 3D Lightbox inspection on click
 * - Strict aspect-ratio locking (4/5, square, 16/10)
 */
export function PolaroidCard({
  item,
  onInspect,
  variant = 'classic',
  compact = false,
  aspectClass,
  className = '',
}) {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [clickKick, setClickKick] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [imgError, setImgError] = useState(false);

  // Clamp rotation strictly between -2.5deg and +2.5deg
  const rawRotation = item.rotation ?? -1.8;
  const rotation = Math.max(-2.5, Math.min(2.5, rawRotation));
  const isMidnight = variant === 'midnight' || variant === 'grunge-dark';
  const lockedAspect =
    aspectClass || item.aspect || (compact ? 'aspect-[4/5]' : 'aspect-[4/5]');

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-py * 11).toFixed(2)),
      ry: Number((px * 13).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rx: 0, ry: 0 });
  };

  const handleCardClick = () => {
    soundEngine.playPaperFlip();
    setClickKick(true);
    window.setTimeout(() => setClickKick(false), 380);
    if (onInspect) {
      onInspect(item);
    } else {
      setIsFlipped((prev) => !prev);
    }
  };

  const handleInlineFlip = (e) => {
    e.stopPropagation();
    soundEngine.playPaperFlip();
    setIsFlipped((prev) => !prev);
  };

  return (
    <div className={`perspective-1200 ${className}`}>
      <motion.div
        ref={cardRef}
        initial={{ rotate: rotation }}
        animate={{
          rotate: isHovered || isFlipped ? 0 : rotation,
          rotateX: isFlipped ? 0 : tilt.rx,
          rotateY: isFlipped ? 180 : clickKick ? 24 : tilt.ry,
          scale: clickKick ? 1.06 : isHovered ? (compact ? 1.04 : 1.03) : 1,
          y: isHovered ? -6 : 0,
        }}
        transition={{
          type: 'spring',
          stiffness: 230,
          damping: 20,
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleCardClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleCardClick();
          }
        }}
        aria-label={`Inspect memory: ${item.caption}`}
        className={`group relative preserve-3d cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8925A]`}
      >
        {/* ================= FRONT FACE ================= */}
        <div
          className={`backface-hidden relative ${
            compact ? 'p-2.5 pb-6' : 'p-3 sm:p-3.5 pb-8 sm:pb-10'
          } ${
            isMidnight
              ? 'bg-[#F5F1E9] shadow-[0_14px_30px_rgba(0,0,0,0.48)]'
              : 'bg-[#FAF7F2] shadow-polaroid group-hover:shadow-polaroid-hover'
          } border border-[#E6DDD0] transition-shadow duration-300`}
        >
          {/* Top Pinning Element */}
          {item.hasThumbtack ? (
            <GoldThumbtack
              size={compact ? 'w-4 h-4' : 'w-6 h-6'}
              className="absolute -top-2.5 left-1/2 -translate-x-1/2 z-20"
            />
          ) : variant === 'ribbon-film' ? (
            <SatinRibbonBow
              variant="crimson"
              className="w-16 sm:w-20 absolute -top-6 left-1/2 -translate-x-1/2 z-20"
            />
          ) : item.tapeType === 'dark-grid' || variant === 'grunge-dark' ? (
            <WashiTape
              variant="dark-grid"
              width={compact ? 'w-14' : 'w-20'}
              height={compact ? 'h-4' : 'h-6'}
              rotation={-3}
              className="absolute -top-2.5 left-1/2 -translate-x-1/2 z-20"
            />
          ) : (
            <WashiTape
              variant="kraft"
              width={compact ? 'w-14' : 'w-20'}
              height={compact ? 'h-4' : 'h-6'}
              rotation={rotation > 0 ? -4 : 3}
              className="absolute -top-2.5 left-1/2 -translate-x-1/2 z-20"
            />
          )}

          {/* Optional Decorative Accents */}
          {variant === 'grunge-dark' && (
            <HeartPaperclip
              className="w-8 h-8 absolute -top-3 -right-2 z-20"
              rotation={16}
            />
          )}
          {item.hasButterfly && (
            <VintageButterfly
              variant="midnight"
              size={48}
              flap
              rotation={14}
              className="absolute -top-5 -right-5 z-20"
            />
          )}
          {variant === 'kraft-flower' && (
            <>
              <PressedFlower
                variant="blush"
                className="w-9 h-9 absolute -top-3 -left-3 z-20"
                rotation={-12}
              />
              <SatinRibbonBow
                variant="gold"
                className="w-12 absolute -bottom-3 -right-2 z-20"
                rotation={8}
              />
            </>
          )}

          {/* Inline 3D Flip Trigger Button */}
          <button
            type="button"
            onClick={handleInlineFlip}
            aria-label={`Flip ${item.caption} in 3D`}
            title="Flip card in 3D"
            className="absolute top-2 right-2 z-30 min-w-[30px] min-h-[30px] px-2 py-1 rounded-full bg-[#FAF7F2]/90 hover:bg-[#7A2E2E] text-[#7A2E2E] hover:text-[#FAF7F2] border border-[#C8B296] shadow-sm opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-all flex items-center gap-1 text-[10px] font-typewriter cursor-pointer"
          >
            <RotateCw className="w-3 h-3" />
            {!compact && <span className="hidden sm:inline">3D</span>}
          </button>

          {/* Aspect-Ratio Locked Photo Frame */}
          <div className={`relative overflow-hidden bg-[#231F1D] ${lockedAspect}`}>
            {!imgError ? (
              <img
                src={item.image}
                alt={item.caption}
                loading="lazy"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-[#EFE8DC] text-[#6E6259] p-4 text-center">
                <span className="font-script text-2xl text-[#7A2E2E] mb-1">♡</span>
                <span className="font-typewriter text-[11px]">{item.caption}</span>
              </div>
            )}

            {/* Glossy 3D Sheen Overlay */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-tr from-[#2B2623]/20 via-transparent to-white/15 opacity-60 group-hover:opacity-90 transition-opacity pointer-events-none"
            />
          </div>

          {/* Handwritten Caption + Revealable Stamp */}
          <div className={`${compact ? 'pt-2' : 'pt-3'} text-center relative`}>
            <p
              className={`font-script text-[#2B2623] leading-tight ${
                compact ? 'text-base sm:text-lg truncate' : 'text-xl sm:text-2xl'
              }`}
            >
              {item.caption}
            </p>

            {!compact && (item.date || item.location) && (
              <motion.div
                initial={false}
                animate={{
                  opacity: isHovered ? 1 : 0.72,
                  y: isHovered ? 0 : 2,
                }}
                transition={{ duration: 0.2 }}
                className="mt-1.5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5 text-[11px] font-typewriter text-[#7A2E2E]"
              >
                {item.date && (
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {item.date}
                  </span>
                )}
                {item.location && (
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {item.location}
                  </span>
                )}
              </motion.div>
            )}
          </div>
        </div>

        {/* ================= BACK FACE (INLINE 3D FLIP) ================= */}
        <div
          onClick={handleInlineFlip}
          className="backface-hidden rotate-y-180 absolute inset-0 bg-lined-note border border-[#D8CBB6] p-4 sm:p-5 shadow-polaroid-hover flex flex-col justify-between text-[#2B2623]"
        >
          <div className="flex items-start justify-between border-b border-[#C8B296]/50 pb-2">
            <div>
              <p className="font-typewriter text-[10px] uppercase tracking-[0.18em] text-[#7A2E2E]">
                Memory Note
              </p>
              <p className="font-serif italic text-sm text-[#6E6259]">
                {item.date || '2016–2026'}
              </p>
            </div>
            <RotateCw className="w-4 h-4 text-[#7A2E2E]" />
          </div>

          <p
            className={`font-script leading-snug text-[#2B2623] my-auto ${
              compact ? 'text-base' : 'text-xl sm:text-2xl'
            }`}
          >
            “
            {item.backNote ||
              'Every photograph with you, Jana, holds a piece of my heart.'}
            ”
          </p>

          <div className="flex items-center justify-between pt-2 border-t border-[#C8B296]/50 gap-2">
            <span className="font-typewriter text-[10px] text-[#6E6259]">
              Tap to flip front
            </span>
            {onInspect && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onInspect(item);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#7A2E2E] text-[#FAF7F2] rounded-sm font-typewriter text-[10px] hover:bg-[#612121] cursor-pointer"
              >
                <Expand className="w-3 h-3" />
                Zoom
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
