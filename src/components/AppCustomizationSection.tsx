import { useState } from 'react';
import {
  Check,
  ChevronRight,
  Moon,
  Radio,
  Smartphone,
  Sparkles,
  Vibrate,
  WifiOff,
} from 'lucide-react';
import { Reveal } from './Reveal';

interface GlowPreset {
  id: string;
  name: string;
  shortName: string;
  hex: string;
  rgb: string;
  note: string;
}

const GLOW_PRESETS: GlowPreset[] = [
  {
    id: 'green',
    name: 'Pulse Green',
    shortName: 'Green',
    hex: '#4ADE80',
    rgb: '74, 222, 128',
    note: 'Default completion glow',
  },
  {
    id: 'amber',
    name: 'Warm Amber',
    shortName: 'Amber',
    hex: '#F5B763',
    rgb: '245, 183, 99',
    note: 'Evening desk warmth',
  },
  {
    id: 'mist',
    name: 'Calm Mist',
    shortName: 'Mist',
    hex: '#7CC4C9',
    rgb: '124, 196, 201',
    note: 'Morning focus clarity',
  },
  {
    id: 'ivory',
    name: 'Soft Ivory',
    shortName: 'Ivory',
    hex: '#E8E3D9',
    rgb: '232, 227, 217',
    note: 'Neutral paper light',
  },
];

type PatternId = 'breathe' | 'double' | 'steady';

const ALERT_PATTERNS: {
  id: PatternId;
  label: string;
  shortLabel: string;
  className: string;
}[] = [
  {
    id: 'breathe',
    label: 'Gentle breathe',
    shortLabel: 'Breathe',
    className: 'animate-breathe',
  },
  {
    id: 'double',
    label: 'Double pulse',
    shortLabel: 'Double',
    className: 'animate-double-pulse',
  },
  {
    id: 'steady',
    label: 'Steady fade',
    shortLabel: 'Steady',
    className: 'animate-steady-fade',
  },
];

type VibrationFeel = 'Soft' | 'Balanced' | 'Firm';
const VIBRATION_FEELS: VibrationFeel[] = ['Soft', 'Balanced', 'Firm'];

type SessionPref = 'End-only glow' | 'Final 5m dim' | 'Break cue';
const SESSION_PREFS: SessionPref[] = [
  'End-only glow',
  'Final 5m dim',
  'Break cue',
];

type AppTab = 'home' | 'light' | 'haptics';

interface FocusPreset {
  id: string;
  title: string;
  minutes: 15 | 30 | 45 | 60;
  colorId: string;
  pattern: PatternId;
  brightness: number;
  vibration: VibrationFeel;
  sessionPref: SessionPref;
}

const FOCUS_PRESETS: FocusPreset[] = [
  {
    id: 'deep',
    title: 'Deep Work',
    minutes: 45,
    colorId: 'green',
    pattern: 'breathe',
    brightness: 75,
    vibration: 'Balanced',
    sessionPref: 'End-only glow',
  },
  {
    id: 'reading',
    title: 'Reading',
    minutes: 30,
    colorId: 'ivory',
    pattern: 'steady',
    brightness: 50,
    vibration: 'Soft',
    sessionPref: 'Final 5m dim',
  },
  {
    id: 'sprint',
    title: 'Quick Sprint',
    minutes: 15,
    colorId: 'mist',
    pattern: 'double',
    brightness: 85,
    vibration: 'Firm',
    sessionPref: 'Break cue',
  },
  {
    id: 'evening',
    title: 'Evening Calm',
    minutes: 60,
    colorId: 'amber',
    pattern: 'breathe',
    brightness: 35,
    vibration: 'Soft',
    sessionPref: 'End-only glow',
  },
];

export function AppCustomizationSection() {
  const [activeTab, setActiveTab] = useState<AppTab>('home');
  const [selectedPresetId, setSelectedPresetId] = useState<string>('deep');
  const [selectedColor, setSelectedColor] = useState<GlowPreset>(GLOW_PRESETS[0]);
  const [dialMinutes, setDialMinutes] = useState<15 | 30 | 45 | 60>(45);
  const [pattern, setPattern] = useState<PatternId>('breathe');
  const [brightness, setBrightness] = useState<number>(75);
  const [vibration, setVibration] = useState<VibrationFeel>('Balanced');
  const [sessionPref, setSessionPref] = useState<SessionPref>('End-only glow');
  const [deskMute, setDeskMute] = useState<boolean>(true);
  const [lightTap, setLightTap] = useState<boolean>(false);
  const [quietHours, setQuietHours] = useState<boolean>(false);
  const [previewingAlert, setPreviewingAlert] = useState<boolean>(false);
  const [syncPulseKey, setSyncPulseKey] = useState<number>(0);
  const [syncStatus, setSyncStatus] = useState<string>('Synced to pebble');

  const activePattern =
    ALERT_PATTERNS.find((p) => p.id === pattern) ?? ALERT_PATTERNS[0];

  const effectiveBrightness = quietHours ? Math.min(brightness, 25) : brightness;
  const glowOpacity = Math.max(0.16, effectiveBrightness / 100);

  const triggerSyncFeedback = (label: string) => {
    setSyncPulseKey((k) => k + 1);
    setSyncStatus('Syncing…');
    window.setTimeout(() => {
      setSyncStatus(label);
    }, 320);
  };

  const applyPreset = (preset: FocusPreset) => {
    setSelectedPresetId(preset.id);
    setDialMinutes(preset.minutes);
    const color =
      GLOW_PRESETS.find((c) => c.id === preset.colorId) ?? GLOW_PRESETS[0];
    setSelectedColor(color);
    setPattern(preset.pattern);
    setBrightness(preset.brightness);
    setVibration(preset.vibration);
    setSessionPref(preset.sessionPref);
    triggerSyncFeedback(`Synced "${preset.title}"`);
  };

  const handlePreviewAlert = () => {
    setPreviewingAlert(true);
    setSyncStatus('Sending test pulse');
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        const ms = vibration === 'Soft' ? 18 : vibration === 'Firm' ? 42 : 28;
        navigator.vibrate([ms, 70, ms]);
      } catch {
        // Ignore blocked vibrate calls
      }
    }
    window.setTimeout(() => {
      setPreviewingAlert(false);
      setSyncStatus('Synced to pebble');
    }, 2200);
  };

  const handleColorPick = (preset: GlowPreset) => {
    setSelectedColor(preset);
    setSelectedPresetId('custom');
    triggerSyncFeedback(`Updated to ${preset.name}`);
  };

  const handlePatternPick = (id: PatternId, label: string) => {
    setPattern(id);
    setSelectedPresetId('custom');
    triggerSyncFeedback(`${label} saved`);
  };

  return (
    <section
      id="app"
      className="bg-basalt py-20 text-basalt-ink sm:py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2
              className="font-display font-medium tracking-[-0.02em] text-basalt-ink"
              style={{ fontSize: 'clamp(1.85rem, 3.5vw, 2.75rem)' }}
            >
              Interactive companion app preview
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-basalt-muted sm:text-base">
              Tempo-Glow works completely offline out of the box. When you want to fine-tune its light, vibration, or quiet hours, explore the mobile app below—every tap updates the desk pebble live.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid items-center gap-10 sm:mt-14 lg:grid-cols-12 lg:gap-12">
          {/* Left: Interactive Mobile Phone Mockup */}
          <Reveal className="flex justify-center lg:col-span-5">
            <div className="relative w-full max-w-[336px] rounded-[44px] border-[1px] border-white/15 bg-[#0D0D0C] p-2.5 shadow-[0_32px_70px_-24px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.12)]">
              {/* Subtle side hardware buttons */}
              <span
                aria-hidden="true"
                className="absolute -left-[2.5px] top-24 h-7 w-[2px] rounded-l bg-white/15"
              />
              <span
                aria-hidden="true"
                className="absolute -left-[2.5px] top-36 h-12 w-[2px] rounded-l bg-white/15"
              />
              <span
                aria-hidden="true"
                className="absolute -right-[2.5px] top-32 h-14 w-[2px] rounded-r bg-white/15"
              />

              {/* Inner Phone Viewport */}
              <div className="relative flex h-[640px] flex-col overflow-hidden rounded-[35px] border border-white/6 bg-basalt text-basalt-ink">
                {/* Ambient tint softly matching active glow color at top */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-44 transition-[background] duration-500"
                  style={{
                    background: `radial-gradient(ellipse 80% 70% at 50% -10%, rgba(${selectedColor.rgb}, ${
                      quietHours ? 0.1 : 0.18
                    }), transparent 72%)`,
                  }}
                />

                {/* Top Status Bar & Compact Dynamic Island */}
                <div className="relative z-10 flex items-center justify-between px-6 pb-2 pt-3 text-[11px] font-medium text-basalt-ink/80 tabular-nums">
                  <span>9:41</span>
                  <span
                    aria-hidden="true"
                    className="h-[22px] w-[78px] rounded-full bg-black"
                  />
                  <span className="flex items-center gap-1.5">
                    <Radio className="h-3 w-3 text-basalt-ink/70" aria-hidden="true" />
                    <span>BLE</span>
                  </span>
                </div>

                {/* App Header */}
                <div className="relative z-10 flex items-center justify-between border-b border-basalt-ink/8 px-5 pb-3.5 pt-2">
                  <div>
                    <p className="font-display text-[17px] font-medium leading-tight tracking-tight text-basalt-ink">
                      Tempo-Glow
                    </p>
                    <p className="mt-0.5 text-[11px] text-basalt-muted">
                      Desk Pebble · 84% battery
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handlePreviewAlert}
                    aria-label="Send test pulse to desk pebble"
                    className="inline-flex min-h-[38px] items-center justify-center rounded-full border border-basalt-ink/15 px-3 text-[11px] font-medium text-basalt-ink transition-[background-color,transform] duration-150 hover:bg-basalt-elevated active:scale-95 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-glow-green"
                  >
                    {previewingAlert ? 'Pulsing…' : 'Ping'}
                  </button>
                </div>

                {/* Scrollable App Body */}
                <div className="relative z-10 flex-1 overflow-y-auto px-5 py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {activeTab === 'home' && (
                    <div key="tab-home" className="animate-app-tab space-y-5">
                      {/* Mini Paired Pebble Hero Card inside App */}
                      <div className="flex flex-col items-center rounded-2xl border border-basalt-ink/8 bg-basalt-surface px-4 pb-4 pt-5">
                        <div className="relative flex h-24 w-full items-center justify-center">
                          <div
                            aria-hidden="true"
                            className={`pointer-events-none absolute bottom-1 h-11 w-36 rounded-[50%] transition-[background] duration-500 ${activePattern.className}`}
                            style={{
                              background: `radial-gradient(ellipse at center, rgba(${selectedColor.rgb}, ${
                                glowOpacity * 0.85
                              }) 0%, rgba(${selectedColor.rgb}, ${
                                glowOpacity * 0.25
                              }) 52%, transparent 76%)`,
                              filter: 'blur(10px)',
                            }}
                          />
                          <div
                            className={`relative z-10 ${
                              previewingAlert ? 'animate-pebble-vibrate' : ''
                            }`}
                          >
                            <svg
                              viewBox="0 0 180 86"
                              className="h-[72px] w-[150px]"
                              aria-hidden="true"
                            >
                              <defs>
                                <radialGradient id="phoneDomeShade" cx="42%" cy="22%" r="72%">
                                  <stop offset="0%" stopColor="#52534F" />
                                  <stop offset="52%" stopColor="#2F302D" />
                                  <stop offset="100%" stopColor="#161614" />
                                </radialGradient>
                              </defs>
                              <path
                                d="M22 65 C22 22, 58 14, 90 14 C122 14, 158 22, 158 65 C158 74, 128 78, 90 78 C52 78, 22 74, 22 65 Z"
                                fill="url(#phoneDomeShade)"
                              />
                              <ellipse
                                cx="90"
                                cy="26"
                                rx="34"
                                ry="7.5"
                                fill="none"
                                stroke="#090908"
                                strokeOpacity="0.65"
                                strokeWidth="1"
                              />
                              <polygon points="90,41 93.5,36 86.5,36" fill="#090908" />
                              <text
                                x="90"
                                y="54"
                                textAnchor="middle"
                                fill="#EAE6DC"
                                fontSize="10"
                                fontFamily="Outfit, sans-serif"
                                fontWeight="500"
                              >
                                {dialMinutes}
                              </text>
                              <path
                                d="M36 72 C62 79, 118 79, 144 72"
                                fill="none"
                                stroke={`rgba(${selectedColor.rgb}, ${glowOpacity})`}
                                strokeWidth="3"
                                strokeLinecap="round"
                                className={activePattern.className}
                              />
                            </svg>
                          </div>
                        </div>

                        <div className="mt-1 flex w-full items-center justify-between border-t border-basalt-ink/8 pt-3 text-[11px]">
                          <span className="text-basalt-muted">
                            {selectedColor.name} · {effectiveBrightness}%
                          </span>
                          <span className="font-mono text-basalt-ink/90 tabular-nums">
                            {dialMinutes} min
                          </span>
                        </div>
                      </div>

                      {/* Focus Presets Grid */}
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium text-basalt-ink">
                            Quick presets
                          </span>
                          <span className="text-[11px] text-basalt-muted">
                            Tap to sync
                          </span>
                        </div>
                        <div className="mt-2.5 grid grid-cols-2 gap-2">
                          {FOCUS_PRESETS.map((preset) => {
                            const isActive = selectedPresetId === preset.id;
                            const presetColor =
                              GLOW_PRESETS.find((c) => c.id === preset.colorId) ??
                              GLOW_PRESETS[0];
                            return (
                              <button
                                key={preset.id}
                                type="button"
                                onClick={() => applyPreset(preset)}
                                className={`flex min-h-[64px] flex-col justify-between rounded-xl border p-3 text-left transition-[background-color,border-color,transform] duration-150 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-glow-green ${
                                  isActive
                                    ? 'border-basalt-ink/40 bg-basalt-elevated'
                                    : 'border-basalt-ink/8 bg-basalt-surface hover:border-basalt-ink/20'
                                }`}
                              >
                                <div className="flex w-full items-center justify-between">
                                  <span
                                    className="h-2.5 w-2.5 rounded-full"
                                    style={{ backgroundColor: presetColor.hex }}
                                    aria-hidden="true"
                                  />
                                  <span className="font-mono text-[11px] text-basalt-muted tabular-nums">
                                    {preset.minutes}m
                                  </span>
                                </div>
                                <span className="text-xs font-medium text-basalt-ink">
                                  {preset.title}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Quick Offline / Battery Info Rows */}
                      <div className="divide-y divide-basalt-ink/8 rounded-2xl border border-basalt-ink/8 bg-basalt-surface px-3.5">
                        <div className="flex min-h-[44px] items-center justify-between text-xs">
                          <span className="flex items-center gap-2 text-basalt-muted">
                            <WifiOff className="h-3.5 w-3.5" aria-hidden="true" />
                            Runs offline
                          </span>
                          <span className="font-medium text-basalt-ink">Saved on device</span>
                        </div>
                        <div className="flex min-h-[44px] items-center justify-between text-xs">
                          <span className="text-basalt-muted">Estimated charge</span>
                          <span className="font-mono text-basalt-ink tabular-nums">
                            ~4 weeks
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'light' && (
                    <div key="tab-light" className="animate-app-tab space-y-5">
                      {/* Base Glow Color Swatches */}
                      <div>
                        <div className="flex items-baseline justify-between">
                          <span className="text-xs font-medium text-basalt-ink">
                            Base glow color
                          </span>
                          <span className="text-[11px] text-basalt-muted">
                            {selectedColor.name}
                          </span>
                        </div>
                        <div className="mt-2.5 grid grid-cols-2 gap-2">
                          {GLOW_PRESETS.map((preset) => {
                            const active = preset.id === selectedColor.id;
                            return (
                              <button
                                key={preset.id}
                                type="button"
                                onClick={() => handleColorPick(preset)}
                                className={`flex min-h-[48px] items-center justify-between rounded-xl border px-3 py-2 text-left transition-[background-color,border-color,transform] duration-150 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-glow-green ${
                                  active
                                    ? 'border-basalt-ink/45 bg-basalt-elevated text-basalt-ink'
                                    : 'border-basalt-ink/10 bg-basalt-surface text-basalt-muted hover:text-basalt-ink'
                                }`}
                              >
                                <span className="flex items-center gap-2">
                                  <span
                                    className="h-3.5 w-3.5 rounded-full border border-white/20"
                                    style={{ backgroundColor: preset.hex }}
                                    aria-hidden="true"
                                  />
                                  <span className="text-xs font-medium">
                                    {preset.shortName}
                                  </span>
                                </span>
                                {active && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Pulse Pattern with Mini Animated Light Bars */}
                      <div>
                        <span className="text-xs font-medium text-basalt-ink">
                          Light pulse pattern
                        </span>
                        <div className="mt-2.5 space-y-2">
                          {ALERT_PATTERNS.map((item) => {
                            const active = item.id === pattern;
                            return (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => handlePatternPick(item.id, item.label)}
                                className={`flex min-h-[48px] w-full items-center justify-between rounded-xl border px-3.5 transition-[background-color,border-color,transform] duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-glow-green ${
                                  active
                                    ? 'border-basalt-ink/45 bg-basalt-elevated text-basalt-ink'
                                    : 'border-basalt-ink/8 bg-basalt-surface text-basalt-muted hover:text-basalt-ink'
                                }`}
                              >
                                <span className="text-xs font-medium">{item.label}</span>
                                <span
                                  aria-hidden="true"
                                  className={`h-1.5 w-14 rounded-full ${item.className}`}
                                  style={{ backgroundColor: selectedColor.hex }}
                                />
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Brightness Slider */}
                      <div className="rounded-2xl border border-basalt-ink/8 bg-basalt-surface px-4 py-3.5">
                        <div className="flex items-baseline justify-between">
                          <label
                            htmlFor="phone-brightness-slider"
                            className="text-xs font-medium text-basalt-ink"
                          >
                            Base LED brightness
                          </label>
                          <span className="font-mono text-xs text-basalt-muted tabular-nums">
                            {brightness}%
                          </span>
                        </div>
                        <input
                          id="phone-brightness-slider"
                          type="range"
                          min={15}
                          max={100}
                          step={5}
                          value={brightness}
                          onChange={(e) => {
                            setBrightness(Number(e.target.value));
                            setSelectedPresetId('custom');
                          }}
                          className="tempo-slider mt-1 w-full"
                        />
                        {quietHours && (
                          <p className="mt-1 text-[11px] text-basalt-muted">
                            Capped at 25% while Quiet Hours is on.
                          </p>
                        )}
                      </div>

                      {/* Session Style */}
                      <div>
                        <span className="text-xs font-medium text-basalt-ink">
                          Session cue
                        </span>
                        <div className="mt-2 grid grid-cols-3 gap-1 rounded-xl bg-basalt-surface p-1">
                          {SESSION_PREFS.map((pref) => {
                            const active = sessionPref === pref;
                            const short =
                              pref === 'End-only glow'
                                ? 'End only'
                                : pref === 'Final 5m dim'
                                ? 'Last 5m'
                                : 'Break';
                            return (
                              <button
                                key={pref}
                                type="button"
                                onClick={() => {
                                  setSessionPref(pref);
                                  setSelectedPresetId('custom');
                                  triggerSyncFeedback(`${short} cue saved`);
                                }}
                                className={`min-h-[38px] rounded-lg text-[11px] font-medium transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-glow-green ${
                                  active
                                    ? 'bg-basalt-elevated text-basalt-ink shadow-sm'
                                    : 'text-basalt-muted hover:text-basalt-ink'
                                }`}
                              >
                                {short}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'haptics' && (
                    <div key="tab-haptics" className="animate-app-tab space-y-5">
                      {/* Vibration Feel Selector */}
                      <div>
                        <span className="text-xs font-medium text-basalt-ink">
                          Vibration intensity
                        </span>
                        <div className="mt-2.5 flex gap-1.5 rounded-xl bg-basalt-surface p-1">
                          {VIBRATION_FEELS.map((feel) => (
                            <button
                              key={feel}
                              type="button"
                              onClick={() => {
                                setVibration(feel);
                                setSelectedPresetId('custom');
                                triggerSyncFeedback(`${feel} haptics saved`);
                              }}
                              className={`min-h-[42px] flex-1 rounded-lg text-xs font-medium transition-[background-color,color,transform] duration-150 active:scale-[0.97] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-glow-green ${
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

                      {/* Tactile Pulse Tester */}
                      <button
                        type="button"
                        onClick={handlePreviewAlert}
                        className="flex min-h-[56px] w-full items-center justify-between rounded-2xl border border-basalt-ink/12 bg-basalt-surface px-4 transition-[background-color,border-color,transform] duration-150 hover:border-basalt-ink/25 hover:bg-basalt-elevated active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-glow-green"
                      >
                        <span className="text-left">
                          <span className="block text-xs font-medium text-basalt-ink">
                            {previewingAlert ? 'Pulsing desk pebble…' : 'Test haptic & glow'}
                          </span>
                          <span className="mt-0.5 block text-[11px] text-basalt-muted">
                            {vibration} feel · {activePattern.shortLabel}
                          </span>
                        </span>
                        <span className="flex h-6 items-center gap-1" aria-hidden="true">
                          {[0, 1, 2, 3].map((bar) => (
                            <span
                              key={bar}
                              className={`w-1 rounded-full transition-all ${
                                previewingAlert ? 'animate-haptic-bar' : 'h-2 opacity-40'
                              }`}
                              style={{
                                height: previewingAlert ? (bar % 2 === 0 ? '20px' : '12px') : '8px',
                                backgroundColor: selectedColor.hex,
                                animationDelay: `${bar * 90}ms`,
                              }}
                            />
                          ))}
                        </span>
                      </button>

                      {/* Tactile Toggle Rows */}
                      <div className="divide-y divide-basalt-ink/8 rounded-2xl border border-basalt-ink/8 bg-basalt-surface px-4">
                        <button
                          type="button"
                          role="switch"
                          aria-checked={deskMute}
                          onClick={() => {
                            setDeskMute((prev) => !prev);
                            triggerSyncFeedback(!deskMute ? 'Desk mute on' : 'Desk mute off');
                          }}
                          className="flex min-h-[54px] w-full items-center justify-between gap-3 py-2 text-left"
                        >
                          <span>
                            <span className="block text-xs font-medium text-basalt-ink">
                              Wooden desk dampening
                            </span>
                            <span className="block text-[11px] text-basalt-muted">
                              Softens buzz on hard surfaces
                            </span>
                          </span>
                          <span
                            className={`relative h-6 w-10 shrink-0 rounded-full transition-colors duration-200 ${
                              deskMute ? 'bg-forest' : 'bg-white/15'
                            }`}
                          >
                            <span
                              className={`absolute top-1 h-4 w-4 rounded-full bg-basalt-ink transition-transform duration-200 ${
                                deskMute ? 'translate-x-5' : 'translate-x-1'
                              }`}
                            />
                          </span>
                        </button>

                        <button
                          type="button"
                          role="switch"
                          aria-checked={lightTap}
                          onClick={() => {
                            setLightTap((prev) => !prev);
                            triggerSyncFeedback(!lightTap ? 'Light tap on' : 'Standard tap');
                          }}
                          className="flex min-h-[54px] w-full items-center justify-between gap-3 py-2 text-left"
                        >
                          <span>
                            <span className="block text-xs font-medium text-basalt-ink">
                              Light double-tap
                            </span>
                            <span className="block text-[11px] text-basalt-muted">
                              Triggers center button with softer touch
                            </span>
                          </span>
                          <span
                            className={`relative h-6 w-10 shrink-0 rounded-full transition-colors duration-200 ${
                              lightTap ? 'bg-forest' : 'bg-white/15'
                            }`}
                          >
                            <span
                              className={`absolute top-1 h-4 w-4 rounded-full bg-basalt-ink transition-transform duration-200 ${
                                lightTap ? 'translate-x-5' : 'translate-x-1'
                              }`}
                            />
                          </span>
                        </button>

                        <button
                          type="button"
                          role="switch"
                          aria-checked={quietHours}
                          onClick={() => {
                            setQuietHours((prev) => !prev);
                            triggerSyncFeedback(!quietHours ? 'Quiet hours on' : 'Quiet hours off');
                          }}
                          className="flex min-h-[54px] w-full items-center justify-between gap-3 py-2 text-left"
                        >
                          <span className="flex items-center gap-2.5">
                            <Moon className="h-3.5 w-3.5 text-basalt-muted" aria-hidden="true" />
                            <span>
                              <span className="block text-xs font-medium text-basalt-ink">
                                Quiet hours
                              </span>
                              <span className="block text-[11px] text-basalt-muted tabular-nums">
                                22:00 – 07:00 · Dim cap 25%
                              </span>
                            </span>
                          </span>
                          <span
                            className={`relative h-6 w-10 shrink-0 rounded-full transition-colors duration-200 ${
                              quietHours ? 'bg-forest' : 'bg-white/15'
                            }`}
                          >
                            <span
                              className={`absolute top-1 h-4 w-4 rounded-full bg-basalt-ink transition-transform duration-200 ${
                                quietHours ? 'translate-x-5' : 'translate-x-1'
                              }`}
                            />
                          </span>
                        </button>
                      </div>

                      {/* Device Details */}
                      <div className="divide-y divide-basalt-ink/8 rounded-2xl border border-basalt-ink/8 bg-basalt-surface px-4 text-[11px]">
                        <div className="flex min-h-[40px] items-center justify-between">
                          <span className="text-basalt-muted">Device</span>
                          <span className="text-basalt-ink">Matte Basalt Stone</span>
                        </div>
                        <div className="flex min-h-[40px] items-center justify-between">
                          <span className="text-basalt-muted">Connection</span>
                          <span className="flex items-center gap-1 text-basalt-ink">
                            Optional BLE
                            <ChevronRight className="h-3 w-3 text-basalt-muted" aria-hidden="true" />
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Bottom Thumb-Zone Navigation Bar */}
                <nav
                  aria-label="Companion app tabs"
                  className="relative z-10 grid grid-cols-3 border-t border-basalt-ink/10 bg-[#181816]/95 px-2 pb-1.5 pt-1.5 backdrop-blur-md"
                >
                  {[
                    { id: 'home' as const, label: 'Pebble', icon: Smartphone },
                    { id: 'light' as const, label: 'Light', icon: Sparkles },
                    { id: 'haptics' as const, label: 'Haptics', icon: Vibrate },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex min-h-[50px] flex-col items-center justify-center gap-1 rounded-xl text-[10px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-glow-green ${
                          active
                            ? 'text-basalt-ink'
                            : 'text-basalt-muted hover:text-basalt-ink/80'
                        }`}
                      >
                        <Icon
                          className="h-[18px] w-[18px] transition-transform duration-150"
                          style={active ? { color: selectedColor.hex } : undefined}
                          aria-hidden="true"
                        />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </nav>

                {/* Home Indicator Bar */}
                <div className="flex justify-center bg-[#181816] pb-2 pt-0.5" aria-hidden="true">
                  <span className="h-1 w-28 rounded-full bg-white/25" />
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Synchronized Full-Scale Desk Pebble Preview */}
          <Reveal delay={100} variant="scale" className="lg:col-span-7">
            <div className="relative flex h-full min-h-[380px] flex-col items-center justify-between overflow-hidden rounded-2xl border border-basalt-ink/10 bg-[#10100F] p-6 sm:min-h-[540px] sm:rounded-3xl sm:p-10">
              {/* Ambient overhead sheen echoing active color */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 left-1/2 h-52 w-[120%] -translate-x-1/2 rounded-[50%] animate-sheen transition-[background] duration-500"
                style={{
                  background: `radial-gradient(ellipse at center, rgba(${selectedColor.rgb}, ${
                    quietHours ? 0.08 : 0.16
                  }) 0%, transparent 70%)`,
                  filter: 'blur(34px)',
                }}
              />

              <div className="relative z-10 flex w-full flex-wrap items-center justify-between gap-2 text-xs text-basalt-muted">
                <span>Live desk sync</span>
                <span className="tabular-nums">
                  {syncStatus} · {effectiveBrightness}%
                </span>
              </div>

              {/* Sculpted stone dome resting above dark desk horizon */}
              <div className="relative my-10 flex w-full max-w-md flex-col items-center justify-center sm:my-14">
                {/* One-shot sync ripple wave when settings change in phone app */}
                {syncPulseKey > 0 && (
                  <div
                    key={syncPulseKey}
                    className="pointer-events-none absolute bottom-1 h-16 w-[84%] max-w-[330px] rounded-[50%] border animate-sync-wave"
                    style={{ borderColor: `rgba(${selectedColor.rgb}, 0.55)` }}
                    aria-hidden="true"
                  />
                )}

                {/* Silent vibration ripple when user taps Ping / Test haptic */}
                {previewingAlert && (
                  <>
                    <div
                      className="pointer-events-none absolute bottom-1 h-16 w-[86%] max-w-[340px] rounded-[50%] border animate-vibrate-ripple"
                      style={{ borderColor: `rgba(${selectedColor.rgb}, 0.55)` }}
                      aria-hidden="true"
                    />
                    <div
                      className="pointer-events-none absolute bottom-1 h-16 w-[86%] max-w-[340px] rounded-[50%] border animate-vibrate-ripple"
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
                  className={`pointer-events-none absolute bottom-[-18px] h-28 w-[90%] rounded-[50%] transition-[background] duration-500 ${activePattern.className}`}
                  style={{
                    background: `radial-gradient(ellipse at center, rgba(${selectedColor.rgb}, ${
                      glowOpacity * 0.74
                    }) 0%, rgba(${selectedColor.rgb}, ${
                      glowOpacity * 0.24
                    }) 48%, transparent 74%)`,
                    filter: 'blur(20px)',
                  }}
                  aria-hidden="true"
                />

                {/* Stone pebble profile SVG */}
                <div
                  className={`relative z-10 w-full max-w-[320px] sm:max-w-[360px] ${
                    previewingAlert ? 'animate-pebble-vibrate' : ''
                  }`}
                >
                  <svg viewBox="0 0 320 140" className="w-full" aria-hidden="true">
                    <defs>
                      <radialGradient id="syncDomeShade" cx="42%" cy="22%" r="72%">
                        <stop offset="0%" stopColor="#4F504C" />
                        <stop offset="52%" stopColor="#2E2F2C" />
                        <stop offset="100%" stopColor="#161614" />
                      </radialGradient>
                      <linearGradient id="syncRimLight" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor={`rgba(${selectedColor.rgb}, 0)`} />
                        <stop offset="20%" stopColor={`rgba(${selectedColor.rgb}, ${glowOpacity})`} />
                        <stop
                          offset="50%"
                          stopColor={`rgba(${selectedColor.rgb}, ${Math.min(1, glowOpacity + 0.14)})`}
                        />
                        <stop offset="80%" stopColor={`rgba(${selectedColor.rgb}, ${glowOpacity})`} />
                        <stop offset="100%" stopColor={`rgba(${selectedColor.rgb}, 0)`} />
                      </linearGradient>
                    </defs>

                    {/* Base light diffuser strip */}
                    <path
                      d="M54 114 C96 124, 224 124, 266 114"
                      fill="none"
                      stroke="url(#syncRimLight)"
                      strokeWidth="5.5"
                      strokeLinecap="round"
                      className={activePattern.className}
                    />

                    {/* Main matte stone dome */}
                    <path
                      d="M28 102 C28 36, 92 22, 160 22 C228 22, 292 36, 292 102 C292 116, 232 122, 160 122 C88 122, 28 116, 28 102 Z"
                      fill="url(#syncDomeShade)"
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
                      {dialMinutes}
                    </text>
                  </svg>
                </div>

                {/* Desk hairline */}
                <div
                  className="h-px w-full bg-gradient-to-r from-transparent via-basalt-ink/20 to-transparent"
                  aria-hidden="true"
                />
              </div>

              {/* Clean unboxed live-synced config readout + helper */}
              <div className="relative z-10 w-full space-y-4 border-t border-basalt-ink/10 pt-5">
                <div className="grid grid-cols-2 gap-4 text-xs sm:grid-cols-4">
                  <div>
                    <p className="text-basalt-muted">Color</p>
                    <p className="mt-1 font-medium text-basalt-ink">{selectedColor.shortName}</p>
                  </div>
                  <div>
                    <p className="text-basalt-muted">Pattern</p>
                    <p className="mt-1 font-medium text-basalt-ink">{activePattern.shortLabel}</p>
                  </div>
                  <div>
                    <p className="text-basalt-muted">Vibration</p>
                    <p className="mt-1 font-medium text-basalt-ink">{vibration}</p>
                  </div>
                  <div>
                    <p className="text-basalt-muted">Cue</p>
                    <p className="mt-1 font-medium text-basalt-ink">{sessionPref}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-basalt-muted">
                  <span>
                    {quietHours
                      ? 'Quiet hours active — brightness capped at 25%'
                      : 'Changes sync directly to the pebble — no cloud required'}
                  </span>
                  <button
                    type="button"
                    onClick={handlePreviewAlert}
                    className="font-medium text-basalt-ink underline underline-offset-4 decoration-basalt-ink/30 transition-colors hover:decoration-basalt-ink whitespace-nowrap focus-visible:outline-2 focus-visible:outline-glow-green"
                  >
                    Preview alert
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
