import React from 'react';
import { TabType } from './WorkbenchSidebar';

interface Props {
  caseId: string;
  onNavigate: (tab: TabType) => void;
}

export default function CaseOverviewWorkspace({ caseId, onNavigate }: Props) {
  return (
    <div className="max-w-[1500px] mx-auto py-2 flex flex-col gap-6 text-[#dfe2ef]">
      {/* 1. TOP CASE DOSSIER HEADER CARD */}
      <div className="bg-[#121620] border border-[#2b3547] rounded-xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#22d3ee] via-[#00bd85] to-[#ffd785]"></div>

        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-6 border-b border-[#20293a]">
          <div>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="text-[11px] font-mono uppercase tracking-widest px-2.5 py-1 rounded bg-[#22d3ee]/10 text-[#8aebff] border border-[#22d3ee]/40 font-bold">
                FIRST INFORMATION REPORT (FIR) CYBER CELL #2026/089
              </span>
              <span className="text-[11px] font-mono uppercase tracking-widest px-2.5 py-1 rounded bg-[#00bd85]/15 text-[#45dfa4] border border-[#00bd85]/40 font-bold">
                EVIDENCE CUSTODY: TAMPER-LOCKED (BSA § 63)
              </span>
              <span className="text-[11px] font-mono text-[#859397] px-2.5 py-1 rounded bg-[#181d2a] border border-[#263143]">
                CASE: {caseId}
              </span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white mb-2">
              National Infrastructure Cyber-Extortion & Fraud Incident Brief
            </h1>
            <p className="text-sm text-[#94a3b8] max-w-4xl leading-relaxed">
              In plain language: Attackers targeted a government contractor workstation with a weaponized spear-phishing PDF, stole internal banking session tokens via PowerShell memory injection, and immediately drained funds through an unauthorized UPI mule account while coordinating via burner phone SIMs.
            </p>
          </div>

          {/* Quick Action Button to Step 1 */}
          <div className="shrink-0 flex flex-col gap-2 w-full lg:w-auto">
            <button
              onClick={() => onNavigate('ingestion')}
              className="px-5 py-3 rounded-lg bg-[#22d3ee] hover:bg-[#8aebff] text-[#00363e] font-mono text-xs font-bold transition flex items-center justify-center gap-2 shadow-lg active:scale-95"
            >
              <span className="material-symbols-outlined text-[18px]">play_arrow</span>
              BEGIN INVESTIGATION (STEP 1: INTAKE)
            </button>
            <span className="text-[11px] font-mono text-[#859397] text-center">Standard Procedure: ISO/IEC 27037:2012</span>
          </div>
        </div>

        {/* 3 CORE PILLARS: WHAT / WHO / WHY */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6">
          <div className="bg-[#181d2a] border border-[#263143] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-[#8aebff] text-[20px]">layers</span>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#8aebff]">1. What Is This Platform?</span>
            </div>
            <p className="text-xs text-[#cbd5e1] leading-relaxed">
              An all-in-one digital forensics suite designed to replace 5 disconnected tools. It ingests hard drives, network PCAPs, Windows event logs, cell phone tower CDRs, and UPI bank ledgers into a single unified timeline and attack graph.
            </p>
          </div>

          <div className="bg-[#181d2a] border border-[#263143] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-[#45dfa4] text-[20px]">gavel</span>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#45dfa4]">2. Who Uses It & For What?</span>
            </div>
            <p className="text-xs text-[#cbd5e1] leading-relaxed">
              Cyber Police (CyPAD), CERT-In incident responders, state FSL examiners, and public prosecutors who need proof that stands up against strict defense cross-examination under the Bharatiya Sakshya Adhiniyam (BSA) 2023.
            </p>
          </div>

          <div className="bg-[#181d2a] border border-[#263143] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-[#ffd785] text-[20px]">verified_user</span>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#ffd785]">3. Why Does It Matter?</span>
            </div>
            <p className="text-xs text-[#cbd5e1] leading-relaxed">
              Standard AI tools hallucinate and get evidence thrown out of court. IDFF computes mathematical dual hashes (SHA-256 + BLAKE3) on intake, anchors every copilot insight to raw byte offsets, and exports legally signed Section 63 court certificates.
            </p>
          </div>
        </div>
      </div>

      {/* 2. THE 4-STEP INVESTIGATIVE ROADMAP (HOW TO SOLVE THE CASE) */}
      <div className="bg-[#121620] border border-[#2b3547] rounded-xl p-6 shadow-xl">
        <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#20293a]">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-[#22d3ee]">route</span>
              Standard Operating Procedure (SOP): 4-Stage Forensic Workflow
            </h2>
            <p className="text-xs text-[#94a3b8] mt-0.5">
              Follow these sequential modules to reconstruct the breach, establish chain of custody, and draft the charge-sheet.
            </p>
          </div>
          <span className="text-xs font-mono text-[#859397] bg-[#181d2a] px-3 py-1 rounded border border-[#263143]">
            SUTRAM-2026 BENCHMARK WORKFLOW
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* STEP 1 */}
          <div 
            onClick={() => onNavigate('ingestion')}
            className="cursor-pointer group bg-[#181d2a] hover:bg-[#1e2536] border border-[#263143] hover:border-[#22d3ee]/60 rounded-xl p-4 transition-all duration-200 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[#22d3ee]/10 text-[#8aebff] border border-[#22d3ee]/30">
                  STAGE 1
                </span>
                <span className="material-symbols-outlined text-[#859397] group-hover:text-[#22d3ee] transition text-[18px]">
                  fingerprint
                </span>
              </div>
              <h3 className="text-sm font-bold text-white group-hover:text-[#8aebff] transition mb-1">
                Evidence Intake & Hashes
              </h3>
              <p className="text-xs text-[#94a3b8] leading-relaxed mb-3">
                Non-destructive write-blocked file ingestion. Computes real-time SHA-256 + BLAKE3 dual hashes to ensure 100% bit-preservation.
              </p>
            </div>
            <div className="pt-3 border-t border-[#263143] flex items-center justify-between text-[11px] font-mono text-[#8aebff]">
              <span>Exhibits: 4 Files</span>
              <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition">arrow_forward</span>
            </div>
          </div>

          {/* STEP 2 */}
          <div 
            onClick={() => onNavigate('overview')}
            className="cursor-pointer group bg-[#181d2a] hover:bg-[#1e2536] border border-[#263143] hover:border-[#45dfa4]/60 rounded-xl p-4 transition-all duration-200 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[#00bd85]/15 text-[#45dfa4] border border-[#00bd85]/40">
                  STAGE 2
                </span>
                <span className="material-symbols-outlined text-[#859397] group-hover:text-[#45dfa4] transition text-[18px]">
                  hub
                </span>
              </div>
              <h3 className="text-sm font-bold text-white group-hover:text-[#45dfa4] transition mb-1">
                Attack Topology & Copilot
              </h3>
              <p className="text-xs text-[#94a3b8] leading-relaxed mb-3">
                Interactive graph visualizer connecting initial spear-phish, memory execution, C2 IP beaconing, UPI transaction, and cell tower coordinates.
              </p>
            </div>
            <div className="pt-3 border-t border-[#263143] flex items-center justify-between text-[11px] font-mono text-[#45dfa4]">
              <span>Zero-Hallucination AI</span>
              <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition">arrow_forward</span>
            </div>
          </div>

          {/* STEP 3 */}
          <div 
            onClick={() => onNavigate('timeline')}
            className="cursor-pointer group bg-[#181d2a] hover:bg-[#1e2536] border border-[#263143] hover:border-[#ffd785]/60 rounded-xl p-4 transition-all duration-200 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[#ffd785]/10 text-[#ffd785] border border-[#ffd785]/30">
                  STAGE 3
                </span>
                <span className="material-symbols-outlined text-[#859397] group-hover:text-[#ffd785] transition text-[18px]">
                  reorder
                </span>
              </div>
              <h3 className="text-sm font-bold text-white group-hover:text-[#ffd785] transition mb-1">
                Super-Timeline Engine
              </h3>
              <p className="text-xs text-[#94a3b8] leading-relaxed mb-3">
                Microsecond chronological playback powered by ClickHouse OLAP. Filter simultaneously across host events, network flows, and financial logs.
              </p>
            </div>
            <div className="pt-3 border-t border-[#263143] flex items-center justify-between text-[11px] font-mono text-[#ffd785]">
              <span>ClickHouse OLAP</span>
              <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition">arrow_forward</span>
            </div>
          </div>

          {/* STEP 4 */}
          <div 
            onClick={() => onNavigate('certificate')}
            className="cursor-pointer group bg-[#181d2a] hover:bg-[#1e2536] border border-[#263143] hover:border-[#45dfa4]/60 rounded-xl p-4 transition-all duration-200 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[#00bd85]/15 text-[#45dfa4] border border-[#00bd85]/40">
                  STAGE 4
                </span>
                <span className="material-symbols-outlined text-[#859397] group-hover:text-[#45dfa4] transition text-[18px]">
                  verified
                </span>
              </div>
              <h3 className="text-sm font-bold text-white group-hover:text-[#45dfa4] transition mb-1">
                BSA Sec 63 Court Cert
              </h3>
              <p className="text-xs text-[#94a3b8] leading-relaxed mb-3">
                One-click automated statutory certificate generator with cryptographic hashes, examiner digital signature, and exportable PDF case dossier.
              </p>
            </div>
            <div className="pt-3 border-t border-[#263143] flex items-center justify-between text-[11px] font-mono text-[#45dfa4]">
              <span>Court Dossier Ready</span>
              <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition">arrow_forward</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. CASE ARTIFACTS & EVIDENCE LEDGER SUMMARY */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Incident Summary Table */}
        <div className="lg:col-span-2 bg-[#121620] border border-[#2b3547] rounded-xl p-6 shadow-xl">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#20293a]">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-[#8aebff] text-[18px]">inventory_2</span>
              Intake Evidence Ledger & Chain of Custody
            </h3>
            <span className="text-[11px] font-mono text-[#45dfa4]">ALL HASHES LOCKED & VALIDATED</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs">
              <thead>
                <tr className="border-b border-[#263143] text-[#859397] text-[10px] uppercase">
                  <th className="pb-2">Exhibit Name</th>
                  <th className="pb-2">Evidence Class</th>
                  <th className="pb-2">SHA-256 Digest</th>
                  <th className="pb-2 text-right">Integrity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1e2536] text-[#cbd5e1]">
                <tr>
                  <td className="py-2.5 font-bold text-white">disk_image_srv04.E01</td>
                  <td className="py-2.5 text-[#8aebff]">Physical Bitstream E01</td>
                  <td className="py-2.5 text-[#94a3b8]">8a7c8801bfe49a71...</td>
                  <td className="py-2.5 text-right text-[#45dfa4] font-semibold">VERIFIED</td>
                </tr>
                <tr>
                  <td className="py-2.5 font-bold text-white">sample_traffic.pcap</td>
                  <td className="py-2.5 text-[#8aebff]">Network Raw Flow Dump</td>
                  <td className="py-2.5 text-[#94a3b8]">7ca73ba8e34053a5...</td>
                  <td className="py-2.5 text-right text-[#45dfa4] font-semibold">VERIFIED</td>
                </tr>
                <tr>
                  <td className="py-2.5 font-bold text-white">airtel_cdr_suspect_tower.csv</td>
                  <td className="py-2.5 text-[#ffd785]">Indian Telecom CDR (DoT)</td>
                  <td className="py-2.5 text-[#94a3b8]">c4ca4238a0b92382...</td>
                  <td className="py-2.5 text-right text-[#45dfa4] font-semibold">VERIFIED</td>
                </tr>
                <tr>
                  <td className="py-2.5 font-bold text-white">npci_upi_fastlog_txn.csv</td>
                  <td className="py-2.5 text-[#ffd785]">NPCI Banking Transfer Log</td>
                  <td className="py-2.5 text-[#94a3b8]">d41d8cd98f00b204...</td>
                  <td className="py-2.5 text-right text-[#45dfa4] font-semibold">VERIFIED</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Forensic Examiner Attribution Box */}
        <div className="bg-[#121620] border border-[#2b3547] rounded-xl p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#20293a]">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-[#ffd785] text-[18px]">verified</span>
                Investigative Attribution
              </h3>
              <span className="text-[10px] font-mono text-[#ffd785] bg-[#ffd785]/10 px-2 py-0.5 rounded border border-[#ffd785]/30">
                HIGH CONFIDENCE
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <span className="text-[#859397] font-mono text-[10px] block">PRIMARY THREAT ACTOR</span>
                <span className="font-bold text-white text-sm">APT-IND // Tracked Cell 99</span>
              </div>
              <div>
                <span className="text-[#859397] font-mono text-[10px] block">INITIAL VECTOR</span>
                <span className="text-[#cbd5e1]">Spear-Phishing Attachment (Invoice #991.pdf)</span>
              </div>
              <div>
                <span className="text-[#859397] font-mono text-[10px] block">UNAUTHORIZED FINANCIAL DRAIN</span>
                <span className="text-[#45dfa4] font-mono font-bold text-sm">₹50,000 via fraudster99@ybl</span>
              </div>
              <div>
                <span className="text-[#859397] font-mono text-[10px] block">BURNING TELECOM LINK</span>
                <span className="text-[#cbd5e1] font-mono">+91 98110-XXXXX (IMSI 40445...)</span>
              </div>
            </div>
          </div>

          <div className="pt-4 mt-4 border-t border-[#20293a]">
            <button
              onClick={() => onNavigate('overview')}
              className="w-full py-2.5 rounded-lg bg-[#181d2a] hover:bg-[#20283c] border border-[#2b3547] text-white font-mono text-xs font-semibold transition flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-[16px] text-[#8aebff]">visibility</span>
              View Live Attack Graph Correlation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
