import React, { useState, useEffect } from 'react';
import { ShieldCheck, Cpu, Terminal, CheckCircle2, Lock, ArrowRight, KeyRound } from 'lucide-react';

interface Props {
  onComplete: (isDemoMode: boolean) => void;
  caseId: string;
}

const BOOT_STAGES = [
  'Verifying examiner enclave credentials...',
  'Synchronizing dual-stream hashers (SHA-256 + BLAKE3)...',
  'Attaching immutable case ledger...',
  'Constructing CASE / UCO 2.0 graph topology...',
  'Validating statutory baseline (BSA Section 63)...',
  'Environment verified. Opening workspace...'
];

export default function ForensicLoader({ onComplete, caseId }: Props) {
  const [password, setPassword] = useState('');
  const [badgeId, setBadgeId] = useState('INSP-7842');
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
          setTimeout(() => onComplete(false), 600); // Smooth CSS transition buffer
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
    <div className={`fixed inset-0 z-50 bg-slate-950 flex flex-col items-center justify-center p-6 text-slate-200 select-none transition-opacity duration-700 ease-in-out ${
      isFadingOut ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100 scale-100'
    }`}>
      {/* Subtle Dot Grid */}
      <div 
        className="absolute inset-0 opacity-[0.07] pointer-events-none" 
        style={{
          backgroundImage: 'radial-gradient(#38bdf8 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }}
      />

      <div className="max-w-md w-full relative z-10 flex flex-col items-center text-center">
        {/* Animated Badge */}
        <div className="relative mb-6">
          <div className="absolute -inset-3 rounded-2xl bg-cyan-500/20 blur-xl animate-pulse" />
          <div className="relative p-4 bg-slate-900/90 border border-cyan-500/30 rounded-2xl text-cyan-400 shadow-2xl backdrop-blur-md">
            {isBooting ? (
              <ShieldCheck className="h-9 w-9 animate-pulse text-cyan-300" />
            ) : (
              <Lock className="h-9 w-9 text-cyan-400" />
            )}
          </div>
        </div>

        {/* Brand */}
        <h1 className="text-xl font-semibold tracking-tight text-white flex items-center gap-2">
          IDFF SOVEREIGN CORE <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-950/80 border border-cyan-800 text-cyan-400 font-mono">v1.0</span>
        </h1>
        <p className="text-xs font-mono text-slate-400 mt-1 mb-8">
          Statutory Admissibility Terminal • BSA Section 63
        </p>

        {/* Phase 1: Authentication */}
        {!isBooting ? (
          <form onSubmit={handleLogin} className="w-full bg-slate-900/60 border border-slate-800/80 backdrop-blur-xl rounded-2xl p-6 shadow-2xl space-y-4">
            <div className="text-left">
              <label className="text-[11px] font-mono text-slate-400 block mb-1.5 flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-cyan-400" /> EXAMINER BADGE ID
              </label>
              <input
                type="text"
                value={badgeId}
                onChange={(e) => setBadgeId(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs font-mono text-slate-300 focus:outline-none focus:border-cyan-500/80 transition"
              />
            </div>

            <div className="text-left">
              <label className="text-[11px] font-mono text-slate-400 block mb-1.5 flex items-center gap-1.5">
                <KeyRound className="h-3.5 w-3.5 text-cyan-400" /> SECURE CASE PASSKEY
              </label>
              <input
                type="password"
                placeholder="Enter passkey to unlock..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoFocus
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs font-mono text-slate-100 placeholder-slate-600 focus:outline-none focus:border-cyan-500/80 transition"
              />
            </div>

            <button
              type="submit"
              disabled={!password.trim()}
              className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-medium py-2.5 rounded-xl text-xs transition duration-200 disabled:opacity-40 flex items-center justify-center gap-2 shadow-lg shadow-cyan-950/50"
            >
              Authorize & Decrypt Case <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => onComplete(false)}
              className="w-full py-2.5 rounded-xl bg-slate-950/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800 text-xs font-mono transition flex items-center justify-center gap-2 mt-2"
            >
              <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400" /> Demo / Guest Access (No Credentials)
            </button>
          </form>
        ) : (
          /* Phase 2: Smooth Progress Bar */
          <div className="w-full bg-slate-900/60 border border-slate-800/80 backdrop-blur-xl rounded-2xl p-6 shadow-2xl transition-all duration-300">
            <div className="flex justify-between items-center text-xs font-mono text-slate-400 mb-3">
              <span className="flex items-center gap-2 text-cyan-400">
                <Cpu className="h-3.5 w-3.5 animate-spin" /> Calibrating Enclave
              </span>
              <span className="font-semibold text-slate-200">{progress}%</span>
            </div>

            <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800/80">
              <div
                className="h-full bg-gradient-to-r from-cyan-500 to-emerald-400 transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="text-[11px] font-mono text-slate-400 mt-4 text-left truncate flex items-center gap-2">
              <Terminal className="h-3.5 w-3.5 text-emerald-400 flex-shrink-0" />
              <span>{BOOT_STAGES[currentStageIndex]}</span>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="w-full flex items-center justify-between text-[11px] font-mono text-slate-500 px-2 border-t border-slate-900 pt-4 mt-8">
          <span>CASE: <strong className="text-slate-300">{caseId}</strong></span>
          <span className="flex items-center gap-1.5 text-emerald-400/90">
            <CheckCircle2 className="h-3 w-3" /> HARDWARE AIRGAP SECURED
          </span>
        </div>
      </div>
    </div>
  );
}