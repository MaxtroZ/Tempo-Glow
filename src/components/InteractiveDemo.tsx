import { useCallback, useEffect, useRef, useState } from 'react';
import { Eye, FastForward, RotateCcw } from 'lucide-react';
import { Reveal } from './Reveal';

type DurationOption = 15 | 30 | 45 | 60;
type TimerStatus = 'ready' | 'running' | 'paused' | 'complete';

const DURATIONS: { minutes: DurationOption; angle: number; label: string }[] = [
  { minutes: 15, angle: 0, label: '15' },
  { minutes: 30, angle: 90, label: '30' },
  { minutes: 45, angle: 180, label: '45' },
  { minutes: 60, angle: 270, label: '60' },
];

const RING_RADIUS = 49;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

function formatTime(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function InteractiveDemo() {
  const [selectedMinutes, setSelectedMinutes] = useState<DurationOption>(45);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(45 * 60);
  const [status, setStatus] = useState<TimerStatus>('ready');
  const [fastMode, setFastMode] = useState<boolean>(true);
  const [isPressed, setIsPressed] = useState<boolean>(false);
  const [tapHint, setTapHint] = useState<string>('');
  const [ringAngle, setRingAngle] = useState<number>(180);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [tapBurstKey, setTapBurstKey] = useState<number>(0);
  const [detentKey, setDetentKey] = useState<number>(0);

  const dialRef = useRef<HTMLDivElement>(null);
  const lastTapRef = useRef<number>(0);
  const tapHintTimerRef = useRef<number | null>(null);

  const selectDuration = useCallback((minutes: DurationOption) => {
    const match = DURATIONS.find((d) => d.minutes === minutes);
    if (!match) return;
    setSelectedMinutes(minutes);
    setRemainingSeconds(minutes * 60);
    setStatus('ready');
    setTapHint('');
    setDetentKey((k) => k + 1);

    // Subtle haptic buzz on supported mobile devices
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate(8);
      } catch {
        // Ignore blocked vibrate calls
      }
    }

    // Rotate along shortest angular path so spinning feels smooth and physical
    setRingAngle((prev) => {
      const normalizedPrev = ((prev % 360) + 360) % 360;
      let delta = match.angle - normalizedPrev;
      if (delta > 180) delta -= 360;
      if (delta < -180) delta += 360;
      return prev + delta;
    });
  }, []);

  const triggerDoublePress = useCallback(() => {
    setIsPressed(true);
    setTapBurstKey((k) => k + 1);
    setTapHint('');
    if (tapHintTimerRef.current) {
      window.clearTimeout(tapHintTimerRef.current);
      tapHintTimerRef.current = null;
    }

    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate([12, 35, 12]);
      } catch {
        // Ignore blocked vibrate calls
      }
    }

    window.setTimeout(() => setIsPressed(false), 180);

    setStatus((prev) => {
      if (prev === 'running') return 'paused';
      if (prev === 'complete') {
        setRemainingSeconds(selectedMinutes * 60);
        return 'running';
      }
      return 'running';
    });
  }, [selectedMinutes]);

  const handleCenterSurfaceTap = () => {
    const now = Date.now();
    setIsPressed(true);
    setTapBurstKey((k) => k + 1);
    window.setTimeout(() => setIsPressed(false), 120);

    if (now - lastTapRef.current <= 450) {
      lastTapRef.current = 0;
      triggerDoublePress();
    } else {
      lastTapRef.current = now;
      const action = status === 'running' ? 'pause' : 'start';
      setTapHint(`Tap once more to ${action}`);
      if (tapHintTimerRef.current) {
        window.clearTimeout(tapHintTimerRef.current);
      }
      tapHintTimerRef.current = window.setTimeout(() => {
        setTapHint('');
      }, 1200);
    }
  };

  const handleReset = () => {
    setStatus('ready');
    setRemainingSeconds(selectedMinutes * 60);
    setTapHint('');
  };

  const handleTriggerComplete = () => {
    setRemainingSeconds(0);
    setStatus('complete');
    setTapHint('');
  };

  // Countdown tick
  useEffect(() => {
    if (status !== 'running') return;
    const stepSeconds = fastMode ? 15 : 1;
    const intervalMs = fastMode ? 250 : 1000;

    const timer = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        const next = prev - stepSeconds;
        if (next <= 0) {
          setStatus('complete');
          return 0;
        }
        return next;
      });
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [status, fastMode]);

  useEffect(() => {
    return () => {
      if (tapHintTimerRef.current) {
        window.clearTimeout(tapHintTimerRef.current);
      }
    };
  }, []);

  // Drag / spin logic on the flush rotating ring (touch & mouse safe)
  const updateFromPointer = useCallback(
    (clientX: number, clientY: number) => {
      const el = dialRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const rad = Math.atan2(clientY - cy, clientX - cx);
      const deg = ((rad * 180) / Math.PI + 90 + 360) % 360;

      // Snap to closest 15/30/45/60 stop
      let best = DURATIONS[0];
      let minDiff = 360;
      for (const d of DURATIONS) {
        let diff = Math.abs(deg - d.angle);
        if (diff > 180) diff = 360 - diff;
        if (diff < minDiff) {
          minDiff = diff;
          best = d;
        }
      }
      setRingAngle((prev) => {
        const normalizedPrev = ((prev % 360) + 360) % 360;
        let delta = best.angle - normalizedPrev;
        if (delta > 180) delta -= 360;
        if (delta < -180) delta += 360;
        return prev + delta;
      });
      if (best.minutes !== selectedMinutes || status === 'complete') {
        setSelectedMinutes(best.minutes);
        setRemainingSeconds(best.minutes * 60);
        setStatus('ready');
        setDetentKey((k) => k + 1);
        if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
          try {
            navigator.vibrate(6);
          } catch {
            // Ignore blocked vibrate calls
          }
        }
      }
    },
    [selectedMinutes, status]
  );

  useEffect(() => {
    if (!isDragging) return;
    const handleMove = (e: PointerEvent) => {
      updateFromPointer(e.clientX, e.clientY);
    };
    const handleUp = () => setIsDragging(false);
    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('pointercancel', handleUp);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointercancel', handleUp);
    };
  }, [isDragging, updateFromPointer]);

  const progress =
    selectedMinutes > 0
      ? 1 - Math.max(0, remainingSeconds) / (selectedMinutes * 60)
      : 0;

  const strokeDashoffset = RING_CIRCUMFERENCE * (1 - progress);

  const statusText: Record<TimerStatus, string> = {
    ready: 'Ready to focus',
    running: fastMode ? 'Running (60× demo speed)' : 'Session in progress',
    paused: 'Session paused',
    complete: 'Time is up — Silent alert active',
  };

  return (
    <section
      id="demo"
      className="bg-basalt py-20 text-basalt-ink sm:py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2
              className="font-display font-medium tracking-[-0.02em] text-basalt-ink"
              style={{ fontSize: 'clamp(1.85rem, 3.5vw, 2.75rem)' }}
            >
              Try the Tempo-Glow
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-basalt-muted sm:text-base">
              Spin or tap a duration on the fixed stone top, then double-press the center button to start.
              The real pebble has no screen—this readout is only here so you can preview the countdown.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid items-center gap-10 sm:mt-14 lg:grid-cols-12 lg:gap-10">
          {/* Interactive Stone Pebble Hardware Simulator */}
          <Reveal variant="scale" className="lg:col-span-7">
            <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-basalt-ink/10 bg-basalt-surface px-4 py-12 sm:rounded-3xl sm:px-6 sm:py-16">
              <div
                className={`relative flex h-[250px] w-[250px] items-center justify-center min-[400px]:h-[286px] min-[400px]:w-[286px] sm:h-[360px] sm:w-[360px] ${
                  status === 'complete' ? 'animate-pebble-vibrate' : ''
                }`}
              >
                {/* Silent vibration ripple rings when complete */}
                {status === 'complete' && (
                  <>
                    <div
                      className="pointer-events-none absolute inset-[-14px] rounded-full border border-glow-green/45 animate-vibrate-ripple sm:inset-[-18px]"
                      aria-hidden="true"
                    />
                    <div
                      className="pointer-events-none absolute inset-[-14px] rounded-full border border-glow-green/35 animate-vibrate-ripple sm:inset-[-18px]"
                      style={{ animationDelay: '0.6s' }}
                      aria-hidden="true"
                    />
                  </>
                )}

                {/* Tactile detent pulse on ring duration snap */}
                {detentKey > 0 && (
                  <div
                    key={detentKey}
                    className="pointer-events-none absolute inset-[-6px] rounded-full border border-glow-green/35 animate-detent-flash"
                    aria-hidden="true"
                  />
                )}

                {/* Ambient LED Base Glow underneath the matte stone body */}
                <div
                  className={`pointer-events-none absolute inset-[-12px] rounded-full transition-opacity duration-500 ${
                    status === 'complete'
                      ? 'animate-breathe opacity-100'
                      : status === 'running'
                      ? 'opacity-60'
                      : status === 'paused'
                      ? 'opacity-30'
                      : 'opacity-22'
                  }`}
                  style={{
                    background:
                      status === 'complete'
                        ? 'radial-gradient(circle, rgba(74,222,128,0.58) 44%, rgba(74,222,128,0.22) 66%, transparent 78%)'
                        : 'radial-gradient(circle, rgba(74,222,128,0.34) 48%, rgba(74,222,128,0.10) 68%, transparent 78%)',
                    filter: 'blur(14px)',
                  }}
                  aria-hidden="true"
                />

                {/* Smooth hairline progress halo encircling the pebble rim */}
                <svg
                  viewBox="0 0 100 100"
                  className="pointer-events-none absolute inset-[-5px] -rotate-90"
                  aria-hidden="true"
                >
                  <circle
                    cx="50"
                    cy="50"
                    r={RING_RADIUS}
                    fill="none"
                    stroke="rgba(74, 222, 128, 0.14)"
                    strokeWidth="0.6"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r={RING_RADIUS}
                    fill="none"
                    stroke="#4ADE80"
                    strokeWidth={status === 'complete' ? '1.3' : '0.9'}
                    strokeLinecap="round"
                    strokeDasharray={RING_CIRCUMFERENCE}
                    strokeDashoffset={strokeDashoffset}
                    className="transition-[stroke-dashoffset,opacity] duration-200 ease-linear"
                    style={{
                      opacity: status === 'ready' ? 0 : 0.9,
                    }}
                  />
                </svg>

                {/* Outer Matte Stone Body (stationary — numbers printed on this top surface) */}
                <div
                  ref={dialRef}
                  className="relative h-full w-full rounded-full stone-surface shadow-[0_24px_50px_-10px_rgba(0,0,0,0.85),inset_0_2px_4px_rgba(255,255,255,0.12),inset_0_-10px_22px_rgba(0,0,0,0.55)] select-none"
                >
                  {/* Crisp thin base edge light peeking underneath */}
                  <div
                    className={`pointer-events-none absolute inset-0 rounded-full transition-opacity duration-500 ${
                      status === 'complete'
                        ? 'opacity-100'
                        : status === 'running'
                        ? 'opacity-50'
                        : 'opacity-20'
                    }`}
                    style={{
                      boxShadow:
                        status === 'complete'
                          ? '0 0 0 2px rgba(74,222,128,0.55), 0 12px 32px rgba(74,222,128,0.45)'
                          : '0 0 0 1px rgba(74,222,128,0.28)',
                    }}
                    aria-hidden="true"
                  />

                  {/* Fixed printed duration numbers on the stone top */}
                  {DURATIONS.map((item) => {
                    const rad = ((item.angle - 90) * Math.PI) / 180;
                    const radiusPct = 39.5;
                    const leftPct = 50 + radiusPct * Math.cos(rad);
                    const topPct = 50 + radiusPct * Math.sin(rad);
                    const isActive = item.minutes === selectedMinutes;

                    return (
                      <button
                        key={item.minutes}
                        type="button"
                        onClick={() => selectDuration(item.minutes)}
                        aria-label={`Set timer to ${item.minutes} minutes`}
                        style={{
                          left: `${leftPct}%`,
                          top: `${topPct}%`,
                        }}
                        className={`absolute z-20 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full font-display text-sm font-medium tracking-wide transition-[color,transform] duration-150 active:scale-90 focus-visible:outline-2 focus-visible:outline-glow-green sm:text-base ${
                          isActive
                            ? 'text-white'
                            : 'text-basalt-ink/55 hover:text-basalt-ink/90'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}

                  {/* Flush-Mounted Rotating Outer Ring carrying the small black arrow (touch-none prevents mobile scroll hijacking) */}
                  <div
                    role="slider"
                    tabIndex={0}
                    aria-label="Rotating duration ring"
                    aria-valuemin={15}
                    aria-valuemax={60}
                    aria-valuenow={selectedMinutes}
                    onPointerDown={(e) => {
                      e.stopPropagation();
                      e.currentTarget.setPointerCapture?.(e.pointerId);
                      setIsDragging(true);
                      updateFromPointer(e.clientX, e.clientY);
                    }}
                    onKeyDown={(e) => {
                      const idx = DURATIONS.findIndex((d) => d.minutes === selectedMinutes);
                      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
                        e.preventDefault();
                        selectDuration(DURATIONS[(idx + 1) % DURATIONS.length].minutes);
                      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
                        e.preventDefault();
                        selectDuration(DURATIONS[(idx - 1 + DURATIONS.length) % DURATIONS.length].minutes);
                      }
                    }}
                    className="absolute inset-[18.5%] z-10 cursor-grab touch-none rounded-full stone-surface border border-black/60 shadow-[inset_0_1px_1px_rgba(255,255,255,0.12),0_1px_2px_rgba(0,0,0,0.65)] active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glow-green"
                    style={{
                      transform: `rotate(${ringAngle}deg)`,
                      transition: isDragging
                        ? 'none'
                        : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  >
                    {/* Small black triangular arrow printed on the rotating ring pointing outward */}
                    <svg
                      viewBox="0 0 20 14"
                      className="pointer-events-none absolute left-1/2 top-[3px] h-3 w-3.5 -translate-x-1/2 drop-shadow-[0_1px_0_rgba(255,255,255,0.16)] sm:top-[4px] sm:h-3.5 sm:w-4"
                      aria-hidden="true"
                    >
                      <polygon points="10,0 18,12 2,12" fill="#0B0B0A" />
                    </svg>
                  </div>

                  {/* Fixed Center Button blending seamlessly into the top surface with a subtle narrow seam */}
                  <button
                    type="button"
                    onClick={handleCenterSurfaceTap}
                    aria-label="Double-tap center button to start or pause timer"
                    className={`absolute inset-[29.5%] z-30 flex cursor-pointer touch-manipulation items-center justify-center rounded-full stone-cap border transition-[transform,filter] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glow-green ${
                      isPressed
                        ? 'scale-[0.97] border-black/80 shadow-[inset_0_4px_10px_rgba(0,0,0,0.55)]'
                        : 'scale-100 border-black/55 shadow-[inset_0_1px_2px_rgba(255,255,255,0.10),0_0_0_1px_rgba(255,255,255,0.04)] hover:brightness-105'
                    }`}
                  >
                    {/* Subtle ripple wave radiating cleanly from center press */}
                    {tapBurstKey > 0 && (
                      <span
                        key={tapBurstKey}
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-full border border-glow-green/55 animate-tap-burst"
                      />
                    )}
                    <span className="sr-only">
                      Double-press center button to start or pause
                    </span>
                  </button>
                </div>
              </div>

              {/* Subtle gesture helper caption under the stone pebble */}
              <div className="mt-8 min-h-[24px] px-2 text-center">
                {tapHint ? (
                  <p className="text-xs font-medium text-glow-green transition-opacity duration-150">
                    {tapHint}
                  </p>
                ) : (
                  <p className="text-xs text-basalt-muted">
                    Drag the ring or tap 15 / 30 / 45 / 60 · Double-tap the center
                  </p>
                )}
              </div>
            </div>
          </Reveal>

          {/* Demo Companion Control Panel */}
          <Reveal delay={100} className="lg:col-span-5">
            <div className="space-y-7 sm:space-y-8">
              {/* Simulated Status & Countdown (explicit text paired with glow color) */}
              <div className="border-b border-basalt-ink/10 pb-6 sm:pb-7">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs text-basalt-muted">
                    Simulated status
                  </span>
                  <span
                    className={`text-xs font-medium ${
                      status === 'complete'
                        ? 'text-glow-green'
                        : status === 'running'
                        ? 'text-basalt-ink'
                        : 'text-basalt-muted'
                    }`}
                  >
                    {statusText[status]}
                  </span>
                </div>

                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <p className="font-mono text-[2.75rem] font-normal leading-none tracking-tight text-basalt-ink tabular-nums min-[400px]:text-5xl sm:text-6xl">
                    {formatTime(remainingSeconds)}
                  </p>
                  <p className="text-xs text-basalt-muted tabular-nums whitespace-nowrap">
                    Set to {selectedMinutes} min
                  </p>
                </div>

                {/* Hairline progress rail */}
                <div className="mt-5 h-[2px] w-full overflow-hidden rounded-full bg-basalt-ink/10">
                  <div
                    className={`h-full rounded-full transition-transform duration-200 origin-left ${
                      status === 'complete' ? 'bg-glow-green' : 'bg-glow-green/75'
                    }`}
                    style={{
                      transform: `scaleX(${Math.max(0.02, progress)})`,
                    }}
                  />
                </div>
              </div>

              {/* Duration selector */}
              <div>
                <p className="text-xs text-basalt-muted">
                  1. Rotate ring to duration
                </p>
                <div className="mt-3 grid grid-cols-4 gap-2">
                  {DURATIONS.map((item) => {
                    const active = selectedMinutes === item.minutes;
                    return (
                      <button
                        key={item.minutes}
                        type="button"
                        onClick={() => selectDuration(item.minutes)}
                        className={`min-h-[46px] rounded-xl border font-mono text-sm tabular-nums transition-[background-color,color,border-color,transform] duration-150 active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glow-green ${
                          active
                            ? 'border-basalt-ink bg-basalt-ink text-basalt font-medium'
                            : 'border-basalt-ink/12 bg-basalt-surface text-basalt-ink/80 hover:border-basalt-ink/30 hover:text-basalt-ink'
                        }`}
                      >
                        {item.minutes}m
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Primary double-press button & secondary actions */}
              <div>
                <p className="text-xs text-basalt-muted">
                  2. Trigger center button
                </p>
                <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={triggerDoublePress}
                    className="inline-flex min-h-[48px] flex-1 items-center justify-center rounded-full bg-glow-green px-6 py-3 text-sm font-semibold text-basalt transition-[background-color,transform] duration-150 hover:bg-[#5ce88f] active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glow-green"
                  >
                    {status === 'running'
                      ? 'Double-Press to Pause'
                      : status === 'complete'
                      ? 'Double-Press to Restart'
                      : 'Double-Press Center'}
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    aria-label="Reset timer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-basalt-ink/15 px-5 py-3 text-sm font-medium text-basalt-ink transition-[background-color,border-color,transform] duration-150 hover:border-basalt-ink/35 hover:bg-basalt-elevated active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glow-green"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    Reset
                  </button>
                </div>
              </div>

              {/* Demo preview options */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-basalt-ink/10 pt-5">
                <button
                  type="button"
                  onClick={() => setFastMode((prev) => !prev)}
                  className={`inline-flex min-h-[44px] items-center gap-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glow-green ${
                    fastMode ? 'text-glow-green' : 'text-basalt-muted hover:text-basalt-ink'
                  }`}
                >
                  <FastForward className="h-3.5 w-3.5" aria-hidden="true" />
                  {fastMode ? 'Fast demo: On (60×)' : 'Fast demo: Off (1×)'}
                </button>
                <button
                  type="button"
                  onClick={handleTriggerComplete}
                  className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium text-basalt-muted transition-colors duration-150 hover:text-glow-green whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glow-green"
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  Preview green completion glow
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
