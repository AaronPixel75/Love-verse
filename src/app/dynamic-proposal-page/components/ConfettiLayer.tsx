'use client';

import React, { useEffect } from 'react';


// Dynamically import confetti to avoid SSR issues
const runConfetti = async () => {
  const confetti = (await import('canvas-confetti')).default;

  const colors = ['#e879a0', '#a855f7', '#f9a8d4', '#c084fc', '#fde68a', '#ffffff'];

  // First burst
  confetti({
    particleCount: 120,
    spread: 80,
    origin: { y: 0.6 },
    colors,
    shapes: ['circle', 'square'],
    scalar: 1.2,
  });

  // Side cannons
  setTimeout(() => {
    confetti({
      particleCount: 60,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.7 },
      colors,
    });
    confetti({
      particleCount: 60,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.7 },
      colors,
    });
  }, 200);

  // Heart shapes burst
  setTimeout(() => {
    confetti({
      particleCount: 80,
      spread: 100,
      origin: { y: 0.5 },
      colors: ['#e879a0', '#f9a8d4'],
      shapes: ['circle'],
      scalar: 1.5,
    });
  }, 500);

  // Final shower
  setTimeout(() => {
    confetti({
      particleCount: 150,
      spread: 120,
      origin: { y: 0.3 },
      colors,
      startVelocity: 45,
    });
  }, 900);
};

interface ConfettiLayerProps {
  onComplete?: () => void;
}

export default function ConfettiLayer({ onComplete }: ConfettiLayerProps) {
  useEffect(() => {
    runConfetti();
    const timer = setTimeout(() => {
      onComplete?.();
    }, 4000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  // Floating emoji hearts overlay
  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {Array.from({ length: 12 }, (_, i) => (
        <div
          key={`confetti-heart-${i}`}
          className="absolute text-3xl"
          style={{
            left: `${(i * 8.5) % 100}%`,
            top: `${20 + (i * 6) % 60}%`,
            animationDelay: `${i * 0.15}s`,
            animation: `fadeUp 1.5s ease-out ${i * 0.15}s forwards`,
            opacity: 0,
          }}
        >
          {['💖', '💕', '💗', '✨', '🎉', '💍', '🌸', '🥂'][i % 8]}
        </div>
      ))}
    </div>
  );
}