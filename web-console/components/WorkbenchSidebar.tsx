import React from 'react';

export type TabType = 'brief' | 'overview' | 'ingestion' | 'timeline' | 'hypothesis' | 'media' | 'certificate';

interface SidebarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

export default function WorkbenchSidebar({ activeTab, setActiveTab }: SidebarProps) {
  const navItems: Array<{ id: TabType; label: string; icon: string; sub: string }> = [
    { id: 'brief', label: 'Case Brief & Synopsis', icon: 'shield', sub: 'Incident Nexus' },
    { id: 'ingestion', label: '1. Evidence Intake', icon: 'fingerprint', sub: 'Dual Bitstream' },
    { id: 'overview', label: '2. Attack Topology', icon: 'hub', sub: 'Synaptic Graph' },
    { id: 'timeline', label: '3. Super-Timeline', icon: 'reorder', sub: 'Microsecond Flow' },
    { id: 'hypothesis', label: 'Hypothesis Studio', icon: 'science', sub: 'Theorem Testing' },
    { id: 'media', label: 'AI Media Lab', icon: 'perm_media', sub: 'Neural Forgery' },
    { id: 'certificate', label: '4. BSA § 63 Cert', icon: 'verified', sub: 'Court Admissibility' },
  ];

  return (
    <aside className="fixed left-0 top-16 bottom-0 w-64 bg-[#070c1a]/70 backdrop-blur-2xl border-r border-cyan-500/15 z-40 flex flex-col justify-between py-4 px-3 select-none shadow-[4px_0_30px_rgba(0,0,0,0.6)]">
      <div className="flex flex-col gap-2">
        <div className="px-3 py-1.5 flex items-center justify-between">
          <span className="text-[10px] text-cyan-400/80 uppercase tracking-widest font-mono font-bold flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
            NEURAL PATHWAYS
          </span>
          <span className="text-[9px] font-mono text-slate-500">7 MODULES</span>
        </div>

        <nav className="flex flex-col gap-1.5">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`group relative flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-mono transition-all duration-300 text-left ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-950/70 via-slate-900/80 to-teal-950/50 text-cyan-200 border border-cyan-400/40 shadow-[0_0_20px_rgba(56,189,248,0.18)] font-semibold scale-[1.02]'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-[#0f172a]/50 hover:border hover:border-slate-800'
                }`}
              >
                {/* Active Bio-luminescence indicator */}
                {isActive && (
                  <div className="absolute -left-1 top-2 bottom-2 w-1.5 bg-gradient-to-b from-cyan-400 to-teal-300 rounded-full shadow-[0_0_10px_#38bdf8]"></div>
                )}

                <div className={`p-1.5 rounded-xl transition duration-300 ${
                  isActive
                    ? 'bg-cyan-500/20 text-cyan-300 shadow-[0_0_10px_rgba(56,189,248,0.3)]'
                    : 'bg-slate-900/60 text-slate-500 group-hover:text-cyan-400 group-hover:bg-slate-900'
                }`}>
                  <span className="material-symbols-outlined text-[18px]">
                    {item.icon}
                  </span>
                </div>

                <div className="flex flex-col leading-tight">
                  <span className="text-[12px]">{item.label}</span>
                  <span className="text-[10px] text-slate-500 group-hover:text-slate-400 font-sans tracking-wide">
                    {item.sub}
                  </span>
                </div>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Cellular Telemetry Pod */}
      <div className="p-3.5 rounded-2xl bg-[#091124]/80 border border-cyan-500/20 backdrop-blur-md flex flex-col gap-2 shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)]">
        <div className="flex items-center justify-between text-slate-400 font-mono text-[11px]">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse"></span>
            WRITE-BLOCK:
          </span>
          <span className="text-teal-400 font-bold tracking-wider">HARD-LOCKED</span>
        </div>
        <div className="flex items-center justify-between text-slate-400 font-mono text-[11px]">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
            DUAL HASH:
          </span>
          <span className="text-cyan-300 font-bold tracking-wider">BIT-MATCH</span>
        </div>
      </div>
    </aside>
  );
}
