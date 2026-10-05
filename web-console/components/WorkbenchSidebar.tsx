import React from 'react';

export type TabType = 'brief' | 'overview' | 'ingestion' | 'timeline' | 'hypothesis' | 'media' | 'certificate';

interface SidebarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

export default function WorkbenchSidebar({ activeTab, setActiveTab }: SidebarProps) {
  const navItems: Array<{ id: TabType; label: string; icon: string; step?: string }> = [
    { id: 'brief', label: 'Case Brief & Overview', icon: 'shield' },
    { id: 'ingestion', label: '1. Evidence Intake & Hashes', icon: 'fingerprint' },
    { id: 'overview', label: '2. Attack Topology & Copilot', icon: 'hub' },
    { id: 'timeline', label: '3. Super-Timeline Engine', icon: 'reorder' },
    { id: 'hypothesis', label: 'Hypothesis Studio (F8.7)', icon: 'science' },
    { id: 'media', label: 'AI Media Forgery Lab', icon: 'perm_media' },
    { id: 'certificate', label: '4. BSA Sec 63 Court Cert', icon: 'verified' },
  ];

  return (
    <aside className="fixed left-0 top-16 bottom-0 w-64 bg-[#181b25] border-r border-[#3c494c]/30 z-40 flex flex-col justify-between py-3 select-none">
      <div className="flex flex-col gap-1 px-2">
        <div className="px-2 py-1">
          <span className="text-[10px] text-[#bbc9cd] uppercase tracking-widest font-mono">
            Operational Modules
          </span>
        </div>

        <nav className="flex flex-col gap-1">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2.5 px-3 py-2 rounded text-xs font-mono transition-all text-left ${
                  isActive
                    ? 'bg-[#262a34] text-[#8aebff] border-l-2 border-[#22d3ee] font-semibold'
                    : 'text-[#bbc9cd] hover:text-[#dfe2ef] hover:bg-[#1c1f29]'
                }`}
              >
                <span className={`material-symbols-outlined text-[18px] ${isActive ? 'text-[#8aebff]' : 'text-[#859397]'}`}>
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="px-4 py-3 border-t border-[#3c494c]/30 flex flex-col gap-1 bg-[#10141d]">
        <div className="flex items-center justify-between text-[#bbc9cd] font-mono text-[11px]">
          <span>HW-WRITE-BLOCK:</span>
          <span className="text-[#45dfa4] font-bold">ENGAGED</span>
        </div>
        <div className="flex items-center justify-between text-[#bbc9cd] font-mono text-[11px]">
          <span>HASH INTEGRITY:</span>
          <span className="text-[#8aebff] font-bold">BIT-MATCH</span>
        </div>
        <div className="text-[10px] text-[#859397] font-mono mt-1 truncate">
          SHA256: 790258...b48c
        </div>
      </div>
    </aside>
  );
}
