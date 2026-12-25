import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import { ARCADE_SYSTEMS, type ArcadeSystem } from '../data/portfolioData';
import { retroAudio } from '../utils/retroAudio';
import { SystemSchematic } from './SystemSchematic';

type ArcadeFilter = 'all' | 'Red Room' | 'Penamora';

const FILTERS: { id: ArcadeFilter; label: string }[] = [
  { id: 'all', label: 'All Systems' },
  { id: 'Red Room', label: 'Red Room' },
  { id: 'Penamora', label: 'Penamora' },
];

export function ArcadeSection() {
  const [filter, setFilter] = useState<ArcadeFilter>('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [visualMode, setVisualMode] = useState<'schematic' | 'preview'>('schematic');

  const filtered =
    filter === 'all'
      ? ARCADE_SYSTEMS
      : ARCADE_SYSTEMS.filter((item) => item.project === filter);

  const selectedIndex = filtered.findIndex((item) => item.id === selectedId);
  const selectedSystem: ArcadeSystem | null =
    selectedIndex >= 0
      ? filtered[selectedIndex]
      : ARCADE_SYSTEMS.find((item) => item.id === selectedId) ?? null;

  useEffect(() => {
    if (!selectedSystem) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        retroAudio.play('close');
        setSelectedId(null);
      } else if (e.key === 'ArrowRight' && filtered.length > 1) {
        const nextIdx = (Math.max(selectedIndex, 0) + 1) % filtered.length;
        retroAudio.play('select');
        setSelectedId(filtered[nextIdx].id);
      } else if (e.key === 'ArrowLeft' && filtered.length > 1) {
        const prevIdx =
          (Math.max(selectedIndex, 0) - 1 + filtered.length) % filtered.length;
        retroAudio.play('select');
        setSelectedId(filtered[prevIdx].id);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [selectedSystem, selectedIndex, filtered]);

  const openSystem = (id: string) => {
    retroAudio.play('open');
    setVisualMode('schematic');
    setSelectedId(id);
  };

  const closeModal = () => {
    retroAudio.play('close');
    setSelectedId(null);
  };

  const stepSelection = (delta: number) => {
    if (!filtered.length) return;
    const base = selectedIndex >= 0 ? selectedIndex : 0;
    const nextIdx = (base + delta + filtered.length) % filtered.length;
    retroAudio.play('select');
    setSelectedId(filtered[nextIdx].id);
  };

  return (
    <section
      id="arcade"
      className="pixel-grid-bg relative border-b-2 border-[#231b25] bg-[#09070a] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs tracking-wider text-[#cf2a3c]">
              Technical Systems
            </p>
            <h2
              className="font-pixel mt-2 text-2xl tracking-wide text-[#f2ebe8] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Development Arcade
            </h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#a69a9d]">
              Select any gameplay system below to inspect how it fits into its
              project, how it works under the hood, and its current development
              status.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter development systems"
            className="flex shrink-0 gap-1.5 border-2 border-[#2b222d] bg-[#130f15] p-1"
          >
            {FILTERS.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onMouseEnter={() => retroAudio.play('hover')}
                  onClick={() => {
                    retroAudio.play('select');
                    setFilter(item.id);
                  }}
                  className={`shrink-0 whitespace-nowrap px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[#9e1b29] text-[#f7f1ef]'
                      : 'text-[#a69a9d] hover:bg-[#1e1721] hover:text-[#ede6e3]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Selectable Menu Grid */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((system) => (
            <button
              key={system.id}
              type="button"
              onMouseEnter={() => retroAudio.play('hover')}
              onClick={() => openSystem(system.id)}
              className="pixel-frame pixel-card-hover group flex h-full flex-col bg-[#120e14] p-5 text-left"
            >
              {/* Clean unboxed metadata header */}
              <div className="flex w-full items-center justify-between gap-2 font-mono text-[11px] tracking-wide text-[#9a8e91]">
                <span className="tabular-nums text-[#cf2a3c]">{system.number}</span>
                <span>
                  {system.project} ·{' '}
                  <span
                    className={
                      system.status === 'In Development'
                        ? 'text-[#d99a4a]'
                        : 'text-[#c4b8ba]'
                    }
                  >
                    {system.status}
                  </span>
                </span>
              </div>

              <h3 className="font-pixel mt-3 text-[15px] leading-snug tracking-wide text-[#f2ebe8] transition-colors group-hover:text-[#cf2a3c]">
                {system.title}
              </h3>

              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#a69a9d]">
                {system.shortDesc}
              </p>

              {/* Mini schematic preview */}
              <div className="mt-5 h-24 w-full overflow-hidden border border-[#2a202c] bg-[#0b080c]">
                <SystemSchematic kind={system.schematic} />
              </div>

              <div className="mt-4 flex w-full items-center justify-between font-mono text-xs text-[#ded5d2]">
                <span className="group-hover:text-[#cf2a3c]">Inspect system</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:translate-x-1"
                >
                  ▸
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* System Detail Modal */}
      {selectedSystem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="arcade-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#060407]/90 p-4 sm:p-6"
          onClick={closeModal}
        >
          <div
            className="animate-modal-enter pixel-frame-crimson relative max-h-[90vh] w-full max-w-4xl overflow-y-auto bg-[#120e14]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b-2 border-[#2b222d] bg-[#0e0a10] px-5 py-4 sm:px-7">
              <div className="min-w-0">
                <p className="font-mono text-xs text-[#a69a9d]">
                  <span className="text-[#cf2a3c] tabular-nums">
                    {selectedSystem.number}
                  </span>
                  <span className="mx-2 text-[#5e4d53]" aria-hidden="true">·</span>
                  <span>{selectedSystem.project}</span>
                  <span className="mx-2 text-[#5e4d53]" aria-hidden="true">·</span>
                  <span
                    className={
                      selectedSystem.status === 'In Development'
                        ? 'text-[#d99a4a]'
                        : 'text-[#ede6e3]'
                    }
                  >
                    {selectedSystem.status}
                  </span>
                </p>
                <h3
                  id="arcade-modal-title"
                  className="font-pixel mt-1 truncate text-lg tracking-wide text-[#f2ebe8] sm:text-xl"
                >
                  {selectedSystem.title}
                </h3>
              </div>

              <button
                type="button"
                aria-label="Close system detail"
                onClick={closeModal}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center border-2 border-[#46323d] bg-[#1a131c] text-[#ede6e3] transition-colors hover:border-[#cf2a3c]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-5 sm:p-7">
              {/* Visual View Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex gap-1.5 border border-[#2b222d] bg-[#0b080d] p-1">
                  <button
                    type="button"
                    onClick={() => {
                      retroAudio.play('select');
                      setVisualMode('schematic');
                    }}
                    className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                      visualMode === 'schematic'
                        ? 'bg-[#9e1b29] text-[#f7f1ef]'
                        : 'text-[#a69a9d] hover:text-[#ede6e3]'
                    }`}
                  >
                    System Diagram
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      retroAudio.play('select');
                      setVisualMode('preview');
                    }}
                    className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                      visualMode === 'preview'
                        ? 'bg-[#9e1b29] text-[#f7f1ef]'
                        : 'text-[#a69a9d] hover:text-[#ede6e3]'
                    }`}
                  >
                    Screenshot / Video Slot
                  </button>
                </div>
                <p className="text-xs text-[#9a8e91]">
                  Use arrow keys or buttons to cycle entries
                </p>
              </div>

              {/* Visual Frame */}
              <div className="mt-4 overflow-hidden border-2 border-[#2e2431] bg-[#09070a]">
                {visualMode === 'schematic' ? (
                  <div className="aspect-[16/7] w-full">
                    <SystemSchematic kind={selectedSystem.schematic} />
                  </div>
                ) : (
                  <div className="relative aspect-video w-full">
                    <img
                      src={selectedSystem.previewImage}
                      alt={selectedSystem.previewCaption}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover opacity-80"
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#09070a]/45 px-4 text-center">
                      <div className="flex h-12 w-12 items-center justify-center border-2 border-[#cf2a3c] bg-[#161018]/90 text-[#f2ebe8]">
                        <Play className="ml-0.5 h-5 w-5" />
                      </div>
                      <p className="mt-3 max-w-md text-xs text-[#ede6e3]">
                        {selectedSystem.previewCaption}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Copy & Technical Details */}
              <div className="mt-7 grid gap-7 md:grid-cols-12">
                <div className="md:col-span-5">
                  <h4 className="font-pixel text-xs tracking-wider text-[#cf2a3c]">
                    Overview
                  </h4>
                  <p className="mt-3 text-sm leading-[1.7] text-[#ded5d2]">
                    {selectedSystem.explanation}
                  </p>
                </div>
                <div className="md:col-span-7">
                  <h4 className="font-pixel text-xs tracking-wider text-[#cf2a3c]">
                    Technical Implementation
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#c4b8ba]">
                    {selectedSystem.implementationDetails.map((detail, i) => (
                      <li key={i} className="flex gap-2.5">
                        <span className="font-mono text-xs text-[#cf2a3c] tabular-nums">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Prev / Next Navigation */}
              <div className="mt-8 flex items-center justify-between gap-4 border-t border-[#2b222d] pt-5">
                <button
                  type="button"
                  onClick={() => stepSelection(-1)}
                  className="pixel-btn-secondary inline-flex min-h-[42px] items-center gap-2 px-4 py-2 text-xs font-medium"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Previous</span>
                </button>
                <span className="font-mono text-xs text-[#9a8e91] tabular-nums">
                  {selectedIndex >= 0 ? selectedIndex + 1 : 1} / {filtered.length}
                </span>
                <button
                  type="button"
                  onClick={() => stepSelection(1)}
                  className="pixel-btn-secondary inline-flex min-h-[42px] items-center gap-2 px-4 py-2 text-xs font-medium"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
