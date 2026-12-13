import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Heart, Sparkles } from 'lucide-react';
import { PolaroidCard } from './PolaroidCard';
import {
  WashiTape,
  GoldThumbtack,
  BabysBreathSprig,
  PressedFlower,
  VintagePostmark,
  SatinRibbonBow,
  VintageButterfly,
  WaxSeal,
} from './ScrapbookElements';
import { soundEngine } from '../utils/soundEngine';

function getElapsedBreakdown(startIso) {
  const start = new Date(startIso).getTime();
  const now = Date.now();
  const diffMs = Math.max(0, now - start);

  const totalSeconds = Math.floor(diffMs / 1000);
  const seconds = totalSeconds % 60;
  const totalMinutes = Math.floor(totalSeconds / 60);
  const minutes = totalMinutes % 60;
  const totalHours = Math.floor(totalMinutes / 60);
  const hours = totalHours % 24;
  const totalDays = Math.floor(totalHours / 24);

  // Calendar-aware years & remaining days
  const startDate = new Date(startIso);
  const currentDate = new Date(now);
  let years = currentDate.getFullYear() - startDate.getFullYear();
  const annivThisYear = new Date(
    currentDate.getFullYear(),
    startDate.getMonth(),
    startDate.getDate(),
    startDate.getHours(),
    startDate.getMinutes(),
    startDate.getSeconds()
  );
  if (currentDate < annivThisYear) {
    years -= 1;
  }
  const lastAnniv = new Date(
    startDate.getFullYear() + Math.max(0, years),
    startDate.getMonth(),
    startDate.getDate(),
    startDate.getHours(),
    startDate.getMinutes(),
    startDate.getSeconds()
  );
  const daysSinceAnniv = Math.max(
    0,
    Math.floor((currentDate.getTime() - lastAnniv.getTime()) / (1000 * 60 * 60 * 24))
  );

  return {
    years: Math.max(0, years),
    days: daysSinceAnniv,
    totalDays,
    hours,
    minutes,
    seconds,
  };
}

export function HeroCalendar({ data, onInspectMemory }) {
  const [elapsed, setElapsed] = useState(() =>
    getElapsedBreakdown(data.relationshipStartDate)
  );
  const [parisPlaying, setParisPlaying] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setElapsed(getElapsedBreakdown(data.relationshipStartDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [data.relationshipStartDate]);

  // Accurate December 2026 Calendar Grid (Sun - Sat)
  const calendarCells = useMemo(() => {
    const firstDayIndex = new Date(2026, 11, 1).getDay(); // Tuesday = 2
    const daysInDec = 31;
    const cells = [];
    for (let i = 0; i < firstDayIndex; i += 1) {
      cells.push(null);
    }
    for (let d = 1; d <= daysInDec; d += 1) {
      cells.push(d);
    }
    return cells;
  }, []);

  const poster = data.hero.posterPolaroids;
  const topRow = poster.slice(0, 4);
  const leftCol = poster.slice(4, 6);
  const rightCol = poster.slice(6, 8);
  const bottomRow = poster.slice(8, 12);

  const toggleParisSong = () => {
    setParisPlaying((prev) => {
      const next = !prev;
      if (next) soundEngine.playCelebrationChord();
      return next;
    });
  };

  return (
    <section className="relative pt-10 pb-16 sm:pt-14 sm:pb-24 px-4 sm:px-8 max-w-6xl mx-auto">
      {/* Studio Crest Header (Reference 6 top emblem) */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-center mb-6 sm:mb-8"
      >
        <p className="font-typewriter text-[11px] sm:text-xs tracking-[0.28em] uppercase text-[#6E6259]">
          {data.hero.topStudioLabel}
        </p>
      </motion.div>

      {/* FRAMED KEEPSAKE GALLERY POSTER (Faithful Replica of Reference 6) */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, ease: 'easeOut' }}
        className="relative mx-auto max-w-5xl bg-[#FAF7F2] border-[12px] sm:border-[16px] border-[#23201E] shadow-[0_30px_70px_rgba(43,38,35,0.28)] p-4 sm:p-8"
      >
        {/* Subtle inner mat bevel */}
        <div className="border border-[#E5DCCD] p-3 sm:p-6 bg-cotton-cardstock">
          {/* TOP ROW: 4 Polaroids (Desktop & Tablet) */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-5 sm:mb-6">
            {topRow.map((item) => (
              <PolaroidCard
                key={item.id}
                item={item}
                onInspect={onInspectMemory}
                compact
              />
            ))}
          </div>

          {/* MIDDLE BAND: Left 2 Polaroids + Centerpiece Calendar/Counter + Right 2 Polaroids */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 sm:gap-5 items-center my-4">
            {/* Left Flanking Column */}
            <div className="hidden md:flex flex-col gap-4">
              {leftCol.map((item) => (
                <PolaroidCard
                  key={item.id}
                  item={item}
                  onInspect={onInspectMemory}
                  compact
                />
              ))}
            </div>

            {/* CENTERPIECE: Calligraphic Title + Dec 2026 Calendar + Live Counter */}
            <div className="md:col-span-2 text-center px-2 sm:px-4 py-4">
              <h1 className="font-apple text-3xl sm:text-4xl lg:text-[42px] text-[#2B2623] leading-snug mb-2">
                {data.hero.headline}
              </h1>
              <p className="font-typewriter text-xs sm:text-sm tracking-[0.22em] uppercase text-[#2B2623] mb-5">
                {data.hero.calendarMonthLabel}
              </p>

              {/* Minimalist December 2026 Calendar */}
              <div className="max-w-[290px] mx-auto mb-6">
                <div className="grid grid-cols-7 gap-1 font-typewriter text-xs font-bold text-[#2B2623] mb-2">
                  {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, idx) => (
                    <span key={idx} className="py-1">
                      {day}
                    </span>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-y-1.5 gap-x-1 font-serif text-base sm:text-lg text-[#2B2623]">
                  {calendarCells.map((day, idx) => {
                    if (!day) return <span key={`empty-${idx}`} />;
                    const isAnniversaryDay = day === data.hero.highlightDay;

                    return (
                      <div
                        key={day}
                        className="relative flex items-center justify-center h-8"
                      >
                        {isAnniversaryDay && (
                          /* Hand-Drawn Pink/Crimson Ink Beating Heart perfectly centered around 13 */
                          <span
                            aria-hidden="true"
                            className="absolute inset-0 flex items-center justify-center pt-[3px] pointer-events-none"
                          >
                            <svg
                              viewBox="0 0 56 50"
                              className="w-11 h-11 shrink-0 animate-heartbeat"
                              fill="none"
                            >
                              <path
                                d="M28 46 C28 46 5 31 4 16 C3.4 8.8 10 4 17 4.8 C22 5.4 25.6 8.6 28 12.6 C30.4 8.6 34 5.4 39 4.8 C46 4 52.6 8.8 52 16 C51 31 28 46 28 46 Z"
                                stroke="#C86D6D"
                                strokeWidth="2.4"
                                strokeLinecap="round"
                              />
                              <path
                                d="M28 43.2 C28 43.2 7.5 30 6.5 16.5 C6 10.5 11.4 6.5 17.5 7 C21.5 7.4 25.2 10.4 28 14"
                                stroke="#7A2E2E"
                                strokeWidth="1.2"
                                strokeLinecap="round"
                                opacity="0.7"
                              />
                            </svg>
                          </span>
                        )}
                        <span
                          className={
                            isAnniversaryDay
                              ? 'relative z-10 font-bold text-[#7A2E2E]'
                              : ''
                          }
                        >
                          {day}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Live Ticking "Time Together" Counter */}
              <div className="bg-[#F4EFE6]/90 border border-[#C8B296] rounded-sm px-3 py-3 mb-5 shadow-inner">
                <p className="font-typewriter text-[10px] uppercase tracking-[0.2em] text-[#6E6259] mb-2">
                  Jana &amp; Me, Together Since Dec 13, 2016
                </p>
                <div className="grid grid-cols-5 gap-1 text-center">
                  {[
                    { val: elapsed.years, label: 'Yrs' },
                    { val: elapsed.days, label: 'Days' },
                    { val: String(elapsed.hours).padStart(2, '0'), label: 'Hrs' },
                    { val: String(elapsed.minutes).padStart(2, '0'), label: 'Min' },
                    { val: String(elapsed.seconds).padStart(2, '0'), label: 'Sec' },
                  ].map((unit) => (
                    <div key={unit.label} className="bg-[#FAF7F2] py-1.5 rounded-sm border border-[#E4D8C5]">
                      <div className="font-serif font-bold text-lg sm:text-xl text-[#7A2E2E] leading-none">
                        {unit.val}
                      </div>
                      <div className="font-typewriter text-[9px] uppercase text-[#6E6259] mt-1">
                        {unit.label}
                      </div>
                    </div>
                  ))}
                </div>
                <p className="font-typewriter text-[10px] text-[#6E6259] mt-2">
                  ({elapsed.totalDays.toLocaleString()} total days of choosing you, Jana)
                </p>
              </div>

              {/* Dedication Paragraph */}
              <p className="font-serif italic text-sm sm:text-base text-[#2B2623]/90 leading-relaxed max-w-md mx-auto">
                {data.hero.dedicationParagraph}
              </p>
            </div>

            {/* Right Flanking Column */}
            <div className="hidden md:flex flex-col gap-4">
              {rightCol.map((item) => (
                <PolaroidCard
                  key={item.id}
                  item={item}
                  onInspect={onInspectMemory}
                  compact
                />
              ))}
            </div>

            {/* Mobile-only grid for middle 4 Polaroids */}
            <div className="grid grid-cols-2 gap-3 md:hidden">
              {[...leftCol, ...rightCol].map((item) => (
                <PolaroidCard
                  key={item.id}
                  item={item}
                  onInspect={onInspectMemory}
                  compact
                />
              ))}
            </div>
          </div>

          {/* BOTTOM ROW: 4 Polaroids */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-5 sm:mt-6">
            {bottomRow.map((item) => (
              <PolaroidCard
                key={item.id}
                item={item}
                onInspect={onInspectMemory}
                compact
              />
            ))}
          </div>
        </div>
      </motion.div>

      {/* ====================================================================
          SIGNATURE SCRAPBOOK SPREADS (Reproducing Refs 1, 2, 3, 5 & 8)
          ==================================================================== */}
      <div className="mt-20 sm:mt-28 space-y-20">
        {/* Spread A: Reference 8 ("HAPPY Anniversary TO US" Deckle Cotton Sheet + Sticky Note) + Reference 1 (Deckle Blue Plumeria) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Reference 8 Replica: HAPPY Anniversary TO US */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            className="lg:col-span-7 relative bg-[#F5EFE6] border border-[#E2D6C3] p-6 sm:p-10 shadow-paper-sheet"
          >
            <div className="text-center mb-5">
              <p className="font-serif tracking-[0.35em] text-xs text-[#6E6259] uppercase">
                HAPPY
              </p>
              <div className="relative inline-block">
                <h2 className="font-apple text-3xl sm:text-5xl text-[#6E563F] my-1">
                  Anniversary
                </h2>
                <Heart className="w-4 h-4 text-[#7A2E2E] absolute -top-1 -right-6" />
              </div>
              <p className="font-serif tracking-[0.35em] text-xs text-[#6E6259] uppercase mt-1">
                — ♡ TO US, JANA ♡ —
              </p>
            </div>

            <div className="relative max-w-md mx-auto">
              {/* Washi tape top-left */}
              <WashiTape
                className="w-24 h-6 absolute -top-2 -left-6 z-20"
                rotation={-34}
              />

              {/* Deckle-Edge Torn Cotton Frame */}
              <div
                onClick={() =>
                  onInspectMemory({
                    ...data.signatureFeatures.happyUsSheet,
                    caption: 'Happy Anniversary To Us, Jana ♡',
                    backNote: data.signatureFeatures.happyUsSheet.bottomQuote,
                  })
                }
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    onInspectMemory({
                      ...data.signatureFeatures.happyUsSheet,
                      caption: 'Happy Anniversary To Us, Jana ♡',
                      backNote: data.signatureFeatures.happyUsSheet.bottomQuote,
                    });
                  }
                }}
                className="relative bg-cotton-cardstock deckle-edge-sheet p-3 sm:p-4 shadow-paper-sheet cursor-pointer group"
              >
                <div className="aspect-[4/4.3] overflow-hidden bg-[#2B2623]">
                  <img
                    src={data.signatureFeatures.happyUsSheet.image}
                    alt="Happy Anniversary To Us, Jana"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>

              {/* Pinned Kraft Quote Square with Brass Thumbtack (bottom-left) */}
              <div className="relative sm:absolute sm:-left-10 sm:bottom-8 mt-4 sm:mt-0 w-44 mx-auto bg-[#E6D7C4] torn-scrap-edge p-4 shadow-md -rotate-3 z-20">
                <GoldThumbtack
                  size="w-5 h-5"
                  className="absolute -top-2 left-1/2 -translate-x-1/2"
                />
                <p className="font-typewriter text-xs text-center text-[#3D3229] leading-relaxed">
                  {data.signatureFeatures.happyUsSheet.stickyNote}
                </p>
              </div>

              {/* Baby's breath taped on right */}
              <div className="hidden sm:block absolute -right-10 bottom-2 z-20">
                <BabysBreathSprig className="w-20" rotation={10} />
                <WashiTape
                  className="w-16 h-5 absolute bottom-3 left-1"
                  rotation={18}
                />
              </div>
            </div>

            <p className="font-script text-2xl sm:text-3xl text-center text-[#6E563F] mt-7">
              {data.signatureFeatures.happyUsSheet.bottomQuote} ♡
            </p>
          </motion.div>

          {/* Reference 1 Replica: Deckle-Edge Cotton Frame with Blue Plumeria */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            whileHover={{ rotate: 0, scale: 1.02 }}
            onClick={() =>
              onInspectMemory({
                ...data.signatureFeatures.deckleFeatured,
              })
            }
            className="lg:col-span-5 relative mx-auto max-w-sm w-full bg-cotton-cardstock deckle-edge-sheet p-7 sm:p-9 shadow-[0_22px_45px_rgba(43,38,35,0.2)] cursor-pointer rotate-1"
          >
            <div className="relative">
              {/* Pressed Blue Plumeria Flower at top-right */}
              <PressedFlower
                variant="blue"
                className="w-16 h-16 absolute -top-5 -right-5 z-20"
                rotation={14}
              />
              <div className="aspect-[3/4] overflow-hidden bg-[#2B2623] shadow-inner">
                <img
                  src={data.signatureFeatures.deckleFeatured.image}
                  alt={data.signatureFeatures.deckleFeatured.caption}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <p className="font-typewriter text-sm text-center text-[#5A5149] mt-5 tracking-wide">
              {data.signatureFeatures.deckleFeatured.caption}
            </p>
          </motion.div>
        </div>

        {/* Spread B: Reference 2 (Dark Moss Botanical Frame) + Reference 3 (Paris Postmark Audio Card) + Reference 5 (Red Ribbon Film Strip) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {/* Reference 2 Replica: Dark Moss Canvas + Gold Hibiscus + Calligraphic Title */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            onClick={() =>
              onInspectMemory({
                image: data.signatureFeatures.botanicalFeatured.image,
                caption: data.signatureFeatures.botanicalFeatured.scriptTitle,
                date: data.signatureFeatures.botanicalFeatured.date,
                location: data.signatureFeatures.botanicalFeatured.location,
                backNote: data.signatureFeatures.botanicalFeatured.quote,
              })
            }
            className="relative bg-moss-texture rounded-sm p-6 sm:p-7 text-[#FAF7F2] shadow-[0_20px_45px_rgba(20,27,36,0.35)] flex flex-col justify-between cursor-pointer group overflow-hidden"
          >
            {/* Scattered tiny botanical blossoms */}
            <div className="absolute inset-0 opacity-25 pointer-events-none" aria-hidden="true">
              <Sparkles className="w-3 h-3 text-[#E8C58B] absolute top-6 left-8" />
              <Sparkles className="w-2.5 h-2.5 text-[#FAF7F2] absolute top-14 right-10" />
              <Sparkles className="w-3 h-3 text-[#E8C58B] absolute bottom-16 left-6" />
            </div>

            <div className="text-center mb-3 relative z-10">
              <h3 className="font-apple text-3xl text-[#FAF7F2] drop-shadow-sm">
                {data.signatureFeatures.botanicalFeatured.scriptTitle}
              </h3>
              <p className="font-script text-xl text-[#E8C58B]">
                {data.signatureFeatures.botanicalFeatured.subScriptTitle}
              </p>
            </div>

            <div className="relative my-2 z-10">
              <PressedFlower
                variant="gold"
                className="w-16 h-16 absolute -top-6 -left-6 z-20"
                rotation={-15}
              />
              <div className="aspect-square overflow-hidden border border-[#FAF7F2]/20 shadow-lg">
                <img
                  src={data.signatureFeatures.botanicalFeatured.image}
                  alt={data.signatureFeatures.botanicalFeatured.scriptTitle}
                  className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                />
              </div>
            </div>

            <p className="font-typewriter text-[11px] leading-relaxed text-[#E8DFD1] text-center mt-4 relative z-10">
              {data.signatureFeatures.botanicalFeatured.quote}
            </p>
          </motion.div>

          {/* Reference 3 Replica: Vintage Paris Collage + Kraft Audio Memory Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            className="relative bg-[#D8C5A8] border border-[#B29978] rounded-sm p-5 shadow-[0_20px_45px_rgba(43,38,35,0.24)] flex flex-col justify-between overflow-hidden"
          >
            {/* Vintage collage background elements (Postmark, Ticket, Butterfly, Gold Seal) */}
            <div className="flex items-start justify-between mb-3">
              <VintagePostmark
                city="Paris"
                subtext="15c • AIR MAIL"
                className="w-32"
                rotation={-8}
              />
              <VintageButterfly variant="monarch" size={44} flap />
            </div>

            {/* Torn Kraft Photo Container with Integrated Music Player Bar */}
            <div className="relative bg-[#A5855E] torn-scrap-edge p-3 shadow-lg text-[#FAF7F2]">
              <div
                onClick={() =>
                  onInspectMemory(data.signatureFeatures.parisAudioCard)
                }
                className="aspect-[4/4] overflow-hidden cursor-pointer group mb-3"
              >
                <img
                  src={data.signatureFeatures.parisAudioCard.image}
                  alt={data.signatureFeatures.parisAudioCard.caption}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Interactive Music Player Bar (Ref 3) */}
              <div className="pt-1 pb-1 px-1">
                <div className="flex items-center justify-between text-[10px] font-typewriter text-[#FAF7F2]/90 mb-1.5">
                  <span className="truncate pr-2">
                    {data.signatureFeatures.parisAudioCard.songTitle}
                  </span>
                  <span>{data.signatureFeatures.parisAudioCard.durationLabel}</span>
                </div>
                <div className="w-full h-1 bg-[#FAF7F2]/30 rounded-full mb-2.5 overflow-hidden">
                  <motion.div
                    animate={parisPlaying ? { width: ['18%', '85%', '18%'] } : { width: '28%' }}
                    transition={parisPlaying ? { duration: 12, repeat: Infinity } : undefined}
                    className="h-full bg-[#FAF7F2]"
                  />
                </div>
                <div className="flex items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={toggleParisSong}
                    className="w-8 h-8 rounded-full bg-[#FAF7F2] text-[#7A2E2E] flex items-center justify-center shadow hover:scale-105 transition-transform cursor-pointer"
                    aria-label={parisPlaying ? 'Pause song memory' : 'Play song memory'}
                  >
                    {parisPlaying ? (
                      <Pause className="w-4 h-4 fill-current" />
                    ) : (
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom Ticket Stub & Gold Wax Seal */}
            <div className="flex items-center justify-between mt-3">
              <div className="bg-[#EFE4D2] border border-[#9E8566] px-2.5 py-1 -rotate-3 shadow-sm">
                <p className="font-typewriter text-[10px] text-[#3D3229]">
                  Ticket To Anywhere
                </p>
              </div>
              <WaxSeal variant="gold" label="10" size={44} />
            </div>
          </motion.div>

          {/* Reference 5 Replica: HAPPY ANNIVERSARY + Crimson Film Strip + Red Satin Ribbon + Polaroid */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            className="relative bg-[#FAF6EE] border border-[#E5D9C6] rounded-sm p-5 shadow-[0_20px_45px_rgba(43,38,35,0.2)] flex flex-col justify-between overflow-hidden"
          >
            {/* Cutout-style HAPPY ANNIVERSARY Banner */}
            <div className="text-center mb-3">
              <span className="inline-block bg-[#FAF7F2] border border-[#D8CBB8] px-3 py-1 shadow-sm -rotate-1 font-typewriter font-bold text-sm tracking-[0.14em] text-[#2B2623]">
                {data.signatureFeatures.anniversaryFilmCard.bannerTitle}
              </span>
            </div>

            {/* Layered Film Strip + Red Ribbon Polaroid */}
            <div className="relative pl-6 my-2">
              {/* Crimson 3-Frame Film Strip peeking behind left */}
              <div className="absolute left-0 top-2 bottom-2 w-14 bg-[#4E161A] p-1 flex flex-col justify-between rounded-[2px] shadow-md -rotate-2">
                {data.signatureFeatures.anniversaryFilmCard.filmFrames.map((src, i) => (
                  <div key={i} className="w-full h-14 overflow-hidden bg-black/40 border border-[#7A2E2E]">
                    <img src={src} alt="Film frame" className="w-full h-full object-cover opacity-90" />
                  </div>
                ))}
              </div>

              {/* Crimson Butterfly */}
              <VintageButterfly
                variant="crimson"
                size={38}
                flap
                className="absolute -top-3 -right-2 z-20"
              />

              {/* Main Polaroid with Red Satin Ribbon Bow */}
              <PolaroidCard
                variant="ribbon-film"
                item={{
                  image: data.signatureFeatures.anniversaryFilmCard.mainImage,
                  caption: data.signatureFeatures.anniversaryFilmCard.caption,
                  date: data.signatureFeatures.anniversaryFilmCard.date,
                  location: data.signatureFeatures.anniversaryFilmCard.location,
                  rotation: 2,
                }}
                onInspect={onInspectMemory}
              />
            </div>

            {/* Bottom Cute Digicam Badge */}
            <div className="flex items-center justify-between mt-3 pt-2 border-t border-[#E6DAC8]">
              <span className="font-script text-lg text-[#7A2E2E]">
                Captured with love, Jana ♡
              </span>
              <div className="flex items-center gap-1.5 bg-[#E6E0D6] border border-[#B9B0A2] px-2.5 py-1 rounded-md shadow-inner">
                <span className="w-3 h-3 rounded-full bg-[#2B2623] border-2 border-[#9B9184]" />
                <span className="font-typewriter text-[9px] text-[#2B2623]">
                  DIGICAM • 10YR
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
