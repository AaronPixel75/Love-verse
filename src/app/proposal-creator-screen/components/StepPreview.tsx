'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import {
  ArrowLeft,
  Upload,
  Music,
  Link as LinkIcon,
  Check,
  Loader2,
  ExternalLink,
  Smartphone,
  X,
  Share2,
} from 'lucide-react';
import type { ProposalData } from './ProposalCreatorScreen';
import { THEMES } from './StepTheme';
import PhoneMockupPreview from './PhoneMockupPreview';

interface StepPreviewProps {
  data: ProposalData;
  onUpdate: (updates: Partial<ProposalData>) => void;
  onBack: () => void;
}

const MUSIC_OPTIONS = [
  { id: 'music-none', value: 'none', label: 'No music', emoji: '🔇' },
  { id: 'music-perfect', value: 'perfect', label: 'Perfect — Ed Sheeran', emoji: '🎵' },
  { id: 'music-thinking', value: 'thinking', label: 'Thinking Out Loud — Ed Sheeran', emoji: '🎶' },
  { id: 'music-all-of-me', value: 'all-of-me', label: 'All of Me — John Legend', emoji: '🎹' },
  { id: 'music-a-thousand', value: 'thousand', label: 'A Thousand Years — Christina Perri', emoji: '🌹' },
  { id: 'music-custom', value: 'custom', label: 'Custom URL (Spotify/YouTube)', emoji: '🔗' },
];

const MOCK_PHOTO_URLS = [
  'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=200&h=200&fit=crop',
  'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=200&h=200&fit=crop',
  'https://images.unsplash.com/photo-1529634597503-139d3726fed5?w=200&h=200&fit=crop',
  'https://images.unsplash.com/photo-1474552226712-ac0f0961a954?w=200&h=200&fit=crop',
];

export default function StepPreview({ data, onUpdate, onBack }: StepPreviewProps) {
  const [isPublishing, setIsPublishing] = useState(false);
  const [isPublished, setIsPublished] = useState(false);
  const [copied, setCopied] = useState(false);
  const router = useRouter();

  const selectedTheme = THEMES.find((t) => t.id === data.theme) ?? THEMES[0];

  const handleAddMockPhoto = () => {
    const nextIdx = data.photos.length % MOCK_PHOTO_URLS.length;
    if (data.photos.length < 4) {
      onUpdate({ photos: [...data.photos, MOCK_PHOTO_URLS[nextIdx]] });
    }
  };

  const handleRemovePhoto = (idx: number) => {
    const updated = data.photos.filter((_, i) => i !== idx);
    onUpdate({ photos: updated });
  };

  const handlePublish = async () => {
    setIsPublishing(true);
    const supabase = createClient();

    const slug =
      data.slug ||
      `${(data.senderName || 'loveverse')
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`;

    const payload = {
      sender_name: data.senderName,
      recipient_name: data.recipientName,
      message: data.message,
      countdown_date: data.countdownDate,
      slug,
      theme: data.theme,
      music_choice: data.musicChoice,
      custom_music_url: data.customMusicUrl,
      photos: data.photos,
      published_at: new Date().toISOString(),
    };

    const { error } = await supabase.from('proposals').insert([payload]);
    if (error) {
      console.error(error);
    } else {
      onUpdate({ slug });
      setIsPublished(true);
    }
    setIsPublishing(false);
  };

  const handleCopyLink = async () => {
    const link = `${window.location.origin}/p/${data.slug || 'my-proposal'}`;
    await navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePreviewLive = () => {
    if (data.slug) {
      router.push(`/p/${data.slug}`);
    } else {
      router.push('/dynamic-proposal-page');
    }
  };

  if (isPublished) {
    return (
      <div className="glass-card-strong rounded-3xl p-8 sm:p-12 text-center">
        <div className="w-20 h-20 rounded-full bg-primary/20 border-2 border-primary/40 flex items-center justify-center mx-auto mb-6 bounce-in">
          <span className="text-4xl">🎉</span>
        </div>
        <h2 className="text-2xl font-800 text-gradient-rose mb-2">Your proposal is live! 💖</h2>
        <p className="text-muted-foreground mb-8 max-w-sm mx-auto">
          Share the link with{' '}
          <strong className="text-foreground">{data.recipientName || 'them'}</strong> and wait for
          the magic to happen.
        </p>

        <div className="glass-card rounded-2xl p-4 flex items-center gap-3 max-w-sm mx-auto mb-6">
          <LinkIcon className="w-4 h-4 text-primary flex-shrink-0" />
          <span className="text-sm font-mono text-foreground flex-1 truncate">
            loveverse.app/p/{data.slug || 'my-proposal'}
          </span>
          <button
            onClick={handleCopyLink}
            className="flex-shrink-0 p-1.5 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary transition-colors"
          >
            {copied ? <Check className="w-4 h-4" /> : <LinkIcon className="w-4 h-4" />}
          </button>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={handlePreviewLive}
            className="btn-primary-romantic rounded-2xl py-3 px-6 flex items-center justify-center gap-2 text-sm font-600"
          >
            <ExternalLink className="w-4 h-4" />
            See Live Preview
          </button>
          <button className="btn-glass rounded-2xl py-3 px-6 flex items-center justify-center gap-2 text-sm font-500">
            <Share2 className="w-4 h-4" />
            Share on TikTok 💖
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card-strong rounded-3xl p-6 sm:p-8">
      <div className="mb-6">
        <h2 className="text-xl font-700 text-foreground mb-1 flex items-center gap-2">
          <Smartphone className="w-5 h-5 text-primary" />
          Finalize & Preview
        </h2>
        <p className="text-sm text-muted-foreground">
          Add photos, pick music, then publish your proposal
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: settings */}
        <div className="space-y-6">
          {/* Photo upload */}
          <div>
            <label className="block text-sm font-600 text-foreground mb-1.5 flex items-center gap-2">
              <Upload className="w-4 h-4 text-primary" />
              Photos
              <span className="text-xs text-muted-foreground font-400">
                ({data.photos.length}/4)
              </span>
            </label>
            <p className="text-xs text-muted-foreground mb-3">
              Add up to 4 photos — selfies, memories, special moments
            </p>

            <div className="grid grid-cols-4 gap-2 mb-3">
              {data.photos.map((photo, idx) => (
                <div
                  key={`photo-slot-${idx}`}
                  className="relative aspect-square rounded-xl overflow-hidden border border-border/40 group"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo}
                    alt={`Memory photo ${idx + 1} — romantic couple moment`}
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={() => handleRemovePhoto(idx)}
                    className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-3 h-3 text-white" />
                  </button>
                </div>
              ))}
              {data.photos.length < 4 && (
                <button
                  onClick={handleAddMockPhoto}
                  className="aspect-square rounded-xl border-2 border-dashed border-border/40 hover:border-primary/40 flex flex-col items-center justify-center gap-1 transition-colors group"
                >
                  <Upload className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  <span className="text-xs text-muted-foreground group-hover:text-primary transition-colors">
                    Add
                  </span>
                </button>
              )}
            </div>
            <p className="text-xs text-muted-foreground">
              * Click Add to insert sample photos (backend: Supabase Storage upload)
            </p>
          </div>

          {/* Music selection */}
          <div>
            <label className="block text-sm font-600 text-foreground mb-1.5 flex items-center gap-2">
              <Music className="w-4 h-4 text-primary" />
              Background Music
            </label>
            <p className="text-xs text-muted-foreground mb-3">
              Plays automatically when they open the page
            </p>

            <div className="space-y-2">
              {MUSIC_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => onUpdate({ musicChoice: option.value })}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border text-left transition-all ${
                    data.musicChoice === option.value
                      ? 'border-primary/50 bg-primary/10 text-foreground'
                      : 'border-border/40 glass-card text-muted-foreground hover:text-foreground hover:border-border/60'
                  }`}
                >
                  <span className="text-base">{option.emoji}</span>
                  <span className="text-sm font-500 flex-1">{option.label}</span>
                  {data.musicChoice === option.value && (
                    <Check className="w-4 h-4 text-primary" />
                  )}
                </button>
              ))}
            </div>

            {data.musicChoice === 'custom' && (
              <div className="mt-3">
                <input
                  type="url"
                  placeholder="Paste Spotify or YouTube URL"
                  className="input-romantic w-full rounded-xl px-4 py-3 text-sm"
                  value={data.customMusicUrl}
                  onChange={(e) => onUpdate({ customMusicUrl: e.target.value })}
                />
              </div>
            )}
          </div>

          {/* Summary */}
          <div className="glass-card rounded-2xl p-4 border border-border/40">
            <p className="text-xs font-600 text-muted-foreground uppercase tracking-wider mb-3">
              Summary
            </p>
            <div className="space-y-2">
              {[
                { label: 'From', value: data.senderName || '—' },
                { label: 'To', value: data.recipientName || '—' },
                {
                  label: 'Theme',
                  value: selectedTheme.emoji + ' ' + selectedTheme.label,
                },
                {
                  label: 'URL',
                  value: data.slug ? `loveverse.app/p/${data.slug}` : '—',
                },
              ].map((row) => (
                <div key={`summary-${row.label}`} className="flex justify-between items-center">
                  <span className="text-xs text-muted-foreground">{row.label}</span>
                  <span className="text-xs font-500 text-foreground truncate max-w-[180px] text-right">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: phone mockup */}
        <div className="flex flex-col items-center">
          <p className="text-xs font-500 text-muted-foreground mb-4 uppercase tracking-wider">
            Live Preview
          </p>
          <PhoneMockupPreview data={data} theme={selectedTheme} />
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between mt-8 pt-6 border-t border-border/30">
        <button
          type="button"
          onClick={onBack}
          className="btn-glass rounded-2xl py-3 px-6 flex items-center gap-2 text-sm font-500"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handlePreviewLive}
            className="btn-glass rounded-2xl py-3 px-5 flex items-center gap-2 text-sm font-500"
          >
            <ExternalLink className="w-4 h-4" />
            Preview
          </button>
          <button
            type="button"
            onClick={handlePublish}
            disabled={isPublishing}
            className="btn-primary-romantic rounded-2xl py-3.5 px-8 flex items-center gap-2 text-sm font-600"
          >
            {isPublishing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Publishing…
              </>
            ) : (
              <>
                Publish Proposal 🚀
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}