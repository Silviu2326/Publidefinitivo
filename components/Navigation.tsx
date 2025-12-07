import React from 'react';
import { LayoutDashboard, Target, Settings, Database, LogOut, Brain, Activity, Crosshair, Megaphone, FlaskConical, Briefcase, HeartPulse, ShieldCheck, Plug } from 'lucide-react';

interface NavigationProps {
  currentView: 'dashboard' | 'strategy' | 'knowledge' | 'live' | 'target' | 'campaigns' | 'lab' | 'deals' | 'success' | 'compliance' | 'integrations';
  setView: (view: 'dashboard' | 'strategy' | 'knowledge' | 'live' | 'target' | 'campaigns' | 'lab' | 'deals' | 'success' | 'compliance' | 'integrations') => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentView, setView }) => {
  return (
    <div className="w-16 bg-astro-black border-r border-white/10 flex flex-col items-center py-6 z-50">
      <div className="mb-8 w-8 h-8 bg-astro-cyan/20 rounded flex items-center justify-center border border-astro-cyan">
        <div className="w-3 h-3 bg-astro-cyan rounded-full animate-pulse" />
      </div>

      <div className="flex flex-col gap-6 w-full">
        <NavItem 
          active={currentView === 'dashboard'} 
          onClick={() => setView('dashboard')}
          icon={LayoutDashboard} 
          label="Mission Control" 
        />
        <NavItem 
          active={currentView === 'target'} 
          onClick={() => setView('target')}
          icon={Crosshair} 
          label="Target Lab" 
        />
        <NavItem 
          active={currentView === 'strategy'} 
          onClick={() => setView('strategy')}
          icon={Target} 
          label="Strategy Builder" 
        />
        <NavItem 
          active={currentView === 'campaigns'} 
          onClick={() => setView('campaigns')}
          icon={Megaphone} 
          label="Campaign Hub" 
        />
        <NavItem 
          active={currentView === 'lab'} 
          onClick={() => setView('lab')}
          icon={FlaskConical} 
          label="Experimentation Grid" 
        />
        <NavItem 
          active={currentView === 'live'} 
          onClick={() => setView('live')}
          icon={Activity} 
          label="Live Ops Studio" 
        />
        <NavItem 
          active={currentView === 'deals'} 
          onClick={() => setView('deals')}
          icon={Briefcase} 
          label="Deal Room" 
        />
        <NavItem 
          active={currentView === 'success'} 
          onClick={() => setView('success')}
          icon={HeartPulse} 
          label="Customer Success" 
        />
        <NavItem 
          active={currentView === 'integrations'} 
          onClick={() => setView('integrations')}
          icon={Plug} 
          label="Integrations Nexus" 
        />
        <NavItem 
          active={currentView === 'compliance'} 
          onClick={() => setView('compliance')}
          icon={ShieldCheck} 
          label="Compliance Vault" 
        />
        <NavItem 
          active={currentView === 'knowledge'} 
          onClick={() => setView('knowledge')}
          icon={Brain} 
          label="Knowledge Base" 
        />
        <NavItem active={false} icon={Database} label="Data Source" />
      </div>

      <div className="mt-auto flex flex-col gap-6 w-full">
        <NavItem active={false} icon={Settings} label="Settings" />
        <NavItem active={false} icon={LogOut} label="Logout" />
      </div>
    </div>
  );
};

const NavItem = ({ active, onClick, icon: Icon, label }: any) => (
  <button 
    onClick={onClick}
    className={`
      w-full h-12 flex items-center justify-center relative group transition-all
      ${active ? 'text-astro-cyan' : 'text-gray-500 hover:text-gray-300'}
    `}
    title={label}
  >
    {active && (
      <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-astro-cyan shadow-[0_0_10px_#00E0FF]" />
    )}
    <Icon size={22} strokeWidth={active ? 2.5 : 2} />
    
    {/* Tooltip */}
    <span className="absolute left-full ml-4 px-2 py-1 bg-gray-900 border border-white/10 rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 text-gray-200">
      {label}
    </span>
  </button>
);