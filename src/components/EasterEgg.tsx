import { useEffect, useState, useCallback, memo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Confetti from 'react-confetti';
import { useLocation } from 'react-router-dom';
import { Sparkles, Code, Zap, Palette, Monitor, Eye, Rocket, Star, Flame, Code2 } from 'lucide-react';
import { useThrottle } from '@/hooks/useThrottle';
import {
  EASTER_EGGS_ENABLED,
  PRIMARY_EASTER_EGGS_ENABLED,
} from '@/lib/feature-flags';

const PRIMARY_SECRET_COMMANDS = new Set([
  'developer mode',
  'party time',
  'speed run',
]);

const KONAMI_CODE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
] as const;

const SECRET_COMMANDS = {
  'developer mode': {
    message: '🚀 Developer Mode Activated!',
    description: 'Console logs enabled. Check your browser console for debug info.',
    icon: Code,
  },
  'party time': {
    message: '🎉 Party Mode Activated!',
    description: 'Let\'s celebrate!',
    icon: Sparkles,
  },
  'speed run': {
    message: '⚡ Speed Mode Activated!',
    description: 'All animations 2x faster!',
    icon: Zap,
  },
  'matrix': {
    message: '💚 Matrix Mode Activated!',
    description: 'Welcome to the matrix...',
    icon: Code2,
  },
  'rainbow': {
    message: '🌈 Rainbow Mode Activated!',
    description: 'Colors everywhere!',
    icon: Palette,
  },
  'glitch': {
    message: '📺 Glitch Mode Activated!',
    description: 'Reality is breaking...',
    icon: Eye,
  },
  'neon': {
    message: '💡 Neon Mode Activated!',
    description: 'Everything is glowing!',
    icon: Rocket,
  },
  'space': {
    message: '🚀 Space Mode Activated!',
    description: 'To infinity and beyond!',
    icon: Star,
  },
  'fireworks': {
    message: '🎆 Fireworks Mode Activated!',
    description: 'Celebrate with style!',
    icon: Flame,
  },
  'hack': {
    message: '💻 Hack Mode Activated!',
    description: 'Terminal access granted...',
    icon: Monitor,
  },
} as const;

const HACKER_TERMINAL_COMMANDS = [
  '> Initializing hack sequence...',
  '> Accessing mainframe...',
  '> Bypassing security protocols...',
  '> Injecting payload...',
  '> SYSTEM COMPROMISED',
  '> Loading exploit modules...',
  '> Establishing backdoor...',
  '> Root access granted',
] as const;

// Matrix Code Rain Animation Component
const MatrixRain = memo(() => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();

    const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
    const charArray = chars.split('');
    const fontSize = 14;
    let columns = Math.floor(canvas.width / fontSize);
    const drops: number[] = [];

    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * -100;
    }

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#00ff41';
      ctx.font = `${fontSize}px monospace`;

      columns = Math.floor(canvas.width / fontSize);
      for (let i = 0; i < columns; i++) {
        const text = charArray[Math.floor(Math.random() * charArray.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 50);
    window.addEventListener('resize', resizeCanvas);
    
    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[9999] pointer-events-none opacity-80"
      style={{ mixBlendMode: 'screen' }}
    />
  );
});
MatrixRain.displayName = 'MatrixRain';

// Rainbow Wave Animation Component
const RainbowWave = memo(() => {
  return (
    <div className="fixed inset-0 z-[9999] pointer-events-none overflow-hidden">
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute inset-0"
          style={{
            background: `linear-gradient(${i * 72}deg, #ff0000, #ff7f00, #ffff00, #00ff00, #0000ff, #4b0082, #9400d3)`,
            opacity: 0.3,
          }}
          animate={{
            x: ['-100%', '100%'],
            rotate: [0, 360],
          }}
          transition={{
            duration: 3 + i,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  );
});
RainbowWave.displayName = 'RainbowWave';

// Glitch Effect Component
const GlitchEffect = memo(() => {
  return (
    <div className="fixed inset-0 z-[9999] pointer-events-none">
      <style>{`
        @keyframes glitch {
          0%, 100% { transform: translate(0); }
          20% { transform: translate(-2px, 2px); }
          40% { transform: translate(-2px, -2px); }
          60% { transform: translate(2px, 2px); }
          80% { transform: translate(2px, -2px); }
        }
        .glitch-screen {
          position: absolute;
          inset: 0;
          background: rgba(255, 0, 255, 0.1);
          animation: glitch 0.3s infinite;
          mix-blend-mode: difference;
        }
      `}</style>
      {Array.from({ length: 3 }).map((_, i) => (
        <motion.div
          key={i}
          className="glitch-screen"
          style={{
            clipPath: `polygon(${Math.random() * 100}% 0%, ${Math.random() * 100}% 100%, 0% 100%, 0% 0%)`,
          }}
          animate={{
            opacity: [0.3, 0.7, 0.3],
            x: [-10, 10, -10],
          }}
          transition={{
            duration: 0.5 + i * 0.2,
            repeat: Infinity,
            delay: i * 0.1,
          }}
        />
      ))}
    </div>
  );
});
GlitchEffect.displayName = 'GlitchEffect';

// Neon Glow Effect Component
const NeonGlow = memo(() => {
  return (
    <div className="fixed inset-0 z-[9999] pointer-events-none">
      <style>{`
        @keyframes neon-pulse {
          0%, 100% { opacity: 0.5; filter: blur(20px); }
          50% { opacity: 1; filter: blur(30px); }
        }
        .neon-glow {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 50% 50%, rgba(0, 255, 255, 0.3), rgba(255, 0, 255, 0.3), rgba(255, 255, 0, 0.3));
          animation: neon-pulse 2s ease-in-out infinite;
          mix-blend-mode: screen;
        }
      `}</style>
      {Array.from({ length: 3 }).map((_, i) => (
        <motion.div
          key={i}
          className="neon-glow"
          style={{
            transform: `translate(${i * 33}%, ${i * 33}%)`,
          }}
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 3 + i,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
});
NeonGlow.displayName = 'NeonGlow';

// Space Stars Animation Component
const SpaceStars = memo(() => {
  const [stars] = useState(() => 
    Array.from({ length: 200 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2,
      duration: 2 + Math.random() * 3,
    }))
  );

  return (
    <div className="fixed inset-0 z-[9999] pointer-events-none bg-black">
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
            rotate: [0, 360],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.div
          key={`shooting-${i}`}
          className="absolute w-1 h-20 bg-gradient-to-b from-white to-transparent opacity-80"
          style={{
            left: `${20 + i * 20}%`,
            top: '-20px',
          }}
          animate={{
            y: [0, typeof window !== 'undefined' ? window.innerHeight + 100 : 1000],
            x: [0, 50],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: i * 0.5,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  );
});
SpaceStars.displayName = 'SpaceStars';

// Enhanced Fireworks Component
const EnhancedFireworks = memo(() => {
  const [particles] = useState(() =>
    Array.from({ length: 100 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      color: ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'][Math.floor(Math.random() * 6)],
      size: Math.random() * 4 + 2,
    }))
  );

  return (
    <>
      <Confetti
        width={typeof window !== 'undefined' ? window.innerWidth : 1920}
        height={typeof window !== 'undefined' ? window.innerHeight : 1080}
        recycle={true}
        numberOfPieces={1000}
        gravity={0.1}
      />
      <div className="fixed inset-0 z-[9999] pointer-events-none">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute rounded-full"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              backgroundColor: particle.color,
            }}
            animate={{
              scale: [0, 1, 0],
              opacity: [0, 1, 0],
              x: [0, (Math.random() - 0.5) * 200],
              y: [0, (Math.random() - 0.5) * 200],
            }}
            transition={{
              duration: 1 + Math.random(),
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: 'easeOut',
            }}
          />
        ))}
      </div>
    </>
  );
});
EnhancedFireworks.displayName = 'EnhancedFireworks';

// Hacker Terminal Effect Component
const HackerTerminal = memo(() => {
  const [lines, setLines] = useState<string[]>([]);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let currentLine = 0;
    const interval = setInterval(() => {
      if (currentLine < HACKER_TERMINAL_COMMANDS.length) {
        setLines((prev) => [...prev, HACKER_TERMINAL_COMMANDS[currentLine]]);
        currentLine++;
      } else {
        setLines([]);
        currentLine = 0;
      }
    }, 800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      ref={terminalRef}
      className="fixed inset-0 z-[9999] pointer-events-none bg-black text-green-400 font-mono p-8 overflow-hidden"
      style={{ fontFamily: 'monospace' }}
    >
      <div className="h-full flex flex-col">
        {lines.map((line, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-sm mb-1"
          >
            {line}
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.5, repeat: Infinity }}
            >
              _
            </motion.span>
          </motion.div>
        ))}
      </div>
    </div>
  );
});
HackerTerminal.displayName = 'HackerTerminal';

const EasterEgg = memo(() => {
  if (!EASTER_EGGS_ENABLED) return null;
  const location = useLocation();
  const [konamiProgress, setKonamiProgress] = useState(0);
  const [showKonamiReward, setShowKonamiReward] = useState(false);
  const [secretCommand, setSecretCommand] = useState('');
  const [activeSecret, setActiveSecret] = useState<keyof typeof SECRET_COMMANDS | null>(null);
  const [activeEffect, setActiveEffect] = useState<string | null>(null);
  const [showPartyTime, setShowPartyTime] = useState(false);
  const effectTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const secretTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const partyTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [windowSize, setWindowSize] = useState(() => ({
    width: typeof window !== 'undefined' ? window.innerWidth : 1920,
    height: typeof window !== 'undefined' ? window.innerHeight : 1080
  }));

  // Legacy URL hint param — only when primary easter eggs are explicitly enabled
  useEffect(() => {
    if (!PRIMARY_EASTER_EGGS_ENABLED) return;
    if (location.pathname === '/' && typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      if (!urlParams.has('easter')) {
        urlParams.set('easter', '1');
        const newUrl = `${window.location.pathname}?${urlParams.toString()}${window.location.hash}`;
        window.history.replaceState({}, '', newUrl);
      }
    }
  }, [location.pathname]);

  const handleResize = useCallback(() => {
    setWindowSize({ width: window.innerWidth, height: window.innerHeight });
  }, []);

  // Throttle resize handler to avoid excessive updates
  const throttledResize = useThrottle(handleResize, 200);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Ensure we have correct size on mount (not just initial state)
    setWindowSize({ width: window.innerWidth, height: window.innerHeight });

    window.addEventListener('resize', throttledResize, { passive: true });
    return () => window.removeEventListener('resize', throttledResize);
  }, [throttledResize]);

  // Konami Code Detection (primary easter egg — off by default)
  useEffect(() => {
    if (!PRIMARY_EASTER_EGGS_ENABLED) return;

    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === KONAMI_CODE[konamiProgress]) {
        const newProgress = konamiProgress + 1;
        setKonamiProgress(newProgress);

        if (newProgress === KONAMI_CODE.length) {
          setShowKonamiReward(true);
          setKonamiProgress(0);
          setTimeout(() => setShowKonamiReward(false), 5000);
          console.log('🎮 Konami Code Activated! You found the secret!');
        }
      } else {
        setKonamiProgress(0);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [konamiProgress]);

  // Secret Command Detection
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && secretCommand.toLowerCase() in SECRET_COMMANDS) {
        const command = secretCommand.toLowerCase() as keyof typeof SECRET_COMMANDS;

        if (
          PRIMARY_SECRET_COMMANDS.has(command) &&
          !PRIMARY_EASTER_EGGS_ENABLED
        ) {
          setSecretCommand('');
          return;
        }

        // Clear any existing timeouts to allow new commands
        if (effectTimeoutRef.current) {
          clearTimeout(effectTimeoutRef.current);
          effectTimeoutRef.current = null;
        }
        if (secretTimeoutRef.current) {
          clearTimeout(secretTimeoutRef.current);
          secretTimeoutRef.current = null;
        }
        if (partyTimeoutRef.current) {
          clearTimeout(partyTimeoutRef.current);
          partyTimeoutRef.current = null;
        }
        
        // Reset states immediately to allow new commands
        setActiveSecret(command);
        setSecretCommand('');
        
        // Apply command effects
        if (command === 'developer mode') {
          console.log('%c🚀 Developer Mode Activated!', 'font-size: 20px; color: #00B4D8; font-weight: bold;');
          console.log('Portfolio by John Yrrah Cabiles');
          console.log('Built with: React, TypeScript, Tailwind CSS, Framer Motion');
          secretTimeoutRef.current = setTimeout(() => setActiveSecret(null), 4000);
        } else if (command === 'party time') {
          // Party mode: big confetti + fireworks overlay
          setShowPartyTime(true);
          setActiveEffect('fireworks');
          effectTimeoutRef.current = setTimeout(() => setActiveEffect(null), 6000);
          secretTimeoutRef.current = setTimeout(() => setActiveSecret(null), 4000);
          partyTimeoutRef.current = setTimeout(() => {
            setShowPartyTime(false);
          }, 5000);
        } else if (command === 'speed run') {
          document.documentElement.style.setProperty('--animation-speed', '0.5');
          secretTimeoutRef.current = setTimeout(() => setActiveSecret(null), 4000);
        } else if (command === 'matrix') {
          setActiveEffect('matrix');
          effectTimeoutRef.current = setTimeout(() => setActiveEffect(null), 6000);
          secretTimeoutRef.current = setTimeout(() => setActiveSecret(null), 4000);
        } else if (command === 'rainbow') {
          setActiveEffect('rainbow');
          effectTimeoutRef.current = setTimeout(() => setActiveEffect(null), 6000);
          secretTimeoutRef.current = setTimeout(() => setActiveSecret(null), 4000);
        } else if (command === 'glitch') {
          setActiveEffect('glitch');
          effectTimeoutRef.current = setTimeout(() => setActiveEffect(null), 6000);
          secretTimeoutRef.current = setTimeout(() => setActiveSecret(null), 4000);
        } else if (command === 'neon') {
          setActiveEffect('neon');
          effectTimeoutRef.current = setTimeout(() => setActiveEffect(null), 6000);
          secretTimeoutRef.current = setTimeout(() => setActiveSecret(null), 4000);
        } else if (command === 'space') {
          setActiveEffect('space');
          effectTimeoutRef.current = setTimeout(() => setActiveEffect(null), 6000);
          secretTimeoutRef.current = setTimeout(() => setActiveSecret(null), 4000);
        } else if (command === 'fireworks') {
          setActiveEffect('fireworks');
          effectTimeoutRef.current = setTimeout(() => setActiveEffect(null), 6000);
          secretTimeoutRef.current = setTimeout(() => setActiveSecret(null), 4000);
        } else if (command === 'hack') {
          setActiveEffect('hack');
          effectTimeoutRef.current = setTimeout(() => setActiveEffect(null), 6000);
          secretTimeoutRef.current = setTimeout(() => setActiveSecret(null), 4000);
        }
      } else if (e.key === 'Escape') {
        setSecretCommand('');
        setActiveSecret(null);
        setActiveEffect(null);
        setShowPartyTime(false);
        if (effectTimeoutRef.current) {
          clearTimeout(effectTimeoutRef.current);
          effectTimeoutRef.current = null;
        }
        if (secretTimeoutRef.current) {
          clearTimeout(secretTimeoutRef.current);
          secretTimeoutRef.current = null;
        }
        if (partyTimeoutRef.current) {
          clearTimeout(partyTimeoutRef.current);
          partyTimeoutRef.current = null;
        }
      } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
        setSecretCommand((prev) => (prev + e.key).slice(-20));
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => {
      window.removeEventListener('keydown', handleKeyPress);
      if (effectTimeoutRef.current) clearTimeout(effectTimeoutRef.current);
      if (secretTimeoutRef.current) clearTimeout(secretTimeoutRef.current);
      if (partyTimeoutRef.current) clearTimeout(partyTimeoutRef.current);
    };
  }, [secretCommand]);

  return (
    <>
      {/** Shared safe dimensions for all Confetti instances */}
      {(() => {
        const fallbackWidth = typeof window !== 'undefined' ? window.innerWidth : 1920;
        const fallbackHeight = typeof window !== 'undefined' ? window.innerHeight : 1080;
        const width = windowSize.width || fallbackWidth;
        const height = windowSize.height || fallbackHeight;

        // Konami Code Reward
        return (
          <>
            <AnimatePresence>
              {showKonamiReward && (
                <>
                  <Confetti
                    width={width}
                    height={height}
                    recycle={false}
                    numberOfPieces={500}
                    gravity={0.3}
                  />
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5, y: 50 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.5, y: -50 }}
                    className="fixed inset-0 flex items-center justify-center z-[10000] pointer-events-none"
                  >
                    <div className="glass-premium rounded-3xl p-8 max-w-md text-center shadow-glow">
                      <div className="text-6xl mb-4 animate-bounce">🎮</div>
                      <h2 className="text-3xl font-bold text-gradient mb-2">Konami Code!</h2>
                      <p className="text-muted-foreground">
                        You discovered the secret! Gaming culture runs deep here.
                      </p>
                      <div className="mt-4 text-sm text-accent font-mono">
                        ↑ ↑ ↓ ↓ ← → ← → B A
                      </div>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>

            {/* Party Time Animation */}
            <AnimatePresence>
              {showPartyTime && (
                <Confetti
                  width={width}
                  height={height}
                  recycle={true}
                  numberOfPieces={1000}
                  gravity={0.2}
                  colors={['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff', '#ff7f00', '#9400d3']}
                />
              )}
            </AnimatePresence>
          </>
        );
      })()}

      {/* Secret Command Notification */}
      <AnimatePresence mode="wait">
        {activeSecret && (
          <motion.div
            key={activeSecret}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            transition={{ duration: 0.3 }}
            className="fixed top-24 right-8 z-[45] glass-premium rounded-2xl p-6 max-w-sm shadow-colored md:top-20"
          >
            <div className="flex items-start gap-4">
              {(() => {
                const Icon = SECRET_COMMANDS[activeSecret].icon;
                return <Icon className="w-6 h-6 text-accent flex-shrink-0" />;
              })()}
              <div>
                <h3 className="text-lg font-bold text-foreground mb-1">
                  {SECRET_COMMANDS[activeSecret].message}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {SECRET_COMMANDS[activeSecret].description}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Animation Effects */}
      <AnimatePresence>
        {activeEffect === 'matrix' && <MatrixRain />}
        {activeEffect === 'rainbow' && <RainbowWave />}
        {activeEffect === 'glitch' && <GlitchEffect />}
        {activeEffect === 'neon' && <NeonGlow />}
        {activeEffect === 'space' && <SpaceStars />}
        {activeEffect === 'fireworks' && <EnhancedFireworks />}
        {activeEffect === 'hack' && <HackerTerminal />}
      </AnimatePresence>

      {/* Secret command hint — hidden when primary easter eggs are disabled */}
      {PRIMARY_EASTER_EGGS_ENABLED &&
        (location.pathname === '/' ||
          (typeof window !== 'undefined' &&
            new URLSearchParams(window.location.search).get('easter') ===
              '1')) && (
          <div className="fixed bottom-4 left-4 text-xs text-muted-foreground opacity-70 font-mono glass-premium rounded px-3 py-2 shadow-sm space-y-1">
            <div>
              Try typing: &quot;developer mode&quot;, &quot;party time&quot;,
              &quot;matrix&quot;, &quot;rainbow&quot;, &quot;glitch&quot;,
              &quot;neon&quot;, &quot;space&quot;, &quot;fireworks&quot;,
              &quot;hack&quot; + Enter
            </div>
            <div className="text-[11px] opacity-80">
              Press Esc anytime to stop/clear the animations.
            </div>
          </div>
        )}
    </>
  );
});

EasterEgg.displayName = 'EasterEgg';

export default EasterEgg;
