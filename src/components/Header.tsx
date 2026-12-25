import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';
import { retroAudio } from '../utils/retroAudio';

interface HeaderProps {
  activeSection: string;
  onNavigate: (id: string) => void;
}

export function Header({ activeSection, onNavigate }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      const y = window.scrollY;
      setScrolled(y > 36);
      if (progressBarRef.current) {
        const max = Math.max(
          1,
          document.documentElement.scrollHeight - window.innerHeight
        );
        const pct = Math.min(1, Math.max(0, y / max));
        progressBarRef.current.style.transform = `scaleX(${pct})`;
      }
    };

    const onScroll = () => {
      if (rafId === null) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleNavClick = (id: string) => {
    retroAudio.play('select');
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'border-b border-[#231e2a] bg-[#09080c]/92 backdrop-blur-md'
          : 'border-b border-transparent bg-gradient-to-b from-[#09080c]/85 via-[#09080c]/45 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('top');
          }}
          className="font-display shrink-0 whitespace-nowrap text-lg font-bold tracking-tight text-[#f3eeea] transition-colors hover:text-[#d6ad6e]"
        >
          {PROFILE.displayName}
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onMouseEnter={() => retroAudio.play('hover')}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#f3eeea]'
                    : 'text-[#a99ea6] hover:text-[#f3eeea]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute right-0 bottom-0 left-0 h-[1.5px] bg-[#d6ad6e] transition-transform duration-150 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile drawer toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
            className="pixel-btn-primary hidden shrink-0 whitespace-nowrap px-4 py-2 text-xs font-semibold tracking-wide md:inline-flex"
          >
            Contact Me
          </a>
          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => {
              retroAudio.play('toggle');
              setMenuOpen((prev) => !prev);
            }}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#31293b] bg-[#110f16] text-[#f3eeea] transition-colors hover:border-[#d6ad6e]/60 md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Subtle 2px crimson-to-gold scroll progress hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative h-[2px] w-full bg-transparent"
      >
        <div
          ref={progressBarRef}
          style={{ transformOrigin: 'left center', transform: 'scaleX(0)' }}
          className="h-full w-full bg-gradient-to-r from-[#c82a3b] to-[#d6ad6e] opacity-85"
        />
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#231e2a] bg-[#0d0b11] px-5 pt-3 pb-5 md:hidden"
        >
          <div className="flex flex-col divide-y divide-[#1f1a26]">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                  className={`flex min-h-[44px] items-center justify-between py-2.5 text-sm font-medium ${
                    isActive ? 'text-[#d6ad6e]' : 'text-[#f3eeea]'
                  }`}
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-[11px] text-[#786e7a]" aria-hidden="true">
                    {isActive ? '→' : ''}
                  </span>
                </a>
              );
            })}
          </div>
          <div className="mt-4">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('contact');
              }}
              className="pixel-btn-primary flex min-h-[44px] w-full items-center justify-center text-xs font-semibold tracking-wide"
            >
              Contact Me
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
