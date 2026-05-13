'use client';

import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { ArrowRight, Heart, Calendar, Link as LinkIcon, Sparkles, User, Wand2, Loader2 } from 'lucide-react';
import type { ProposalData } from './ProposalCreatorScreen';
import { useChat } from '@/lib/hooks/useChat';
import toast from 'react-hot-toast';

interface StepDetailsProps {
  data: ProposalData;
  onUpdate: (updates: Partial<ProposalData>) => void;
  onNext: () => void;
}

interface DetailsFormData {
  senderName: string;
  recipientName: string;
  message: string;
  countdownDate: string;
  slug: string;
}

function generateSlug(recipientName: string, senderName: string): string {
  const clean = (s: string) =>
    s
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');
  if (!recipientName) return '';
  return `${clean(recipientName)}-from-${clean(senderName || 'me')}`;
}

const MESSAGE_TEMPLATES = [
  {
    id: 'tpl-classic',
    label: 'Classic Romance',
    text: 'Every moment with you feels like a dream I never want to wake up from. You make my heart skip a beat every single day, and I can\'t imagine this journey without you by my side.',
  },
  {
    id: 'tpl-funny',
    label: 'Funny & Sweet',
    text: 'I Googled "signs you\'re falling in love" and every result was literally just a description of how I feel around you. So I figured I should do something about it before I become a case study.',
  },
  {
    id: 'tpl-poetic',
    label: 'Poetic',
    text: 'In a universe of infinite stars, somehow I found the one that makes everything else disappear. You are my favorite adventure, my safest place, my most beautiful chapter.',
  },
];

export default function StepDetails({ data, onUpdate, onNext }: StepDetailsProps) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<DetailsFormData>({
    defaultValues: {
      senderName: data.senderName,
      recipientName: data.recipientName,
      message: data.message,
      countdownDate: data.countdownDate,
      slug: data.slug,
    },
  });

  const senderName = watch('senderName');
  const recipientName = watch('recipientName');
  const slug = watch('slug');

  const { response, isLoading: aiLoading, error: aiError, sendMessage } = useChat(
    'GEMINI',
    'gemini/gemini-2.5-flash',
    false
  );

  useEffect(() => {
    if (aiError) toast.error(aiError.message);
  }, [aiError]);

  useEffect(() => {
    if (response) {
      setValue('message', response.trim());
    }
  }, [response, setValue]);

  const generateAIMessage = () => {
    const sender = senderName?.trim() || 'me';
    const recipient = recipientName?.trim();
    if (!recipient) {
      toast.error('Please enter their name first!');
      return;
    }
    sendMessage([
      {
        role: 'system',
        content: 'You are a romantic proposal message writer. Write heartfelt, emotional, and beautiful proposal messages. Keep them between 2-4 sentences. No quotes, no preamble — just the message itself.',
      },
      {
        role: 'user',
        content: `Write a romantic proposal message from ${sender} to ${recipient}. Make it personal, heartfelt, and memorable.`,
      },
    ], { temperature: 0.9, max_tokens: 200 });
  };

  // Auto-generate slug
  useEffect(() => {
    if (recipientName && !data.slug) {
      setValue('slug', generateSlug(recipientName, senderName));
    }
  }, [recipientName, senderName, data.slug, setValue]);

  const onSubmit = (formData: DetailsFormData) => {
    onUpdate(formData);
    onNext();
  };

  const applyTemplate = (text: string) => {
    setValue('message', text);
  };

  const regenerateSlug = () => {
    setValue('slug', generateSlug(recipientName, senderName));
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="glass-card-strong rounded-3xl p-6 sm:p-8">
        <div className="mb-6">
          <h2 className="text-xl font-700 text-foreground mb-1 flex items-center gap-2">
            <Heart className="w-5 h-5 text-primary" />
            The Details
          </h2>
          <p className="text-sm text-muted-foreground">Tell us about your love story</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
          {/* Sender name */}
          <div>
            <label className="block text-sm font-500 text-foreground mb-1.5">
              Your Name
            </label>
            <p className="text-xs text-muted-foreground mb-2">How you want to sign the proposal</p>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Alex"
                className="input-romantic w-full rounded-xl pl-10 pr-4 py-3 text-sm"
                {...register('senderName', { required: 'Your name is required' })}
              />
            </div>
            {errors.senderName && (
              <p className="mt-1.5 text-xs text-red-400">{errors.senderName.message}</p>
            )}
          </div>

          {/* Recipient name */}
          <div>
            <label className="block text-sm font-500 text-foreground mb-1.5">
              Their Name
            </label>
            <p className="text-xs text-muted-foreground mb-2">The person who'll receive this</p>
            <div className="relative">
              <Heart className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Jamie"
                className="input-romantic w-full rounded-xl pl-10 pr-4 py-3 text-sm"
                {...register('recipientName', { required: 'Their name is required' })}
              />
            </div>
            {errors.recipientName && (
              <p className="mt-1.5 text-xs text-red-400">{errors.recipientName.message}</p>
            )}
          </div>
        </div>

        {/* Message */}
        <div className="mb-5">
          <label className="block text-sm font-500 text-foreground mb-1.5">
            Your Message
          </label>
          <p className="text-xs text-muted-foreground mb-2">
            Write from the heart — this is what they'll read first
          </p>

          {/* Templates + AI Generate */}
          <div className="flex flex-wrap gap-2 mb-3">
            {MESSAGE_TEMPLATES.map((tpl) => (
              <button
                key={tpl.id}
                type="button"
                onClick={() => applyTemplate(tpl.text)}
                className="text-xs px-3 py-1.5 rounded-full btn-glass font-500 hover:border-primary/40 transition-all"
              >
                <Sparkles className="w-3 h-3 inline mr-1 text-primary" />
                {tpl.label}
              </button>
            ))}
            <button
              type="button"
              onClick={generateAIMessage}
              disabled={aiLoading}
              className="text-xs px-3 py-1.5 rounded-full font-500 transition-all flex items-center gap-1 bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-500/30 hover:border-pink-400/60 text-pink-300 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {aiLoading ? (
                <Loader2 className="w-3 h-3 animate-spin" />
              ) : (
                <Wand2 className="w-3 h-3" />
              )}
              {aiLoading ? 'Generating…' : 'AI Generate ✨'}
            </button>
          </div>

          <textarea
            rows={5}
            placeholder="Write your heartfelt message here… or pick a template above to get started"
            className="input-romantic w-full rounded-xl px-4 py-3 text-sm resize-none leading-relaxed"
            {...register('message', {
              required: 'A message is required',
              minLength: { value: 20, message: 'Message must be at least 20 characters' },
            })}
          />
          {errors.message && (
            <p className="mt-1.5 text-xs text-red-400">{errors.message.message}</p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
          {/* Countdown date */}
          <div>
            <label className="block text-sm font-500 text-foreground mb-1.5">
              Countdown Date
              <span className="text-xs text-muted-foreground font-400 ml-2">(optional)</span>
            </label>
            <p className="text-xs text-muted-foreground mb-2">
              Prom night, anniversary, Valentine's — adds a live countdown
            </p>
            <div className="relative">
              <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="date"
                className="input-romantic w-full rounded-xl pl-10 pr-4 py-3 text-sm"
                {...register('countdownDate')}
              />
            </div>
          </div>

          {/* Slug */}
          <div>
            <label className="block text-sm font-500 text-foreground mb-1.5">
              Custom URL
            </label>
            <p className="text-xs text-muted-foreground mb-2">
              loveverse.app/p/<strong className="text-foreground">{slug || 'your-slug'}</strong>
            </p>
            <div className="relative">
              <LinkIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="jamie-from-alex"
                className="input-romantic w-full rounded-xl pl-10 pr-20 py-3 text-sm font-mono"
                {...register('slug', {
                  required: 'A URL slug is required',
                  pattern: {
                    value: /^[a-z0-9-]+$/,
                    message: 'Lowercase letters, numbers, and dashes only',
                  },
                })}
              />
              <button
                type="button"
                onClick={regenerateSlug}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-primary hover:text-primary/80 bg-primary/10 px-2.5 py-1 rounded-lg font-500"
              >
                Regen
              </button>
            </div>
            {errors.slug && (
              <p className="mt-1.5 text-xs text-red-400">{errors.slug.message}</p>
            )}
          </div>
        </div>

        {/* Next button */}
        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="btn-primary-romantic rounded-2xl py-3.5 px-8 flex items-center gap-2 text-sm font-600"
          >
            Choose a Theme
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </form>
  );
}