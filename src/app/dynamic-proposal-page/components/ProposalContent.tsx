'use client';

import React from 'react';

interface Proposal {
  senderName: string;
  recipientName: string;
  message: string;
  photos: string[];
}

interface ProposalContentProps {
  proposal: Proposal;
  revealPhase: number;
}

export default function ProposalContent({ proposal, revealPhase }: ProposalContentProps) {
  return (
    <div className="w-full flex flex-col items-center text-center">
      {/* Phase 1: "Hey" greeting */}
      {revealPhase >= 1 && (
        <div className="proposal-reveal mb-2" style={{ animationDelay: '0s' }}>
          <p className="text-base text-white/60 font-500 tracking-widest uppercase">
            Hey there 👋
          </p>
        </div>
      )}

      {/* Phase 2: Recipient name — hero display */}
      {revealPhase >= 2 && (
        <div className="proposal-reveal mb-6" style={{ animationDelay: '0s' }}>
          <h1 className="text-proposal-name font-extrabold text-gradient-rose leading-none">
            {proposal.recipientName}
          </h1>
        </div>
      )}

      {/* Phase 3: Message */}
      {revealPhase >= 3 && (
        <div className="proposal-reveal w-full mb-8" style={{ animationDelay: '0s' }}>
          <div className="glass-card-strong rounded-3xl p-6 sm:p-8 text-left relative">
            {/* Quote mark */}
            <span className="absolute top-4 left-5 text-5xl text-primary/20 font-serif leading-none select-none">
              &ldquo;
            </span>
            <p className="text-base sm:text-lg text-white/85 leading-relaxed pt-4 relative z-10">
              {proposal.message}
            </p>
            <div className="flex items-center justify-end gap-2 mt-4 pt-4 border-t border-white/10">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-xs font-700 text-white">
                {proposal.senderName[0]}
              </div>
              <span className="text-sm text-white/60 font-500">
                — {proposal.senderName}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Phase 3: Photo collage */}
      {revealPhase >= 3 && proposal.photos.length > 0 && (
        <div className="proposal-reveal w-full mb-8" style={{ animationDelay: '0.15s' }}>
          <PhotoCollage photos={proposal.photos} />
        </div>
      )}
    </div>
  );
}

function PhotoCollage({ photos }: { photos: string[] }) {
  if (photos.length === 0) return null;

  if (photos.length === 1) {
    return (
      <div className="w-full rounded-2xl overflow-hidden aspect-video">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photos[0]}
          alt="Memory photo — couple moment"
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  if (photos.length === 2) {
    return (
      <div className="grid grid-cols-2 gap-2 w-full">
        {photos.map((photo, i) => (
          <div key={`collage-2-${i}`} className="rounded-2xl overflow-hidden aspect-square">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photo}
              alt={`Memory photo ${i + 1} — romantic moment`}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-2 w-full">
      {/* Large first photo */}
      <div className="col-span-2 rounded-2xl overflow-hidden aspect-video">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photos[0]}
          alt="Main memory photo — couple"
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
        />
      </div>
      {/* Smaller photos */}
      {photos.slice(1, 4).map((photo, i) => (
        <div key={`collage-${i}`} className="rounded-xl overflow-hidden aspect-square">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photo}
            alt={`Memory ${i + 2} — romantic moment`}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>
      ))}
    </div>
  );
}