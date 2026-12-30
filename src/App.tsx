/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InteractiveDemo } from './components/InteractiveDemo';
import { FeaturesSection } from './components/FeaturesSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { AppCustomizationSection } from './components/AppCustomizationSection';
import { FaqWaitlistSection } from './components/FaqWaitlistSection';
import { Footer } from './components/Footer';

export default function App() {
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
