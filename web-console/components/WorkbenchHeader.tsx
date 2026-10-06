import React from 'react';
import ForensicEmblem from './ForensicEmblem';

interface HeaderProps {
  caseId: string;
}

export default function WorkbenchHeader({ caseId }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 h-14 z-50 bg-[#0e121a] border-b border-[#232b3d] flex items-center justify-between px-5 select-none text-[#f1f5f9] shadow-md">
      <div className="flex items-center gap-3">
        <div className="p-1 rounded-md bg-[#161c28] border border-[#2a3449]">
          <ForensicEmblem className="h-6 w-6" />
        </div>
        <div className="flex items-center gap-3">
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-['Geist'] text-xs font-bold tracking-wider uppercase text-[#f1f5f9]">
                IDFF // SOVEREIGN EVIDENCE ARCHIVE
              </span>
              <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-[#161c28] border border-[#2a3449] text-[#fbbf24]">
                ALEXANDRIA ARCHIVE v2.4
              </span>
            </div>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-[10px] font-mono text-[#94a3b8]">
                CASE RECORD: <strong className="text-[#60a5fa]">{caseId}</strong>
              </span>
              <span className="text-[9px] text-[#2a3449]">•</span>
              <span className="text-[10px] font-mono text-[#34d399] flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]"></span>
                HARDWARE WRITE-BLOCK ACTIVE (SEALED)
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-5">
        <div className="hidden xl:flex items-center gap-4 border-r border-[#232b3d] pr-4 text-xs font-mono">
          <div className="flex flex-col items-end">
            <span className="text-[9px] text-[#94a3b8] uppercase">Archive Enclave</span>
            <span className="text-[11px] text-[#f1f5f9] flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]"></span>
              FASTAPI (8080) LOCKED
            </span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[9px] text-[#94a3b8] uppercase">Statutory Standard</span>
            <span className="text-[11px] text-[#fbbf24] font-semibold">
              BSA 2023 § 63 ARCHIVE
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="flex flex-col items-end">
            <span className="text-[9px] text-[#94a3b8] font-mono">CUSTODIAN CREDENTIAL</span>
            <span className="text-[11px] text-[#f59e0b] font-mono font-bold">EXP-7049 (L3 CERT-IN)</span>
          </div>
          <div className="w-7 h-7 rounded-md bg-[#161c28] border border-[#2a3449] flex items-center justify-center text-[#fbbf24]">
            <span className="material-symbols-outlined text-[16px]">verified</span>
          </div>
        </div>
      </div>
    </header>
  );
}
