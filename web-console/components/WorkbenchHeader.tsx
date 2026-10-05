import React from 'react';
import ForensicEmblem from './ForensicEmblem';

interface HeaderProps {
  caseId: string;
}

export default function WorkbenchHeader({ caseId }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 h-16 z-50 bg-[#181b25] border-b border-[#3c494c]/30 flex items-center justify-between px-6 select-none">
      <div className="flex items-center gap-3">
        <ForensicEmblem className="h-8 w-8" />
        <div className="flex flex-col">
          <span className="font-['Geist'] text-sm text-[#8aebff] tracking-wider uppercase font-bold">
            IDFF // SOVEREIGN FORENSICS
          </span>
          <div className="flex items-center gap-2">
            <span className="text-[10px] px-1.5 py-0.5 bg-[#1c1f29] text-[#bbc9cd] rounded border border-[#3c494c]/40 font-mono">
              CASE: {caseId}
            </span>
            <span className="text-[10px] px-1.5 py-0.5 bg-[#00bd85]/20 text-[#45dfa4] border border-[#45dfa4]/40 rounded flex items-center gap-1 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-[#45dfa4] animate-pulse"></span>
              SECURE AIR-GAP: OPTICAL DIODE ACTIVE
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden xl:flex items-center gap-4 border-r border-[#3c494c]/30 pr-4">
          <div className="flex flex-col items-end">
            <span className="text-[10px] text-[#bbc9cd] font-mono uppercase">Enclave Link Status</span>
            <span className="text-xs text-[#45dfa4] font-mono flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#45dfa4]"></span>
              127.0.0.1:8080 [FASTAPI ACTIVE]
            </span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] text-[#bbc9cd] font-mono uppercase">Statutory Standard</span>
            <span className="text-xs text-[#8aebff] font-mono">BSA 2023 SEC 63</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex flex-col items-end mr-1">
            <span className="text-[10px] text-[#bbc9cd] font-mono">EXAMINER CREDENTIAL</span>
            <span className="text-xs text-[#ffd785] font-mono font-semibold">EXP-7049 (CERT-IN L3)</span>
          </div>
          <div className="w-8 h-8 rounded-full bg-[#8aebff] flex items-center justify-center text-[#00363e]">
            <span className="material-symbols-outlined text-[18px]">person</span>
          </div>
        </div>
      </div>
    </header>
  );
}
