import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroCustodySimulator } from './components/HeroCustodySimulator';
import { ConsortiumExplorer } from './components/ConsortiumExplorer';
import { ArchitectureSection } from './components/ArchitectureSection';
import { ComplianceSection } from './components/ComplianceSection';
import { Footer } from './components/Footer';
import { BriefingModal } from './components/BriefingModal';

export function App() {
  const [briefingOpen, setBriefingOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onOpenBriefing={() => setBriefingOpen(true)} />
      <main className="flex-1">
        <HeroCustodySimulator onOpenBriefing={() => setBriefingOpen(true)} />
        <ConsortiumExplorer />
        <ArchitectureSection />
        <ComplianceSection />
      </main>
      <Footer onOpenBriefing={() => setBriefingOpen(true)} />
      <BriefingModal open={briefingOpen} onClose={() => setBriefingOpen(false)} />
    </div>
  );
}

export default App;
