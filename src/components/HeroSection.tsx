import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface AnatomyPoint {
  id: string;
  label: string;
  caption: string;
  x: string;
  y: string;
}

const ANATOMY_POINTS: AnatomyPoint[] = [
  {
    id: 'button',
    label: 'Blending center button',
    caption: 'Sits flush inside a hair-thin circular seam. Double-press anywhere on the center to start or pause.',
    x: '51%',
    y: '41%',
  },
  {
    id: 'ring',
    label: 'Flush rotating ring',
    caption: 'Smoothly weighted outer ring with a crisp black arrow that rotates cleanly to your duration.',
    x: '50.5%',
    y: '51.5%',
  },
  {
    id: 'numbers',
    label: 'Fixed top markings',
    caption: 'Crisp matte-printed numbers (15, 30, 45, 60) stay stationary on the stone top as you turn the ring.',
    x: '42.5%',
    y: '51.5%',
  },
  {
    id: 'glow',
    label: 'Soft green base glow',
    caption: 'Quietly illuminates your desk surface in a breathing green pulse when time runs out—no alarms needed.',
    x: '49.5%',
    y: '74.5%',
  },
];

export function HeroSection() {
  const [activeId, setActiveId] = useState<string>('glow');
  const [imageError, setImageError] = useState(false);

  const activePoint =
    ANATOMY_POINTS.find((point) => point.id === activeId) ?? ANATOMY_POINTS[0];

  return (
    <section
      id="top"
      className="bg-alabaster pb-20 pt-14 md:pb-28 md:pt-20"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h1
            className="font-display font-medium tracking-[-0.025em] text-stone-ink leading-[1.06]"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4.25rem)' }}
          >
            Calm focus, carved in stone.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-stone-muted md:text-lg">
            A heat-free, screen-free desk timer powered by a rechargeable USB-C battery.
            Turn the ring, double-press the center, and work undisturbed for weeks per charge.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#demo"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-stone-ink px-7 py-3 text-sm font-medium text-alabaster transition-colors duration-150 hover:bg-forest whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
            >
              Try the Demo
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#how-it-works"
              className="inline-flex min-h-[46px] items-center justify-center px-4 py-3 text-sm font-medium text-stone-ink underline underline-offset-8 decoration-stone-ink/25 transition-colors duration-150 hover:decoration-stone-ink whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
            >
              Explore How It Works
            </a>
          </div>

          <p className="mt-6 text-xs text-stone-muted">
            Matte stone body
            <span className="mx-2 text-stone-ink/25" aria-hidden="true">·</span>
            No screen or speaker
            <span className="mx-2 text-stone-ink/25" aria-hidden="true">·</span>
            USB-C rechargeable
          </p>
        </div>

        {/* Hardware Photography Showcase */}
        <div className="mt-12 md:mt-16">
          <div className="relative overflow-hidden rounded-3xl border border-stone-ink/10 bg-basalt shadow-[0_24px_60px_-28px_rgba(20,20,19,0.28)]">
            {!imageError ? (
              <div className="relative aspect-[16/9] w-full">
                <img
                  src="/assets/aistudio/image_1ecb38de.png"
                  alt="Hand resting on the matte dark stone Tempo-Glow Focus Pebble with fixed top numbers, flush rotating ring, small black arrow, blending center button, soft green base glow, and braided USB-C cable unplugged on a wooden desk."
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-center"
                />

                {/* Subtle interactive callout marker for selected feature */}
                <div
                  className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-300"
                  style={{ left: activePoint.x, top: activePoint.y }}
                  aria-hidden="true"
                >
                  <span className="block h-9 w-9 rounded-full border border-glow-green/90 bg-glow-green/15 shadow-[0_0_24px_rgba(74,222,128,0.45)]" />
                  <span className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-glow-green shadow-[0_0_10px_rgba(74,222,128,0.9)]" />
                </div>

                {/* Measured scrim only at bottom edge for crisp contrast on desktop */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/30 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 hidden items-end justify-between gap-6 px-7 pb-6 md:flex">
                  <div className="max-w-lg">
                    <p className="font-display text-sm font-medium text-basalt-ink">
                      {activePoint.label}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-basalt-ink/80">
                      {activePoint.caption}
                    </p>
                  </div>
                  <p className="text-xs text-basalt-ink/65 whitespace-nowrap shrink-0">
                    Tempo-Glow Focus Pebble
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex aspect-[16/9] w-full flex-col items-center justify-center bg-gradient-to-br from-basalt-surface to-basalt p-8 text-center">
                <div className="relative h-44 w-44 rounded-full stone-surface shadow-[0_24px_48px_-12px_rgba(74,222,128,0.45)]">
                  <div className="absolute inset-6 rounded-full border border-black/50 stone-cap" />
                </div>
                <p className="mt-6 font-display text-base text-basalt-ink">
                  Tempo-Glow Focus Pebble
                </p>
                <p className="mt-1 text-xs text-basalt-muted">
                  Matte stone body · Soft green base glow
                </p>
              </div>
            )}
          </div>

          {/* Interactive hardware anatomy selector bar */}
          <div className="mt-5 flex flex-col gap-4 border-t border-stone-ink/10 pt-5 md:flex-row md:items-center md:justify-between">
            <div
              role="tablist"
              aria-label="Inspect hardware details"
              className="flex flex-wrap items-center gap-1.5"
            >
              {ANATOMY_POINTS.map((point) => {
                const isSelected = point.id === activeId;
                return (
                  <button
                    key={point.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveId(point.id)}
                    className={`min-h-[38px] rounded-full px-4 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest ${
                      isSelected
                        ? 'bg-stone-ink text-alabaster'
                        : 'text-stone-muted hover:bg-stone-ink/6 hover:text-stone-ink'
                    }`}
                  >
                    {point.label}
                  </button>
                );
              })}
            </div>
            <p className="text-xs leading-relaxed text-stone-muted md:hidden">
              {activePoint.caption}
            </p>
            <a
              href="#demo"
              className="hidden text-xs font-medium text-stone-ink underline underline-offset-4 decoration-stone-ink/30 transition-colors hover:decoration-stone-ink whitespace-nowrap shrink-0 md:inline-block"
            >
              Try the interactive demo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
