import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import { ARCADE_SYSTEMS, type ArcadeSystem } from '../data/portfolioData';
import { retroAudio } from '../utils/retroAudio';
import { StageReveal } from './StageReveal';
import { SystemSchematic } from './SystemSchematic';

type ArcadeFilter = 'all' | 'Red Room' | 'Project P';

const FILTERS: { id: ArcadeFilter; label: string }[] = [
  { id: 'all', label: 'All Systems' },
  { id: 'Red Room', label: 'Red Room' },
  { id: 'Project P', label: 'Project P' },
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
      className="pixel-grid-bg relative bg-[#09070f]/30 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs text-[#d6ad6e]">Technical Systems</p>
            <h2
              className="font-display mt-2 text-3xl font-bold tracking-tight text-[#f3eeea] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Development Arcade
            </h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#a99ea6]">
              Select any gameplay system below to inspect how it fits into its
              project, how it works under the hood, and its current development
              status.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter development systems"
            className="flex shrink-0 gap-1 rounded-md border border-[#26202e] bg-[#110f16]/90 p-1"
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
                  className={`shrink-0 whitespace-nowrap rounded-sm px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[#c82a3b] text-[#fff9f7]'
                      : 'text-[#a99ea6] hover:bg-[#1c1824] hover:text-[#f3eeea]'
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
          {filtered.map((system, idx) => (
            <StageReveal key={system.id} delayMs={(idx % 3) * 55}>
              <button
                type="button"
                onMouseEnter={() => retroAudio.play('hover')}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty(
                    '--mx',
                    `${e.clientX - rect.left}px`
                  );
                  e.currentTarget.style.setProperty(
                    '--my',
                    `${e.clientY - rect.top}px`
                  );
                }}
                onClick={() => openSystem(system.id)}
                className="pixel-frame pixel-card-hover group flex h-full w-full flex-col bg-[#110f16]/90 p-5 text-left"
              >
                {/* Clean unboxed metadata header */}
                <div className="relative z-10 flex w-full items-center justify-between gap-2 font-mono text-[11px] text-[#9f949d]">
                  <span className="tabular-nums text-[#d6ad6e]">{system.number}</span>
                  <span>
                    {system.project} ·{' '}
                    <span
                      className={
                        system.status === 'In Development'
                          ? 'text-[#d6ad6e]'
                          : 'text-[#ded5d8]'
                      }
                    >
                      {system.status}
                    </span>
                  </span>
                </div>

                <h3 className="font-display relative z-10 mt-3 text-lg leading-snug font-semibold tracking-tight text-[#f3eeea] transition-colors group-hover:text-[#d6ad6e]">
                  {system.title}
                </h3>

                <p className="relative z-10 mt-2 flex-1 text-sm leading-relaxed text-[#a99ea6]">
                  {system.shortDesc}
                </p>

                {/* Mini schematic preview */}
                <div className="relative z-10 mt-5 h-24 w-full overflow-hidden rounded-sm border border-[#26202e] bg-[#0a080d]">
                  <SystemSchematic kind={system.schematic} />
                </div>

                <div className="relative z-10 mt-4 flex w-full items-center justify-between font-mono text-xs text-[#dfd6da]">
                  <span className="group-hover:text-[#d6ad6e]">Inspect system</span>
                  <span
                    aria-hidden="true"
                    className="text-[#c82a3b] transition-transform duration-150 group-hover:translate-x-1 group-hover:text-[#d6ad6e]"
                  >
                    →
                  </span>
                </div>
              </button>
            </StageReveal>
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
            className="animate-modal-enter pixel-frame-crimson relative max-h-[90vh] w-full max-w-4xl overflow-y-auto bg-[#110f16]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#231e2a] bg-[#0e0c13] px-5 py-4 sm:px-7">
              <div className="min-w-0">
                <p className="font-mono text-xs text-[#a99ea6]">
                  <span className="text-[#d6ad6e] tabular-nums">
                    {selectedSystem.number}
                  </span>
                  <span className="mx-2 text-[#5c5162]" aria-hidden="true">·</span>
                  <span>{selectedSystem.project}</span>
                  <span className="mx-2 text-[#5c5162]" aria-hidden="true">·</span>
                  <span
                    className={
                      selectedSystem.status === 'In Development'
                        ? 'text-[#d6ad6e]'
                        : 'text-[#f3eeea]'
                    }
                  >
                    {selectedSystem.status}
                  </span>
                </p>
                <h3
                  id="arcade-modal-title"
                  className="font-display mt-1 truncate text-xl font-bold tracking-tight text-[#f3eeea] sm:text-2xl"
                >
                  {selectedSystem.title}
                </h3>
              </div>

              <button
                type="button"
                aria-label="Close system detail"
                onClick={closeModal}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#31293b] bg-[#18151f] text-[#f3eeea] transition-colors hover:border-[#d6ad6e]/60"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-5 sm:p-7">
              {/* Visual View Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex gap-1 rounded-md border border-[#26202e] bg-[#0b0910] p-1">
                  <button
                    type="button"
                    onClick={() => {
                      retroAudio.play('select');
                      setVisualMode('schematic');
                    }}
                    className={`rounded-sm px-3 py-1.5 text-xs font-medium transition-colors ${
                      visualMode === 'schematic'
                        ? 'bg-[#c82a3b] text-[#fff9f7]'
                        : 'text-[#a99ea6] hover:text-[#f3eeea]'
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
                    className={`rounded-sm px-3 py-1.5 text-xs font-medium transition-colors ${
                      visualMode === 'preview'
                        ? 'bg-[#c82a3b] text-[#fff9f7]'
                        : 'text-[#a99ea6] hover:text-[#f3eeea]'
                    }`}
                  >
                    Screenshot / Video Slot
                  </button>
                </div>
                <p className="text-xs text-[#9c919b]">
                  Use arrow keys or buttons to cycle entries
                </p>
              </div>

              {/* Visual Frame */}
              <div className="mt-4 overflow-hidden rounded-md border border-[#26202e] bg-[#09080c]">
                {visualMode === 'schematic' ? (
                  <div className="aspect-[16/7] w-full">
                    <SystemSchematic kind={selectedSystem.schematic} />
                  </div>
                ) : selectedSystem.previewImage ? (
                  <div className="relative aspect-video w-full bg-[#09080c]">
                    <img
                      src={selectedSystem.previewImage}
                      alt={selectedSystem.previewCaption}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain opacity-85"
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
                ) : (
                  <div className="flex aspect-video w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_center,rgba(214,173,110,0.06),transparent_65%)] px-6 text-center">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#d6ad6e]">
                      Still in Development
                    </p>
                    <p className="font-display mt-3 text-lg font-bold tracking-tight text-[#f3eeea] sm:text-xl">
                      No media published yet
                    </p>
                    <p className="mt-2 max-w-md text-xs leading-relaxed text-[#a99ea6] sm:text-sm">
                      {selectedSystem.previewCaption}
                    </p>
                  </div>
                )}
              </div>

              {/* Copy & Technical Details */}
              <div className="mt-7 grid gap-7 md:grid-cols-12">
                <div className="md:col-span-5">
                  <h4 className="font-display text-sm font-semibold text-[#d6ad6e]">
                    Overview
                  </h4>
                  <p className="mt-3 text-sm leading-[1.7] text-[#ded5d8]">
                    {selectedSystem.explanation}
                  </p>
                </div>
                <div className="md:col-span-7">
                  <h4 className="font-display text-sm font-semibold text-[#d6ad6e]">
                    Technical Implementation
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#c4b9c0]">
                    {selectedSystem.implementationDetails.map((detail, i) => (
                      <li key={i} className="flex gap-2.5">
                        <span className="font-mono text-xs text-[#e03c4e] tabular-nums">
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
