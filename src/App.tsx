/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { AboutSkillsSection } from './components/AboutSkillsSection';
import { ArcadeSection } from './components/ArcadeSection';
import { BiomeBackgroundCanvas } from './components/BiomeBackgroundCanvas';
import { BootIntro } from './components/BootIntro';
import { ContactSection } from './components/ContactSection';
import { GothicBladeStrip } from './components/GothicBladeStrip';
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

      const probeY = y + window.innerHeight * 0.35;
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
    <div className="relative min-h-screen bg-[#09080c] text-[#f3eeea]">
      {/* Fixed scroll-shifting parallax pixel biome world behind all sections */}
      <BiomeBackgroundCanvas />

      {!introDone && <BootIntro onComplete={handleIntroComplete} />}

      <Header activeSection={activeSection} onNavigate={handleNavigate} />

      <main className="relative z-10">
        <HeroSection
          onExplore={() => handleNavigate('projects')}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
        />

        {/* Full-width interactive dark gothic pixel-art sword-slash chapter strip */}
        <GothicBladeStrip />

        <ProjectsSection />
        <div className="border-t border-[#231e2a]/80" aria-hidden="true" />
        <ArcadeSection />
        <div className="border-t border-[#231e2a]/80" aria-hidden="true" />
        <AboutSkillsSection />
        <div className="border-t border-[#231e2a]/80" aria-hidden="true" />
        <ContactSection />
      </main>

      {/* Compact persistent audio toggle once scrolled past the hero */}
      {showFloatingSound && (
        <button
          type="button"
          onClick={handleToggleSound}
          aria-pressed={soundEnabled}
          aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
          className="fixed right-4 bottom-4 z-30 inline-flex h-10 items-center gap-2 rounded-md border border-[#2c2536] bg-[#110f16]/90 px-3 text-xs font-medium text-[#f3eeea] backdrop-blur-sm transition-colors hover:border-[#d6ad6e]/60"
        >
          {soundEnabled ? (
            <>
              <Volume2 className="h-4 w-4 text-[#d6ad6e]" />
              <span className="hidden sm:inline">Sound On</span>
            </>
          ) : (
            <>
              <VolumeX className="h-4 w-4 text-[#9e939c]" />
              <span className="hidden sm:inline">Sound Off</span>
            </>
          )}
        </button>
      )}
    </div>
  );
}
