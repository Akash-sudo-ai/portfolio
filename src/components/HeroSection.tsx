import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight, Volume2, VolumeX } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { retroAudio } from '../utils/retroAudio';

interface HeroSectionProps {
  onExplore: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

const EMBERS = [
  { left: '8%', bottom: '18%', size: 3, delay: '0s', duration: '7s' },
  { left: '16%', bottom: '10%', size: 2, delay: '1.8s', duration: '8.4s' },
  { left: '24%', bottom: '22%', size: 3, delay: '3.2s', duration: '6.8s' },
  { left: '34%', bottom: '12%', size: 2, delay: '0.6s', duration: '9s' },
  { left: '46%', bottom: '16%', size: 3, delay: '2.5s', duration: '7.6s' },
  { left: '58%', bottom: '10%', size: 2, delay: '4.1s', duration: '8.2s' },
  { left: '67%', bottom: '20%', size: 3, delay: '1.2s', duration: '7.2s' },
  { left: '76%', bottom: '14%', size: 2, delay: '3.7s', duration: '9.4s' },
  { left: '84%', bottom: '24%', size: 3, delay: '0.4s', duration: '6.6s' },
  { left: '92%', bottom: '15%', size: 2, delay: '2.1s', duration: '8s' },
];

const MARQUEE_ITEMS = [
  'Red Room — Unity',
  'Penamora — In Development',
  'The Inevitable Hero — Browser',
  'Time Loop Framework',
  '2D Combat & Traversal',
  'LDtk Level Design',
];

export function HeroSection({
  onExplore,
  soundEnabled,
  onToggleSound,
}: HeroSectionProps) {
  const bgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const handleScroll = () => {
      if (!bgRef.current) return;
      const offset = Math.min(window.scrollY * 0.16, 120);
      bgRef.current.style.transform = `translate3d(0, ${offset}px, 0) scale(1.04)`;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#09070a]"
    >
      {/* Full-bleed pixel-art citadel backdrop */}
      <div className="absolute inset-0 bg-[#120d13]">
        <img
          ref={bgRef}
          src={PROFILE.heroImage}
          alt="Pixel-art dark fantasy citadel beneath a dim crimson moon"
          referrerPolicy="no-referrer"
          className="h-full w-full scale-[1.04] object-cover object-center will-change-transform"
        />
        {/* Measured contrast scrims */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#09070a]/95 via-[#09070a]/72 to-[#09070a]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#09070a] via-transparent to-[#09070a]/55"
        />
        <div className="crt-overlay pointer-events-none absolute inset-0" aria-hidden="true" />
      </div>

      {/* Subtle floating pixel embers */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {EMBERS.map((ember, index) => (
          <span
            key={index}
            style={{
              left: ember.left,
              bottom: ember.bottom,
              width: `${ember.size}px`,
              height: `${ember.size}px`,
              animation: `emberFloat ${ember.duration} linear ${ember.delay} infinite`,
            }}
            className="absolute bg-[#d94a42] opacity-70"
          />
        ))}
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 pt-28 pb-16 sm:px-8 lg:pt-32">
        <div className="max-w-3xl">
          {/* Quiet unboxed status kicker */}
          <p className="font-mono text-xs tracking-wider text-[#d9c7c4] sm:text-sm">
            Currently building: <span className="font-semibold text-[#cf2a3c]">{PROFILE.currentlyBuilding}</span>
          </p>

          <p className="font-pixel mt-5 text-sm tracking-[0.22em] text-[#cf2a3c] sm:text-base">
            {PROFILE.displayName}
          </p>

          <h1
            className="font-pixel mt-3 text-[clamp(2rem,4.6vw,3.6rem)] leading-[1.16] tracking-wide text-[#f2ebe8]"
            style={{ textWrap: 'balance' }}
          >
            {PROFILE.heroHeading}
          </h1>

          <p className="mt-5 text-base font-semibold tracking-wide text-[#ded5d2] sm:text-lg">
            {PROFILE.heroSubtitle}
          </p>

          <p className="mt-4 max-w-2xl text-[15px] leading-[1.7] text-[#b9adaf] sm:text-base">
            {PROFILE.heroIntro}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => {
                retroAudio.play('confirm');
                onExplore();
              }}
              onMouseEnter={() => retroAudio.play('hover')}
              className="pixel-btn-primary inline-flex min-h-[46px] items-center gap-2.5 px-6 py-3 font-pixel text-xs tracking-wider sm:text-[13px]"
            >
              <span>Start / Explore</span>
              <ArrowDown className="h-4 w-4" />
            </button>

            <a
              href={PROFILE.socials.itch}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => retroAudio.play('hover')}
              onClick={() => retroAudio.play('select')}
              className="pixel-btn-secondary inline-flex min-h-[46px] items-center gap-2 px-5 py-3 font-pixel text-xs tracking-wider"
            >
              <span>View My Games</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={onToggleSound}
              aria-pressed={soundEnabled}
              className="inline-flex min-h-[46px] items-center gap-2 border border-[#3a2c35] bg-[#0e0b10]/80 px-4 py-2.5 text-xs font-medium tracking-wide text-[#cbbec0] transition-colors hover:border-[#9e1b29] hover:text-[#ede6e3]"
            >
              {soundEnabled ? (
                <>
                  <Volume2 className="h-4 w-4 text-[#cf2a3c]" />
                  <span>Sound: On</span>
                </>
              ) : (
                <>
                  <VolumeX className="h-4 w-4 text-[#8c7e82]" />
                  <span>Sound: Off</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Subtle Retro Marquee Divider */}
      <div className="relative z-10 overflow-hidden border-t-2 border-b-2 border-[#2a202c] bg-[#0d0a0f]/95 py-3">
        <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap font-mono text-xs tracking-wider text-[#a69a9d]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-10">
              <span>{item}</span>
              <span aria-hidden="true" className="text-[#8a1d2a]">■</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
