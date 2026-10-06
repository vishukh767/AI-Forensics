import React from 'react';
import ForensicEmblem from './ForensicEmblem';

interface HeaderProps {
  caseId: string;
}

export default function WorkbenchHeader({ caseId }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 h-16 z-50 bg-[#060b18]/80 backdrop-blur-xl border-b border-cyan-500/20 flex items-center justify-between px-6 select-none shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
      {/* Dynamic ambient edge glow */}
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-400 to-teal-400 opacity-70"></div>

      <div className="flex items-center gap-3.5">
        <div className="relative p-1 rounded-2xl bg-cyan-950/40 border border-cyan-500/30 shadow-[0_0_15px_rgba(56,189,248,0.2)]">
          <ForensicEmblem className="h-8 w-8" />
        </div>
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className="font-['Geist'] text-sm bg-gradient-to-r from-cyan-300 via-teal-200 to-sky-400 bg-clip-text text-transparent tracking-wider uppercase font-bold">
              IDFF // NEURAL FORENSICS
            </span>
            <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-cyan-950/80 border border-cyan-400/40 text-cyan-300 font-mono tracking-widest">
              BIOMORPH v2.6
            </span>
          </div>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-[10px] px-2 py-0.5 bg-[#0b1329]/90 text-slate-300 rounded-full border border-cyan-900/50 font-mono">
              CASE: {caseId}
            </span>
            <span className="text-[10px] px-2 py-0.5 bg-teal-950/50 text-teal-300 border border-teal-500/40 rounded-full flex items-center gap-1.5 font-mono shadow-[0_0_10px_rgba(45,212,191,0.15)]">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-ping"></span>
              BIO-SYNAPSE AIRGAP ACTIVE
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-5">
        <div className="hidden xl:flex items-center gap-5 border-r border-slate-800/80 pr-5">
          <div className="flex flex-col items-end">
            <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">Neural Mesh</span>
            <span className="text-xs text-teal-300 font-mono flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400 shadow-[0_0_8px_#2dd4bf]"></span>
              FASTAPI LIVE (8080)
            </span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">Forensic Standard</span>
            <span className="text-xs bg-gradient-to-r from-cyan-400 to-teal-300 bg-clip-text text-transparent font-mono font-semibold">
              BSA 2023 § 63
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex flex-col items-end mr-1">
            <span className="text-[10px] text-slate-400 font-mono">EXAMINER BADGE</span>
            <span className="text-xs text-amber-300 font-mono font-semibold">EXP-7049 (CERT-IN L3)</span>
          </div>
          <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-cyan-500 to-teal-400 flex items-center justify-center text-slate-950 shadow-[0_0_15px_rgba(56,189,248,0.4)]">
            <span className="material-symbols-outlined text-[19px] font-bold">fingerprint</span>
          </div>
        </div>
      </div>
    </header>
  );
}
