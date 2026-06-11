import { useCallback, useEffect, useRef, useState } from "react";
import { useThrottle } from "@/hooks/useThrottle";

export const useSoundEffects = () => {
  const [isMuted, setIsMuted] = useState(() => {
    if (typeof window === "undefined") return true;
    return localStorage.getItem("soundMuted") === "true";
  });

  const audioContextRef = useRef<AudioContext | null>(null);

  const getAudioContext = useCallback(() => {
    if (!audioContextRef.current) {
      const AudioContextClass =
        window.AudioContext ||
        (window as Window & { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      audioContextRef.current = new AudioContextClass();
    }
    return audioContextRef.current;
  }, []);

  const playSound = useCallback(
    (frequency: number, duration: number, type: OscillatorType = "sine") => {
      if (isMuted) return;

      try {
        const audioContext = getAudioContext();
        if (audioContext.state === "suspended") {
          void audioContext.resume();
        }

        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.value = frequency;
        oscillator.type = type;

        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(
          0.01,
          audioContext.currentTime + duration,
        );

        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + duration);
      } catch (error) {
        console.error("Audio playback failed:", error);
      }
    },
    [isMuted, getAudioContext],
  );

  const handleClick = useCallback(
    (e: MouseEvent) => {
      if (isMuted) return;
      const target = e.target as HTMLElement;
      if (target.closest('button:not([aria-label*="sound"])')) {
        playSound(800, 0.1, "sine");
      } else if (target.closest('a[href^="#"]')) {
        playSound(600, 0.08, "triangle");
      }
    },
    [isMuted, playSound],
  );

  const throttledClick = useThrottle(handleClick, 200);

  useEffect(() => {
    if (isMuted) return;
    document.addEventListener("click", throttledClick, { passive: true });
    return () => document.removeEventListener("click", throttledClick);
  }, [isMuted, throttledClick]);

  useEffect(() => {
    return () => {
      if (
        audioContextRef.current &&
        audioContextRef.current.state !== "closed"
      ) {
        void audioContextRef.current.close().catch(() => {});
      }
    };
  }, []);

  const toggleSound = useCallback(() => {
    const newMutedState = !isMuted;
    setIsMuted(newMutedState);
    if (typeof window !== "undefined") {
      localStorage.setItem("soundMuted", newMutedState.toString());
    }
    if (!newMutedState) {
      playSound(600, 0.15, "sine");
    }
  }, [isMuted, playSound]);

  return { isMuted, toggleSound };
};
