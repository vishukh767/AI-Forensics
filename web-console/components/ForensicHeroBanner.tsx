import React from 'react';
import { TabType } from './WorkbenchSidebar';

interface HeroProps {
  caseId: string;
  onNavigate: (tab: TabType) => void;
}

export default function ForensicHeroBanner({ caseId, onNavigate }: HeroProps) {
  return (
    <section className="w-full bg-[#121620] border border-[#2b3547] rounded-xl p-5 mb-5 shadow-2xl relative overflow-hidden">
      {/* Structural Accent Stripe */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#22d3ee] via-[#00bd85] to-[#ffd785]"></div>

      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
        {/* Core Explanatory Value Proposition */}
        <div className="flex-1 max-w-3xl">
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <span className="text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded bg-[#22d3ee]/10 text-[#8aebff] border border-[#22d3ee]/40 font-bold">
              SOVEREIGN FORENSIC INTELLIGENCE PLATFORM
            </span>
            <span className="text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded bg-[#00bd85]/15 text-[#45dfa4] border border-[#00bd85]/40 font-bold">
              BHARATIYA SAKSHYA ADHINIYAM (BSA) SEC 63
            </span>
            <span className="text-[10px] font-mono text-[#859397] px-2 py-0.5 rounded bg-[#1c2230]">
              CASE: {caseId}
            </span>
          </div>

          <h1 className="text-xl lg:text-2xl font-bold text-[#dfe2ef] tracking-tight mb-1.5 leading-snug">
            Autonomous Multi-Source Evidence Reconstruction & Court Admissibility Engine
          </h1>

          <p className="text-xs text-[#bbc9cd] leading-relaxed mb-3">
            <strong className="text-[#8aebff]">What it is:</strong> An air-gapped forensic workstation that ingests network PCAPs, Windows EVTX, Indian telecom CDR, UPI statements, and media exhibits into a unified CASE/UCO 2.0 knowledge graph. <br />
            <strong className="text-[#45dfa4]">Who it is for:</strong> Law enforcement cyber cells (CyPAD, CERT-In, state FSLs) and court-appointed forensic examiners. <br />
            <strong className="text-[#ffd785]">Why it matters:</strong> Guarantees bit-level stream invariance (SHA-256 + BLAKE3), scores investigative hypotheses against hard timeline evidence, and automatically generates statutory Section 63 BSA certificates and court dossiers.
          </p>

          {/* Key Facts Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-[#263143] text-xs font-mono">
            <div>
              <span className="text-[10px] text-[#859397] block">EVIDENCE EXHIBITS</span>
              <span className="text-[#8aebff] font-bold">14 Correlated Records</span>
            </div>
            <div>
              <span className="text-[10px] text-[#859397] block">ATTRIBUTION FIDELITY</span>
              <span className="text-[#45dfa4] font-bold">98.4% (APT-IND)</span>
            </div>
            <div>
              <span className="text-[10px] text-[#859397] block">FINANCIAL RECOVERY</span>
              <span className="text-[#ffd785] font-bold">₹50,000 (Mule Traced)</span>
            </div>
            <div>
              <span className="text-[10px] text-[#859397] block">CUSTODY STATE</span>
              <span className="text-[#45dfa4] font-bold">Bit-Invariant Locked</span>
            </div>
          </div>
        </div>

        {/* Clear Action Callout: What To Do Next */}
        <div className="w-full lg:w-80 shrink-0 bg-[#0a0e17] border border-[#2b3547] rounded-xl p-4 flex flex-col justify-between shadow-inner">
          <div>
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#20293a]">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#859397]">RECOMMENDED NEXT STEPS</span>
              <span className="text-[10px] font-mono text-[#45dfa4] font-bold">STAGE 3 / 4</span>
            </div>
            <p className="text-[11px] text-[#bbc9cd] mb-3">
              Review correlated topology, evaluate the hypothesis against ClickHouse timeline, then sign the BSA certificate.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <button
              onClick={() => onNavigate('overview')}
              className="w-full py-2 px-3 rounded-lg bg-[#22d3ee] hover:bg-[#8aebff] text-[#00363e] font-mono text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-md active:scale-95"
            >
              <span className="material-symbols-outlined text-[16px]">hub</span>
              1. Trace Attack Topology
            </button>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => onNavigate('hypothesis')}
                className="py-1.5 px-2 rounded-lg bg-[#1c2230] hover:bg-[#263143] text-[#ffd785] border border-[#ffd785]/40 font-mono text-[11px] font-semibold transition flex items-center justify-center gap-1"
              >
                <span className="material-symbols-outlined text-[14px]">science</span>
                2. Score Theory
              </button>
              <button
                onClick={() => onNavigate('certificate')}
                className="py-1.5 px-2 rounded-lg bg-[#1c2230] hover:bg-[#263143] text-[#45dfa4] border border-[#45dfa4]/40 font-mono text-[11px] font-semibold transition flex items-center justify-center gap-1"
              >
                <span className="material-symbols-outlined text-[14px]">verified</span>
                3. Export Cert
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
