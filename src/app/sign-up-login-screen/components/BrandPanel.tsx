import React from 'react';

const THEME_PREVIEWS = [
  {
    id: 'preview-romantic',
    label: 'Romantic Pink',
    bg: 'from-pink-900/80 to-rose-950/80',
    accent: 'bg-pink-400',
    emoji: '🌸',
    name: 'Will you go to prom with me?',
    sub: 'From Alex to Jamie',
  },
  {
    id: 'preview-gold',
    label: 'Luxury Gold',
    bg: 'from-yellow-900/80 to-amber-950/80',
    accent: 'bg-yellow-400',
    emoji: '👑',
    name: 'Be my Valentine?',
    sub: 'From Marcus to Elena',
  },
  {
    id: 'preview-anime',
    label: 'Anime Love',
    bg: 'from-indigo-900/80 to-purple-950/80',
    accent: 'bg-indigo-400',
    emoji: '🌟',
    name: 'You are my main character',
    sub: 'From Yuki to Hana',
  },
  {
    id: 'preview-dark',
    label: 'Dark Romance',
    bg: 'from-red-950/80 to-black/80',
    accent: 'bg-red-500',
    emoji: '🥀',
    name: 'My heart belongs to you',
    sub: 'From Sebastian to Luna',
  },
];

const STATS = [
  { id: 'stat-proposals', value: '48,291', label: 'Proposals Created' },
  { id: 'stat-yes', value: '38,104', label: 'Said YES 💍' },
  { id: 'stat-hearts', value: '1.2M', label: 'Hearts Sent' },
];

export default function BrandPanel() {
  return (
    <div className="flex flex-col justify-between w-full p-12 xl:p-16 relative overflow-hidden">
      {/* Ambient blobs */}
      <div className="absolute top-0 right-0 w-80 h-80 blob-pink opacity-30 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 blob-purple opacity-30 pointer-events-none" />
      {/* Logo */}
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-16">
          <div className="w-12 h-12 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center heart-beat">
            <span className="text-2xl">💖</span>
          </div>
          <span className="text-2xl font-bold text-gradient-rose">LoveVerse</span>
        </div>

        {/* Headline */}
        <h1 className="text-hero-display font-extrabold text-foreground leading-none mb-6">
          Make them
          <br />
          <span className="text-gradient-rose">feel it.</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-sm leading-relaxed mb-12">
          Create a proposal page so beautiful, so personal, so <em>you</em> — they
          won't be able to say anything but yes.
        </p>

        {/* Theme preview cards */}
        <div className="grid grid-cols-2 gap-3 mb-12">
          {THEME_PREVIEWS?.map((theme) => (
            <div
              key={theme?.id}
              className={`glass-card rounded-2xl p-4 bg-gradient-to-br ${theme?.bg} cursor-default hover:scale-[1.02] transition-transform duration-200`}
            >
              <div className="flex items-center gap-2 mb-2">
                <span className={`w-2 h-2 rounded-full ${theme?.accent}`} />
                <span className="text-xs font-500 text-white/70">{theme?.label}</span>
              </div>
              <div className="text-lg mb-1">{theme?.emoji}</div>
              <p className="text-xs font-600 text-white/90 leading-tight truncate">{theme?.name}</p>
              <p className="text-xs text-white/50 mt-0.5">{theme?.sub}</p>
            </div>
          ))}
        </div>
      </div>
      {/* Stats */}
      <div className="relative z-10 flex gap-8">
        {STATS?.map((stat) => (
          <div key={stat?.id}>
            <p className="text-2xl font-800 text-gradient-rose tabular-nums">{stat?.value}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{stat?.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}