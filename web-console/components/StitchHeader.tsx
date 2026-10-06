import React, { useState } from 'react';
import { ActiveModule } from '../types/forensics';

interface HeaderProps {
  activeModule: ActiveModule;
  onNavigate: (module: ActiveModule) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onOpenCalibration: () => void;
  onOpenDocketInfo: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeModule,
  onNavigate,
  searchQuery,
  onSearchChange,
  onOpenCalibration,
  onOpenDocketInfo,
}) => {
  const [airGapActive, setAirGapActive] = useState(true);

  // If we are in Overview, display the archival styling from Image 3 / template 2;
  // If in SuperTimeline or other modules, display the crisp laboratory chrome from Image 1.
  const isOverview = activeModule === 'overview';

  return (
    <header className="fixed top-0 left-0 right-0 h-14 bg-white/95 backdrop-blur-md border-b border-slate-200 z-50 px-6 flex items-center justify-between">
      {/* Left: Forensic Lab Branding & Case Identifier */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => onNavigate('overview')}
          className="flex items-center gap-2.5 text-left focus:outline-none group cursor-pointer"
        >
          <div className="w-8 h-8 rounded border border-blue-900/30 bg-blue-50/70 flex items-center justify-center text-blue-800 shadow-2xs group-hover:bg-blue-100 transition-colors">
            <span className="material-symbols-outlined text-[20px]">science</span>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-serif font-bold text-sm tracking-tight text-slate-950 uppercase">
                Sovereign Forensics
              </span>
              <span className="text-[9px] px-1.5 py-0.2 rounded font-mono font-medium tracking-widest uppercase bg-slate-100 text-slate-600 border border-slate-200">
                {isOverview ? 'LAB-VERIFIED' : 'ISO/IEC 17025'}
              </span>
            </div>
            <span className="text-[10px] font-mono text-slate-500 tracking-wider">
              {isOverview
                ? 'Informatics & Judicial Cryptanalysis Enclave'
                : 'High-Precision Chronometry & Evidence Engine'}
            </span>
          </div>
        </button>

        <div className="h-5 w-px bg-slate-200"></div>

        {/* Case Docket Pill */}
        <button
          onClick={onOpenDocketInfo}
          className="flex items-center gap-2 bg-slate-100/90 hover:bg-slate-200/80 px-3 py-1 rounded border border-slate-300 text-slate-900 text-xs transition cursor-pointer"
          title="Click to view Docket CR-CYBER-2026-001 details"
        >
          {isOverview ? (
            <>
              <span className="font-mono text-[11px] text-amber-800 font-semibold uppercase">ARCHIVE REF:</span>
              <span className="font-mono text-[11px] font-medium text-slate-900">CR-CYBER-2026-001 // OP. VAJRA</span>
              <span className="text-[9px] px-1 bg-amber-50 text-amber-900 border border-amber-200 rounded font-mono">CONFIDENTIAL</span>
            </>
          ) : (
            <>
              <span className="material-symbols-outlined text-slate-500 text-[15px]">folder_special</span>
              <span className="font-mono text-[11px] font-semibold text-slate-800">DOCKET CR-CYBER-2026-001</span>
              <span className="text-slate-400 font-serif italic text-xs">• "Operation Vajra"</span>
            </>
          )}
          <span className="material-symbols-outlined text-slate-400 text-[14px]">arrow_drop_down</span>
        </button>
      </div>

      {/* Center: Search Bar */}
      <div className="flex items-center flex-1 max-w-xl mx-6">
        <div className="relative w-full flex items-center">
          <span className="material-symbols-outlined absolute left-3 text-slate-400 text-[17px]">search</span>
          <input
            className="w-full h-8 pl-9 pr-24 bg-slate-50 hover:bg-white focus:bg-white text-xs font-mono text-slate-800 border border-slate-200 rounded focus:border-blue-700 focus:ring-1 focus:ring-blue-700 focus:outline-none transition shadow-2xs"
            placeholder={isOverview ? 'Query hash [SHA-256], IP, PID...' : 'Filter telemetry bitstreams, hashes, NIST indicators...'}
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          <div className="absolute right-2 flex items-center gap-1.5">
            <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-white text-slate-600 border border-slate-200 shadow-2xs font-semibold">
              SIGMA/KQL
            </span>
            <kbd className="text-[10px] font-mono text-slate-400 bg-slate-100 px-1 rounded border border-slate-200">
              ⌘K
            </kbd>
          </div>
        </div>
      </div>

      {/* Right: Diode Status & Authentication Seals */}
      <div className="flex items-center gap-3">
        {/* Legal / Calibration Badges */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setAirGapActive(!airGapActive)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-mono font-medium border transition-colors cursor-pointer ${
              airGapActive
                ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                : 'border-amber-300 bg-amber-50 text-amber-800'
            }`}
            title="Click to test Air-Gap Diode physical isolation"
          >
            <span className={`w-1.5 h-1.5 rounded-full ${airGapActive ? 'bg-emerald-600 animate-pulse' : 'bg-amber-600'}`}></span>
            {airGapActive ? 'Air-Gap Diode [Active]' : 'Diode: Passthrough [Test]'}
          </button>

          <button
            onClick={() => onNavigate('certificates')}
            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-mono font-medium border border-blue-200 bg-blue-50/80 text-blue-800 hover:bg-blue-100 transition-colors cursor-pointer"
            title="View Bharatiya Sakshya Adhiniyam Sec 63 Certificate"
          >
            <span className="material-symbols-outlined text-[13px]">gavel</span>
            BSA Sec 63 Legal Admissible
          </button>
        </div>

        <div className="h-4 w-px bg-slate-200"></div>

        {/* Action & Profile */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={onOpenCalibration}
            className="w-7 h-7 flex items-center justify-center rounded text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer"
            title="Instrumentation Settings & NTP Calibration"
          >
            <span className="material-symbols-outlined text-[18px]">tune</span>
          </button>

          <button
            onClick={() => onNavigate('evidence')}
            className="w-7 h-7 flex items-center justify-center rounded text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer"
            title="Hardware Write-Blocker Calibration Log"
          >
            <span className="material-symbols-outlined text-[18px]">verified_user</span>
          </button>

          <div
            className="flex items-center gap-2 pl-1 cursor-pointer"
            onClick={onOpenDocketInfo}
            title="Examiner: Dr. Sharma, A. (EXP-7049-F)"
          >
            <div className="w-7 h-7 rounded-full bg-slate-900 text-white text-[11px] font-mono flex items-center justify-center font-medium border border-slate-300">
              L3
            </div>
            {isOverview && (
              <div className="hidden xl:block text-left leading-tight font-mono">
                <div className="text-[11px] font-semibold text-slate-900">Dr. Sharma, A.</div>
                <div className="text-[9px] text-slate-500">EXAM-ID: 7049-F</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
