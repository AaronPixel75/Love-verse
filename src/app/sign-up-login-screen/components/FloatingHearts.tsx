'use client';

import React, { useEffect, useState } from 'react';

interface HeartParticle {
  id: string;
  left: string;
  size: string;
  duration: string;
  delay: string;
  emoji: string;
}

interface FloatingHeartsProps {
  count?: number;
}

const HEART_EMOJIS = ['💖', '💕', '💗', '💓', '💘', '✨', '🌸', '💝'];

export default function FloatingHearts({ count = 12 }: FloatingHeartsProps) {
  const [hearts, setHearts] = useState<HeartParticle[]>([]);

  useEffect(() => {
    const generated: HeartParticle[] = Array.from({ length: count }, (_, i) => ({
      id: `heart-particle-${i}`,
      left: `${(i * 8.3) % 100}%`,
      size: `${16 + (i % 4) * 8}px`,
      duration: `${8 + (i % 6) * 2}s`,
      delay: `${(i * 0.7) % 8}s`,
      emoji: HEART_EMOJIS[i % HEART_EMOJIS.length],
    }));
    setHearts(generated);
  }, [count]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute floating-heart select-none"
          style={{
            left: heart.left,
            bottom: '-60px',
            fontSize: heart.size,
            animationDuration: heart.duration,
            animationDelay: heart.delay,
            opacity: 0.4,
          }}
        >
          {heart.emoji}
        </div>
      ))}
    </div>
  );
}