'use client';

import React, { useState } from 'react';
import { Music, Volume2, VolumeX } from 'lucide-react';

interface MusicPlayerProps {
  musicChoice: string;
}

const MUSIC_LABELS: Record<string, string> = {
  none: 'No music',
  perfect: 'Perfect — Ed Sheeran',
  thinking: 'Thinking Out Loud — Ed Sheeran',
  'all-of-me': 'All of Me — John Legend',
  thousand: 'A Thousand Years — Christina Perri',
  custom: 'Custom track',
};

export default function MusicPlayer({ musicChoice }: MusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  if (musicChoice === 'none') return null;

  const label = MUSIC_LABELS[musicChoice] ?? 'Custom track';

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <div className="glass-card-strong rounded-2xl px-4 py-3 flex items-center gap-3 border border-primary/20 shadow-lg">
        {/* Animated music icon */}
        <div
          className={`w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center ${
            isPlaying ? 'pulse-glow' : ''
          }`}
        >
          <Music className="w-4 h-4 text-primary" />
        </div>

        {/* Track info */}
        <div className="max-w-[140px]">
          <p className="text-xs font-600 text-foreground truncate">{label}</p>
          <p className="text-xs text-muted-foreground">
            {isPlaying ? 'Now playing ♪' : 'Tap to play'}
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => setIsPlaying((v) => !v)}
            className="w-7 h-7 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-colors text-primary"
          >
            {isPlaying ? (
              <span className="text-xs font-700">▐▐</span>
            ) : (
              <span className="text-xs font-700 ml-0.5">▶</span>
            )}
          </button>
          <button
            onClick={() => setIsMuted((v) => !v)}
            className="w-7 h-7 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors text-muted-foreground hover:text-foreground"
          >
            {isMuted ? (
              <VolumeX className="w-3.5 h-3.5" />
            ) : (
              <Volume2 className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Equalizer bars when playing */}
      {isPlaying && !isMuted && (
        <div className="flex items-end justify-center gap-0.5 h-4 mt-2">
          {Array.from({ length: 5 }, (_, i) => (
            <div
              key={`eq-bar-${i}`}
              className="w-1 rounded-full bg-primary/60"
              style={{
                height: `${40 + (i % 3) * 20}%`,
                animation: `ping-slow ${0.8 + i * 0.15}s ease-in-out infinite`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}