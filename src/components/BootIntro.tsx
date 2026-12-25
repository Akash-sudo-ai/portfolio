import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

interface BootIntroProps {
  onComplete: () => void;
}

export function BootIntro({ onComplete }: BootIntroProps) {
  const [progress, setProgress] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      onComplete();
      return;
    }

    let pct = 0;
    const interval = window.setInterval(() => {
      pct = Math.min(100, pct + 18);
      setProgress(pct);
      if (pct >= 100) {
        window.clearInterval(interval);
        setFading(true);
        window.setTimeout(onComplete, 240);
      }
    }, 75);

    return () => window.clearInterval(interval);
  }, [onComplete]);

  const handleSkip = () => {
    setFading(true);
    window.setTimeout(onComplete, 140);
  };

  return (
    <div
      role="dialog"
      aria-label="Portfolio loading screen"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#09080c] px-6 transition-opacity duration-200 ${
        fading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="relative z-10 w-full max-w-xs text-center">
        <p className="font-mono text-xs text-[#a99ea6]">Loading Portfolio</p>
        <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#f3eeea]">
          {PROFILE.displayName}
        </h2>

        <div className="mt-7 h-[2px] w-full overflow-hidden bg-[#231e2a]">
          <div
            style={{
              transformOrigin: 'left center',
              transform: `scaleX(${progress / 100})`,
            }}
            className="h-full w-full bg-gradient-to-r from-[#c82a3b] to-[#d6ad6e] transition-transform duration-100"
          />
        </div>

        <div className="mt-3.5 flex items-center justify-between text-xs text-[#9c919b]">
          <span className="font-mono tabular-nums">{progress}%</span>
          <button
            type="button"
            onClick={handleSkip}
            className="text-xs font-medium text-[#d8cfd3] transition-colors hover:text-[#d6ad6e]"
          >
            Skip
          </button>
        </div>
      </div>
    </div>
  );
}
