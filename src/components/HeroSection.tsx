import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { ArrowRight } from 'lucide-react';

interface AnatomyPoint {
  id: string;
  label: string;
  shortLabel: string;
  caption: string;
  x: string;
  y: string;
}

const ANATOMY_POINTS: AnatomyPoint[] = [
  {
    id: 'button',
    label: 'Blending center button',
    shortLabel: 'Center button',
    caption: 'Sits flush inside a hair-thin circular seam. Double-press anywhere on the center to start or pause.',
    x: '51%',
    y: '41%',
  },
  {
    id: 'ring',
    label: 'Flush rotating ring',
    shortLabel: 'Rotating ring',
    caption: 'Smoothly weighted outer ring with a crisp black arrow that rotates cleanly to your duration.',
    x: '50.5%',
    y: '51.5%',
  },
  {
    id: 'numbers',
    label: 'Fixed top markings',
    shortLabel: 'Top markings',
    caption: 'Crisp matte-printed numbers (15, 30, 45, 60) stay stationary on the stone top as you turn the ring.',
    x: '42.5%',
    y: '51.5%',
  },
  {
    id: 'glow',
    label: 'Soft green base glow',
    shortLabel: 'Base glow',
    caption: 'Quietly illuminates your desk surface in a breathing green pulse when time runs out—no alarms needed.',
    x: '49.5%',
    y: '74.5%',
  },
];

export function HeroSection() {
  const [activeId, setActiveId] = useState<string>('glow');
  const [imageError, setImageError] = useState(false);
  const [scrollScale, setScrollScale] = useState(1);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const frameRef = useRef<HTMLDivElement>(null);

  const activePoint =
    ANATOMY_POINTS.find((point) => point.id === activeId) ?? ANATOMY_POINTS[0];

  // Restrained scroll-linked optical depth on hero hardware frame
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        const y = Math.min(720, Math.max(0, window.scrollY));
        setScrollScale(1 + (y / 720) * 0.045);
        rafId = 0;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleFrameMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -ny * 2.2,
      ry: nx * 2.4,
    });
  };

  const handleFrameLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <section
      id="top"
      className="bg-alabaster pb-16 pt-10 sm:pb-24 sm:pt-16 md:pb-28 md:pt-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h1
            className="hero-rise font-display font-medium tracking-[-0.025em] text-stone-ink leading-[1.06]"
            style={{ fontSize: 'clamp(2.25rem, 5.2vw, 4.25rem)' }}
          >
            Calm focus, carved in stone.
          </h1>
          <p className="hero-rise hero-rise-delay-1 mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-stone-muted sm:mt-6 sm:text-base md:text-lg">
            A heat-free, screen-free desk timer powered by a rechargeable USB-C battery.
            Turn the ring, double-press the center, and work undisturbed for weeks per charge.
          </p>

          <div className="hero-rise hero-rise-delay-2 mt-8 flex flex-col items-center justify-center gap-3 sm:mt-9 sm:flex-row sm:gap-4">
            <a
              href="#demo"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-stone-ink px-7 py-3 text-sm font-medium text-alabaster transition-[background-color,transform] duration-150 hover:bg-forest active:scale-[0.98] whitespace-nowrap shrink-0 sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
            >
              Try the Demo
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#how-it-works"
              className="inline-flex min-h-[44px] items-center justify-center px-4 py-2.5 text-sm font-medium text-stone-ink underline underline-offset-8 decoration-stone-ink/25 transition-colors duration-150 hover:decoration-stone-ink whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
            >
              Explore How It Works
            </a>
          </div>

          <p className="hero-rise hero-rise-delay-3 mt-5 text-xs text-stone-muted sm:mt-6">
            Matte stone body
            <span className="mx-2 text-stone-ink/25" aria-hidden="true">·</span>
            No screen or speaker
            <span className="mx-2 text-stone-ink/25" aria-hidden="true">·</span>
            USB-C rechargeable
          </p>
        </div>

        {/* Hardware Photography Showcase with subtle scroll zoom & desktop tilt */}
        <div
          className="hero-frame-rise mt-10 sm:mt-12 md:mt-16"
          style={{ perspective: '1200px' }}
        >
          <div
            ref={frameRef}
            onPointerMove={handleFrameMove}
            onPointerLeave={handleFrameLeave}
            className="relative overflow-hidden rounded-2xl border border-stone-ink/10 bg-basalt shadow-[0_24px_60px_-28px_rgba(20,20,19,0.28)] sm:rounded-3xl"
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition:
                tilt.rx === 0 && tilt.ry === 0
                  ? 'transform 600ms cubic-bezier(0.16, 1, 0.3, 1)'
                  : 'transform 180ms ease-out',
              transformStyle: 'preserve-3d',
            }}
          >
            {!imageError ? (
              <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/9]">
                <img
                  src="/assets/aistudio/image_1ecb38de.png"
                  alt="Hand resting on the matte dark stone Tempo-Glow Focus Pebble with fixed top numbers, flush rotating ring, small black arrow, blending center button, soft green base glow, and braided USB-C cable unplugged on a wooden desk."
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-center will-change-transform"
                  style={{
                    transform: `scale(${scrollScale})`,
                  }}
                />

                {/* Subtle interactive callout marker for selected feature */}
                <div
                  className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 transition-[left,top] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ left: activePoint.x, top: activePoint.y }}
                  aria-hidden="true"
                >
                  {/* One-shot confirmation sonar ring on tab change */}
                  <span
                    key={activeId}
                    className="absolute inset-0 rounded-full border border-glow-green/80 animate-pin-ping"
                  />
                  <span className="block h-7 w-7 rounded-full border border-glow-green/90 bg-glow-green/15 shadow-[0_0_24px_rgba(74,222,128,0.45)] sm:h-9 sm:w-9" />
                  <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-glow-green shadow-[0_0_10px_rgba(74,222,128,0.9)] sm:h-2.5 sm:w-2.5" />
                </div>

                {/* Measured scrim only at bottom edge for crisp contrast on desktop */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-28 bg-gradient-to-t from-black/75 via-black/30 to-transparent md:block"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 hidden items-end justify-between gap-6 px-7 pb-6 md:flex">
                  <div key={activeId} className="max-w-lg transition-opacity duration-300">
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
              <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-gradient-to-br from-basalt-surface to-basalt p-8 text-center sm:aspect-[16/9]">
                <div className="relative h-36 w-36 rounded-full stone-surface shadow-[0_24px_48px_-12px_rgba(74,222,128,0.45)] sm:h-44 sm:w-44">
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

          {/* Interactive hardware anatomy selector bar (mobile-first touch targets) */}
          <div className="mt-4 flex flex-col gap-3 border-t border-stone-ink/10 pt-4 sm:mt-5 sm:gap-4 sm:pt-5 md:flex-row md:items-center md:justify-between">
            <div
              role="tablist"
              aria-label="Inspect hardware details"
              className="grid grid-cols-2 gap-1.5 sm:flex sm:flex-wrap sm:items-center"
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
                    className={`min-h-[44px] rounded-full px-3.5 py-2 text-xs font-medium transition-[background-color,color,transform] duration-150 active:scale-[0.97] whitespace-nowrap shrink-0 sm:px-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest ${
                      isSelected
                        ? 'bg-stone-ink text-alabaster'
                        : 'text-stone-muted hover:bg-stone-ink/6 hover:text-stone-ink'
                    }`}
                  >
                    <span className="sm:hidden">{point.shortLabel}</span>
                    <span className="hidden sm:inline">{point.label}</span>
                  </button>
                );
              })}
            </div>
            <p className="text-xs leading-relaxed text-stone-muted md:hidden">
              <span className="font-medium text-stone-ink">{activePoint.label}: </span>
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
