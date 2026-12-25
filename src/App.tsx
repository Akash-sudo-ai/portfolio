/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { AboutSkillsSection } from './components/AboutSkillsSection';
import { ArcadeSection } from './components/ArcadeSection';
import { BootIntro } from './components/BootIntro';
import { ContactSection } from './components/ContactSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { NAV_LINKS } from './data/portfolioData';
import { retroAudio } from './utils/retroAudio';

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [activeSection, setActiveSection] = useState('top');
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [showFloatingSound, setShowFloatingSound] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      retroAudio.setEnabled(next);
      return next;
    });
  }, []);

  const handleNavigate = useCallback((id: string) => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id);

    const handleScroll = () => {
      const y = window.scrollY;
      setShowFloatingSound(y > 520);

      if (y < 240) {
        setActiveSection('top');
        return;
      }

      const probeY = y + window.innerHeight * 0.3;
      let current = 'projects';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probeY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#09070a] text-[#ede6e3]">
      {!introDone && <BootIntro onComplete={handleIntroComplete} />}

      <Header activeSection={activeSection} onNavigate={handleNavigate} />

      <main>
        <HeroSection
          onExplore={() => handleNavigate('projects')}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
        />
        <ProjectsSection />
        <ArcadeSection />
        <AboutSkillsSection />
        <ContactSection />
      </main>

      {/* Compact persistent audio toggle once scrolled past the hero */}
      {showFloatingSound && (
        <button
          type="button"
          onClick={handleToggleSound}
          aria-pressed={soundEnabled}
          aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
          className="fixed right-4 bottom-4 z-30 inline-flex h-10 items-center gap-2 border-2 border-[#3a2c35] bg-[#120e14]/95 px-3 text-xs font-medium text-[#ede6e3] shadow-[3px_3px_0_0_#040305] transition-colors hover:border-[#cf2a3c]"
        >
          {soundEnabled ? (
            <>
              <Volume2 className="h-4 w-4 text-[#cf2a3c]" />
              <span className="hidden sm:inline">Sound On</span>
            </>
          ) : (
            <>
              <VolumeX className="h-4 w-4 text-[#9a8e91]" />
              <span className="hidden sm:inline">Sound Off</span>
            </>
          )}
        </button>
      )}
    </div>
  );
}
