import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';

interface CelebrationOverlayProps {
  isActive: boolean;
  onComplete?: () => void;
}

export function CelebrationOverlay({ isActive, onComplete }: CelebrationOverlayProps) {
  const [hearts, setHearts] = useState<Array<{ id: number; x: number; delay: number }>>([]);

  useEffect(() => {
    if (isActive) {
      // Generate random hearts for the burst effect
      const newHearts = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        delay: Math.random() * 0.3,
      }));
      setHearts(newHearts);

      // Clean up after animation completes
      const timer = setTimeout(() => {
        onComplete?.();
      }, 1500);

      return () => clearTimeout(timer);
    }
  }, [isActive, onComplete]);

  if (!isActive) return null;

  return (
    <div className="fixed inset-0 z-50 pointer-events-none overflow-hidden">
      {/* Heart burst animation */}
      {hearts.map((heart) => (
        <Heart
          key={heart.id}
          className="absolute top-1/2 left-1/2 text-romantic-pink fill-romantic-pink celebration-heart"
          style={{
            '--heart-x': `${heart.x}vw`,
            '--heart-delay': `${heart.delay}s`,
          } as React.CSSProperties}
        />
      ))}
      
      {/* Center burst effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="celebration-burst" />
      </div>
    </div>
  );
}
