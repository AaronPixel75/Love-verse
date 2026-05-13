import React from 'react';
import type { ProposalData } from './ProposalCreatorScreen';
import type { THEMES } from './StepTheme';

type Theme = (typeof THEMES)[number];

interface PhoneMockupPreviewProps {
  data: ProposalData;
  theme: Theme;
}

export default function PhoneMockupPreview({ data, theme }: PhoneMockupPreviewProps) {
  const bgClass =
    theme.id === 'romantic' ?'bg-proposal-romantic'
      : theme.id === 'gold' ?'bg-proposal-gold'
      : theme.id === 'anime' ?'bg-proposal-anime'
      : theme.id === 'dark' ?'bg-proposal-dark' :'bg-proposal-meme';

  return (
    <div className="relative">
      {/* Phone frame */}
      <div
        className="relative w-[220px] rounded-[36px] border-2 border-white/10 overflow-hidden phone-mockup-shadow"
        style={{ aspectRatio: '9/19' }}
      >
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-5 bg-black rounded-b-xl z-20" />

        {/* Screen content */}
        <div className={`absolute inset-0 ${bgClass} flex flex-col items-center justify-center px-4 text-center`}>
          {/* Floating emoji decorations */}
          <div className="absolute top-8 left-4 text-lg opacity-40">{theme.emoji}</div>
          <div className="absolute top-16 right-3 text-sm opacity-30">{theme.emoji}</div>

          {/* Recipient name */}
          <p className="text-xs text-white/60 mb-1 font-500">For</p>
          <h3 className="text-2xl font-800 text-white mb-3 leading-tight">
            {data.recipientName || 'Someone Special'}
          </h3>

          {/* Divider */}
          <div className="w-12 h-0.5 bg-white/30 rounded-full mb-3" />

          {/* Message preview */}
          <p className="text-xs text-white/70 leading-relaxed line-clamp-4 mb-4 px-2">
            {data.message || 'Your heartfelt message will appear here…'}
          </p>

          {/* Photo grid preview */}
          {data.photos.length > 0 && (
            <div className="grid grid-cols-2 gap-1 w-full mb-4 px-2">
              {data.photos.slice(0, 2).map((photo, idx) => (
                <div key={`mockup-photo-${idx}`} className="aspect-square rounded-lg overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo}
                    alt={`Preview memory ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}

          {/* YES/NO buttons */}
          <div className="flex gap-2 w-full px-2">
            <div className="flex-1 py-2 rounded-xl bg-white/20 text-white text-xs font-700 text-center border border-white/20">
              Yes! 💍
            </div>
            <div className="py-2 px-3 rounded-xl bg-white/5 text-white/50 text-xs font-500 border border-white/10">
              No
            </div>
          </div>

          {/* Sender */}
          <p className="text-xs text-white/40 mt-3">
            — {data.senderName || 'From me'} 💖
          </p>
        </div>
      </div>

      {/* Glow under phone */}
      <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-32 h-8 blob-pink opacity-50" />
    </div>
  );
}