import React from 'react';
import ForensicEmblem from './ForensicEmblem';

interface HeaderProps {
  caseId: string;
  isLightMode: boolean;
  onToggleTheme: () => void;
}

export default function WorkbenchHeader({ caseId, isLightMode, onToggleTheme }: HeaderProps) {
  return (
    <header className={`fixed top-0 left-0 right-0 h-14 z-50 flex items-center justify-between px-5 select-none transition-colors duration-200 ${
      isLightMode 
        ? 'bg-white/95 border-b border-slate-200 text-slate-900 shadow-xs' 
        : 'bg-[#0e121a] border-b border-[#232b3d] text-[#f1f5f9] shadow-md'
    }`}>
      <div className="flex items-center gap-3">
        <div className={`p-1 rounded-md border ${
          isLightMode ? 'bg-blue-50 border-blue-200 text-blue-800' : 'bg-[#161c28] border-[#2a3449]'
        }`}>
          <ForensicEmblem className="h-6 w-6" />
        </div>
        <div className="flex items-center gap-3">
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className={`font-['Geist'] text-xs font-bold tracking-wider uppercase ${
                isLightMode ? 'text-slate-950' : 'text-[#f1f5f9]'
              }`}>
                IDFF // SOVEREIGN EVIDENCE ARCHIVE
              </span>
              <span className={`text-[9px] font-mono px-1.5 py-0.2 rounded border ${
                isLightMode 
                  ? 'bg-slate-100 border-slate-200 text-slate-700' 
                  : 'bg-[#161c28] border-[#2a3449] text-[#fbbf24]'
              }`}>
                {isLightMode ? 'LABORATORY LIGHT' : 'ALEXANDRIA ARCHIVE'}
              </span>
            </div>
            <div className="flex items-center gap-2 mt-0.5">
              <span className={`text-[10px] font-mono ${isLightMode ? 'text-slate-500' : 'text-[#94a3b8]'}`}>
                CASE RECORD: <strong className={isLightMode ? 'text-blue-700' : 'text-[#60a5fa]'}>{caseId}</strong>
              </span>
              <span className="text-[9px] opacity-40">•</span>
              <span className="text-[10px] font-mono text-[#10b981] flex items-center gap-1 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]"></span>
                HARDWARE WRITE-BLOCK ACTIVE (SEALED)
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Enclave Link & Statutory Standard */}
        <div className={`hidden xl:flex items-center gap-4 border-r pr-4 text-xs font-mono ${
          isLightMode ? 'border-slate-200' : 'border-[#232b3d]'
        }`}>
          <div className="flex flex-col items-end">
            <span className={`text-[9px] uppercase ${isLightMode ? 'text-slate-400' : 'text-[#94a3b8]'}`}>Archive Enclave</span>
            <span className={`text-[11px] flex items-center gap-1 ${isLightMode ? 'text-slate-800' : 'text-[#f1f5f9]'}`}>
              <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]"></span>
              FASTAPI (8080) LOCKED
            </span>
          </div>
          <div className="flex flex-col items-end">
            <span className={`text-[9px] uppercase ${isLightMode ? 'text-slate-400' : 'text-[#94a3b8]'}`}>Statutory Standard</span>
            <span className={`text-[11px] font-semibold ${isLightMode ? 'text-blue-700' : 'text-[#fbbf24]'}`}>
              BSA 2023 § 63 ARCHIVE
            </span>
          </div>
        </div>

        {/* THEME TOGGLE: LIGHT MODE / DARK MODE */}
        <button
          onClick={onToggleTheme}
          title={isLightMode ? 'Switch to Alexandria Dark Mode' : 'Switch to Laboratory Light Mode'}
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border text-xs font-mono font-medium transition cursor-pointer shadow-xs ${
            isLightMode
              ? 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300'
              : 'bg-[#141824] hover:bg-[#1c2235] text-[#fbbf24] border-[#2a3449]'
          }`}
        >
          <span className="material-symbols-outlined text-[16px]">
            {isLightMode ? 'dark_mode' : 'light_mode'}
          </span>
          <span>{isLightMode ? 'Dark Mode' : 'Light Mode'}</span>
        </button>

        {/* Custodian Credential */}
        <div className="flex items-center gap-2">
          <div className="flex flex-col items-end">
            <span className={`text-[9px] font-mono ${isLightMode ? 'text-slate-400' : 'text-[#94a3b8]'}`}>CUSTODIAN</span>
            <span className={`text-[11px] font-mono font-bold ${isLightMode ? 'text-slate-900' : 'text-[#f59e0b]'}`}>
              EXP-7049 (L3)
            </span>
          </div>
          <div className={`w-7 h-7 rounded-md border flex items-center justify-center ${
            isLightMode
              ? 'bg-slate-100 border-slate-200 text-slate-700'
              : 'bg-[#161c28] border-[#2a3449] text-[#fbbf24]'
          }`}>
            <span className="material-symbols-outlined text-[16px]">verified</span>
          </div>
        </div>
      </div>
    </header>
  );
}
