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
      pct = Math.min(100, pct + 14);
      setProgress(pct);
      if (pct >= 100) {
        window.clearInterval(interval);
        setFading(true);
        window.setTimeout(onComplete, 260);
      }
    }, 85);

    return () => window.clearInterval(interval);
  }, [onComplete]);

  const handleSkip = () => {
    setFading(true);
    window.setTimeout(onComplete, 160);
  };

  return (
    <div
      role="dialog"
      aria-label="Portfolio loading screen"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#070508] px-6 transition-opacity duration-250 ${
        fading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="crt-overlay pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative z-10 w-full max-w-sm text-center">
        <p className="font-pixel text-[11px] tracking-[0.2em] text-[#a69a9d]">
          Loading Portfolio
        </p>
        <h2 className="font-pixel mt-3 text-2xl tracking-wider text-[#ede6e3] sm:text-3xl">
          {PROFILE.displayName}
        </h2>

        <div className="pixel-frame mt-8 bg-[#120e14] p-1.5">
          <div className="flex h-4 gap-1">
            {Array.from({ length: 12 }).map((_, idx) => {
              const filled = progress >= ((idx + 1) / 12) * 100;
              return (
                <div
                  key={idx}
                  className={`flex-1 transition-colors duration-100 ${
                    filled ? 'bg-[#b52131]' : 'bg-[#211923]'
                  }`}
                />
              );
            })}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between text-xs text-[#a69a9d]">
          <span className="font-mono tabular-nums">{progress}%</span>
          <button
            type="button"
            onClick={handleSkip}
            className="font-pixel text-[10px] uppercase tracking-widest text-[#ede6e3] transition-colors hover:text-[#cf2a3c]"
          >
            Skip
          </button>
        </div>
      </div>
    </div>
  );
}
