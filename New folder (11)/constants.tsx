
import React from 'react';

export const COLORS = {
  primary: '#ff4d6d',
  secondary: '#ff8fa3',
  background: '#fff5f5',
  accent: '#ffb3c1',
  soft: '#ffccd5'
};

export const VALENTINE_DATE = new Date(new Date().getFullYear(), 1, 14); // Feb 14

export const HeartIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
  </svg>
);
