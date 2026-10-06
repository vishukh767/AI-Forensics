import React, { useState, useEffect } from 'react';
import { ShieldCheck, Cpu, Terminal, CheckCircle2, Lock, ArrowRight, KeyRound } from 'lucide-react';

interface Props {
  onComplete: (isDemoMode: boolean) => void;
  caseId: string;
}

const BOOT_STAGES = [
  'Verifying examiner enclave credentials (L3 CERT-In)...',
  'Synchronizing stream-invariant dual hashers (SHA-256 + BLAKE3)...',
  'Attaching immutable CASE/UCO 2.0 ontology ledger...',
  'Constructing calibrated attack graph topology...',
  'Validating statutory baseline (BSA 2023 Section 63)...',
  'Calibration complete. Initializing forensic instrument...'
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
    <div className={`fixed inset-0 z-50 bg-[#090d13] flex flex-col items-center justify-center p-6 text-[#e6edf3] select-none transition-opacity duration-500 ease-in-out ${
      isFadingOut ? 'opacity-0 scale-98 pointer-events-none' : 'opacity-100 scale-100'
    }`}>
      <div className="max-w-md w-full relative z-10 flex flex-col items-center text-center">
        {/* Clinical Instrument Emblem */}
        <div className="mb-5 p-3 rounded bg-[#161b22] border border-[#30363d] text-[#58a6ff]">
          {isBooting ? (
            <ShieldCheck className="h-8 w-8 text-[#3fb950] animate-pulse" />
          ) : (
            <Lock className="h-8 w-8 text-[#58a6ff]" />
          )}
        </div>

        {/* Brand */}
        <h1 className="text-lg font-mono font-bold tracking-wider text-[#e6edf3] flex items-center gap-2">
          IDFF SOVEREIGN TERMINAL <span className="calibrated-tag text-[#58a6ff] border-[#388bfd]/30">REV 2.4.0</span>
        </h1>
        <p className="text-xs font-mono text-[#8b949e] mt-1 mb-6">
          Statutory Admissibility Instrument • BSA 2023 § 63
        </p>

        {/* Phase 1: Authentication */}
        {!isBooting ? (
          <form onSubmit={handleLogin} className="w-full instrument-panel p-6 space-y-3.5 text-left font-mono">
            <div>
              <label className="text-[10px] text-[#8b949e] block mb-1 flex items-center gap-1.5 uppercase">
                <ShieldCheck className="h-3.5 w-3.5 text-[#58a6ff]" /> EXAMINER BADGE ID
              </label>
              <input
                type="text"
                value={badgeId}
                onChange={(e) => setBadgeId(e.target.value)}
                className="w-full bg-[#090d13] border border-[#30363d] rounded px-3 py-2 text-xs text-[#58a6ff] focus:outline-none focus:border-[#58a6ff] transition"
              />
            </div>

            <div>
              <label className="text-[10px] text-[#8b949e] block mb-1 flex items-center gap-1.5 uppercase">
                <KeyRound className="h-3.5 w-3.5 text-[#3fb950]" /> ENCLAVE PASSKEY
              </label>
              <input
                type="password"
                placeholder="Enter passkey..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoFocus
                className="w-full bg-[#090d13] border border-[#30363d] rounded px-3 py-2 text-xs text-[#e6edf3] placeholder-[#6e7681] focus:outline-none focus:border-[#3fb950] transition"
              />
            </div>

            <button
              type="submit"
              disabled={!password.trim()}
              className="w-full bg-[#1f6feb] hover:bg-[#388bfd] text-white font-bold py-2 rounded text-xs transition duration-150 disabled:opacity-40 flex items-center justify-center gap-2 border border-[#388bfd]"
            >
              Authenticate & Decrypt Case <ArrowRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => onComplete(false)}
              className="w-full py-2 rounded bg-[#161b22] hover:bg-[#21262d] text-[#8b949e] hover:text-[#e6edf3] border border-[#30363d] text-xs transition flex items-center justify-center gap-1.5 mt-1"
            >
              <CheckCircle2 className="h-3.5 w-3.5 text-[#3fb950]" /> Guest / Demo Preview (Bypass)
            </button>
          </form>
        ) : (
          /* Phase 2: Calibration Progress Bar */
          <div className="w-full instrument-panel p-6 transition-all duration-300 font-mono">
            <div className="flex justify-between items-center text-xs text-[#8b949e] mb-2.5">
              <span className="flex items-center gap-2 text-[#58a6ff]">
                <Cpu className="h-3.5 w-3.5 animate-spin" /> Calibrating Enclave
              </span>
              <span className="font-semibold text-[#e6edf3]">{progress}%</span>
            </div>

            <div className="w-full bg-[#090d13] rounded h-1.5 overflow-hidden border border-[#30363d]">
              <div
                className="h-full bg-[#58a6ff] transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="mt-4 p-2.5 rounded bg-[#090d13] border border-[#30363d] text-left text-[11px] text-[#8b949e]">
              <div className="flex items-center gap-1.5 text-[#58a6ff] mb-1 text-[10px]">
                <Terminal className="h-3 w-3" /> TELEMETRY FEED
              </div>
              <p className="truncate text-[#e6edf3]">
                &gt; {BOOT_STAGES[currentStageIndex]}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}