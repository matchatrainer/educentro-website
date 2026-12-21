'use client';

import { useState } from 'react';
import { AnnouncementBanner } from '@/components/layout/AnnouncementBanner';
import { Navbar } from '@/components/layout/Navbar';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { BeforeAfterSlider } from '@/components/sections/BeforeAfterSlider';
import { BottomCtaBanner } from '@/components/sections/BottomCtaBanner';
import { BuildAccordion } from '@/components/sections/BuildAccordion';
import { CommunityPromo } from '@/components/sections/CommunityPromo';
import { DualAudienceCards } from '@/components/sections/DualAudienceCards';
import { HeroSection } from '@/components/sections/HeroSection';
import { NarrativeShift } from '@/components/sections/NarrativeShift';
import { NextGenSwitcher } from '@/components/sections/NextGenSwitcher';
import { VoicesGrid } from '@/components/sections/VoicesGrid';
import { StubActionModal } from '@/components/ui/StubActionModal';
import type { StubActionKind } from '@/data/siteContent';

export default function HomePage() {
  const [stubKind, setStubKind] = useState<StubActionKind | null>(null);

  return (
    <div className="relative min-h-screen flex flex-col bg-[var(--educentro-white)] text-[var(--educentro-ink)]">
      <AnnouncementBanner />
      <Navbar onOpenStub={setStubKind} />
      <main className="relative flex-1">
        {/* Continuous HackerRank-style architectural vertical spine rails */}
        <div aria-hidden="true" className="hr-rail-lines" />

        <HeroSection onOpenStub={setStubKind} />
        <NarrativeShift />
        <NextGenSwitcher />
        <BuildAccordion />
        <div
          data-section="spacer-1"
          aria-hidden="true"
          className="hr-band h-[38px] max-[767.98px]:h-[24px] bg-[var(--educentro-white)]"
        />
        <BeforeAfterSlider />
        <div
          data-section="spacer-2"
          aria-hidden="true"
          className="hr-band h-[38px] max-[767.98px]:h-[24px] bg-[var(--educentro-white)]"
        />
        <VoicesGrid />
        <div
          data-section="spacer-3"
          aria-hidden="true"
          className="hr-band h-[38px] max-[767.98px]:h-[24px] bg-[var(--educentro-white)]"
        />
        <CommunityPromo />
        <DualAudienceCards onOpenStub={setStubKind} />
        <BottomCtaBanner onOpenStub={setStubKind} />
      </main>
      <SiteFooter />
      <StubActionModal kind={stubKind} onClose={() => setStubKind(null)} />
    </div>
  );
}
