import React, { useState, useEffect } from 'react';
import { ShieldCheck, Cpu, Terminal, CheckCircle2, Lock, ArrowRight, KeyRound } from 'lucide-react';
import ForensicEmblem from './ForensicEmblem';

interface Props {
  onComplete: (isDemoMode: boolean) => void;
  caseId: string;
  isLightMode?: boolean;
}

const BOOT_STAGES = [
  'Verifying archive custodian credentials (L3 CERT-In Officer)...',
  'Initializing hardware write-block optical bus (Tableau T8u)...',
  'Synchronizing stream-invariant dual hashers (SHA-256 + BLAKE3)...',
  'Attaching immutable CASE/UCO 2.0 ontology archive...',
  'Constructing cyber attack topology & MITRE ATT&CK graph...',
  'Pre-loading local random forest & gradient boosting ML models...',
  'Verifying statutory Merkle tree root (BSA 2023 Section 63)...',
  'Cryptographic enclave decrypted. Launching laboratory workbench...'
];

export default function ForensicLoader({ onComplete, caseId, isLightMode = false }: Props) {
  const [password, setPassword] = useState('SOVEREIGN-KEY-2026');
  const [badgeId, setBadgeId] = useState('EXP-7049 (Insp. V. Sharma)');
  const [isBooting, setIsBooting] = useState(false);
  const [currentStageIndex, setCurrentStageIndex] = useState(0);
  const [progress, setProgress] = useState(5);
  const [isFadingOut, setIsFadingOut] = useState(false);

  const startBootSequence = () => {
    setIsBooting(true);
    setProgress(12);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    startBootSequence();
  };

  const handleGuestClick = () => {
    startBootSequence();
  };

  useEffect(() => {
    if (!isBooting) return;

    // Progression of realistic forensic calibration stages (~2.8 seconds total)
    const stageDuration = 380; // ms per stage
    const stageInterval = setInterval(() => {
      setCurrentStageIndex((prev) => {
        if (prev < BOOT_STAGES.length - 1) {
          return prev + 1;
        } else {
          clearInterval(stageInterval);
          setIsFadingOut(true);
          setTimeout(() => onComplete(false), 600);
          return prev;
        }
      });
    }, stageDuration);

    const progressInterval = setInterval(() => {
      setProgress((prev) => Math.min(prev + 13, 100));
    }, 320);

    return () => {
      clearInterval(stageInterval);
      clearInterval(progressInterval);
    };
  }, [isBooting, onComplete]);

  return (
    <div className={`fixed inset-0 z-50 flex flex-col items-center justify-center p-6 select-none transition-all duration-500 ease-in-out ${
      isLightMode 
        ? 'bg-[#f8fafc] text-slate-900' 
        : 'bg-[#0b0e14] text-[#f1f5f9]'
    } ${
      isFadingOut ? 'opacity-0 scale-98 pointer-events-none' : 'opacity-100 scale-100'
    }`}>
      <div className="max-w-md w-full relative z-10 flex flex-col items-center text-center">
        {/* Archival Emblem */}
        <div className={`mb-5 p-3 rounded-xl border shadow-md flex items-center justify-center ${
          isLightMode 
            ? 'bg-white border-slate-200 text-blue-600' 
            : 'bg-[#141824] border-[#232b3d] text-[#60a5fa]'
        }`}>
          {isBooting ? (
            <ShieldCheck className="h-8 w-8 text-emerald-500 animate-pulse" />
          ) : (
            <Lock className="h-8 w-8 text-amber-500" />
          )}
        </div>

        {/* Brand */}
        <h1 className="text-base sm:text-lg font-mono font-bold tracking-wider flex items-center gap-2">
          IDFF SOVEREIGN TERMINAL <span className={`text-[10px] px-2 py-0.5 rounded border font-semibold ${
            isLightMode 
              ? 'bg-blue-50 border-blue-200 text-blue-700' 
              : 'bg-blue-950/40 border-blue-800 text-cyan-300'
          }`}>ENCLAVE v2.4</span>
        </h1>
        <p className={`text-xs font-mono mt-1 mb-6 ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
          Sovereign Evidence Archive • BSA 2023 § 63 • Docket: {caseId}
        </p>

        {/* Phase 1: Authentication */}
        {!isBooting ? (
          <form onSubmit={handleLogin} className={`w-full p-6 rounded-xl border space-y-3.5 text-left font-mono shadow-xl transition-colors ${
            isLightMode 
              ? 'bg-white border-slate-200' 
              : 'bg-[#10141d] border-[#232b3d]'
          }`}>
            <div>
              <label className={`text-[10px] block mb-1 flex items-center gap-1.5 uppercase font-semibold ${
                isLightMode ? 'text-slate-600' : 'text-slate-400'
              }`}>
                <ShieldCheck className="h-3.5 w-3.5 text-blue-500" /> CUSTODIAN BADGE ID
              </label>
              <input
                type="text"
                value={badgeId}
                onChange={(e) => setBadgeId(e.target.value)}
                className={`w-full rounded-md px-3 py-2 text-xs font-mono focus:outline-none transition border ${
                  isLightMode 
                    ? 'bg-slate-50 border-slate-300 text-slate-900 focus:border-blue-500' 
                    : 'bg-[#0b0e14] border-[#232b3d] text-cyan-300 focus:border-cyan-400'
                }`}
              />
            </div>

            <div>
              <label className={`text-[10px] block mb-1 flex items-center gap-1.5 uppercase font-semibold ${
                isLightMode ? 'text-slate-600' : 'text-slate-400'
              }`}>
                <KeyRound className="h-3.5 w-3.5 text-amber-500" /> ARCHIVE ENCLAVE PASSKEY
              </label>
              <input
                type="password"
                placeholder="Enter passkey to decrypt docket..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoFocus
                className={`w-full rounded-md px-3 py-2 text-xs font-mono focus:outline-none transition border ${
                  isLightMode 
                    ? 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 focus:border-amber-500' 
                    : 'bg-[#0b0e14] border-[#232b3d] text-white placeholder-slate-500 focus:border-amber-400'
                }`}
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-md text-xs transition duration-150 flex items-center justify-center gap-2 border border-blue-500 shadow-sm cursor-pointer uppercase tracking-wider"
            >
              Authenticate &amp; Decrypt Case <ArrowRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={handleGuestClick}
              className={`w-full py-2 rounded-md border text-xs transition flex items-center justify-center gap-1.5 mt-1 cursor-pointer font-semibold ${
                isLightMode 
                  ? 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-300' 
                  : 'bg-[#141824] hover:bg-[#1a2130] text-slate-300 border-[#232b3d]'
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" /> Quick Access / Demo Inspection
            </button>
          </form>
        ) : (
          /* Phase 2: Authentic Forensic Calibration Progress Sequence */
          <div className={`w-full p-6 rounded-xl border transition-all duration-300 font-mono shadow-xl ${
            isLightMode 
              ? 'bg-white border-slate-200' 
              : 'bg-[#10141d] border-[#232b3d]'
          }`}>
            <div className={`flex justify-between items-center text-xs mb-2.5 ${
              isLightMode ? 'text-slate-600' : 'text-slate-400'
            }`}>
              <span className="flex items-center gap-2 text-blue-500 font-bold uppercase tracking-wider">
                <Cpu className="h-4 w-4 animate-spin text-blue-500" /> Decrypting Enclave Vault
              </span>
              <span className="font-semibold text-amber-500">{progress}%</span>
            </div>

            {/* Glowing Dual-Color Progress Bar */}
            <div className={`w-full rounded-full h-2 overflow-hidden border ${
              isLightMode ? 'bg-slate-100 border-slate-200' : 'bg-[#0b0e14] border-[#232b3d]'
            }`}>
              <div
                className="h-full bg-gradient-to-r from-blue-600 via-emerald-500 to-amber-500 transition-all duration-300 shadow-sm"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Terminal Feed of Calibration Steps */}
            <div className={`mt-4 p-3 rounded-md border text-left text-[11px] ${
              isLightMode 
                ? 'bg-slate-50 border-slate-200 text-slate-700' 
                : 'bg-[#0b0e14] border-[#232b3d] text-slate-300'
            }`}>
              <div className="flex items-center justify-between text-amber-500 mb-1 text-[10px] font-bold">
                <span className="flex items-center gap-1.5">
                  <Terminal className="h-3 w-3" /> CUSTODIAL AUDIT FEED
                </span>
                <span className="text-emerald-500 font-semibold animate-pulse">AIR-GAP LOCKED</span>
              </div>
              <p className="truncate font-semibold text-xs text-blue-500">
                &gt; {BOOT_STAGES[currentStageIndex]}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}