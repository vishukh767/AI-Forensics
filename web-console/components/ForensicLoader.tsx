import React, { useState, useEffect } from 'react';
import { ShieldCheck, Cpu, Terminal, CheckCircle2, Lock, ArrowRight, KeyRound } from 'lucide-react';

interface Props {
  onComplete: (isDemoMode: boolean) => void;
  caseId: string;
}

const BOOT_STAGES = [
  'Calibrating synaptic neuro-enclave credentials...',
  'Synchronizing bio-stream dual hashers (SHA-256 + BLAKE3)...',
  'Attaching immutable CASE/UCO 2.0 ontology ledger...',
  'Synthesizing electro-biomorphic attack topology...',
  'Validating statutory baseline (BSA 2023 Section 63)...',
  'Environment verified. Opening neural workbench...'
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
          setTimeout(() => onComplete(false), 600);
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
    <div className={`fixed inset-0 z-50 bg-[#040714] flex flex-col items-center justify-center p-6 text-slate-200 select-none transition-opacity duration-700 ease-in-out ${
      isFadingOut ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100 scale-100'
    }`}>
      {/* Background Electro-Bio Aura */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-teal-500/10 rounded-full blur-[120px] animate-pulse"></div>
      </div>

      <div className="max-w-md w-full relative z-10 flex flex-col items-center text-center">
        {/* Animated Synaptic Cellular Badge */}
        <div className="relative mb-6">
          <div className="absolute -inset-4 rounded-3xl bg-cyan-500/20 blur-2xl animate-pulse" />
          <div className="relative p-5 biomorph-card-glow rounded-3xl text-cyan-300 shadow-2xl">
            {isBooting ? (
              <ShieldCheck className="h-10 w-10 animate-pulse text-teal-300" />
            ) : (
              <Lock className="h-10 w-10 text-cyan-400" />
            )}
          </div>
        </div>

        {/* Brand */}
        <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
          IDFF SOVEREIGN CORE <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 font-mono">NEURAL v2.6</span>
        </h1>
        <p className="text-xs font-mono text-slate-400 mt-1 mb-8">
          Statutory Admissibility Terminal • BSA 2023 Section 63
        </p>

        {/* Phase 1: Authentication Membrane */}
        {!isBooting ? (
          <form onSubmit={handleLogin} className="w-full biomorph-card rounded-3xl p-7 shadow-2xl space-y-4">
            <div className="text-left">
              <label className="text-[11px] font-mono text-slate-300 block mb-1.5 flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-cyan-400" /> EXAMINER BADGE ID
              </label>
              <input
                type="text"
                value={badgeId}
                onChange={(e) => setBadgeId(e.target.value)}
                className="w-full bg-[#040817] border border-cyan-500/30 rounded-2xl px-4 py-2.5 text-xs font-mono text-cyan-200 focus:outline-none focus:border-cyan-400 transition"
              />
            </div>

            <div className="text-left">
              <label className="text-[11px] font-mono text-slate-300 block mb-1.5 flex items-center gap-1.5">
                <KeyRound className="h-3.5 w-3.5 text-teal-400" /> SECURE CASE PASSKEY
              </label>
              <input
                type="password"
                placeholder="Enter passkey to decrypt case..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoFocus
                className="w-full bg-[#040817] border border-cyan-500/30 rounded-2xl px-4 py-2.5 text-xs font-mono text-white placeholder-slate-600 focus:outline-none focus:border-teal-400 transition"
              />
            </div>

            <button
              type="submit"
              disabled={!password.trim()}
              className="w-full bg-gradient-to-r from-cyan-400 via-teal-300 to-sky-400 hover:from-cyan-300 hover:to-teal-200 text-slate-950 font-bold py-3 rounded-2xl text-xs transition-all duration-300 disabled:opacity-40 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(45,212,191,0.3)] active:scale-95"
            >
              Authorize & Decrypt Case <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => onComplete(false)}
              className="w-full py-2.5 rounded-2xl bg-[#040817] hover:bg-[#08122a] text-slate-300 hover:text-cyan-300 border border-cyan-500/20 text-xs font-mono transition flex items-center justify-center gap-2 mt-2"
            >
              <CheckCircle2 className="h-3.5 w-3.5 text-teal-400" /> Demo / Guest Access (No Credentials)
            </button>
          </form>
        ) : (
          /* Phase 2: Smooth Synaptic Progress Bar */
          <div className="w-full biomorph-card rounded-3xl p-7 shadow-2xl transition-all duration-300">
            <div className="flex justify-between items-center text-xs font-mono text-slate-400 mb-3">
              <span className="flex items-center gap-2 text-cyan-300">
                <Cpu className="h-3.5 w-3.5 animate-spin" /> Synthesizing Enclave
              </span>
              <span className="font-semibold text-teal-300">{progress}%</span>
            </div>

            <div className="w-full bg-[#040817] rounded-full h-2 overflow-hidden p-0.5 border border-cyan-500/30">
              <div
                className="h-full bg-gradient-to-r from-cyan-400 via-teal-300 to-sky-400 rounded-full transition-all duration-300 shadow-[0_0_12px_#38bdf8]"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="mt-5 p-3 rounded-2xl bg-[#030612] border border-cyan-500/20 text-left font-mono text-[11px] text-slate-300">
              <div className="flex items-center gap-2 text-cyan-400 mb-1 text-[10px]">
                <Terminal className="h-3 w-3" /> STATUS FEED
              </div>
              <p className="truncate text-teal-300">
                &gt; {BOOT_STAGES[currentStageIndex]}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}