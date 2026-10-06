import React from 'react';
import ForensicEmblem from './ForensicEmblem';

interface HeaderProps {
  caseId: string;
}

export default function WorkbenchHeader({ caseId }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 h-14 z-50 bg-[#0d1117] border-b border-[#30363d] flex items-center justify-between px-5 select-none text-[#e6edf3]">
      <div className="flex items-center gap-3">
        <div className="p-1 rounded bg-[#161b22] border border-[#30363d]">
          <ForensicEmblem className="h-6 w-6" />
        </div>
        <div className="flex items-center gap-3">
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-['Geist'] text-xs font-bold tracking-wider uppercase text-[#e6edf3]">
                IDFF // SOVEREIGN FORENSIC INSTRUMENT
              </span>
              <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-[#161b22] border border-[#30363d] text-[#8b949e]">
                SYSTEM REV 2.4.0
              </span>
            </div>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-[10px] font-mono text-[#8b949e]">
                FILE: <strong className="text-[#58a6ff]">{caseId}</strong>
              </span>
              <span className="text-[9px] text-[#30363d]">•</span>
              <span className="text-[10px] font-mono text-[#3fb950] flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3fb950]"></span>
                HARDWARE WRITE-BLOCK ACTIVE (CALIBRATED)
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-5">
        <div className="hidden xl:flex items-center gap-4 border-r border-[#30363d] pr-4 text-xs font-mono">
          <div className="flex flex-col items-end">
            <span className="text-[9px] text-[#8b949e] uppercase">Bus Interface</span>
            <span className="text-[11px] text-[#e6edf3] flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3fb950]"></span>
              127.0.0.1:8080 (0.42 ms)
            </span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[9px] text-[#8b949e] uppercase">Statutory Standard</span>
            <span className="text-[11px] text-[#58a6ff] font-semibold">
              BSA 2023 § 63 / ISO 27037
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="flex flex-col items-end">
            <span className="text-[9px] text-[#8b949e] font-mono">EXAMINER ID</span>
            <span className="text-[11px] text-[#d29922] font-mono font-bold">EXP-7049 (L3 CERT-IN)</span>
          </div>
          <div className="w-7 h-7 rounded bg-[#161b22] border border-[#30363d] flex items-center justify-center text-[#8b949e]">
            <span className="material-symbols-outlined text-[16px]">badge</span>
          </div>
        </div>
      </div>
    </header>
  );
}
