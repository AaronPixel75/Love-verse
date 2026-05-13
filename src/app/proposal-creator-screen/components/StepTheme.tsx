'use client';

import React from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import type { ProposalData } from './ProposalCreatorScreen';

interface StepThemeProps {
  data: ProposalData;
  onUpdate: (updates: Partial<ProposalData>) => void;
  onNext: () => void;
  onBack: () => void;
}

export const THEMES = [
  {
    id: 'romantic',
    label: 'Romantic Pink',
    emoji: '🌸',
    description: 'Soft hearts, floating petals, rose gradients',
    gradient: 'from-pink-950 via-rose-900 to-pink-950',
    accentColor: 'bg-pink-400',
    textColor: 'text-pink-300',
    borderColor: 'border-pink-400/40',
    previewBg: 'bg-gradient-to-br from-pink-900/60 to-rose-950/60',
    tags: ['Hearts', 'Sparkles', 'Soft glow'],
  },
  {
    id: 'gold',
    label: 'Luxury Gold',
    emoji: '👑',
    description: 'Elegant serif typography, gold shimmer, premium feel',
    gradient: 'from-yellow-950 via-amber-900 to-yellow-950',
    accentColor: 'bg-yellow-400',
    textColor: 'text-yellow-300',
    borderColor: 'border-yellow-400/40',
    previewBg: 'bg-gradient-to-br from-yellow-900/60 to-amber-950/60',
    tags: ['Elegant', 'Serif', 'Shimmer'],
  },
  {
    id: 'anime',
    label: 'Anime Love',
    emoji: '🌟',
    description: 'Neon gradients, cyberpunk energy, electric romance',
    gradient: 'from-indigo-950 via-purple-900 to-indigo-950',
    accentColor: 'bg-indigo-400',
    textColor: 'text-indigo-300',
    borderColor: 'border-indigo-400/40',
    previewBg: 'bg-gradient-to-br from-indigo-900/60 to-purple-950/60',
    tags: ['Neon', 'Electric', 'Cyber'],
  },
  {
    id: 'dark',
    label: 'Dark Romance',
    emoji: '🥀',
    description: 'Moody black and crimson, gothic elegance, intense',
    gradient: 'from-black via-red-950 to-black',
    accentColor: 'bg-red-500',
    textColor: 'text-red-400',
    borderColor: 'border-red-500/40',
    previewBg: 'bg-gradient-to-br from-red-950/60 to-black/80',
    tags: ['Gothic', 'Intense', 'Moody'],
  },
  {
    id: 'meme',
    label: 'Funny Meme',
    emoji: '😂',
    description: 'Chaotic animations, bold colors, maximum chaos energy',
    gradient: 'from-green-950 via-yellow-950 to-green-950',
    accentColor: 'bg-green-400',
    textColor: 'text-green-300',
    borderColor: 'border-green-400/40',
    previewBg: 'bg-gradient-to-br from-green-900/40 to-yellow-950/60',
    tags: ['Chaotic', 'Bold', 'Viral'],
  },
];

export default function StepTheme({ data, onUpdate, onNext, onBack }: StepThemeProps) {
  const selectedTheme = data.theme;

  return (
    <div className="glass-card-strong rounded-3xl p-6 sm:p-8">
      <div className="mb-6">
        <h2 className="text-xl font-700 text-foreground mb-1">Choose Your Vibe 🎨</h2>
        <p className="text-sm text-muted-foreground">
          Pick the aesthetic that matches your love language
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {THEMES.map((theme) => {
          const isSelected = selectedTheme === theme.id;
          return (
            <button
              key={`theme-option-${theme.id}`}
              type="button"
              onClick={() => onUpdate({ theme: theme.id })}
              className={`relative rounded-2xl overflow-hidden text-left transition-all duration-300 ${
                isSelected
                  ? 'theme-card-active scale-[1.02]'
                  : 'glass-card hover:scale-[1.01] hover:border-border/80'
              } border ${isSelected ? 'border-primary' : 'border-border/40'}`}
            >
              {/* Theme preview background */}
              <div className={`h-28 ${theme.previewBg} bg-gradient-to-br relative overflow-hidden`}>
                <div className="absolute inset-0 flex items-center justify-center text-5xl opacity-60">
                  {theme.emoji}
                </div>
                {/* Shimmer overlay */}
                {isSelected && (
                  <div className="absolute inset-0 shimmer opacity-30" />
                )}
                {/* Selected check */}
                {isSelected && (
                  <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-primary flex items-center justify-center shadow-lg">
                    <Check className="w-3.5 h-3.5 text-white" />
                  </div>
                )}
              </div>

              {/* Theme info */}
              <div className="p-4">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`w-2 h-2 rounded-full ${theme.accentColor}`} />
                  <span className="text-sm font-600 text-foreground">{theme.label}</span>
                </div>
                <p className="text-xs text-muted-foreground mb-3 leading-relaxed">
                  {theme.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {theme.tags.map((tag) => (
                    <span
                      key={`tag-${theme.id}-${tag}`}
                      className={`text-xs px-2 py-0.5 rounded-full border ${theme.borderColor} ${theme.textColor} bg-white/5`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected theme callout */}
      <div className="rounded-2xl bg-primary/5 border border-primary/20 px-4 py-3 mb-6 flex items-center gap-3">
        <span className="text-xl">
          {THEMES.find((t) => t.id === selectedTheme)?.emoji}
        </span>
        <div>
          <p className="text-sm font-600 text-foreground">
            {THEMES.find((t) => t.id === selectedTheme)?.label} selected
          </p>
          <p className="text-xs text-muted-foreground">
            {THEMES.find((t) => t.id === selectedTheme)?.description}
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="btn-glass rounded-2xl py-3 px-6 flex items-center gap-2 text-sm font-500"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
        <button
          type="button"
          onClick={onNext}
          className="btn-primary-romantic rounded-2xl py-3.5 px-8 flex items-center gap-2 text-sm font-600"
        >
          Add Photos & Music
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}