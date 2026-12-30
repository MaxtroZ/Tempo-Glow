/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InteractiveDemo } from './components/InteractiveDemo';
import { FeaturesSection } from './components/FeaturesSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { AppCustomizationSection } from './components/AppCustomizationSection';
import { FaqWaitlistSection } from './components/FaqWaitlistSection';
import { Footer } from './components/Footer';

export default function App() {
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (window.location.hash) {
      window.history.replaceState(
        null,
        '',
        window.location.pathname + window.location.search
      );
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });

    // Smooth-scroll in-page anchor links without leaving a sticky #hash in the URL
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const id = href.slice(1);
      const section = id === 'top' ? null : document.getElementById(id);
      if (id !== 'top' && !section) return;

      e.preventDefault();
      if (id === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (section) {
        const headerOffset = 64;
        const top = section.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  return (
    <div className="min-h-screen bg-alabaster text-stone-ink">
      <Header />
      <main>
        <HeroSection />
        <InteractiveDemo />
        <FeaturesSection />
        <HowItWorksSection />
        <AppCustomizationSection />
        <FaqWaitlistSection />
      </main>
      <Footer />
    </div>
  );
}
