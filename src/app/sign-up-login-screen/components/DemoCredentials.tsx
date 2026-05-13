'use client';

import React, { useState } from 'react';
import { Copy, Check, Zap } from 'lucide-react';

interface DemoCredentialsProps {
  email: string;
  password: string;
  onFill: () => void;
}

export default function DemoCredentials({ email, password, onFill }: DemoCredentialsProps) {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyToClipboard = async (value: string, field: string) => {
    await navigator.clipboard.writeText(value);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div className="mt-6 rounded-2xl border border-primary/20 bg-primary/5 p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Zap className="w-3.5 h-3.5 text-primary" />
          <span className="text-xs font-600 text-primary">Demo Account</span>
        </div>
        <button
          onClick={onFill}
          className="text-xs font-500 text-primary hover:text-primary/80 bg-primary/10 hover:bg-primary/20 px-2.5 py-1 rounded-lg transition-colors"
        >
          Autofill
        </button>
      </div>

      <div className="space-y-2">
        {/* Email row */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex-1 min-w-0">
            <span className="text-xs text-muted-foreground">Email: </span>
            <span className="text-xs font-500 text-foreground font-mono">{email}</span>
          </div>
          <button
            onClick={() => copyToClipboard(email, 'email')}
            className="flex-shrink-0 p-1 rounded-lg hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors"
          >
            {copiedField === 'email' ? (
              <Check className="w-3.5 h-3.5 text-green-400" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        {/* Password row */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex-1 min-w-0">
            <span className="text-xs text-muted-foreground">Password: </span>
            <span className="text-xs font-500 text-foreground font-mono">{password}</span>
          </div>
          <button
            onClick={() => copyToClipboard(password, 'password')}
            className="flex-shrink-0 p-1 rounded-lg hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors"
          >
            {copiedField === 'password' ? (
              <Check className="w-3.5 h-3.5 text-green-400" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}