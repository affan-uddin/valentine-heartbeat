
import React, { useState, useEffect } from 'react';
import { VALENTINE_DATE } from '../constants';

interface CountdownProps {
  onComplete: () => void;
}

const Countdown: React.FC<CountdownProps> = ({ onComplete }) => {
  const [timeLeft, setTimeLeft] = useState<{ d: number; h: number; m: number; s: number } | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const difference = VALENTINE_DATE.getTime() - now.getTime();

      if (difference <= 0) {
        clearInterval(timer);
        onComplete();
        return;
      }

      setTimeLeft({
        d: Math.floor(difference / (1000 * 60 * 60 * 24)),
        h: Math.floor((difference / (1000 * 60 * 60)) % 24),
        m: Math.floor((difference / 1000 / 60) % 60),
        s: Math.floor((difference / 1000) % 60)
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [onComplete]);

  if (!timeLeft) return null;

  return (
    <div className="flex flex-col items-center justify-center p-8 text-center animate-fade-in">
      <h2 className="text-2xl font-romantic text-rose-500 mb-6">Our Magic Begins In...</h2>
      <div className="flex gap-4 md:gap-8">
        {[
          { label: 'Days', val: timeLeft.d },
          { label: 'Hours', val: timeLeft.h },
          { label: 'Mins', val: timeLeft.m },
          { label: 'Secs', val: timeLeft.s },
        ].map((item) => (
          <div key={item.label} className="flex flex-col items-center">
            <span className="text-4xl md:text-6xl font-bold text-rose-600">{item.val.toString().padStart(2, '0')}</span>
            <span className="text-xs uppercase tracking-widest text-rose-400 mt-2">{item.label}</span>
          </div>
        ))}
      </div>
      <p className="mt-8 text-rose-400 italic">"Patience is the art of hoping."</p>
      
      {/* Simulation Button for testing purposes */}
      <button 
        onClick={onComplete}
        className="mt-12 text-xs text-rose-300 hover:text-rose-500 underline transition-colors"
      >
        (Dev Mode: Enter Now)
      </button>
    </div>
  );
};

export default Countdown;
