'use client';

import { useCallback, useEffect, useRef } from 'react';

// Sound types
export type SoundEffect = 
  | 'correct'
  | 'wrong'
  | 'click'
  | 'victory'
  | 'defeat'
  | 'achievement'
  | 'countdown'
  | 'start'
  | 'match_found'
  | 'level_up'
  | 'coin';

// Sound configurations using Web Audio API
const soundFrequencies: Record<SoundEffect, { frequency: number; duration: number; type?: OscillatorType }[]> = {
  correct: [
    { frequency: 523.25, duration: 0.1 }, // C5
    { frequency: 659.25, duration: 0.1 }, // E5
    { frequency: 783.99, duration: 0.2 }, // G5
  ],
  wrong: [
    { frequency: 196.00, duration: 0.3, type: 'sawtooth' }, // G3
  ],
  click: [
    { frequency: 800, duration: 0.05 },
  ],
  victory: [
    { frequency: 523.25, duration: 0.15 },
    { frequency: 659.25, duration: 0.15 },
    { frequency: 783.99, duration: 0.15 },
    { frequency: 1046.50, duration: 0.3 },
  ],
  defeat: [
    { frequency: 392.00, duration: 0.15 },
    { frequency: 329.63, duration: 0.15 },
    { frequency: 261.63, duration: 0.3 },
  ],
  achievement: [
    { frequency: 523.25, duration: 0.1 },
    { frequency: 659.25, duration: 0.1 },
    { frequency: 783.99, duration: 0.1 },
    { frequency: 1046.50, duration: 0.1 },
    { frequency: 1318.51, duration: 0.3 },
  ],
  countdown: [
    { frequency: 880, duration: 0.1 },
  ],
  start: [
    { frequency: 523.25, duration: 0.1 },
    { frequency: 659.25, duration: 0.1 },
    { frequency: 783.99, duration: 0.2 },
  ],
  match_found: [
    { frequency: 440, duration: 0.1 },
    { frequency: 554.37, duration: 0.1 },
    { frequency: 659.25, duration: 0.2 },
  ],
  level_up: [
    { frequency: 523.25, duration: 0.1 },
    { frequency: 587.33, duration: 0.1 },
    { frequency: 659.25, duration: 0.1 },
    { frequency: 783.99, duration: 0.1 },
    { frequency: 1046.50, duration: 0.4 },
  ],
  coin: [
    { frequency: 1046.50, duration: 0.05 },
    { frequency: 1318.51, duration: 0.1 },
  ],
};

export function useSoundEffects() {
  const audioContextRef = useRef<AudioContext | null>(null);
  const isMutedRef = useRef(false);

  useEffect(() => {
    // Initialize AudioContext on mount
    if (typeof window !== 'undefined') {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }

    return () => {
      audioContextRef.current?.close();
    };
  }, []);

  const playSound = useCallback((effect: SoundEffect, volume: number = 0.3) => {
    if (isMutedRef.current || !audioContextRef.current) return;

    const audioContext = audioContextRef.current;
    const sounds = soundFrequencies[effect];
    
    // Safety check - if sound effect not found, return early
    if (!sounds || !Array.isArray(sounds)) {
      console.warn(`Sound effect "${effect}" not found`);
      return;
    }
    
    let currentTime = audioContext.currentTime;

    sounds.forEach((sound) => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.type = sound.type || 'sine';
      oscillator.frequency.setValueAtTime(sound.frequency, currentTime);

      gainNode.gain.setValueAtTime(volume, currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, currentTime + sound.duration);

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.start(currentTime);
      oscillator.stop(currentTime + sound.duration);

      currentTime += sound.duration;
    });
  }, []);

  const toggleMute = useCallback(() => {
    isMutedRef.current = !isMutedRef.current;
    return isMutedRef.current;
  }, []);

  const setMuted = useCallback((muted: boolean) => {
    isMutedRef.current = muted;
  }, []);

  return {
    playSound,
    toggleMute,
    setMuted,
    isMuted: isMutedRef.current,
  };
}

// Hook for background music
export function useBackgroundMusic(url?: string, volume: number = 0.2) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const isMutedRef = useRef(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && url) {
      audioRef.current = new Audio(url);
      audioRef.current.loop = true;
      audioRef.current.volume = volume;
    }

    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, [url, volume]);

  const play = useCallback(() => {
    if (!isMutedRef.current && audioRef.current) {
      audioRef.current.play().catch((error) => {
        console.log('Audio play failed:', error);
      });
    }
  }, []);

  const pause = useCallback(() => {
    audioRef.current?.pause();
  }, []);

  const toggleMute = useCallback(() => {
    isMutedRef.current = !isMutedRef.current;
    if (audioRef.current) {
      audioRef.current.muted = isMutedRef.current;
    }
    return isMutedRef.current;
  }, []);

  return { play, pause, toggleMute };
}
