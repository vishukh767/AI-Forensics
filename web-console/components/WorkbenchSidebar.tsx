import React from 'react';

export type TabType = 'brief' | 'overview' | 'ingestion' | 'timeline' | 'hypothesis' | 'media' | 'certificate';

interface SidebarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

export default function WorkbenchSidebar({ activeTab, setActiveTab }: SidebarProps) {
  const navItems: Array<{ id: TabType; label: string; icon: string; code: string }> = [
    { id: 'brief', label: 'Case Brief & Protocol', icon: 'description', code: 'MOD-00' },
    { id: 'ingestion', label: '1. Evidence Ingestion & Hashes', icon: 'fingerprint', code: 'MOD-01' },
    { id: 'overview', label: '2. Attack Topology Graph', icon: 'hub', code: 'MOD-02' },
    { id: 'timeline', label: '3. Super-Timeline Engine', icon: 'reorder', code: 'MOD-03' },
    { id: 'hypothesis', label: 'Hypothesis Verification', icon: 'science', code: 'MOD-04' },
    { id: 'media', label: 'AI Media Forgery Lab', icon: 'perm_media', code: 'MOD-05' },
    { id: 'certificate', label: '4. BSA Sec 63 Certification', icon: 'verified', code: 'MOD-06' },
  ];

  return (
    <aside className="fixed left-0 top-14 bottom-0 w-64 bg-[#0d1117] border-r border-[#30363d] z-40 flex flex-col justify-between py-3 px-2 select-none text-[#e6edf3]">
      <div className="flex flex-col gap-1">
        <div className="px-2.5 py-1 mb-1 border-b border-[#21262d] flex items-center justify-between text-[10px] font-mono text-[#8b949e]">
          <span>FUNCTIONAL MODULES</span>
          <span>7 ACTIVE</span>
        </div>

        <nav className="flex flex-col gap-0.5">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center justify-between px-2.5 py-2 rounded text-xs font-mono transition-all text-left ${
                  isActive
                    ? 'bg-[#161b22] text-[#58a6ff] border-l-2 border-[#58a6ff] font-semibold'
                    : 'text-[#8b949e] hover:text-[#e6edf3] hover:bg-[#161b22]/60'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className={`material-symbols-outlined text-[16px] ${isActive ? 'text-[#58a6ff]' : 'text-[#8b949e]'}`}>
                    {item.icon}
                  </span>
                  <span className="truncate">{item.label}</span>
                </div>
                <span className="text-[9px] text-[#484f58] ml-2 shrink-0">{item.code}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Clinical Telemetry Calibration Block */}
      <div className="p-2.5 rounded bg-[#161b22] border border-[#30363d] flex flex-col gap-1.5 font-mono text-[10px]">
        <div className="flex items-center justify-between text-[#8b949e]">
          <span>WRITE BLOCKER:</span>
          <span className="text-[#3fb950] font-bold">HARDWARE ENGAGED</span>
        </div>
        <div className="flex items-center justify-between text-[#8b949e]">
          <span>STREAM HASH:</span>
          <span className="text-[#58a6ff] font-bold">SHA256+BLAKE3 MATCH</span>
        </div>
        <div className="flex items-center justify-between text-[#8b949e] pt-1 border-t border-[#21262d]">
          <span>CALIBRATION:</span>
          <span className="text-[#e6edf3]">NIST SP 800-86</span>
        </div>
      </div>
    </aside>
  );
}
