'use client';

import React, { useState, useEffect } from 'react';
import { Calendar } from 'lucide-react';

interface CountdownTimerProps {
  targetDate: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function computeTimeLeft(targetDate: string): TimeLeft {
  const diff = new Date(targetDate).getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function CountdownTimer({ targetDate }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    setTimeLeft(computeTimeLeft(targetDate));
    const interval = setInterval(() => {
      setTimeLeft(computeTimeLeft(targetDate));
    }, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  const units = [
    { id: 'cd-days', label: 'Days', value: timeLeft.days },
    { id: 'cd-hours', label: 'Hours', value: timeLeft.hours },
    { id: 'cd-minutes', label: 'Mins', value: timeLeft.minutes },
    { id: 'cd-seconds', label: 'Secs', value: timeLeft.seconds },
  ];

  const isPast =
    timeLeft.days === 0 &&
    timeLeft.hours === 0 &&
    timeLeft.minutes === 0 &&
    timeLeft.seconds === 0;

  return (
    <div className="glass-card rounded-2xl p-5 border border-primary/20 text-center">
      <div className="flex items-center justify-center gap-2 mb-4">
        <Calendar className="w-4 h-4 text-primary" />
        <p className="text-xs font-600 text-muted-foreground uppercase tracking-wider">
          {isPast ? 'The moment has arrived! 🎉' : 'Counting down to our moment'}
        </p>
      </div>

      {!isPast ? (
        <div className="flex items-center justify-center gap-3">
          {units.map((unit, index) => (
            <React.Fragment key={unit.id}>
              <div className="flex flex-col items-center">
                <div className="glass-card-strong rounded-xl w-14 h-14 flex items-center justify-center border border-primary/20">
                  <span className="text-2xl font-800 text-gradient-rose tabular-nums">
                    {String(unit.value).padStart(2, '0')}
                  </span>
                </div>
                <span className="text-xs text-muted-foreground mt-1.5 font-500">
                  {unit.label}
                </span>
              </div>
              {index < units.length - 1 && (
                <span className="text-2xl font-700 text-primary/60 mb-5 select-none">:</span>
              )}
            </React.Fragment>
          ))}
        </div>
      ) : (
        <div className="text-4xl heart-beat">🎉</div>
      )}
    </div>
  );
}