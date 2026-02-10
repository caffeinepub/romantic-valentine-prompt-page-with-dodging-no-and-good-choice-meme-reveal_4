import { useState, useRef, useEffect } from 'react';
import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CelebrationOverlay } from '@/components/CelebrationOverlay';

export default function App() {
  const [answered, setAnswered] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize audio element
  useEffect(() => {
    audioRef.current = new Audio('/assets/sounds/romantic-yes.mp3');
    audioRef.current.preload = 'auto';
    
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  // Initialize No button position to center-right
  useEffect(() => {
    if (noButtonRef.current && containerRef.current) {
      const container = containerRef.current.getBoundingClientRect();
      const button = noButtonRef.current.getBoundingClientRect();
      setNoButtonPosition({
        x: container.width / 2 + 80,
        y: container.height / 2 - button.height / 2
      });
    }
  }, []);

  const moveNoButton = () => {
    if (!containerRef.current || !noButtonRef.current) return;

    const container = containerRef.current.getBoundingClientRect();
    const button = noButtonRef.current.getBoundingClientRect();

    // Calculate safe boundaries (with padding)
    const padding = 20;
    const maxX = container.width - button.width - padding;
    const maxY = container.height - button.height - padding;

    // Generate random position within safe boundaries
    const newX = Math.random() * maxX + padding;
    const newY = Math.random() * maxY + padding;

    setNoButtonPosition({ x: newX, y: newY });
  };

  const handleYesClick = () => {
    // Trigger celebration animation
    setCelebrating(true);
    
    // Attempt to play sound (gesture-initiated)
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch((error) => {
        // Silently handle audio playback failures (e.g., user muted, autoplay policy)
        console.log('Audio playback prevented:', error.message);
      });
    }
    
    // Transition to success view after a brief delay
    setTimeout(() => {
      setAnswered(true);
    }, 800);
  };

  if (answered) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
        {/* Decorative sunflowers for success view */}
        <img
          src="/assets/generated/sunflower-icon-v2.dim_128x128.png"
          alt=""
          className="absolute top-8 left-8 w-16 h-16 opacity-70 animate-pulse"
        />
        <img
          src="/assets/generated/sunflower-icon-v2.dim_128x128.png"
          alt=""
          className="absolute top-8 right-8 w-16 h-16 opacity-70 animate-pulse"
        />
        <img
          src="/assets/generated/sunflower-icon-v2.dim_128x128.png"
          alt=""
          className="absolute bottom-8 left-8 w-16 h-16 opacity-70 animate-pulse"
        />
        <img
          src="/assets/generated/sunflower-icon-v2.dim_128x128.png"
          alt=""
          className="absolute bottom-8 right-8 w-16 h-16 opacity-70 animate-pulse"
        />

        <div className="max-w-2xl w-full text-center space-y-8 animate-in fade-in zoom-in duration-700">
          <div className="space-y-4">
            <Heart className="w-20 h-20 mx-auto text-romantic-pink fill-romantic-pink animate-pulse" />
            <h1 className="text-5xl md:text-6xl font-bold text-romantic-dark">
              Good choice
            </h1>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-romantic-pink">
            <img
              src="/assets/generated/valentine-meme-good-choice-v2.dim_1200x800.png"
              alt="Good choice meme"
              className="w-full h-auto"
            />
          </div>

          <p className="text-2xl text-romantic-dark font-medium">
            I'm so happy! 💕
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Celebration overlay */}
      <CelebrationOverlay isActive={celebrating} />
      
      {/* Decorative sunflowers */}
      <img
        src="/assets/generated/sunflower-icon-v2.dim_128x128.png"
        alt=""
        className="absolute top-8 left-8 w-20 h-20 opacity-60 animate-bounce"
        style={{ animationDuration: '3s' }}
      />
      <img
        src="/assets/generated/sunflower-icon-v2.dim_128x128.png"
        alt=""
        className="absolute top-8 right-8 w-20 h-20 opacity-60 animate-bounce"
        style={{ animationDuration: '3.5s', animationDelay: '0.5s' }}
      />
      <img
        src="/assets/generated/sunflower-icon-v2.dim_128x128.png"
        alt=""
        className="absolute bottom-8 left-8 w-20 h-20 opacity-60 animate-bounce"
        style={{ animationDuration: '3.2s', animationDelay: '0.3s' }}
      />
      <img
        src="/assets/generated/sunflower-icon-v2.dim_128x128.png"
        alt=""
        className="absolute bottom-8 right-8 w-20 h-20 opacity-60 animate-bounce"
        style={{ animationDuration: '3.8s', animationDelay: '0.7s' }}
      />

      <div className="max-w-2xl w-full text-center space-y-12 z-10">
        <div className="space-y-6">
          <Heart className="w-24 h-24 mx-auto text-romantic-pink fill-romantic-pink animate-pulse" />
          
          <h1 className="text-5xl md:text-7xl font-bold text-romantic-dark leading-tight">
            will u be my valentine Jiya?
          </h1>
        </div>

        <div
          ref={containerRef}
          className="relative h-64 flex items-center justify-center"
        >
          {/* Yes button - static position */}
          <Button
            onClick={handleYesClick}
            size="lg"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -ml-32 text-2xl px-12 py-8 h-auto bg-romantic-pink hover:bg-romantic-pink-dark text-white font-bold rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95"
          >
            Yes
          </Button>

          {/* No button - moves on hover/touch */}
          <Button
            ref={noButtonRef}
            onMouseEnter={moveNoButton}
            onTouchStart={(e) => {
              e.preventDefault();
              moveNoButton();
            }}
            onPointerDown={(e) => {
              if (e.pointerType === 'touch') {
                e.preventDefault();
                moveNoButton();
              }
            }}
            size="lg"
            variant="outline"
            className="absolute text-2xl px-12 py-8 h-auto border-2 border-romantic-pink text-romantic-pink hover:bg-romantic-pink/10 font-bold rounded-full shadow-lg transition-all duration-200"
            style={{
              left: `${noButtonPosition.x}px`,
              top: `${noButtonPosition.y}px`,
              transform: 'none',
              touchAction: 'none'
            }}
          >
            No
          </Button>
        </div>

        <p className="text-lg text-romantic-dark/70 italic">
          Choose wisely... 💝
        </p>
      </div>

      {/* Footer */}
      <footer className="absolute bottom-4 left-0 right-0 text-center text-sm text-romantic-dark/60">
        <p>
          © {new Date().getFullYear()} · Built with{' '}
          <Heart className="inline w-4 h-4 text-romantic-pink fill-romantic-pink" /> using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              typeof window !== 'undefined' ? window.location.hostname : 'valentine-app'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-romantic-pink hover:underline font-medium"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
