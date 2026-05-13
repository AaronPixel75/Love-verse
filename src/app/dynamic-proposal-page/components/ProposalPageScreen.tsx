'use client';

import React, { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import FloatingHearts from '../../sign-up-login-screen/components/FloatingHearts';
import ProposalContent from './ProposalContent';
import ResponseButtons from './ResponseButtons';
import ConfettiLayer from './ConfettiLayer';
import MusicPlayer from './MusicPlayer';
import CountdownTimer from './CountdownTimer';

interface Proposal {
  id: string;
  sender_name: string;
  recipient_name: string;
  message: string;
  theme: string;
  music_choice: string;
  custom_music_url: string;
  countdown_date: string;
  photos: string[];
  slug: string;
}

const MOCK_PROPOSAL: Proposal = {
  id: 'proposal-demo-001',
  sender_name: 'Alex',
  recipient_name: 'Jamie',
  message:
    "In a universe of infinite stars, somehow I found the one that makes everything else disappear. You are my favorite adventure, my safest place, my most beautiful chapter. Every single day I wake up grateful that you exist, that our paths crossed, that you let me be part of your world. I don't have a perfect speech or a grand plan — just this: I love you, completely and without reservation. So will you go to prom with me? 🌸",
  theme: 'romantic',
  music_choice: 'perfect',
  custom_music_url: '',
  countdown_date: '2026-06-14',
  photos: [
    'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1529634597503-139d3726fed5?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1474552226712-ac0f0961a954?w=400&h=400&fit=crop',
  ],
  slug: 'jamie-from-alex',
};

type ResponseState = 'pending' | 'yes' | 'no';

export default function ProposalPageScreen({ proposal = MOCK_PROPOSAL }: { proposal?: Proposal }) {
  const [response, setResponse] = useState<ResponseState>('pending');
  const [proposalData] = useState<Proposal>(proposal);
  const [confettiActive, setConfettiActive] = useState(false);
  const [revealPhase, setRevealPhase] = useState(0);

  // Staggered reveal animation phases
  useEffect(() => {
    const timers = [
      setTimeout(() => setRevealPhase(1), 300),
      setTimeout(() => setRevealPhase(2), 900),
      setTimeout(() => setRevealPhase(3), 1600),
      setTimeout(() => setRevealPhase(4), 2400),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const handleYes = async () => {
    setResponse('yes');
    setConfettiActive(true);
    const supabase = createClient();
    await supabase.from('proposal_responses').insert([
      {
        proposal_id: proposalData.id,
        response: 'yes',
        responded_at: new Date().toISOString(),
      },
    ]);
  };

  const handleNo = async () => {
    setResponse('no');
    const supabase = createClient();
    await supabase.from('proposal_responses').insert([
      {
        proposal_id: proposalData.id,
        response: 'no',
        responded_at: new Date().toISOString(),
      },
    ]);
  };

  return (
    <div className="min-h-screen bg-proposal-romantic relative overflow-hidden flex flex-col">
      {/* Ambient blobs */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] blob-pink opacity-30 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] blob-purple opacity-30 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] blob-purple opacity-10 pointer-events-none" />

      {/* Floating hearts */}
      <FloatingHearts count={18} />

      {/* Confetti layer */}
      {confettiActive && <ConfettiLayer onComplete={() => setConfettiActive(false)} />}

      {/* Music player */}
      <MusicPlayer musicChoice={proposalData.music_choice} />

      {/* Main content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-start px-4 sm:px-6 pt-12 pb-20 max-w-2xl mx-auto w-full">

        {/* Branding watermark */}
        <div className="flex items-center gap-1.5 mb-12 opacity-60">
          <span className="text-sm">💖</span>
          <span className="text-xs font-500 text-muted-foreground">Made with LoveVerse</span>
        </div>

        {response === 'pending' && (
          <>
            <ProposalContent
              proposal={{
                senderName: proposalData.sender_name,
                recipientName: proposalData.recipient_name,
                message: proposalData.message,
                photos: proposalData.photos,
              }}
              revealPhase={revealPhase}
            />

            {/* Countdown */}
            {proposalData.countdown_date && revealPhase >= 3 && (
              <div
                className="proposal-reveal w-full mb-8"
                style={{ animationDelay: '0.2s' }}
              >
                <CountdownTimer targetDate={proposalData.countdown_date} />
              </div>
            )}

            {/* Response buttons */}
            {revealPhase >= 4 && (
              <div
                className="proposal-reveal w-full"
                style={{ animationDelay: '0s' }}
              >
                <ResponseButtons
                  recipientName={proposalData.recipient_name}
                  onYes={handleYes}
                  onNo={handleNo}
                />
              </div>
            )}
          </>
        )}

        {response === 'yes' && (
          <YesResponse
            senderName={proposalData.sender_name}
            recipientName={proposalData.recipient_name}
          />
        )}

        {response === 'no' && (
          <NoResponse
            senderName={proposalData.sender_name}
            onReconsider={() => setResponse('pending')}
          />
        )}
      </main>
    </div>
  );
}

function YesResponse({
  senderName,
  recipientName,
}: {
  senderName: string;
  recipientName: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 bounce-in">
      <div className="text-8xl mb-6 heart-beat">💍</div>
      <h1 className="text-4xl sm:text-5xl font-800 text-gradient-rose mb-4 leading-tight">
        She said YES!
      </h1>
      <p className="text-xl text-white/80 mb-2 font-500">
        {recipientName} said yes to {senderName} 🌸
      </p>
      <p className="text-base text-white/60 max-w-xs leading-relaxed">
        This is the beginning of something beautiful. Screenshot this moment — you'll want to
        remember it forever.
      </p>

      {/* Floating celebration emojis */}
      <div className="flex gap-4 mt-8 text-3xl">
        {['🎉', '💖', '✨', '🥂', '🌸'].map((emoji, i) => (
          <span
            key={`celebrate-${i}`}
            className="animate-bounce"
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            {emoji}
          </span>
        ))}
      </div>

      <div className="mt-10 glass-card rounded-2xl px-6 py-4 border border-primary/20">
        <p className="text-sm text-muted-foreground">Share this moment 💌</p>
        <div className="flex gap-3 mt-3">
          <button className="btn-primary-romantic rounded-xl py-2 px-4 text-xs font-600">
            Share on TikTok
          </button>
          <button className="btn-glass rounded-xl py-2 px-4 text-xs font-500">
            Copy Link
          </button>
        </div>
      </div>
    </div>
  );
}

function NoResponse({
  senderName,
  onReconsider,
}: {
  senderName: string;
  onReconsider: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16">
      <div className="text-6xl mb-6">💔</div>
      <h2 className="text-3xl font-800 text-foreground mb-3">Oh no…</h2>
      <p className="text-muted-foreground mb-8 max-w-xs leading-relaxed">
        {senderName} put their heart on the line. Are you absolutely sure?
      </p>
      <button
        onClick={onReconsider}
        className="btn-primary-romantic rounded-2xl py-3 px-8 text-sm font-600"
      >
        Actually, let me reconsider 👀
      </button>
    </div>
  );
}