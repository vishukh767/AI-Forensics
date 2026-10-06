import React from 'react';
import { TabType } from './WorkbenchSidebar';

interface Props {
  caseId: string;
  onNavigate: (tab: TabType) => void;
}

export default function CaseOverviewWorkspace({ caseId, onNavigate }: Props) {
  return (
    <div className="max-w-[1540px] mx-auto py-2 flex flex-col gap-6 text-[#e0f2fe]">
      {/* 1. TOP BIOMORPHIC NEXUS CARD */}
      <div className="biomorph-card-glow rounded-3xl p-7 relative overflow-hidden transition-all duration-300">
        {/* Synaptic circuit pulse bar */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-400 via-teal-300 to-purple-500"></div>
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-6 border-b border-cyan-500/15">
          <div className="max-w-4xl">
            <div className="flex items-center gap-2.5 mb-3 flex-wrap">
              <span className="text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-full bg-cyan-950/60 text-cyan-300 border border-cyan-400/40 font-bold shadow-[0_0_12px_rgba(56,189,248,0.2)] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span>
                FIR CYBER CRIME CELL #2026/089
              </span>
              <span className="text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-full bg-teal-950/60 text-teal-300 border border-teal-400/40 font-bold shadow-[0_0_12px_rgba(45,212,191,0.2)]">
                BSA 2023 § 63 CRYPTO-CUSTODY
              </span>
              <span className="text-[10px] font-mono text-slate-400 px-3 py-1 rounded-full bg-[#0d162d]/80 border border-slate-700/60">
                CASE: {caseId}
              </span>
            </div>

            <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight text-white mb-2 leading-snug">
              Autonomous Cyber-Extortion & Multi-Source Evidence Nexus
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed max-w-4xl font-sans">
              Spear-phishing attachment infiltrated workstation memory via encrypted PowerShell invocation, exfiltrating pre-authenticated banking tokens into an unauthorized ₹50,000 UPI mule transfer with correlated Indian telecom burner cell towers.
            </p>
          </div>

          {/* Dynamic Action Synapse */}
          <div className="shrink-0 flex flex-col gap-2 w-full lg:w-auto">
            <button
              onClick={() => onNavigate('ingestion')}
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-400 via-teal-300 to-sky-400 hover:from-cyan-300 hover:to-teal-200 text-slate-950 font-mono text-xs font-bold transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(45,212,191,0.4)] active:scale-95"
            >
              <span className="material-symbols-outlined text-[20px]">play_circle</span>
              COMMENCE INVESTIGATION (STAGE 1)
            </button>
            <span className="text-[11px] font-mono text-slate-400 text-center tracking-wide">
              Standard: ISO/IEC 27037:2012 Dual-Hash
            </span>
          </div>
        </div>

        {/* 3 ORGANIC CELLS: WHAT / WHO / WHY */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-6">
          <div className="biomorph-card rounded-2xl p-5 hover:border-cyan-400/50 transition duration-300 group">
            <div className="flex items-center gap-2.5 mb-2.5">
              <div className="p-2 rounded-xl bg-cyan-950/80 text-cyan-300 border border-cyan-500/30 group-hover:scale-110 transition">
                <span className="material-symbols-outlined text-[20px]">layers</span>
              </div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-300">
                1. What Is This Platform?
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              An all-in-one sovereign forensics workstation integrating network PCAPs, Windows EVTX logs, Indian cell tower CDRs, and UPI bank ledgers into an organic CASE-UCO attack graph.
            </p>
          </div>

          <div className="biomorph-card rounded-2xl p-5 hover:border-teal-400/50 transition duration-300 group">
            <div className="flex items-center gap-2.5 mb-2.5">
              <div className="p-2 rounded-xl bg-teal-950/80 text-teal-300 border border-teal-500/30 group-hover:scale-110 transition">
                <span className="material-symbols-outlined text-[20px]">gavel</span>
              </div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-teal-300">
                2. Who Uses It & For What?
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              Cyber Police (CyPAD), CERT-In incident responders, state FSLs, and public prosecutors who require court-tested evidence adhering to the Bharatiya Sakshya Adhiniyam 2023.
            </p>
          </div>

          <div className="biomorph-card rounded-2xl p-5 hover:border-purple-400/50 transition duration-300 group">
            <div className="flex items-center gap-2.5 mb-2.5">
              <div className="p-2 rounded-xl bg-purple-950/80 text-purple-300 border border-purple-500/30 group-hover:scale-110 transition">
                <span className="material-symbols-outlined text-[20px]">verified_user</span>
              </div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-purple-300">
                3. Why Does It Matter?
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              Prevents AI hallucinations by computing mathematical stream-invariant dual hashes (SHA-256 + BLAKE3) on intake, tying every copilot insight to raw byte offsets.
            </p>
          </div>
        </div>
      </div>

      {/* 2. THE 4-STAGE INVESTIGATIVE FLOW */}
      <div className="biomorph-card rounded-3xl p-7 shadow-2xl">
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-cyan-500/15">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2.5">
              <span className="p-1.5 rounded-xl bg-cyan-950/70 border border-cyan-400/30 text-cyan-300">
                <span className="material-symbols-outlined text-[18px]">route</span>
              </span>
              Standard Operating Procedure (SOP): 4-Stage Investigative Pathways
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Traverse these sequential neural modules to reconstruct the incident chain and sign the judicial dossier.
            </p>
          </div>
          <span className="text-xs font-mono text-cyan-300 bg-cyan-950/50 px-3 py-1.5 rounded-full border border-cyan-500/30 shadow-[0_0_10px_rgba(56,189,248,0.15)]">
            SUTRAM-2026 FORENSIC RUNBOOK
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* STEP 1 */}
          <div 
            onClick={() => onNavigate('ingestion')}
            className="cursor-pointer group biomorph-card hover:biomorph-card-glow rounded-2xl p-5 transition-all duration-300 flex flex-col justify-between hover:scale-[1.02]"
          >
            <div>
              <div className="flex items-center justify-between mb-3.5">
                <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-cyan-950/80 text-cyan-300 border border-cyan-400/30">
                  STAGE 1
                </span>
                <span className="p-1.5 rounded-xl bg-slate-900/80 text-cyan-400 group-hover:scale-110 transition">
                  <span className="material-symbols-outlined text-[18px]">fingerprint</span>
                </span>
              </div>
              <h3 className="text-sm font-bold text-white group-hover:text-cyan-300 transition mb-1.5">
                Evidence Intake & Hashes
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed mb-3">
                Non-destructive write-blocked evidence intake with real-time SHA-256 + BLAKE3 dual hashes.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-cyan-300">
              <span>Exhibits: 4 Sealed Files</span>
              <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition">arrow_forward</span>
            </div>
          </div>

          {/* STEP 2 */}
          <div 
            onClick={() => onNavigate('overview')}
            className="cursor-pointer group biomorph-card hover:biomorph-card-glow rounded-2xl p-5 transition-all duration-300 flex flex-col justify-between hover:scale-[1.02]"
          >
            <div>
              <div className="flex items-center justify-between mb-3.5">
                <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-teal-950/80 text-teal-300 border border-teal-400/30">
                  STAGE 2
                </span>
                <span className="p-1.5 rounded-xl bg-slate-900/80 text-teal-400 group-hover:scale-110 transition">
                  <span className="material-symbols-outlined text-[18px]">hub</span>
                </span>
              </div>
              <h3 className="text-sm font-bold text-white group-hover:text-teal-300 transition mb-1.5">
                Attack Topology & Copilot
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed mb-3">
                Interactive graph visualizer mapping initial spear-phish, process execution, and UPI exfiltration.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-teal-300">
              <span>Zero-Hallucination AI</span>
              <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition">arrow_forward</span>
            </div>
          </div>

          {/* STEP 3 */}
          <div 
            onClick={() => onNavigate('timeline')}
            className="cursor-pointer group biomorph-card hover:biomorph-card-glow rounded-2xl p-5 transition-all duration-300 flex flex-col justify-between hover:scale-[1.02]"
          >
            <div>
              <div className="flex items-center justify-between mb-3.5">
                <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-purple-950/80 text-purple-300 border border-purple-400/30">
                  STAGE 3
                </span>
                <span className="p-1.5 rounded-xl bg-slate-900/80 text-purple-400 group-hover:scale-110 transition">
                  <span className="material-symbols-outlined text-[18px]">reorder</span>
                </span>
              </div>
              <h3 className="text-sm font-bold text-white group-hover:text-purple-300 transition mb-1.5">
                Super-Timeline Engine
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed mb-3">
                Microsecond chronological event replay across host events, network flows, and UPI logs via ClickHouse.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-purple-300">
              <span>ClickHouse OLAP</span>
              <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition">arrow_forward</span>
            </div>
          </div>

          {/* STEP 4 */}
          <div 
            onClick={() => onNavigate('certificate')}
            className="cursor-pointer group biomorph-card hover:biomorph-card-glow rounded-2xl p-5 transition-all duration-300 flex flex-col justify-between hover:scale-[1.02]"
          >
            <div>
              <div className="flex items-center justify-between mb-3.5">
                <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-teal-950/80 text-teal-300 border border-teal-400/30">
                  STAGE 4
                </span>
                <span className="p-1.5 rounded-xl bg-slate-900/80 text-teal-400 group-hover:scale-110 transition">
                  <span className="material-symbols-outlined text-[18px]">verified</span>
                </span>
              </div>
              <h3 className="text-sm font-bold text-white group-hover:text-teal-300 transition mb-1.5">
                BSA Sec 63 Court Cert
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed mb-3">
                Automated statutory court certificate with examiner cryptographic signature and exportable PDF dossier.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-teal-300">
              <span>Judicial Admissibility</span>
              <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition">arrow_forward</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. CELLULAR EVIDENCE TABLE & ATTRIBUTION POD */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 biomorph-card rounded-3xl p-6 shadow-2xl">
          <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-cyan-500/15">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-cyan-300 text-[20px]">inventory_2</span>
              Intake Evidence Ledger & Bit-Invariant Custody
            </h3>
            <span className="text-[11px] font-mono text-teal-300 bg-teal-950/60 px-2.5 py-0.5 rounded-full border border-teal-500/30">
              ALL HASHES LOCKED & VALIDATED
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs">
              <thead>
                <tr className="border-b border-slate-800/80 text-slate-400 text-[10px] uppercase">
                  <th className="pb-2.5">Exhibit Name</th>
                  <th className="pb-2.5">Evidence Class</th>
                  <th className="pb-2.5">SHA-256 Digest</th>
                  <th className="pb-2.5 text-right">Integrity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50 text-slate-300">
                <tr className="hover:bg-slate-900/40 transition">
                  <td className="py-3 font-bold text-white">disk_image_srv04.E01</td>
                  <td className="py-3 text-cyan-300">Physical Bitstream E01</td>
                  <td className="py-3 text-slate-400 font-mono">8a7c8801bfe49a71...</td>
                  <td className="py-3 text-right text-teal-400 font-semibold">VERIFIED</td>
                </tr>
                <tr className="hover:bg-slate-900/40 transition">
                  <td className="py-3 font-bold text-white">sample_traffic.pcap</td>
                  <td className="py-3 text-cyan-300">Network Raw Flow Dump</td>
                  <td className="py-3 text-slate-400 font-mono">7ca73ba8e34053a5...</td>
                  <td className="py-3 text-right text-teal-400 font-semibold">VERIFIED</td>
                </tr>
                <tr className="hover:bg-slate-900/40 transition">
                  <td className="py-3 font-bold text-white">airtel_cdr_suspect_tower.csv</td>
                  <td className="py-3 text-amber-300">Indian Telecom CDR (DoT)</td>
                  <td className="py-3 text-slate-400 font-mono">c4ca4238a0b92382...</td>
                  <td className="py-3 text-right text-teal-400 font-semibold">VERIFIED</td>
                </tr>
                <tr className="hover:bg-slate-900/40 transition">
                  <td className="py-3 font-bold text-white">npci_upi_fastlog_txn.csv</td>
                  <td className="py-3 text-amber-300">NPCI Banking Transfer Log</td>
                  <td className="py-3 text-slate-400 font-mono">d41d8cd98f00b204...</td>
                  <td className="py-3 text-right text-teal-400 font-semibold">VERIFIED</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Examiner Attribution Cell */}
        <div className="biomorph-card rounded-3xl p-6 shadow-2xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-cyan-500/15">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-amber-300 text-[20px]">verified</span>
                Investigative Attribution
              </h3>
              <span className="text-[10px] font-mono text-amber-300 bg-amber-950/60 px-2.5 py-0.5 rounded-full border border-amber-500/30">
                HIGH FIDELITY (98.4%)
              </span>
            </div>

            <div className="space-y-3.5 text-xs">
              <div>
                <span className="text-slate-400 font-mono text-[10px] block">PRIMARY THREAT ACTOR</span>
                <span className="font-bold text-white text-sm">APT-IND // Tracked Cell 99</span>
              </div>
              <div>
                <span className="text-slate-400 font-mono text-[10px] block">INITIAL VECTOR</span>
                <span className="text-slate-200">Spear-Phishing PDF (Invoice #991.pdf)</span>
              </div>
              <div>
                <span className="text-slate-400 font-mono text-[10px] block">FINANCIAL DRAIN</span>
                <span className="text-teal-300 font-mono font-bold text-sm">₹50,000 via fraudster99@ybl</span>
              </div>
              <div>
                <span className="text-slate-400 font-mono text-[10px] block">TELECOM CORRELATION</span>
                <span className="text-slate-200 font-mono">+91 98110-XXXXX (IMSI 40445...)</span>
              </div>
            </div>
          </div>

          <div className="pt-4 mt-4 border-t border-slate-800/80">
            <button
              onClick={() => onNavigate('overview')}
              className="w-full py-3 rounded-2xl bg-[#0b142b]/90 hover:bg-[#132247] border border-cyan-500/30 hover:border-cyan-400/60 text-cyan-200 font-mono text-xs font-semibold transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(56,189,248,0.15)]"
            >
              <span className="material-symbols-outlined text-[18px] text-cyan-400">visibility</span>
              Launch Synaptic Graph Correlation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
