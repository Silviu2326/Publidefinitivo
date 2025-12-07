import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { Dashboard } from './components/Dashboard';
import { StrategyBuilder } from './components/strategy/StrategyBuilder';
import { KnowledgeBase } from './components/knowledge/KnowledgeBase';
import { LiveOps } from './components/live/LiveOps';
import { TargetLab } from './components/target/TargetLab';
import { CampaignHub } from './components/campaigns/CampaignHub';
import { ExperimentationGrid } from './components/lab/ExperimentationGrid';
import { DealRoom } from './components/deals/DealRoom';
import { CustomerSuccess } from './components/success/CustomerSuccess';
import { ComplianceVault } from './components/compliance/ComplianceVault';
import { IntegrationsNexus } from './components/integrations/IntegrationsNexus';

export default function App() {
  const [currentView, setCurrentView] = useState<'dashboard' | 'strategy' | 'knowledge' | 'live' | 'target' | 'campaigns' | 'lab' | 'deals' | 'success' | 'compliance' | 'integrations'>('dashboard');

  return (
    <div className="flex h-screen w-screen bg-astro-black text-gray-200 overflow-hidden font-sans selection:bg-astro-green/30">
      
      {/* Global Sidebar */}
      <Navigation currentView={currentView} setView={setCurrentView} />

      {/* Main Content Area */}
      <div className="flex-1 relative h-full">
        {currentView === 'dashboard' ? (
          <Dashboard />
        ) : currentView === 'target' ? (
          <TargetLab />
        ) : currentView === 'strategy' ? (
          <StrategyBuilder />
        ) : currentView === 'knowledge' ? (
          <KnowledgeBase />
        ) : currentView === 'campaigns' ? (
          <CampaignHub />
        ) : currentView === 'lab' ? (
          <ExperimentationGrid />
        ) : currentView === 'deals' ? (
          <DealRoom />
        ) : currentView === 'success' ? (
          <CustomerSuccess />
        ) : currentView === 'compliance' ? (
          <ComplianceVault />
        ) : currentView === 'integrations' ? (
          <IntegrationsNexus />
        ) : (
          <LiveOps />
        )}
      </div>
      
    </div>
  );
}