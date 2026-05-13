'use client';

import React, { useState } from 'react';
import CreatorTopbar from './CreatorTopbar';
import StepIndicator from './StepIndicator';
import StepDetails from './StepDetails';
import StepTheme from './StepTheme';
import StepPreview from './StepPreview';
import FloatingHearts from '../../sign-up-login-screen/components/FloatingHearts';

export type ProposalData = {
  senderName: string;
  recipientName: string;
  message: string;
  countdownDate: string;
  slug: string;
  theme: string;
  musicChoice: string;
  customMusicUrl: string;
  photos: string[];
};

const INITIAL_DATA: ProposalData = {
  senderName: '',
  recipientName: '',
  message: '',
  countdownDate: '',
  slug: '',
  theme: 'romantic',
  musicChoice: 'none',
  customMusicUrl: '',
  photos: [],
};

const STEPS = [
  { id: 'step-details', label: 'Details', step: 1 },
  { id: 'step-theme', label: 'Theme', step: 2 },
  { id: 'step-preview', label: 'Preview', step: 3 },
];

export default function ProposalCreatorScreen() {
  const [currentStep, setCurrentStep] = useState(1);
  const [proposalData, setProposalData] = useState<ProposalData>(INITIAL_DATA);

  const updateData = (updates: Partial<ProposalData>) => {
    setProposalData((prev) => ({ ...prev, ...updates }));
  };

  const goNext = () => setCurrentStep((s) => Math.min(s + 1, 3));
  const goBack = () => setCurrentStep((s) => Math.max(s - 1, 1));

  return (
    <div className="min-h-screen bg-romantic-gradient relative overflow-hidden">
      {/* Ambient */}
      <div className="absolute top-0 left-1/4 w-96 h-96 blob-pink opacity-20 pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 blob-purple opacity-20 pointer-events-none" />
      <FloatingHearts count={8} />

      <CreatorTopbar />

      <main className="relative z-10 max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-8">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl font-800 text-gradient-rose mb-2">
            Create Your Proposal 💌
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base">
            Three steps to a moment they'll never forget
          </p>
        </div>

        {/* Step indicator */}
        <StepIndicator steps={STEPS} currentStep={currentStep} />

        {/* Step content */}
        <div className="mt-8 max-w-4xl mx-auto">
          {currentStep === 1 && (
            <StepDetails
              data={proposalData}
              onUpdate={updateData}
              onNext={goNext}
            />
          )}
          {currentStep === 2 && (
            <StepTheme
              data={proposalData}
              onUpdate={updateData}
              onNext={goNext}
              onBack={goBack}
            />
          )}
          {currentStep === 3 && (
            <StepPreview
              data={proposalData}
              onUpdate={updateData}
              onBack={goBack}
            />
          )}
        </div>
      </main>
    </div>
  );
}