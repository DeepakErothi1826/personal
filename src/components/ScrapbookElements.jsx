import React, { useId } from 'react';
import { motion } from 'framer-motion';

/**
 * Translucent Washi / Masking Tape strip with serrated edges.
 * Variants: 'kraft', 'dark-grid', 'blush'
 */
export function WashiTape({
  className = '',
  variant = 'kraft',
  rotation = 0,
  width = 'w-20',
  height = 'h-6',
}) {
  const styleClass =
    variant === 'dark-grid'
      ? 'washi-tape-dark-grid'
      : variant === 'blush'
      ? 'washi-tape bg-[#C86D6D]/45'
      : 'washi-tape';

  return (
    <div
      aria-hidden="true"
      style={{ transform: `rotate(${rotation}deg)` }}
      className={`pointer-events-none select-none ${width} ${height} ${styleClass} ${className}`}
    />
  );
}

/**
 * Realistic Brass Paperclip SVG
 */
export function BrassPaperclip({ className = '', rotation = 0, variant = 'brass' }) {
  const uid = useId().replace(/:/g, '');
  const strokeColor = variant === 'dark' ? '#262322' : `url(#brassClipGrad-${uid})`;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 36 82"
      style={{ transform: `rotate(${rotation}deg)` }}
      className={`pointer-events-none select-none drop-shadow-[0_3px_4px_rgba(43,38,35,0.28)] ${className}`}
      fill="none"
    >
      <defs>
        <linearGradient id={`brassClipGrad-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#DEC08A" />
          <stop offset="45%" stopColor="#9A7440" />
          <stop offset="80%" stopColor="#C9A56B" />
          <stop offset="100%" stopColor="#6D4E27" />
        </linearGradient>
      </defs>
      <path
        d="M12 22V64C12 71.18 17.82 77 25 77C32.18 77 34 71.18 34 64V15C34 7.27 27.73 1 20 1C12.27 1 6 7.27 6 15V60C6 64.97 10.03 69 15 69C19.97 69 24 64.97 24 60V21"
        stroke={strokeColor}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Wire Heart-Shaped Paperclip
 */
export function HeartPaperclip({ className = '', rotation = 12 }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 46"
      style={{ transform: `rotate(${rotation}deg)` }}
      className={`pointer-events-none select-none drop-shadow-[0_3px_4px_rgba(0,0,0,0.45)] ${className}`}
      fill="none"
    >
      <path
        d="M24 41C24 41 6 29.5 6 16.5C6 10.2 10.8 5.5 16.5 5.5C20.2 5.5 23.2 7.5 24 10.2C24.8 7.5 27.8 5.5 31.5 5.5C37.2 5.5 42 10.2 42 16.5C42 29.5 24 41 24 41Z"
        stroke="#1B1918"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17 10.5C13.8 10.5 11.2 13 11.2 16.5C11.2 21.8 17 28 24 33.5"
        stroke="#524C48"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

/**
 * 3D Gold / Brass Round Thumbtack
 */
export function GoldThumbtack({ className = '', size = 'w-6 h-6' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none rounded-full ${size} ${className}`}
      style={{
        background:
          'radial-gradient(circle at 32% 28%, #F4DFB0 0%, #C79C59 45%, #87632E 88%, #5D421C 100%)',
        boxShadow:
          'inset 0 1px 2px rgba(255,255,255,0.65), 0 4px 7px rgba(43, 38, 35, 0.36)',
      }}
    />
  );
}

/**
 * Clickable 3D-Styled Wax Seal (Crimson #7A2E2E or Gold #B8925A)
 */
export function WaxSeal({
  onClick,
  cracked = false,
  variant = 'crimson',
  label = '10',
  size = 84,
  className = '',
  pulsing = false,
}) {
  const uid = useId().replace(/:/g, '');
  const isGold = variant === 'gold';
  const baseFill = isGold ? '#B8925A' : '#7A2E2E';
  const darkFill = isGold ? '#7C5D32' : '#4E1818';
  const rimHighlight = isGold ? '#E6C995' : '#B95A5A';

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={onClick ? { scale: 1.08, rotate: -4 } : undefined}
      whileTap={onClick ? { scale: 0.94 } : undefined}
      animate={
        pulsing
          ? {
              scale: [1, 1.06, 1],
              boxShadow: [
                '0 0 0 0 rgba(122,46,46,0.38)',
                '0 0 0 16px rgba(122,46,46,0)',
                '0 0 0 0 rgba(122,46,46,0)',
              ],
            }
          : undefined
      }
      transition={pulsing ? { duration: 2.2, repeat: Infinity } : undefined}
      style={{ width: size, height: size }}
      className={`relative flex items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8925A] ${
        onClick ? 'cursor-pointer' : 'cursor-default pointer-events-none'
      } ${className}`}
      aria-label={onClick ? 'Break crimson wax seal' : undefined}
    >
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full drop-shadow-[0_6px_12px_rgba(32,12,12,0.42)]"
      >
        <defs>
          <radialGradient id={`waxGrad-${variant}-${uid}`} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor={rimHighlight} />
            <stop offset="50%" stopColor={baseFill} />
            <stop offset="100%" stopColor={darkFill} />
          </radialGradient>
        </defs>
        <path
          d="M50 4 C61 3, 69 9, 77 12 C86 15, 93 23, 94 33 C95 41, 98 48, 95 57 C92 67, 94 75, 86 83 C79 90, 70 95, 60 95 C51 95, 44 98, 35 94 C26 90, 16 88, 11 79 C6 70, 3 61, 6 51 C9 42, 4 33, 10 24 C16 15, 25 10, 34 7 C40 5, 45 4, 50 4 Z"
          fill={`url(#waxGrad-${variant}-${uid})`}
        />
        <circle
          cx="50"
          cy="50"
          r="31"
          fill="none"
          stroke={darkFill}
          strokeWidth="2.5"
          opacity="0.7"
        />
        <circle
          cx="50"
          cy="50"
          r="29"
          fill="none"
          stroke={rimHighlight}
          strokeWidth="1.2"
          opacity="0.45"
        />
        {label === 'heart' ? (
          <path
            d="M50 65 C50 65 33 53.5 33 43 C33 37.5 37.2 33.5 42.2 33.5 C45.8 33.5 48.6 35.5 50 38.2 C51.4 35.5 54.2 33.5 57.8 33.5 C62.8 33.5 67 37.5 67 43 C67 53.5 50 65 50 65 Z"
            fill="none"
            stroke={rimHighlight}
            strokeWidth="2.4"
            opacity="0.88"
          />
        ) : (
          <g opacity="0.9">
            <text
              x="50"
              y="56"
              textAnchor="middle"
              fill={rimHighlight}
              fontFamily="Cormorant Garamond, serif"
              fontWeight="700"
              fontSize="24"
              letterSpacing="1"
            >
              {label}
            </text>
            <path
              d="M44 64 L50 69 L56 64"
              fill="none"
              stroke={rimHighlight}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </g>
        )}
        {cracked && (
          <path
            d="M28 24 L45 45 L41 55 L58 67 L74 79 M62 21 L52 43 L64 51"
            stroke="#2B0E0E"
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />
        )}
      </svg>
    </motion.button>
  );
}

/**
 * Pressed Dried Baby's Breath Botanical SVG
 */
export function BabysBreathSprig({ className = '', rotation = 0, light = false }) {
  const stemColor = light ? '#B4A58E' : '#7B6953';
  const petalFill = light ? '#F4EFE6' : '#FAF5EB';
  const centerFill = '#C8A56E';

  const blossoms = [
    [42, 18, 5.2],
    [28, 30, 4.8],
    [58, 28, 4.6],
    [18, 48, 4.4],
    [45, 44, 5.4],
    [66, 46, 4.5],
    [32, 62, 4.3],
    [54, 65, 4.8],
    [22, 78, 4],
    [62, 82, 4.2],
  ];

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 85 160"
      style={{ transform: `rotate(${rotation}deg)` }}
      className={`pointer-events-none select-none drop-shadow-[0_4px_6px_rgba(43,38,35,0.22)] ${className}`}
      fill="none"
    >
      <path
        d="M44 155 C44 125, 43 96, 44 20 M44 118 C36 96, 28 84, 22 78 M44 106 C52 88, 58 78, 62 82 M43 88 C33 70, 24 60, 18 48 M44 78 C54 62, 62 54, 66 46 M43 56 C36 42, 31 35, 28 30 M44 50 C52 38, 55 33, 58 28"
        stroke={stemColor}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {blossoms.map(([cx, cy, r], idx) => (
        <g key={idx}>
          <circle cx={cx - r * 0.6} cy={cy - r * 0.4} r={r * 0.55} fill={petalFill} />
          <circle cx={cx + r * 0.6} cy={cy - r * 0.4} r={r * 0.55} fill={petalFill} />
          <circle cx={cx - r * 0.5} cy={cy + r * 0.5} r={r * 0.55} fill={petalFill} />
          <circle cx={cx + r * 0.5} cy={cy + r * 0.5} r={r * 0.55} fill={petalFill} />
          <circle cx={cx} cy={cy - r * 0.7} r={r * 0.5} fill={petalFill} />
          <circle cx={cx} cy={cy} r={r * 0.36} fill={centerFill} />
        </g>
      ))}
    </svg>
  );
}

/**
 * Pressed Plumeria / Hibiscus Flower Sticker
 */
export function PressedFlower({ variant = 'blue', className = '', rotation = 0 }) {
  const uid = useId().replace(/:/g, '');
  const palettes = {
    blue: { outer: '#3D5682', inner: '#F7F5EE', center: '#E7C85B' },
    gold: { outer: '#C6974B', inner: '#F8E7B9', center: '#8C5B20' },
    blush: { outer: '#C88D89', inner: '#F5E3DF', center: '#9C625B' },
  };
  const pal = palettes[variant] || palettes.blue;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      style={{ transform: `rotate(${rotation}deg)` }}
      className={`pointer-events-none select-none drop-shadow-[0_4px_7px_rgba(30,24,20,0.3)] ${className}`}
    >
      <defs>
        <radialGradient id={`petalGrad-${variant}-${uid}`} cx="50%" cy="85%" r="80%">
          <stop offset="0%" stopColor={pal.center} />
          <stop offset="35%" stopColor={pal.inner} />
          <stop offset="100%" stopColor={pal.outer} />
        </radialGradient>
      </defs>
      {[0, 72, 144, 216, 288].map((angle) => (
        <path
          key={angle}
          d="M50 50 C40 35, 36 16, 50 9 C64 16, 60 35, 50 50 Z"
          fill={`url(#petalGrad-${variant}-${uid})`}
          stroke="rgba(43,38,35,0.16)"
          strokeWidth="0.7"
          transform={`rotate(${angle} 50 50)`}
        />
      ))}
      <circle cx="50" cy="50" r="6" fill={pal.center} />
    </svg>
  );
}

/**
 * Vintage Circular & Wavy Postmark Stamp
 */
export function VintagePostmark({
  className = '',
  city = 'DEC 13 2026',
  subtext = '10 YEARS OF US',
  rotation = -8,
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 80"
      style={{ transform: `rotate(${rotation}deg)` }}
      className={`pointer-events-none select-none opacity-65 ${className}`}
      fill="none"
    >
      <circle cx="42" cy="40" r="32" stroke="#4D423A" strokeWidth="1.6" />
      <circle
        cx="42"
        cy="40"
        r="26"
        stroke="#4D423A"
        strokeWidth="0.9"
        strokeDasharray="3 2"
      />
      <text
        x="42"
        y="36"
        textAnchor="middle"
        fill="#4D423A"
        fontFamily="Courier Prime, monospace"
        fontSize="8.2"
        fontWeight="700"
      >
        {city}
      </text>
      <text
        x="42"
        y="48"
        textAnchor="middle"
        fill="#4D423A"
        fontFamily="Courier Prime, monospace"
        fontSize="6.5"
      >
        {subtext}
      </text>
      {[22, 31, 40, 49, 58].map((y, idx) => (
        <path
          key={idx}
          d={`M78 ${y} Q 95 ${y - 6}, 112 ${y} T 146 ${y} T 176 ${y}`}
          stroke="#4D423A"
          strokeWidth="1.3"
        />
      ))}
    </svg>
  );
}

/**
 * Satin Ribbon Bow SVG
 */
export function SatinRibbonBow({ variant = 'crimson', className = '', rotation = 0 }) {
  const isGold = variant === 'gold';
  const main = isGold ? '#C8A675' : '#8C1F28';
  const light = isGold ? '#EAD4AE' : '#B9343E';
  const dark = isGold ? '#8B6B40' : '#561016';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 64"
      style={{ transform: `rotate(${rotation}deg)` }}
      className={`pointer-events-none select-none drop-shadow-[0_4px_6px_rgba(43,38,35,0.28)] ${className}`}
    >
      <path d="M46 28 L25 58 L36 56 L49 32 Z" fill={dark} />
      <path d="M54 28 L75 58 L64 56 L51 32 Z" fill={main} />
      <path d="M48 25 C34 8, 12 10, 14 26 C16 39, 34 34, 48 28 Z" fill={main} />
      <path
        d="M45 25 C34 15, 20 17, 21 25 C22 32, 34 30, 45 27 Z"
        fill={light}
        opacity="0.55"
      />
      <path d="M52 25 C66 8, 88 10, 86 26 C84 39, 66 34, 52 28 Z" fill={main} />
      <path
        d="M55 25 C66 15, 80 17, 79 25 C78 32, 66 30, 55 27 Z"
        fill={light}
        opacity="0.55"
      />
      <rect x="44" y="19" width="12" height="13" rx="4" fill={dark} />
      <rect x="46" y="21" width="8" height="7" rx="2.5" fill={light} opacity="0.5" />
    </svg>
  );
}

/**
 * True 3D Botanical Butterfly with Independent 3D Hinged Wing Planes,
 * Iridescent Gradients, Gold Vein Filigree, and Dynamic Shadow.
 * Variants: 'monarch', 'midnight', 'crimson', 'blush'
 */
export function VintageButterfly({
  variant = 'monarch',
  className = '',
  size = 74,
  flap = true,
  rotation = 0,
}) {
  const uid = useId().replace(/:/g, '');
  const palettes = {
    monarch: {
      outer: '#9E5620',
      mid: '#DF9B4F',
      inner: '#F6D99C',
      trim: '#2F1B0E',
      spot: '#FFF5E1',
      goldVein: '#FBE5B0',
    },
    midnight: {
      outer: '#6B7D96',
      mid: '#D7CDB8',
      inner: '#FAF7F2',
      trim: '#1C2430',
      spot: '#E8C58B',
      goldVein: '#E8C58B',
    },
    crimson: {
      outer: '#56151B',
      mid: '#9E3139',
      inner: '#DF8B8B',
      trim: '#2A0A0D',
      spot: '#FCE6E8',
      goldVein: '#E7B98A',
    },
    blush: {
      outer: '#9A464B',
      mid: '#D87E7E',
      inner: '#F7C9C5',
      trim: '#4A1F21',
      spot: '#FFF7F6',
      goldVein: '#F4D5B8',
    },
  };
  const p = palettes[variant] || palettes.monarch;
  const height = Math.round(size * 0.86);

  return (
    <div
      aria-hidden="true"
      style={{
        width: size,
        height,
        transform: `rotate(${rotation}deg)`,
      }}
      className={`relative select-none butterfly-3d-stage ${className}`}
    >
      {/* Dynamic soft drop shadow pulsing beneath 3D butterfly */}
      <div
        className={`absolute inset-x-[16%] bottom-0 h-[20%] rounded-full bg-[#2B2623]/35 blur-[5px] pointer-events-none ${
          flap ? 'animate-butterfly-shadow' : 'opacity-25'
        }`}
      />

      {/* 3D Tilted Butterfly Assembly */}
      <div className="relative w-full h-full butterfly-3d-body">
        {/* LEFT 3D WING PLANE */}
        <svg
          viewBox="0 0 100 86"
          className={`absolute inset-0 w-full h-full drop-shadow-[0_6px_8px_rgba(20,16,12,0.28)] ${
            flap ? 'animate-wing-left-3d' : ''
          }`}
        >
          <defs>
            <radialGradient id={`wingL-${uid}`} cx="85%" cy="48%" r="85%">
              <stop offset="0%" stopColor={p.inner} />
              <stop offset="55%" stopColor={p.mid} />
              <stop offset="100%" stopColor={p.outer} />
            </radialGradient>
          </defs>
          {/* Left Forewing */}
          <path
            d="M49 39 C36 10, 6 4, 4 24 C2 40, 24 46, 48 43 Z"
            fill={`url(#wingL-${uid})`}
            stroke={p.trim}
            strokeWidth="1.9"
          />
          {/* Left Hindwing with Swallowtail Curve */}
          <path
            d="M48 44 C31 46, 11 54, 15 69 C19 80, 32 76, 39 66 C43 60, 46 53, 49 48 Z"
            fill={`url(#wingL-${uid})`}
            stroke={p.trim}
            strokeWidth="1.9"
          />
          {/* Scalloped Edge & Gold Veins */}
          <path
            d="M47 40 L16 20 M47 42 L10 31 M47 45 L20 62 M46 47 L28 70"
            stroke={p.goldVein}
            strokeWidth="0.95"
            opacity="0.72"
            strokeLinecap="round"
          />
          {/* Luminous Eyespots & Shimmer Dots */}
          <circle cx="17" cy="24" r="4.2" fill={p.trim} opacity="0.75" />
          <circle cx="17" cy="24" r="2.4" fill={p.spot} />
          <circle cx="10" cy="34" r="2" fill={p.spot} opacity="0.88" />
          <circle cx="24" cy="61" r="3.1" fill={p.spot} opacity="0.85" />
          <circle cx="32" cy="68" r="1.8" fill={p.goldVein} opacity="0.9" />
        </svg>

        {/* RIGHT 3D WING PLANE */}
        <svg
          viewBox="0 0 100 86"
          className={`absolute inset-0 w-full h-full drop-shadow-[0_6px_8px_rgba(20,16,12,0.28)] ${
            flap ? 'animate-wing-right-3d' : ''
          }`}
        >
          <defs>
            <radialGradient id={`wingR-${uid}`} cx="15%" cy="48%" r="85%">
              <stop offset="0%" stopColor={p.inner} />
              <stop offset="55%" stopColor={p.mid} />
              <stop offset="100%" stopColor={p.outer} />
            </radialGradient>
          </defs>
          {/* Right Forewing */}
          <path
            d="M51 39 C64 10, 94 4, 96 24 C98 40, 76 46, 52 43 Z"
            fill={`url(#wingR-${uid})`}
            stroke={p.trim}
            strokeWidth="1.9"
          />
          {/* Right Hindwing with Swallowtail Curve */}
          <path
            d="M52 44 C69 46, 89 54, 85 69 C81 80, 68 76, 61 66 C57 60, 54 53, 51 48 Z"
            fill={`url(#wingR-${uid})`}
            stroke={p.trim}
            strokeWidth="1.9"
          />
          {/* Gold Veins */}
          <path
            d="M53 40 L84 20 M53 42 L90 31 M53 45 L80 62 M54 47 L72 70"
            stroke={p.goldVein}
            strokeWidth="0.95"
            opacity="0.72"
            strokeLinecap="round"
          />
          {/* Luminous Eyespots & Shimmer Dots */}
          <circle cx="83" cy="24" r="4.2" fill={p.trim} opacity="0.75" />
          <circle cx="83" cy="24" r="2.4" fill={p.spot} />
          <circle cx="90" cy="34" r="2" fill={p.spot} opacity="0.88" />
          <circle cx="76" cy="61" r="3.1" fill={p.spot} opacity="0.85" />
          <circle cx="68" cy="68" r="1.8" fill={p.goldVein} opacity="0.9" />
        </svg>

        {/* CENTER 3D THORAX, HEAD & ANTENNAE */}
        <svg viewBox="0 0 100 86" className="relative z-10 w-full h-full pointer-events-none">
          <ellipse cx="50" cy="45" rx="3" ry="14" fill={p.trim} />
          <circle cx="50" cy="29" r="3.2" fill={p.trim} />
          <ellipse cx="50" cy="44" rx="1.2" ry="8" fill={p.goldVein} opacity="0.5" />
          <path
            d="M49 27 Q43 13 36 12 M51 27 Q57 13 64 12"
            stroke={p.trim}
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="36" cy="12" r="1.4" fill={p.goldVein} />
          <circle cx="64" cy="12" r="1.4" fill={p.goldVein} />
        </svg>
      </div>
    </div>
  );
}
