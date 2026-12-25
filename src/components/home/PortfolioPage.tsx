'use client';

import type { ReactNode } from 'react';
import { ArchitectureSection } from './ArchitectureSection';
import { ContactSection } from './ContactSection';
import { HeroLineage } from './HeroLineage';
import { SystemsStack } from './SystemsStack';

export interface PortfolioPageProps {
  readonly credentialsSlot: ReactNode;
}

export function PortfolioPage({ credentialsSlot }: PortfolioPageProps) {
  return (
    <main id="main-content" className="flex-1">
      <HeroLineage />
      <ArchitectureSection />
      <SystemsStack />
      {credentialsSlot}
      <ContactSection />
    </main>
  );
}
