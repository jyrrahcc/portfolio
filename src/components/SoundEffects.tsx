import { useEffect, useState, useRef, useCallback, memo } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { motion } from 'framer-motion';
import { useThrottle } from '@/hooks/useThrottle';

const SoundEffects = memo(() => {
  const [isMuted, setIsMuted] = useState(() => {
    if (typeof window === 'undefined') return true;
    return localStorage.getItem('soundMuted') === 'true';
  });

  // Reuse AudioContext for better performance
  const audioContextRef = useRef<AudioContext | null>(null);

  const getAudioContext = useCallback(() => {
    if (!audioContextRef.current) {
      const AudioContextClass = window.AudioContext || (window as typeof window & { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      audioContextRef.current = new AudioContextClass();
    }
    return audioContextRef.current;
  }, []);

  // Audio context for generating simple sounds - optimized
  const playSound = useCallback((frequency: number, duration: number, type: OscillatorType = 'sine') => {
    if (isMuted) return;

    try {
      const audioContext = getAudioContext();
      // Resume context if suspended (browser autoplay policy)
      if (audioContext.state === 'suspended') {
        audioContext.resume();
      }
      
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.frequency.value = frequency;
      oscillator.type = type;

      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + duration);
    } catch (error) {
      console.error('Audio playback failed:', error);
    }
  }, [isMuted, getAudioContext]);

  // Throttled click handler to avoid excessive sound playing
  const handleClick = useCallback((e: MouseEvent) => {
    if (isMuted) return;
    
    const target = e.target as HTMLElement;
    
    // Button clicks
    if (target.closest('button:not([aria-label*="sound"])')) {
      playSound(800, 0.1, 'sine');
    }
    // Link clicks
    else if (target.closest('a[href^="#"]')) {
      playSound(600, 0.08, 'triangle');
    }
  }, [isMuted, playSound]);

  // Throttled hover handler - CRITICAL: hover fires constantly, needs heavy throttling
  const handleHover = useCallback((e: MouseEvent) => {
    if (isMuted) return;
    
    const target = e.target as HTMLElement;
    
    // Only play on interactive elements, with throttling
    if (target.closest('button:not([aria-label*="sound"]), a[href^="#"], [role="button"]')) {
      playSound(400, 0.05, 'sine');
    }
  }, [isMuted, playSound]);

  // Heavy throttling for hover (500ms) to avoid performance issues
  const throttledHover = useThrottle(handleHover, 500);
  const throttledClick = useThrottle(handleClick, 200);

  useEffect(() => {
    if (isMuted) return;

    // Only add click handler when not muted - hover is too noisy even with throttling
    document.addEventListener('click', throttledClick, { passive: true });

    return () => {
      document.removeEventListener('click', throttledClick);
    };
  }, [isMuted, throttledClick]);

  // Cleanup AudioContext on unmount
  useEffect(() => {
    return () => {
      if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
        audioContextRef.current.close().catch(() => {});
      }
    };
  }, []);

  const toggleSound = useCallback(() => {
    const newMutedState = !isMuted;
    setIsMuted(newMutedState);
    if (typeof window !== 'undefined') {
      localStorage.setItem('soundMuted', newMutedState.toString());
    }
    
    // Play a confirmation sound
    if (!newMutedState) {
      playSound(600, 0.15, 'sine');
    }
  }, [isMuted, playSound]);

  return (
    <motion.button
      onClick={toggleSound}
      className="fixed bottom-24 right-8 p-4 rounded-full glass-premium shadow-colored hover:shadow-glow transition-all duration-300 z-[55] group"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      title={isMuted ? 'Enable sound effects' : 'Disable sound effects'}
      aria-label={isMuted ? 'Enable sound effects' : 'Disable sound effects'}
    >
      {isMuted ? (
        <VolumeX className="w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors" />
      ) : (
        <Volume2 className="w-5 h-5 text-accent" />
      )}
    </motion.button>
  );
});

SoundEffects.displayName = 'SoundEffects';

export default SoundEffects;
