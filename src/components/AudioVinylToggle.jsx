import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX, Disc } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

export function AudioVinylToggle({ data }) {
  const [isMuted, setIsMuted] = useState(false);

  const handleToggle = () => {
    const nextMuted = soundEngine.toggleMute();
    setIsMuted(nextMuted);
  };

  return (
    <motion.button
      type="button"
      onClick={handleToggle}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      aria-label={isMuted ? 'Unmute ambient music' : 'Mute ambient music'}
      className="fixed bottom-5 right-5 z-40 flex items-center gap-3 bg-[#FAF7F2]/95 backdrop-blur-sm border border-[#C8B296] px-3.5 py-2 rounded-full shadow-[0_10px_25px_rgba(43,38,35,0.25)] cursor-pointer group"
    >
      {/* Spinning Vinyl Disc */}
      <div
        className={`relative w-9 h-9 rounded-full bg-[#1C1A19] flex items-center justify-center shadow-inner ${
          !isMuted ? 'animate-vinyl-spin' : ''
        }`}
      >
        <div className="w-3.5 h-3.5 rounded-full bg-[#7A2E2E] border border-[#E8C58B] flex items-center justify-center">
          <span className="w-1 h-1 rounded-full bg-[#FAF7F2]" />
        </div>
        <Disc className="w-9 h-9 absolute inset-0 text-[#433D39]/50" />
      </div>

      <div className="text-left hidden sm:block pr-1">
        <p className="font-typewriter text-[10px] font-bold text-[#2B2623] leading-tight">
          {data.vinylTrackTitle}
        </p>
        <p className="font-typewriter text-[9px] text-[#6E6259]">
          {isMuted ? 'Audio Muted' : data.vinylTrackArtist}
        </p>
      </div>

      <span className="w-7 h-7 rounded-full bg-[#F4EFE6] border border-[#D8CBB8] flex items-center justify-center text-[#7A2E2E]">
        {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
      </span>
    </motion.button>
  );
}
