
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { AppState, UserSession, HeartBeat } from './types';
import { VALENTINE_DATE, HeartIcon } from './constants';
import { generateLoveNote } from './services/geminiService';
import Countdown from './components/Countdown';
import HeartCanvas from './components/HeartCanvas';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.LANDING);
  const [session, setSession] = useState<UserSession | null>(null);
  const [partnerActive, setPartnerActive] = useState(false);
  const [receivedBeats, setReceivedBeats] = useState<HeartBeat[]>([]);
  const [isPulsing, setIsPulsing] = useState(false);
  const [lastNote, setLastNote] = useState<string>("");
  const [loadingNote, setLoadingNote] = useState(false);

  const pulseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Initialize session
  useEffect(() => {
    const saved = localStorage.getItem('hb_session');
    if (saved) {
      setSession(JSON.parse(saved));
    }
  }, []);

  // Check if it's Feb 14
  useEffect(() => {
    const now = new Date();
    if (now >= VALENTINE_DATE && appState === AppState.LANDING) {
      // If landing, we can move directly to active or pairing
    }
  }, [appState]);

  const triggerPulse = useCallback(() => {
    setIsPulsing(true);
    if (pulseTimer.current) clearTimeout(pulseTimer.current);
    pulseTimer.current = setTimeout(() => setIsPulsing(false), 500);

    // Create a floating heart animation element
    const heart = document.createElement('div');
    heart.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="#fb7185"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" /></svg>`;
    heart.className = 'floating-heart';
    heart.style.left = `${Math.random() * 100}vw`;
    heart.style.animationDuration = `${2 + Math.random() * 3}s`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);

    // Haptic feedback if available
    if ('vibrate' in navigator) {
      navigator.vibrate(200);
    }
  }, []);

  // Fix: Move partner's pulse simulation logic out of the JSX render cycle and into a standard useEffect hook
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    if (partnerActive && appState === AppState.ACTIVE) {
      interval = setInterval(() => {
        // Simulate incoming pulse from partner sporadically
        if (Math.random() > 0.8) {
          triggerPulse();
        }
      }, 3000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [partnerActive, appState, triggerPulse]);

  const handleStart = () => {
    if (!session) {
      setAppState(AppState.PAIRING);
    } else {
      setAppState(AppState.COUNTDOWN);
    }
  };

  const handlePairing = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const code = formData.get('code') as string;
    const newSession = {
      userId: Math.random().toString(36).substr(2, 9),
      roomCode: code,
    };
    setSession(newSession);
    localStorage.setItem('hb_session', JSON.stringify(newSession));
    setAppState(AppState.COUNTDOWN);
  };

  const sendHeartbeat = async () => {
    // In a real app, this would use WebSockets or Firebase to notify the partner.
    // For this demo, we simulate the interaction.
    triggerPulse();
    
    // Every few beats, get a sweet note from Gemini
    if (Math.random() > 0.6) {
      setLoadingNote(true);
      const note = await generateLoveNote();
      setLastNote(note);
      setLoadingNote(false);
    }
  };

  const renderLanding = () => (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center animate-fade-in bg-gradient-to-b from-rose-50 to-white">
      <div className="mb-8">
        <HeartIcon className="w-20 h-20 text-rose-500 mx-auto drop-shadow-lg" />
      </div>
      <h1 className="text-4xl md:text-6xl font-romantic text-rose-600 mb-4">HeartBeat Together</h1>
      <p className="text-rose-400 max-w-md mx-auto text-lg mb-12">
        Distance can’t stop your heart from touching theirs this Valentine’s Day.
      </p>
      <button 
        onClick={handleStart}
        className="px-8 py-4 bg-rose-500 text-white rounded-full font-semibold shadow-lg hover:bg-rose-600 transition-all hover:scale-105 active:scale-95"
      >
        Start Our Connection
      </button>
    </div>
  );

  const renderPairing = () => (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 animate-fade-in">
      <div className="bg-white p-8 rounded-3xl shadow-xl w-full max-sm:max-w-xs">
        <h2 className="text-2xl font-romantic text-rose-600 mb-2 text-center">Pair Devices</h2>
        <p className="text-sm text-gray-500 mb-6 text-center">Enter a shared code with your partner</p>
        <form onSubmit={handlePairing} className="space-y-4">
          <input 
            name="code"
            type="text" 
            placeholder="Secret Room Code (e.g. LOVE2025)"
            className="w-full px-4 py-3 rounded-xl border border-rose-100 focus:outline-none focus:ring-2 focus:ring-rose-400 transition-all text-center uppercase tracking-widest font-bold"
            required
          />
          <button 
            type="submit"
            className="w-full py-4 bg-rose-500 text-white rounded-xl font-semibold shadow-md hover:bg-rose-600 transition-all"
          >
            Create Connection
          </button>
        </form>
      </div>
    </div>
  );

  const renderCountdown = () => (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-rose-50">
      <Countdown onComplete={() => setAppState(AppState.ACTIVE)} />
    </div>
  );

  const renderActive = () => (
    <div className={`flex flex-col items-center justify-center min-h-screen p-6 transition-colors duration-500 ${isPulsing ? 'bg-rose-100' : 'bg-white'}`}>
      {/* Top Bar */}
      <div className="absolute top-0 w-full p-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${partnerActive ? 'bg-green-400' : 'bg-rose-300 animate-pulse'}`} />
          <span className="text-xs font-medium text-rose-400 uppercase tracking-widest">
            {partnerActive ? 'Partner Online' : 'Waiting for Partner...'}
          </span>
        </div>
        <button 
          onClick={() => {
            localStorage.removeItem('hb_session');
            setSession(null);
            setAppState(AppState.LANDING);
          }}
          className="text-xs text-rose-300 hover:text-rose-500"
        >
          Disconnect
        </button>
      </div>

      {/* Love Note Display */}
      <div className="h-24 flex items-center justify-center mb-8 px-4 text-center">
        {loadingNote ? (
          <div className="flex gap-1">
            <div className="w-1 h-1 bg-rose-400 rounded-full animate-bounce" />
            <div className="w-1 h-1 bg-rose-400 rounded-full animate-bounce [animation-delay:0.2s]" />
            <div className="w-1 h-1 bg-rose-400 rounded-full animate-bounce [animation-delay:0.4s]" />
          </div>
        ) : (
          <p className="text-rose-600 font-romantic text-2xl animate-fade-in">
            {lastNote}
          </p>
        )}
      </div>

      {/* Interaction Area */}
      <HeartCanvas isPulsing={isPulsing} onHeartClick={sendHeartbeat} />

      {/* Simulation Toggle */}
      <div className="mt-12">
        <button 
          onClick={() => setPartnerActive(!partnerActive)}
          className="px-4 py-2 text-xs text-rose-300 border border-rose-200 rounded-full hover:bg-rose-50 transition-colors"
        >
          {partnerActive ? 'Simulate Disconnect' : 'Simulate Partner Join'}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen select-none overflow-hidden">
      {appState === AppState.LANDING && renderLanding()}
      {appState === AppState.PAIRING && renderPairing()}
      {appState === AppState.COUNTDOWN && renderCountdown()}
      {appState === AppState.ACTIVE && renderActive()}
    </div>
  );
};

export default App;
