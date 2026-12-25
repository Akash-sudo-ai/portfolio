import { useEffect, useState } from 'react';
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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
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
          ? 'border-b-2 border-[#2b222d] bg-[#09070a]/95 backdrop-blur-sm'
          : 'border-b border-transparent bg-gradient-to-b from-[#09070a]/90 via-[#09070a]/55 to-transparent'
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
          className="font-pixel shrink-0 whitespace-nowrap text-base tracking-wider text-[#ede6e3] transition-colors hover:text-[#cf2a3c] sm:text-lg"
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
                className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium tracking-wide transition-colors ${
                  isActive
                    ? 'text-[#ede6e3]'
                    : 'text-[#a69a9d] hover:text-[#ede6e3]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute right-0 bottom-0 left-0 h-[2px] bg-[#b52131] transition-transform duration-150 ${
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
            className="pixel-btn-primary hidden shrink-0 whitespace-nowrap px-4 py-2 font-pixel text-[11px] tracking-wider md:inline-flex"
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
            className="inline-flex h-10 w-10 items-center justify-center border-2 border-[#352731] bg-[#141016] text-[#ede6e3] transition-colors hover:border-[#9e1b29] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t-2 border-[#2b222d] bg-[#0d0a0f] px-5 pt-3 pb-5 md:hidden"
        >
          <div className="flex flex-col divide-y divide-[#221a24]">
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
                    isActive ? 'text-[#cf2a3c]' : 'text-[#ede6e3]'
                  }`}
                >
                  <span>{link.label}</span>
                  <span className="font-pixel text-[10px] text-[#7a6d72]" aria-hidden="true">
                    {isActive ? '▸' : '+'}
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
              className="pixel-btn-primary flex min-h-[44px] w-full items-center justify-center font-pixel text-xs tracking-wider"
            >
              Contact Me
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
