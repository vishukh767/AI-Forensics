import React from 'react';
import { ActiveModule } from '../types/forensics';

interface SidebarProps {
  activeModule: ActiveModule;
  onNavigate: (module: ActiveModule) => void;
  onOpenCalibration: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeModule,
  onNavigate,
  onOpenCalibration,
}) => {
  const navItems: { id: ActiveModule; label: string; icon: string; count?: string }[] = [
    {
      id: 'overview',
      label: 'Operations Overview',
      icon: 'space_dashboard',
    },
    {
      id: 'evidence',
      label: 'Evidence Intake & Hashing',
      icon: 'inventory_2',
      count: '14',
    },
    {
      id: 'spectrogram',
      label: 'Super-Timeline Spectrogram',
      icon: 'insights',
      count: '6.7k',
    },
    {
      id: 'attack-graph',
      label: 'Attack Graph & Copilot',
      icon: 'account_tree',
    },
    {
      id: 'hypothesis',
      label: 'Hypothesis Studio',
      icon: 'psychology_alt',
    },
    {
      id: 'certificates',
      label: 'Court Certificates (BSA 63)',
      icon: 'article',
    },
  ];

  return (
    <aside className="fixed left-0 top-14 bottom-0 w-60 bg-white border-r border-slate-200 z-40 flex flex-col justify-between p-3 select-none">
      <div className="flex flex-col gap-3">
        <div className="px-2 pt-1 flex items-center justify-between">
          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
            Laboratory Modules
          </span>
          <span className="text-[9px] font-mono px-1 rounded bg-slate-100 text-slate-500 border border-slate-200">
            v4.18
          </span>
        </div>

        <nav className="flex flex-col gap-0.5">
          {navItems.map((item) => {
            const isActive = activeModule === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded text-xs font-medium transition-all text-left cursor-pointer ${
                  isActive
                    ? 'bg-blue-50 text-blue-900 font-semibold border-l-2 border-blue-700 shadow-2xs'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <div className="flex items-center gap-2.5 truncate">
                  <span
                    className={`material-symbols-outlined text-[18px] ${
                      isActive ? 'text-blue-700' : 'text-slate-400'
                    }`}
                  >
                    {item.icon}
                  </span>
                  <span className="truncate">{item.label}</span>
                </div>
                {item.count && (
                  <span
                    className={`text-[9px] font-mono px-1 py-0.2 rounded ${
                      isActive
                        ? 'bg-blue-200/80 text-blue-900 font-semibold'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Instrument Calibration Card */}
        <div
          onClick={onOpenCalibration}
          className="mt-2 p-2.5 rounded bg-slate-50 border border-slate-200 hover:border-blue-400 transition cursor-pointer flex flex-col gap-1.5 shadow-2xs"
          title="Click to view Stratum-1 CS-133 Calibration & Drift statistics"
        >
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 font-semibold uppercase">
            <span>Stratum-1 Atomic Sync</span>
            <span className="text-emerald-700 font-bold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse"></span>
              LOCKED
            </span>
          </div>
          <div className="font-mono text-[11px] text-slate-800 font-medium">
            NPL-IN-NTP01 (CS-133)
          </div>
          <div className="flex justify-between items-center text-[10px] font-mono text-slate-500">
            <span>Clock Offset:</span>
            <span className="text-slate-700 font-semibold">±0.0004 ms</span>
          </div>
          <div className="w-full bg-slate-200 h-1 rounded overflow-hidden mt-0.5">
            <div className="bg-emerald-600 h-full w-[99.8%]"></div>
          </div>
        </div>
      </div>

      {/* Bottom Node Fingerprint & Cryptographic Engine State */}
      <div className="border-t border-slate-200 pt-2.5 px-1 flex flex-col gap-1 text-[10px] font-mono text-slate-500">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-slate-700 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
            NODE-ID: LAB-DEL-04
          </span>
          <span className="text-slate-400 bg-slate-100 px-1 py-0.2 rounded border border-slate-200 text-[9px]">
            FIPS 140-3
          </span>
        </div>
        <div className="text-[9px] text-slate-400 truncate">
          SHA3-512 Micro-Engine: Active
        </div>
      </div>
    </aside>
  );
};
