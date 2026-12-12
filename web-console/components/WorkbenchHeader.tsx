import React from 'react';
import ForensicEmblem from './ForensicEmblem';
import { API_BASE_URL } from '@/lib/api';

interface HeaderProps {
  caseId: string;
  isLightMode: boolean;
  onToggleTheme: () => void;
  onToggleMobileMenu?: () => void;
  onExportReport?: () => void;
}

export default function WorkbenchHeader({ 
  caseId, 
  isLightMode, 
  onToggleTheme, 
  onToggleMobileMenu,
  onExportReport 
}: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex flex-col select-none transition-colors duration-200">
      {/* 1. MINIMAL METRIC STATUTORY TOP-BAR */}
      <div className={`h-6 px-4 flex items-center justify-between text-[11px] font-mono tracking-tight border-b transition-colors ${
        isLightMode 
          ? 'bg-slate-900 text-slate-300 border-slate-800' 
          : 'bg-[#06080c] text-slate-400 border-slate-800/80'
      }`}>
        <div className="flex items-center gap-3">
          <span className="font-medium text-slate-200 flex items-center gap-1.5">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-slate-400"></span>
            सत्यमेव जयते | National Forensic Infrastructure
          </span>
          <span className="hidden md:inline opacity-30">|</span>
          <span className="hidden md:inline text-slate-400">
            IDFF Sovereign Platform
          </span>
        </div>

        <div className="flex items-center gap-4 text-[10px]">
          <span className="text-slate-300 flex items-center gap-1 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
            AIR-GAP ENCLAVE
          </span>
          <span className="hidden sm:inline opacity-30">|</span>
          <span className="hidden sm:inline text-slate-400">
            BSA 2023 § 63
          </span>
        </div>
      </div>

      {/* 2. PRIMARY OPERATIONAL APP BAR */}
      <div className={`h-14 px-3 sm:px-4 flex items-center justify-between border-b transition-colors shadow-xs ${
        isLightMode
          ? 'bg-white border-slate-200 text-slate-900'
          : 'bg-[#0a0d14] border-slate-800 text-slate-100'
      }`}>
        {/* Left: Mobile Menu Toggle + Clickable Brand & Emblem */}
        <div className="flex items-center gap-2 sm:gap-3">
          {onToggleMobileMenu && (
            <button
              onClick={onToggleMobileMenu}
              className="md:hidden p-1.5 rounded-md border text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 border-slate-800 transition cursor-pointer"
              title="Toggle Mobile Navigation Drawer"
            >
              <span className="material-symbols-outlined text-[20px]">menu</span>
            </button>
          )}

          <a href="/" className="flex items-center gap-2.5 sm:gap-3 hover:opacity-90 transition group cursor-pointer" title="Return to Sovereign Portal Home">
            <div className={`p-1.5 rounded-md border flex items-center justify-center ${
              isLightMode 
                ? 'bg-slate-50 border-slate-200 text-slate-700 group-hover:border-slate-300' 
                : 'bg-slate-900 border-slate-800 text-slate-300 group-hover:border-slate-700'
            }`}>
              <ForensicEmblem className="h-5 w-5" />
            </div>

            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold tracking-wider uppercase font-['Geist'] truncate max-w-[140px] sm:max-w-none">
                  IDFF SOVEREIGN FORENSICS
                </span>
                <span className={`hidden sm:inline text-[9px] font-mono px-1.5 py-0.5 rounded border font-medium ${
                  isLightMode 
                    ? 'bg-slate-100 border-slate-200 text-slate-700' 
                    : 'bg-slate-900 border-slate-800 text-slate-300'
                }`}>
                  LABORATORY WORKBENCH
                </span>
              </div>

              <div className="flex items-center gap-2 text-[10px] font-mono mt-0.5 text-slate-500 dark:text-slate-400">
                <span>
                  DOCKET: <strong className={isLightMode ? 'text-slate-900' : 'text-slate-200'}>{caseId}</strong>
                </span>
                <span className="hidden sm:inline opacity-30">•</span>
                <span className="hidden sm:flex text-slate-600 dark:text-slate-300 items-center gap-1 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
                  WRITE-BLOCK ACTIVE
                </span>
              </div>
            </div>
          </a>
        </div>

        {/* Right: Action Controls & Examiner Badge */}
        <div className="flex items-center gap-2 sm:gap-3 font-mono">
          {/* Back to Home Portal Button */}
          <a
            href="/"
            title="Return to Public Home Portal"
            className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-md text-xs font-semibold border transition cursor-pointer ${
              isLightMode
                ? 'bg-blue-50 hover:bg-blue-100 text-blue-700 border-blue-200 shadow-xs'
                : 'bg-blue-950/60 hover:bg-blue-900/80 text-blue-300 border-blue-800 shadow-xs'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">arrow_back</span>
            <span className="hidden sm:inline">Portal Home</span>
          </a>

          {/* Quick PDF Dossier Download */}
          <a
            href={`${API_BASE_URL}/api/v1/report/pdf/${caseId}`}
            target="_blank"
            rel="noopener noreferrer"
            title="Download Cryptographically Signed Court Dossier"
            className={`hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border transition cursor-pointer ${
              isLightMode
                ? 'bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-300'
                : 'bg-slate-900 hover:bg-slate-850 text-slate-200 border-slate-800'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">picture_as_pdf</span>
            <span>Court Dossier</span>
          </a>

          {/* Theme Toggle Button */}
          <button
            onClick={onToggleTheme}
            title={isLightMode ? 'Switch to Dark Mode' : 'Switch to Dark Mode'}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border text-xs font-medium transition cursor-pointer ${
              isLightMode
                ? 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-300'
                : 'bg-slate-900 hover:bg-slate-850 text-slate-300 border-slate-800'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">
              {isLightMode ? 'dark_mode' : 'light_mode'}
            </span>
            <span className="hidden sm:inline">{isLightMode ? 'Dark' : 'Light'}</span>
          </button>

          {/* Examiner Credential Badge */}
          <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-800">
            <div className="flex flex-col items-end">
              <span className="text-[9px] uppercase text-slate-400 dark:text-slate-500">
                EXAMINER
              </span>
              <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200">
                Insp. V. Sharma
              </span>
            </div>
            <div className={`w-8 h-8 rounded-md border flex items-center justify-center ${
              isLightMode 
                ? 'bg-slate-50 border-slate-200 text-slate-700' 
                : 'bg-slate-900 border-slate-800 text-slate-300'
            }`}>
              <span className="material-symbols-outlined text-[18px]">verified_user</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
