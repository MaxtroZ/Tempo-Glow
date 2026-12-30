export function Footer() {
  return (
    <footer className="border-t border-stone-ink/10 bg-alabaster pb-safe pt-10 text-stone-ink sm:py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <a
            href="#top"
            className="font-display text-base font-semibold tracking-tight text-stone-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
          >
            Tempo-Glow
          </a>
          <p className="mt-1 text-xs text-stone-muted">
            Heat-free, screen-free focus pebble for calmer desks.
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-stone-muted"
        >
          <a
            href="#demo"
            className="inline-flex min-h-[36px] items-center transition-colors hover:text-stone-ink whitespace-nowrap sm:min-h-0"
          >
            Demo
          </a>
          <a
            href="#features"
            className="inline-flex min-h-[36px] items-center transition-colors hover:text-stone-ink whitespace-nowrap sm:min-h-0"
          >
            Features
          </a>
          <a
            href="#how-it-works"
            className="inline-flex min-h-[36px] items-center transition-colors hover:text-stone-ink whitespace-nowrap sm:min-h-0"
          >
            How It Works
          </a>
          <a
            href="#app"
            className="inline-flex min-h-[36px] items-center transition-colors hover:text-stone-ink whitespace-nowrap sm:min-h-0"
          >
            App
          </a>
          <a
            href="#faq"
            className="inline-flex min-h-[36px] items-center transition-colors hover:text-stone-ink whitespace-nowrap sm:min-h-0"
          >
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
