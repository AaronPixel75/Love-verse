'use client';

import React from 'react';
import Link from 'next/link';
import { LayoutDashboard, Sparkles, Bell } from 'lucide-react';

export default function CreatorTopbar() {
  return (
    <header className="sticky top-0 z-50 w-full glass-card border-b border-border/50">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center">
            <span className="text-base">💖</span>
          </div>
          <span className="text-lg font-700 text-gradient-rose hidden sm:block">LoveVerse</span>
        </Link>

        {/* Nav */}
        <nav className="flex items-center gap-2">
          <Link
            href="/proposal-creator-screen"
            className="flex items-center gap-2 px-3 py-2 rounded-xl bg-primary/10 text-primary text-sm font-500"
          >
            <Sparkles className="w-4 h-4" />
            <span className="hidden sm:inline">Create</span>
          </Link>
          <Link
            href="/dynamic-proposal-page"
            className="flex items-center gap-2 px-3 py-2 rounded-xl btn-glass text-sm font-500 text-muted-foreground hover:text-foreground"
          >
            <LayoutDashboard className="w-4 h-4" />
            <span className="hidden sm:inline">Preview</span>
          </Link>
          <button className="relative p-2 rounded-xl btn-glass text-muted-foreground hover:text-foreground">
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full" />
          </button>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-xs font-700 text-white ml-1">
            A
          </div>
        </nav>
      </div>
    </header>
  );
}