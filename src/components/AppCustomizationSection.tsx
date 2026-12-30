import { useState } from 'react';
import { Bluetooth, Check } from 'lucide-react';
import { Reveal } from './Reveal';

interface GlowPreset {
  id: string;
  name: string;
  hex: string;
  rgb: string;
  description: string;
}

const GLOW_PRESETS: GlowPreset[] = [
  {
    id: 'green',
    name: 'Pulse Green',
    hex: '#4ADE80',
    rgb: '74, 222, 128',
    description: 'Default completion glow',
  },
  {
    id: 'amber',
    name: 'Warm Amber',
    hex: '#F5B763',
    rgb: '245, 183, 99',
    description: 'Late-evening desk mode',
  },
  {
    id: 'mist',
    name: 'Calm Mist',
    hex: '#7CC4C9',
    rgb: '124, 196, 201',
    description: 'Cool morning clarity',
  },
  {
    id: 'ivory',
    name: 'Soft Ivory',
    hex: '#E8E3D9',
    rgb: '232, 227, 217',
    description: 'Neutral paper light',
  },
];

type PatternId = 'breathe' | 'double' | 'steady';

const ALERT_PATTERNS: { id: PatternId; label: string; note: string; className: string }[] = [
  {
    id: 'breathe',
    label: 'Gentle breathe',
    note: 'Slow rise and fade',
    className: 'animate-breathe',
  },
  {
    id: 'double',
    label: 'Double pulse',
    note: 'Two quiet taps of light',
    className: 'animate-double-pulse',
  },
  {
    id: 'steady',
    label: 'Steady fade',
    note: 'Soft continuous halo',
    className: 'animate-steady-fade',
  },
];

type VibrationFeel = 'Soft' | 'Balanced' | 'Firm';
const VIBRATION_FEELS: VibrationFeel[] = ['Soft', 'Balanced', 'Firm'];

type SessionPref = 'End-only glow' | 'Final 5-min dim glow' | 'Break reminder';
const SESSION_PREFS: SessionPref[] = [
  'End-only glow',
  'Final 5-min dim glow',
  'Break reminder',
];

export function AppCustomizationSection() {
  const [selectedColor, setSelectedColor] = useState<GlowPreset>(GLOW_PRESETS[0]);
  const [pattern, setPattern] = useState<PatternId>('breathe');
  const [brightness, setBrightness] = useState<number>(75);
  const [vibration, setVibration] = useState<VibrationFeel>('Balanced');
  const [sessionPref, setSessionPref] = useState<SessionPref>('End-only glow');
  const [previewingAlert, setPreviewingAlert] = useState<boolean>(false);

  const activePattern =
    ALERT_PATTERNS.find((p) => p.id === pattern) ?? ALERT_PATTERNS[0];

  const glowOpacity = Math.max(0.18, brightness / 100);

  const handlePreviewAlert = () => {
    setPreviewingAlert(true);
    window.setTimeout(() => {
      setPreviewingAlert(false);
    }, 2400);
  };

  return (
    <section className="bg-basalt py-24 text-basalt-ink md:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2
              className="font-display font-medium tracking-[-0.02em] text-basalt-ink"
              style={{ fontSize: 'clamp(1.85rem, 3.5vw, 2.75rem)' }}
            >
              Tune it once over Bluetooth
            </h2>
            <p className="mt-4 text-base leading-relaxed text-basalt-muted">
              Pulse green is built in as the calm default. Whenever you want a softer evening amber, lower brightness, or a firmer vibration pulse, adjust it in the companion app—your preferences save directly on the pebble.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left: Minimal Companion App Control Panel */}
          <Reveal className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-basalt-ink/10 bg-basalt-surface p-7 sm:p-9">
              <div className="space-y-8">
                {/* Subtle panel header */}
                <div className="flex items-center justify-between border-b border-basalt-ink/10 pb-5">
                  <div className="flex items-center gap-2.5 text-sm font-medium text-basalt-ink">
                    <Bluetooth className="h-4 w-4 text-basalt-muted" aria-hidden="true" />
                    <span>Tempo-Glow Companion</span>
                  </div>
                  <span className="text-xs text-basalt-muted">
                    BLE preview
                  </span>
                </div>

                {/* Glow color selector */}
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-medium text-basalt-ink">
                      Base glow color
                    </span>
                    <span className="text-xs text-basalt-muted">
                      {selectedColor.name}
                    </span>
                  </div>
                  <div className="mt-3.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {GLOW_PRESETS.map((preset) => {
                      const active = preset.id === selectedColor.id;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => setSelectedColor(preset)}
                          className={`flex min-h-[48px] items-center justify-between rounded-xl border px-3 py-2 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glow-green ${
                            active
                              ? 'border-basalt-ink/40 bg-basalt-elevated text-basalt-ink'
                              : 'border-basalt-ink/10 bg-basalt/40 text-basalt-muted hover:border-basalt-ink/25 hover:text-basalt-ink'
                          }`}
                        >
                          <span className="flex items-center gap-2 truncate">
                            <span
                              className="h-3.5 w-3.5 shrink-0 rounded-full border border-white/20"
                              style={{ backgroundColor: preset.hex }}
                              aria-hidden="true"
                            />
                            <span className="truncate text-xs font-medium">
                              {preset.name.split(' ')[1]}
                            </span>
                          </span>
                          {active && <Check className="h-3.5 w-3.5 shrink-0 text-basalt-ink" aria-hidden="true" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Alert pattern */}
                <div>
                  <span className="text-sm font-medium text-basalt-ink">
                    Light pulse pattern
                  </span>
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {ALERT_PATTERNS.map((item) => {
                      const active = item.id === pattern;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setPattern(item.id)}
                          className={`min-h-[44px] rounded-xl border px-2.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glow-green ${
                            active
                              ? 'border-basalt-ink bg-basalt-ink text-basalt'
                              : 'border-basalt-ink/10 bg-basalt/40 text-basalt-muted hover:border-basalt-ink/25 hover:text-basalt-ink'
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Brightness slider */}
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <label
                      htmlFor="brightness-slider"
                      className="text-sm font-medium text-basalt-ink"
                    >
                      Base LED brightness
                    </label>
                    <span className="font-mono text-xs text-basalt-muted tabular-nums">
                      {brightness}%
                    </span>
                  </div>
                  <input
                    id="brightness-slider"
                    type="range"
                    min={15}
                    max={100}
                    step={5}
                    value={brightness}
                    onChange={(e) => setBrightness(Number(e.target.value))}
                    className="tempo-slider mt-3 w-full"
                  />
                </div>

                {/* Vibration & Session preferences */}
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <span className="text-sm font-medium text-basalt-ink">
                      Vibration intensity
                    </span>
                    <div className="mt-2.5 flex gap-1.5 rounded-xl bg-basalt/60 p-1">
                      {VIBRATION_FEELS.map((feel) => (
                        <button
                          key={feel}
                          type="button"
                          onClick={() => setVibration(feel)}
                          className={`min-h-[38px] flex-1 rounded-lg text-xs font-medium transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-glow-green ${
                            vibration === feel
                              ? 'bg-basalt-elevated text-basalt-ink shadow-sm'
                              : 'text-basalt-muted hover:text-basalt-ink'
                          }`}
                        >
                          {feel}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="session-pref"
                      className="block text-sm font-medium text-basalt-ink"
                    >
                      Session style
                    </label>
                    <select
                      id="session-pref"
                      value={sessionPref}
                      onChange={(e) => setSessionPref(e.target.value as SessionPref)}
                      className="mt-2.5 min-h-[46px] w-full rounded-xl border border-basalt-ink/12 bg-basalt/60 px-3.5 text-xs font-medium text-basalt-ink focus-visible:outline-2 focus-visible:outline-glow-green"
                    >
                      {SESSION_PREFS.map((pref) => (
                        <option key={pref} value={pref} className="bg-basalt text-basalt-ink">
                          {pref}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handlePreviewAlert}
                className="mt-8 inline-flex min-h-[46px] w-full items-center justify-center rounded-full border border-basalt-ink/20 px-6 py-2.5 text-sm font-medium text-basalt-ink transition-colors duration-150 hover:border-basalt-ink/40 hover:bg-basalt-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glow-green"
              >
                {previewingAlert ? 'Previewing silent alert...' : 'Preview Alert'}
              </button>
            </div>
          </Reveal>

          {/* Right: Synchronized Side-Profile Stone Pebble Glow Preview */}
          <Reveal delay={100} className="lg:col-span-6">
            <div className="relative flex h-full min-h-[380px] flex-col items-center justify-between overflow-hidden rounded-3xl border border-basalt-ink/10 bg-[#10100F] p-8 sm:p-10">
              <div className="flex w-full items-center justify-between text-xs text-basalt-muted">
                <span>Live desk preview</span>
                <span>{selectedColor.name} · {brightness}%</span>
              </div>

              {/* Sculpted stone dome resting above dark desk horizon */}
              <div className="relative my-10 flex w-full max-w-md flex-col items-center justify-center">
                {/* Silent vibration ripple when user clicks Preview Alert */}
                {previewingAlert && (
                  <>
                    <div
                      className="pointer-events-none absolute bottom-1 h-16 w-[300px] rounded-[50%] border animate-vibrate-ripple"
                      style={{ borderColor: `rgba(${selectedColor.rgb}, 0.55)` }}
                      aria-hidden="true"
                    />
                    <div
                      className="pointer-events-none absolute bottom-1 h-16 w-[300px] rounded-[50%] border animate-vibrate-ripple"
                      style={{
                        borderColor: `rgba(${selectedColor.rgb}, 0.35)`,
                        animationDelay: '0.5s',
                      }}
                      aria-hidden="true"
                    />
                  </>
                )}

                {/* Ambient diffused surface glow cast onto desk */}
                <div
                  className={`pointer-events-none absolute bottom-[-18px] h-24 w-[88%] rounded-[50%] ${activePattern.className}`}
                  style={{
                    background: `radial-gradient(ellipse at center, rgba(${selectedColor.rgb}, ${glowOpacity * 0.72}) 0%, rgba(${selectedColor.rgb}, ${glowOpacity * 0.25}) 48%, transparent 74%)`,
                    filter: 'blur(18px)',
                  }}
                  aria-hidden="true"
                />

                {/* Stone pebble profile SVG */}
                <div
                  className={`relative z-10 w-full max-w-[320px] ${
                    previewingAlert ? 'animate-pebble-vibrate' : ''
                  }`}
                >
                  <svg viewBox="0 0 320 140" className="w-full" aria-hidden="true">
                    <defs>
                      <radialGradient id="domeShade" cx="42%" cy="22%" r="72%">
                        <stop offset="0%" stopColor="#4F504C" />
                        <stop offset="52%" stopColor="#2E2F2C" />
                        <stop offset="100%" stopColor="#161614" />
                      </radialGradient>
                      <linearGradient id="rimLight" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor={`rgba(${selectedColor.rgb}, 0)`} />
                        <stop offset="22%" stopColor={`rgba(${selectedColor.rgb}, ${glowOpacity})`} />
                        <stop offset="50%" stopColor={`rgba(${selectedColor.rgb}, ${Math.min(1, glowOpacity + 0.12)})`} />
                        <stop offset="78%" stopColor={`rgba(${selectedColor.rgb}, ${glowOpacity})`} />
                        <stop offset="100%" stopColor={`rgba(${selectedColor.rgb}, 0)`} />
                      </linearGradient>
                    </defs>

                    {/* Base light diffuser strip */}
                    <path
                      d="M54 114 C96 124, 224 124, 266 114"
                      fill="none"
                      stroke="url(#rimLight)"
                      strokeWidth="5"
                      strokeLinecap="round"
                      className={activePattern.className}
                    />

                    {/* Main matte stone dome */}
                    <path
                      d="M28 102 C28 36, 92 22, 160 22 C228 22, 292 36, 292 102 C292 116, 232 122, 160 122 C88 122, 28 116, 28 102 Z"
                      fill="url(#domeShade)"
                    />

                    {/* Subtle blending center button seam */}
                    <ellipse
                      cx="160"
                      cy="42"
                      rx="66"
                      ry="14"
                      fill="none"
                      stroke="#0A0A09"
                      strokeOpacity="0.65"
                      strokeWidth="1.2"
                    />
                    <ellipse
                      cx="160"
                      cy="41.5"
                      rx="65"
                      ry="13.5"
                      fill="none"
                      stroke="rgba(255,255,255,0.08)"
                      strokeWidth="0.8"
                    />

                    {/* Small black arrow on front curve of rotating ring */}
                    <polygon points="160,68 165,61 155,61" fill="#0A0A09" />
                    <text
                      x="160"
                      y="84"
                      textAnchor="middle"
                      fill="#EAE6DC"
                      fontSize="13"
                      fontFamily="Outfit, sans-serif"
                      fontWeight="500"
                    >
                      45
                    </text>
                  </svg>
                </div>

                {/* Desk hairline */}
                <div
                  className="h-px w-full bg-gradient-to-r from-transparent via-basalt-ink/20 to-transparent"
                  aria-hidden="true"
                />
              </div>

              {/* Clean unboxed summary footer */}
              <div className="flex w-full flex-wrap items-center justify-between gap-3 border-t border-basalt-ink/10 pt-5 text-xs text-basalt-muted">
                <span>
                  {activePattern.label} · {vibration} vibration
                </span>
                <span>{sessionPref}</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
