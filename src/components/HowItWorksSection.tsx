import { Reveal } from './Reveal';

const STEPS = [
  {
    number: '01',
    title: 'Rotate the flush ring',
    description:
      'Turn the smooth outer ring until the small black arrow aligns with 15, 30, 45, or 60 printed on the fixed stone top.',
    diagram: (
      <svg viewBox="0 0 180 120" className="h-28 w-full max-w-[200px]" aria-hidden="true">
        <circle cx="90" cy="60" r="46" fill="#F6F4EF" stroke="#181816" strokeOpacity="0.16" strokeWidth="1" />
        {/* Animated rotation ring & pointer arrow */}
        <g className="animate-dial-sweep">
          <circle cx="90" cy="60" r="32" fill="none" stroke="#181816" strokeOpacity="0.55" strokeWidth="1.2" />
          <polygon points="90,30 85.5,37 94.5,37" fill="#181816" />
        </g>
        <circle cx="90" cy="60" r="22" fill="#ECE8E0" stroke="#181816" strokeOpacity="0.25" strokeWidth="1" />
        {/* Subtle stationary guide arc */}
        <path d="M126 30 A48 48 0 0 1 138 62" fill="none" stroke="#1A4031" strokeWidth="1.3" strokeDasharray="3 3" strokeOpacity="0.7" />
        <polygon points="140,66 134,58 142,57" fill="#1A4031" fillOpacity="0.75" />
        <text x="90" y="10" textAnchor="middle" fill="#181816" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">15</text>
        <text x="148" y="63" textAnchor="middle" fill="#5A5852" fontSize="9" fontFamily="IBM Plex Mono, monospace">30</text>
        <text x="90" y="116" textAnchor="middle" fill="#5A5852" fontSize="9" fontFamily="IBM Plex Mono, monospace">45</text>
        <text x="32" y="63" textAnchor="middle" fill="#5A5852" fontSize="9" fontFamily="IBM Plex Mono, monospace">60</text>
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Double-press the center',
    description:
      'Tap the blending center button twice inside its narrow seam to begin your focus block—or double-press again anytime to pause.',
    diagram: (
      <svg viewBox="0 0 180 120" className="h-28 w-full max-w-[200px]" aria-hidden="true">
        <circle cx="90" cy="62" r="44" fill="#F6F4EF" stroke="#181816" strokeOpacity="0.16" strokeWidth="1" />
        <circle cx="90" cy="62" r="24" fill="#ECE8E0" stroke="#181816" strokeOpacity="0.4" strokeWidth="1.2" />
        {/* Rhythmic double-tap expanding pulse rings */}
        <circle cx="90" cy="62" r="14" fill="none" stroke="#1A4031" strokeWidth="1.4" className="animate-sketch-tap-1" />
        <circle cx="90" cy="62" r="14" fill="none" stroke="#1A4031" strokeWidth="1.4" className="animate-sketch-tap-2" />
        <circle cx="90" cy="62" r="6" fill="#1A4031" fillOpacity="0.2" stroke="#1A4031" strokeWidth="1.2" />
        <text x="90" y="14" textAnchor="middle" fill="#1A4031" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">2× tap</text>
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Feel the green glow',
    description:
      'When time is up, a soft green light pulses gently around the base alongside a quiet vibration. No loud buzzers, no clock-watching.',
    diagram: (
      <svg viewBox="0 0 180 120" className="h-28 w-full max-w-[200px] overflow-visible" aria-hidden="true">
        <defs>
          <radialGradient id="stepGlow" cx="50%" cy="68%" r="48%">
            <stop offset="0%" stopColor="#4ADE80" stopOpacity="0.62" />
            <stop offset="60%" stopColor="#4ADE80" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#4ADE80" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="90" cy="76" rx="72" ry="20" fill="url(#stepGlow)" className="animate-sketch-glow" />
        <path d="M34 69 C34 36, 146 36, 146 69 C146 76, 126 80, 90 80 C54 80, 34 76, 34 69 Z" fill="#2A2B29" />
        <ellipse cx="90" cy="49" rx="28" ry="8" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
        <line x1="20" y1="81" x2="160" y2="81" stroke="#181816" strokeOpacity="0.16" strokeWidth="1" />
      </svg>
    ),
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="border-y border-stone-ink/8 bg-limestone py-20 text-stone-ink sm:py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2
              className="font-display font-medium tracking-[-0.02em] text-stone-ink"
              style={{ fontSize: 'clamp(1.85rem, 3.5vw, 2.75rem)' }}
            >
              Three quiet gestures
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-stone-muted sm:text-base">
              No menus, no screen brightness to dim, and no phone to unlock before you begin.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-9 sm:mt-14 md:grid-cols-3 md:gap-8">
          {STEPS.map((step, index) => (
            <Reveal key={step.number} delay={index * 90}>
              <div className="flex h-full flex-col border-t border-stone-ink/15 pt-6 sm:pt-7">
                <div className="mb-5 flex h-32 items-center justify-center rounded-2xl bg-alabaster/70 px-4 sm:mb-6">
                  {step.diagram}
                </div>
                <p className="font-mono text-xs text-stone-muted">
                  Step {step.number}
                </p>
                <h3 className="mt-2 font-display text-xl font-medium text-stone-ink">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-stone-muted">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
