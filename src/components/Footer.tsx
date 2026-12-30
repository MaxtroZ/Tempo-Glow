export function Footer() {
  return (
    <footer className="border-t border-stone-ink/10 bg-alabaster py-12 text-stone-ink">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <a
            href="#top"
            className="font-display text-base font-semibold tracking-tight text-stone-ink"
          >
            Tempo-Glow
          </a>
          <p className="mt-1 text-xs text-stone-muted">
            Heat-free, screen-free focus pebble for calmer desks.
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-6 text-xs font-medium text-stone-muted"
        >
          <a href="#demo" className="transition-colors hover:text-stone-ink whitespace-nowrap">
            Demo
          </a>
          <a href="#features" className="transition-colors hover:text-stone-ink whitespace-nowrap">
            Features
          </a>
          <a href="#how-it-works" className="transition-colors hover:text-stone-ink whitespace-nowrap">
            How It Works
          </a>
          <a href="#faq" className="transition-colors hover:text-stone-ink whitespace-nowrap">
            FAQ
          </a>
        </nav>

        <p className="text-xs text-stone-muted whitespace-nowrap">
          © 2026 Tempo-Glow
        </p>
      </div>
    </footer>
  );
}
