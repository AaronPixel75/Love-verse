'use client';

import React, { useState } from 'react';
import LoginForm from './LoginForm';
import SignUpForm from './SignUpForm';
import FloatingHearts from './FloatingHearts';
import BrandPanel from './BrandPanel';

export default function AuthScreen() {
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');

  return (
    <div className="min-h-screen bg-romantic-gradient relative overflow-hidden flex">
      {/* Ambient blobs */}
      <div className="absolute top-0 left-0 w-96 h-96 blob-pink opacity-40 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 blob-purple opacity-40 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] blob-purple opacity-20 pointer-events-none" />

      {/* Floating hearts background */}
      <FloatingHearts count={12} />

      {/* Left brand panel — hidden on mobile */}
      <div className="hidden lg:flex lg:w-1/2 xl:w-[55%] relative">
        <BrandPanel />
      </div>

      {/* Right auth panel */}
      <div className="w-full lg:w-1/2 xl:w-[45%] flex items-center justify-center p-6 sm:p-10 relative z-10">
        <div className="w-full max-w-md">
          {/* Logo for mobile */}
          <div className="flex items-center gap-3 mb-8 lg:hidden">
            <div className="w-10 h-10 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center heart-beat">
              <span className="text-xl">💖</span>
            </div>
            <span className="text-xl font-bold text-gradient-rose">LoveVerse</span>
          </div>

          {/* Glass card */}
          <div className="glass-card-strong rounded-3xl p-8 sm:p-10">
            {/* Tab switcher */}
            <div className="flex rounded-2xl bg-muted/50 p-1 mb-8 gap-1">
              <button
                onClick={() => setActiveTab('login')}
                className={`flex-1 py-2.5 px-4 rounded-xl text-sm font-600 transition-all duration-200 ${
                  activeTab === 'login' ?'bg-primary text-white shadow-lg shadow-primary/30' :'text-muted-foreground hover:text-foreground'
                }`}
              >
                Sign In
              </button>
              <button
                onClick={() => setActiveTab('signup')}
                className={`flex-1 py-2.5 px-4 rounded-xl text-sm font-600 transition-all duration-200 ${
                  activeTab === 'signup' ?'bg-primary text-white shadow-lg shadow-primary/30' :'text-muted-foreground hover:text-foreground'
                }`}
              >
                Create Account
              </button>
            </div>

            {/* Form content */}
            <div className="transition-all duration-300">
              {activeTab === 'login' ? (
                <LoginForm onSwitchToSignup={() => setActiveTab('signup')} />
              ) : (
                <SignUpForm onSwitchToLogin={() => setActiveTab('login')} />
              )}
            </div>
          </div>

          {/* Terms */}
          <p className="text-center text-xs text-muted-foreground mt-6">
            By continuing, you agree to our{' '}
            <span className="text-primary cursor-pointer hover:underline">Terms</span>{' '}
            and{' '}
            <span className="text-primary cursor-pointer hover:underline">Privacy Policy</span>
          </p>
        </div>
      </div>
    </div>
  );
}