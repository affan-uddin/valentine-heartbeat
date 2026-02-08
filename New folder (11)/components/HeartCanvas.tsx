
import React, { useEffect, useState, useCallback } from 'react';
import { HeartIcon } from '../constants';

interface HeartCanvasProps {
  isPulsing: boolean;
  onHeartClick: () => void;
}

const HeartCanvas: React.FC<HeartCanvasProps> = ({ isPulsing, onHeartClick }) => {
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  const handleClick = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const id = Date.now();
    setRipples(prev => [...prev, { id, x, y }]);
    setTimeout(() => {
      setRipples(prev => prev.filter(r => r.id !== id));
    }, 1000);
    
    onHeartClick();
  };

  return (
    <div 
      className="relative w-72 h-72 flex items-center justify-center cursor-pointer group"
      onClick={handleClick}
    >
      {/* Background Glow */}
      <div className={`absolute inset-0 bg-rose-200 rounded-full blur-3xl transition-opacity duration-500 ${isPulsing ? 'opacity-40 scale-125' : 'opacity-20 scale-100'}`} />
      
      {/* Ripples */}
      {ripples.map(ripple => (
        <div 
          key={ripple.id}
          className="absolute border-2 border-rose-400 rounded-full animate-ping pointer-events-none"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: '20px',
            height: '20px',
            transform: 'translate(-50%, -50%)'
          }}
        />
      ))}

      {/* Main Heart */}
      <div className={`transition-transform duration-300 transform ${isPulsing ? 'scale-110' : 'scale-100'} group-active:scale-95`}>
        <HeartIcon className="w-48 h-48 text-rose-500 drop-shadow-2xl filter" />
      </div>

      {/* Floating Instructions */}
      <div className="absolute -bottom-8 w-full text-center">
        <p className="text-rose-400 text-sm font-medium animate-bounce">
          Tap to send a heartbeat
        </p>
      </div>
    </div>
  );
};

export default HeartCanvas;
