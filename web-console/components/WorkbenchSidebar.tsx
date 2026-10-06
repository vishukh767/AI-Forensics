import React from 'react';

export type TabType = 'brief' | 'overview' | 'ingestion' | 'timeline' | 'hypothesis' | 'media' | 'certificate';

interface SidebarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

export default function WorkbenchSidebar({ activeTab, setActiveTab }: SidebarProps) {
  const navItems: Array<{ id: TabType; label: string; icon: string; code: string }> = [
    { id: 'brief', label: 'Case Brief & Protocol', icon: 'description', code: 'NEXUS' },
    { id: 'ingestion', label: '1. Evidence Ingestion & Hashes', icon: 'fingerprint', code: 'CUSTODY' },
    { id: 'overview', label: '2. Attack Topology Graph', icon: 'hub', code: 'GRAPH' },
    { id: 'timeline', label: '3. Super-Timeline Engine', icon: 'reorder', code: 'RECORD' },
    { id: 'hypothesis', label: 'Hypothesis Verification', icon: 'science', code: 'THEORY' },
    { id: 'media', label: 'AI Media Forgery Lab', icon: 'perm_media', code: 'MEDIA' },
    { id: 'certificate', label: '4. BSA Sec 63 Certification', icon: 'verified', code: 'CERT' },
  ];

  return (
    <aside className="fixed left-0 top-14 bottom-0 w-64 bg-[#0e121a] border-r border-[#232b3d] z-40 flex flex-col justify-between py-3 px-2 select-none text-[#f1f5f9]">
      <div className="flex flex-col gap-1">
        <div className="px-2.5 py-1 mb-1 border-b border-[#1e2637] flex items-center justify-between text-[10px] font-mono text-[#94a3b8]">
          <span className="flex items-center gap-1.5 text-[#fbbf24] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#f59e0b]"></span>
            ALEXANDRIA ARCHIVES
          </span>
          <span>7 MODULES</span>
        </div>

        <nav className="flex flex-col gap-0.5">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center justify-between px-3 py-2 rounded-md text-xs font-mono transition-all text-left ${
                  isActive
                    ? 'bg-[#182030] text-[#60a5fa] border-l-2 border-[#3b82f6] font-semibold shadow-sm'
                    : 'text-[#94a3b8] hover:text-[#f1f5f9] hover:bg-[#161c28]/70'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className={`material-symbols-outlined text-[17px] ${isActive ? 'text-[#60a5fa]' : 'text-[#64748b]'}`}>
                    {item.icon}
                  </span>
                  <span className="truncate">{item.label}</span>
                </div>
                <span className={`text-[9px] font-mono ml-2 shrink-0 ${isActive ? 'text-[#fbbf24]' : 'text-[#475569]'}`}>
                  {item.code}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Custody Calibration Telemetry Pod */}
      <div className="p-3 rounded-md bg-[#141824] border border-[#232b3d] flex flex-col gap-1.5 font-mono text-[10px]">
        <div className="flex items-center justify-between text-[#94a3b8]">
          <span>WRITE BLOCKER:</span>
          <span className="text-[#34d399] font-bold">HARDWARE SEALED</span>
        </div>
        <div className="flex items-center justify-between text-[#94a3b8]">
          <span>STREAM HASH:</span>
          <span className="text-[#60a5fa] font-bold">SHA256+BLAKE3 MATCH</span>
        </div>
        <div className="flex items-center justify-between text-[#94a3b8] pt-1.5 border-t border-[#1e2637]">
          <span>CUSTODY STANDARD:</span>
          <span className="text-[#fbbf24] font-semibold">BSA 2023 § 63</span>
        </div>
      </div>
    </aside>
  );
}
