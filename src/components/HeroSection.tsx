import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight, Volume2, VolumeX } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { retroAudio } from '../utils/retroAudio';

interface HeroSectionProps {
  onExplore: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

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

    let scrollOffset = 0;
    let mouseX = 0;
    let mouseY = 0;

    const applyTransform = () => {
      if (!bgRef.current) return;
      bgRef.current.style.transform = `translate3d(${mouseX}px, ${scrollOffset + mouseY}px, 0) scale(1.06)`;
    };

    const handleScroll = () => {
      scrollOffset = Math.min(window.scrollY * 0.14, 100);
      applyTransform();
    };

    const handleMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * -12;
      const ny = (e.clientY / window.innerHeight - 0.5) * -8;
      mouseX = nx;
      mouseY = ny;
      applyTransform();
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#09080c]"
    >
      {/* Full-bleed pixel-art citadel backdrop */}
      <div className="absolute inset-0 bg-[#100d14]">
        <img
          ref={bgRef}
          src={PROFILE.heroImage}
          alt="Pixel-art dark fantasy citadel beneath a dim crimson moon"
          referrerPolicy="no-referrer"
          className="h-full w-full scale-[1.06] object-cover object-center will-change-transform"
        />
        {/* Calm editorial contrast scrims letting the citadel breathe */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#09080c]/95 via-[#09080c]/74 to-[#09080c]/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#09080c] via-transparent to-[#09080c]/55"
        />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 pt-28 pb-16 sm:px-8 lg:pt-32">
        <div className="max-w-3xl">
          {/* Quiet unboxed status kicker */}
          <p className="font-mono text-xs tracking-wide text-[#cfc4cc] sm:text-sm">
            Currently building{' '}
            <span aria-hidden="true" className="mx-1.5 text-[#665b69]">
              ·
            </span>
            <span className="font-medium text-[#d6ad6e]">
              {PROFILE.currentlyBuilding}
            </span>
          </p>

          <p className="mt-6 text-sm font-semibold tracking-wide text-[#e03c4e] sm:text-[15px]">
            {PROFILE.displayName}
          </p>

          <h1
            className="font-display mt-2.5 text-[clamp(2.5rem,5.2vw,4.25rem)] leading-[1.06] font-bold tracking-tight text-[#f3eeea]"
            style={{ textWrap: 'balance' }}
          >
            {PROFILE.heroHeading}
          </h1>

          <p className="mt-5 text-base font-medium text-[#ded5d8] sm:text-lg">
            {PROFILE.heroSubtitle}
          </p>

          <p className="mt-4 max-w-xl text-[15px] leading-[1.7] text-[#b4a9b1] sm:text-base">
            {PROFILE.heroIntro}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => {
                retroAudio.play('confirm');
                onExplore();
              }}
              onMouseEnter={() => retroAudio.play('hover')}
              className="pixel-btn-primary inline-flex min-h-[44px] items-center gap-2 px-6 py-2.5 text-sm font-semibold"
            >
              <span>Explore Work</span>
              <ArrowDown className="h-4 w-4" />
            </button>

            <a
              href={PROFILE.socials.itch}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => retroAudio.play('hover')}
              onClick={() => retroAudio.play('select')}
              className="pixel-btn-secondary inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5 text-sm font-medium"
            >
              <span>View My Games</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={onToggleSound}
              aria-pressed={soundEnabled}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md px-3.5 py-2 text-xs font-medium text-[#b4a9b1] transition-colors hover:text-[#f3eeea]"
            >
              {soundEnabled ? (
                <>
                  <Volume2 className="h-4 w-4 text-[#d6ad6e]" />
                  <span>Sound: On</span>
                </>
              ) : (
                <>
                  <VolumeX className="h-4 w-4 text-[#8c828c]" />
                  <span>Sound: Off</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Subtle Hairline Marquee Ribbon */}
      <div className="relative z-10 overflow-hidden border-t border-[#231e2a] bg-[#0b0910]/85 py-3">
        <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap font-mono text-xs text-[#a99ea6]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-10">
              <span>{item}</span>
              <span aria-hidden="true" className="text-[#5d5163]">
                ·
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
