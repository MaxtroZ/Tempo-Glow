import { Reveal } from './Reveal';

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="bg-alabaster py-20 text-stone-ink sm:py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2
              className="font-display font-medium tracking-[-0.02em] text-stone-ink"
              style={{ fontSize: 'clamp(1.85rem, 3.5vw, 2.75rem)' }}
            >
              Built to sit quietly on your desk
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-stone-muted sm:text-base">
              Every surface, seam, and light diffuser removes friction between starting a session and staying in it.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:mt-14 sm:gap-6 md:grid-cols-3">
          {/* Card 1: Wide feature (col-span-2) */}
          <Reveal className="md:col-span-2">
            <article className="feature-card flex h-full flex-col justify-between rounded-2xl border border-stone-ink/10 bg-[#FAF8F4] p-6 sm:rounded-3xl sm:p-8 lg:p-10">
              <div>
                <p className="font-mono text-xs text-stone-muted">01.</p>
                <h3 className="mt-3 font-display text-xl font-medium tracking-tight text-stone-ink sm:text-2xl">
                  Heat-free &amp; battery-powered
                </h3>
                <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-stone-muted sm:text-base">
                  Tempo-Glow stays cool to the touch through every session—no warm LED housings, no fans, and no power cable tied to your desk. Charge via USB-C once and run for weeks of daily focus blocks.
                </p>
              </div>

              {/* Clean typographic spec strip */}
              <div className="mt-8 grid gap-5 border-t border-stone-ink/10 pt-6 sm:mt-10 sm:grid-cols-3 sm:gap-6 sm:pt-7">
                <div>
                  <p className="font-display text-2xl font-medium text-stone-ink tabular-nums">
                    4–6 weeks
                  </p>
                  <p className="mt-1 text-xs text-stone-muted">
                    Typical run per charge
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl font-medium text-stone-ink">
                    USB-C
                  </p>
                  <p className="mt-1 text-xs text-stone-muted">
                    Unplug and place anywhere
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl font-medium text-stone-ink">
                    Zero heat
                  </p>
                  <p className="mt-1 text-xs text-stone-muted">
                    Low-draw matte base LEDs
                  </p>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Card 2: Compact feature (col-span-1) */}
          <Reveal delay={80} className="md:col-span-1">
            <article className="feature-card flex h-full flex-col justify-between rounded-2xl border border-stone-ink/10 bg-[#FAF8F4] p-6 sm:rounded-3xl sm:p-8 lg:p-10">
              <div>
                <p className="font-mono text-xs text-stone-muted">02.</p>
                <h3 className="mt-3 font-display text-xl font-medium tracking-tight text-stone-ink sm:text-2xl">
                  Flush ring &amp; blending center button
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-stone-muted sm:text-base">
                  Fixed numbers stay printed on the matte stone top while the flush outer ring turns smoothly with a small black arrow. Inside a narrow seam, the fixed center button feels like one unbroken surface.
                </p>
              </div>

              {/* Animated top-down geometry sketch */}
              <div className="mt-8 flex items-center justify-center pt-2" aria-hidden="true">
                <svg viewBox="0 0 180 120" className="h-28 w-44">
                  <circle cx="90" cy="60" r="46" fill="#ECE8E0" stroke="#181816" strokeOpacity="0.18" strokeWidth="1" />
                  <g className="animate-dial-sweep">
                    <circle cx="90" cy="60" r="30" fill="none" stroke="#181816" strokeOpacity="0.48" strokeWidth="1.2" />
                    <polygon points="90,32 94.5,39 85.5,39" fill="#181816" />
                  </g>
                  <circle cx="90" cy="60" r="20" fill="#E3DFD6" stroke="#181816" strokeOpacity="0.28" strokeWidth="1" />
                  <text x="90" y="9" textAnchor="middle" fill="#181816" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">15</text>
                  <text x="148" y="63" textAnchor="middle" fill="#5A5852" fontSize="9" fontFamily="IBM Plex Mono, monospace">30</text>
                  <text x="90" y="117" textAnchor="middle" fill="#5A5852" fontSize="9" fontFamily="IBM Plex Mono, monospace">45</text>
                  <text x="32" y="63" textAnchor="middle" fill="#5A5852" fontSize="9" fontFamily="IBM Plex Mono, monospace">60</text>
                </svg>
              </div>
            </article>
          </Reveal>

          {/* Card 3: Compact feature (col-span-1) */}
          <Reveal className="md:col-span-1">
            <article className="feature-card flex h-full flex-col justify-between rounded-2xl border border-stone-ink/10 bg-[#FAF8F4] p-6 sm:rounded-3xl sm:p-8 lg:p-10">
              <div>
                <p className="font-mono text-xs text-stone-muted">03.</p>
                <h3 className="mt-3 font-display text-xl font-medium tracking-tight text-stone-ink sm:text-2xl">
                  Silent vibration &amp; green base pulse
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-stone-muted sm:text-base">
                  When your session finishes, there is no shrill beep or flashing screen. A calm green glow breathes around the base paired with a muted vibration tuned for wooden and felt desks.
                </p>
              </div>

              {/* Animated side-profile glow sketch */}
              <div className="mt-8 flex items-center justify-center pt-2" aria-hidden="true">
                <svg viewBox="0 0 180 96" className="h-24 w-44 overflow-visible">
                  <defs>
                    <radialGradient id="featGlow" cx="50%" cy="68%" r="48%">
                      <stop offset="0%" stopColor="#4ADE80" stopOpacity="0.62" />
                      <stop offset="65%" stopColor="#4ADE80" stopOpacity="0.16" />
                      <stop offset="100%" stopColor="#4ADE80" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <ellipse cx="90" cy="68" rx="74" ry="18" fill="url(#featGlow)" className="animate-sketch-glow" />
                  <path d="M26 62 C26 30, 154 30, 154 62 C154 68, 132 72, 90 72 C48 72, 26 68, 26 62 Z" fill="#2A2B29" />
                  <path d="M58 39 C70 36, 110 36, 122 39" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" fill="none" />
                  <line x1="20" y1="73" x2="160" y2="73" stroke="#181816" strokeOpacity="0.15" strokeWidth="1" />
                </svg>
              </div>
            </article>
          </Reveal>

          {/* Card 4: Wide feature (col-span-2) */}
          <Reveal delay={80} className="md:col-span-2">
            <article className="feature-card flex h-full flex-col justify-between rounded-2xl border border-stone-ink/10 bg-[#FAF8F4] p-6 sm:rounded-3xl sm:p-8 lg:p-10">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-7">
                  <p className="font-mono text-xs text-stone-muted">04.</p>
                  <h3 className="mt-3 font-display text-xl font-medium tracking-tight text-stone-ink sm:text-2xl">
                    Bluetooth app customization
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-stone-muted sm:text-base">
                    Use Tempo-Glow completely offline out of the box. When you want to fine-tune the experience, connect over Bluetooth Low Energy to pick custom base LED colors, brightness, vibration patterns, and session reminders.
                  </p>
                </div>

                <div className="flex flex-col gap-3 border-t border-stone-ink/10 pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                  <div className="flex items-center justify-between gap-4 text-sm">
                    <span className="text-stone-muted">Base LED color</span>
                    <span className="font-medium text-stone-ink whitespace-nowrap">Green + 4 presets</span>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-t border-stone-ink/8 pt-3 text-sm">
                    <span className="text-stone-muted">Vibration feel</span>
                    <span className="font-medium text-stone-ink whitespace-nowrap">Soft, balanced, firm</span>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-t border-stone-ink/8 pt-3 text-sm">
                    <span className="text-stone-muted">Connection</span>
                    <span className="font-medium text-stone-ink whitespace-nowrap">Optional BLE only</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-stone-ink/10 pt-5 text-xs text-stone-muted">
                <span>Works with zero phone nearby</span>
                <span aria-hidden="true">·</span>
                <span>Preferences saved directly on the pebble</span>
                <span aria-hidden="true">·</span>
                <span>No account required</span>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
