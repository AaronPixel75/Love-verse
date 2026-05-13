'use client';

import React, { useState, useCallback } from 'react';
import { Heart } from 'lucide-react';

interface ResponseButtonsProps {
  recipientName: string;
  onYes: () => void;
  onNo: () => void;
}

const NO_BUTTON_TEXTS = [
  'No',
  'Are you sure? 🤔',
  'Really?? 😢',
  "You\'re hurting me 😭",
  'Please reconsider… 🙏',
  'My heart is breaking 💔',
  "OK fine… 😭 (jk don't click)",
  'STOP 😩',
];

export default function ResponseButtons({
  recipientName,
  onYes,
  onNo,
}: ResponseButtonsProps) {
  const [noTextIndex, setNoTextIndex] = useState(0);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [noScale, setNoScale] = useState(1);
  const [yesPressed, setYesPressed] = useState(false);

  const handleNoHover = useCallback(() => {
    // Cycle through increasingly desperate text
    setNoTextIndex((prev) => Math.min(prev + 1, NO_BUTTON_TEXTS.length - 1));

    // Move the button to a random nearby position
    const maxOffset = 120;
    const newX = (Math.floor(noTextIndex * 37) % maxOffset) - maxOffset / 2;
    const newY = (Math.floor(noTextIndex * 53) % 80) - 40;
    setNoPosition({ x: newX, y: newY });

    // Shrink it slightly each time
    setNoScale((prev) => Math.max(prev - 0.08, 0.5));
  }, [noTextIndex]);

  const handleYesClick = () => {
    setYesPressed(true);
    setTimeout(onYes, 400);
  };

  return (
    <div className="w-full">
      {/* Prompt text */}
      <div className="text-center mb-8">
        <p className="text-sm text-white/50 uppercase tracking-widest mb-2">The big question</p>
        <h2 className="text-2xl sm:text-3xl font-800 text-white">
          Will you go with me, {recipientName}? 💍
        </h2>
      </div>

      {/* Buttons container */}
      <div className="relative flex flex-col items-center gap-4">
        {/* YES button — big, prominent, glowing */}
        <button
          onClick={handleYesClick}
          className={`w-full max-w-xs rounded-2xl py-5 px-8 text-xl font-800 text-white transition-all duration-300 ${
            yesPressed
              ? 'scale-95 bg-gradient-to-r from-pink-400 to-rose-400' :'btn-primary-romantic pulse-glow text-2xl'
          }`}
        >
          {yesPressed ? '💖 YES!! 💖' : '💍 Yes, I will!'}
        </button>

        {/* YES sub-text */}
        <div className="flex items-center gap-2">
          <div className="flex -space-x-1">
            {['💕', '🌸', '✨'].map((emoji, i) => (
              <span key={`emoji-${i}`} className="text-sm">
                {emoji}
              </span>
            ))}
          </div>
          <span className="text-xs text-white/40">
            {Math.floor(38104 + noTextIndex * 3).toLocaleString()} people already said yes today
          </span>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3 w-full max-w-xs">
          <div className="flex-1 h-px bg-white/10" />
          <span className="text-xs text-white/30">or</span>
          <div className="flex-1 h-px bg-white/10" />
        </div>

        {/* NO button — moves away, shrinks */}
        <div className="relative h-12 w-full max-w-xs flex items-center justify-center">
          <button
            onMouseEnter={handleNoHover}
            onFocus={handleNoHover}
            onClick={onNo}
            className="no-btn-base absolute rounded-xl py-2 px-5 text-sm font-500 text-white/40 border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/8 cursor-pointer select-none"
            style={{
              transform: `translate(${noPosition.x}px, ${noPosition.y}px) scale(${noScale})`,
              fontSize: `${Math.max(0.65 * noScale, 0.5)}rem`,
              opacity: Math.max(noScale * 0.9, 0.3),
            }}
          >
            {NO_BUTTON_TEXTS[noTextIndex]}
          </button>
        </div>

        {/* No button hint */}
        {noTextIndex > 0 && (
          <p className="text-xs text-white/30 text-center">
            (The no button keeps running away… maybe that's a sign? 👀)
          </p>
        )}
      </div>

      {/* Bottom heart row */}
      <div className="flex justify-center gap-2 mt-8">
        {Array.from({ length: 5 }, (_, i) => (
          <Heart
            key={`heart-row-${i}`}
            className="w-4 h-4 text-primary/60"
            fill="currentColor"
            style={{ animationDelay: `${i * 0.2}s` }}
          />
        ))}
      </div>
    </div>
  );
}