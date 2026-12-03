/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DeliveryAndGatheringsSection } from './components/DeliveryAndGatheringsSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { StoryAndVibeSection } from './components/StoryAndVibeSection';
import { VisitSection } from './components/VisitSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#f6f3eb] text-[#222821]">
      <Navbar />
      <main>
        <HeroSection />
        <MenuSection />
        <StoryAndVibeSection />
        <DeliveryAndGatheringsSection />
        <VisitSection />
      </main>
      <Footer />
    </div>
  );
}
