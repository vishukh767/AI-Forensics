import React, { useState, useEffect } from 'react';
import { ShieldCheck, Cpu, Terminal, CheckCircle2, Lock, ArrowRight, KeyRound } from 'lucide-react';

interface Props {
  onComplete: (isDemoMode: boolean) => void;
  caseId: string;
}

const BOOT_STAGES = [
  'Verifying archive custodian credentials (L3 CERT-In)...',
  'Synchronizing stream-invariant dual hashers (SHA-256 + BLAKE3)...',
  'Attaching immutable CASE/UCO 2.0 ontology archive...',
  'Constructing knowledge topology graph...',
  'Validating statutory baseline (BSA 2023 Section 63)...',
  'Archive verification complete. Opening sovereign workbench...'
];

export default function ForensicLoader({ onComplete, caseId }: Props) {
  const [password, setPassword] = useState('');
  const [badgeId, setBadgeId] = useState('EXP-7049');
  const [isBooting, setIsBooting] = useState(false);
  const [currentStageIndex, setCurrentStageIndex] = useState(0);
  const [progress, setProgress] = useState(15);
  const [isFadingOut, setIsFadingOut] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) return;
    setIsBooting(true);
  };

  useEffect(() => {
    if (!isBooting) return;

    const stageInterval = setInterval(() => {
      setCurrentStageIndex((prev) => {
        if (prev < BOOT_STAGES.length - 1) {
          return prev + 1;
        } else {
          clearInterval(stageInterval);
          setIsFadingOut(true);
          setTimeout(() => onComplete(false), 500);
          return prev;
        }
      });
    }, 450);

    const progressInterval = setInterval(() => {
      setProgress((prev) => Math.min(prev + 16, 100));
    }, 380);

    return () => {
      clearInterval(stageInterval);
      clearInterval(progressInterval);
    };
  }, [isBooting, onComplete]);

  return (
    <div className={`fixed inset-0 z-50 bg-[#0b0e14] flex flex-col items-center justify-center p-6 text-[#f1f5f9] select-none transition-opacity duration-500 ease-in-out ${
      isFadingOut ? 'opacity-0 scale-98 pointer-events-none' : 'opacity-100 scale-100'
    }`}>
      <div className="max-w-md w-full relative z-10 flex flex-col items-center text-center">
        {/* Archival Emblem */}
        <div className="mb-5 p-3 rounded-lg bg-[#141824] border border-[#232b3d] text-[#60a5fa] shadow-lg">
          {isBooting ? (
            <ShieldCheck className="h-8 w-8 text-[#34d399] animate-pulse" />
          ) : (
            <Lock className="h-8 w-8 text-[#fbbf24]" />
          )}
        </div>

        {/* Brand */}
        <h1 className="text-lg font-mono font-bold tracking-wider text-[#f1f5f9] flex items-center gap-2">
          IDFF SOVEREIGN TERMINAL <span className="alexandria-gold-tag">ALEXANDRIA v2.4</span>
        </h1>
        <p className="text-xs font-mono text-[#94a3b8] mt-1 mb-6">
          Sovereign Evidence Archive • BSA 2023 § 63
        </p>

        {/* Phase 1: Authentication */}
        {!isBooting ? (
          <form onSubmit={handleLogin} className="w-full alexandria-panel p-6 space-y-3.5 text-left font-mono shadow-xl">
            <div>
              <label className="text-[10px] text-[#94a3b8] block mb-1 flex items-center gap-1.5 uppercase">
                <ShieldCheck className="h-3.5 w-3.5 text-[#60a5fa]" /> CUSTODIAN BADGE ID
              </label>
              <input
                type="text"
                value={badgeId}
                onChange={(e) => setBadgeId(e.target.value)}
                className="w-full bg-[#0b0e14] border border-[#232b3d] rounded-md px-3 py-2 text-xs text-[#60a5fa] focus:outline-none focus:border-[#3b82f6] transition"
              />
            </div>

            <div>
              <label className="text-[10px] text-[#94a3b8] block mb-1 flex items-center gap-1.5 uppercase">
                <KeyRound className="h-3.5 w-3.5 text-[#fbbf24]" /> ARCHIVE PASSKEY
              </label>
              <input
                type="password"
                placeholder="Enter passkey..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoFocus
                className="w-full bg-[#0b0e14] border border-[#232b3d] rounded-md px-3 py-2 text-xs text-[#f1f5f9] placeholder-[#64748b] focus:outline-none focus:border-[#fbbf24] transition"
              />
            </div>

            <button
              type="submit"
              disabled={!password.trim()}
              className="w-full bg-[#2563eb] hover:bg-[#3b82f6] text-white font-bold py-2 rounded-md text-xs transition duration-150 disabled:opacity-40 flex items-center justify-center gap-2 border border-[#3b82f6] shadow-sm"
            >
              Authenticate & Decrypt Case <ArrowRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => onComplete(false)}
              className="w-full py-2 rounded-md bg-[#141824] hover:bg-[#1a2130] text-[#94a3b8] hover:text-[#f1f5f9] border border-[#232b3d] text-xs transition flex items-center justify-center gap-1.5 mt-1"
            >
              <CheckCircle2 className="h-3.5 w-3.5 text-[#34d399]" /> Guest / Demo Preview (Bypass)
            </button>
          </form>
        ) : (
          /* Phase 2: Calibration Progress Bar */
          <div className="w-full alexandria-panel p-6 transition-all duration-300 font-mono shadow-xl">
            <div className="flex justify-between items-center text-xs text-[#94a3b8] mb-2.5">
              <span className="flex items-center gap-2 text-[#60a5fa]">
                <Cpu className="h-3.5 w-3.5 animate-spin" /> Calibrating Enclave
              </span>
              <span className="font-semibold text-[#fbbf24]">{progress}%</span>
            </div>

            <div className="w-full bg-[#0b0e14] rounded-full h-1.5 overflow-hidden border border-[#232b3d]">
              <div
                className="h-full bg-gradient-to-r from-[#2563eb] to-[#fbbf24] transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="mt-4 p-2.5 rounded-md bg-[#0b0e14] border border-[#232b3d] text-left text-[11px] text-[#94a3b8]">
              <div className="flex items-center gap-1.5 text-[#fbbf24] mb-1 text-[10px]">
                <Terminal className="h-3 w-3" /> ARCHIVE FEED
              </div>
              <p className="truncate text-[#f1f5f9]">
                &gt; {BOOT_STAGES[currentStageIndex]}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}