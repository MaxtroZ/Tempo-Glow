import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { id: 'demo', label: 'Demo', href: '#demo' },
  { id: 'features', label: 'Features', href: '#features' },
  { id: 'how-it-works', label: 'How It Works', href: '#how-it-works' },
  { id: 'app', label: 'App', href: '#app' },
  { id: 'faq', label: 'FAQ', href: '#faq' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setScrollProgress(ratio);

      // Quiet scroll-spy for active navigation underline
      const viewportAnchor = scrollTop + window.innerHeight * 0.3;
      let current = '';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= viewportAnchor) {
          current = link.id;
        }
      }
      setActiveId(current);
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-stone-ink/10 bg-alabaster/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-5 sm:h-16 sm:px-6 lg:px-8">
        <a
          href="#top"
          onClick={() => setMobileOpen(false)}
          className="font-display text-lg font-semibold tracking-tight text-stone-ink whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
        >
          Tempo-Glow
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest ${
                  isActive
                    ? 'text-stone-ink'
                    : 'text-stone-muted hover:text-stone-ink'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left rounded-full bg-forest transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0 md:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-stone-ink transition-transform duration-150 active:scale-95 hover:bg-stone-ink/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Smooth animated mobile navigation drawer */}
      <div
        id="mobile-nav-drawer"
        className="mobile-drawer border-stone-ink/10 bg-alabaster md:hidden"
        data-open={mobileOpen}
      >
        <div className="mobile-drawer-inner">
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col border-t border-stone-ink/8 px-5 pb-5 pt-2"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  tabIndex={mobileOpen ? 0 : -1}
                  className={`flex min-h-[48px] items-center justify-between border-b border-stone-ink/6 text-base font-medium transition-colors active:text-forest ${
                    isActive ? 'text-forest' : 'text-stone-ink'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-forest" aria-hidden="true" />
                  )}
                </a>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Ultra-fine scroll progress hairline along header bottom edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-[2px] w-full overflow-hidden bg-transparent"
      >
        <div
          className="h-full w-full origin-left bg-gradient-to-r from-forest via-[#2D6E4F] to-glow-green"
          style={{
            transform: `scaleX(${scrollProgress})`,
          }}
        />
      </div>
    </header>
  );
}
