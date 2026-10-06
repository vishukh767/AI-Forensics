import React from 'react';
import { TabType } from './WorkbenchSidebar';

interface Props {
  caseId: string;
  onNavigate: (tab: TabType) => void;
}

export default function CaseOverviewWorkspace({ caseId, onNavigate }: Props) {
  return (
    <div className="max-w-[1560px] mx-auto py-1 flex flex-col gap-4 text-[#e6edf3]">
      {/* 1. MASTER CASE DOSSIER & CALIBRATION HEADER */}
      <div className="instrument-panel p-5">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5 pb-4 border-b border-[#30363d]">
          <div>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="calibrated-tag border-[#388bfd]/40 text-[#58a6ff] bg-[#161b22]">
                FIR CASE REGISTER #2026/089
              </span>
              <span className="calibrated-tag border-[#238636]/40 text-[#3fb950] bg-[#161b22]">
                EVIDENCE CUSTODY: LOCKED (BSA § 63)
              </span>
              <span className="calibrated-tag border-[#30363d] text-[#8b949e]">
                CASE RECORD: {caseId}
              </span>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-[#e6edf3] mb-1">
              Digital Evidence Investigation & Statutory Admissibility Report
            </h1>
            <p className="text-xs text-[#8b949e] max-w-4xl leading-relaxed font-sans">
              <strong>Incident Abstract:</strong> Spear-phishing malicious document delivered to endpoint workstation JDOE-LAPTOP; PowerShell process execution dumped browser credentials from volatile memory; immediate ₹50,000 automated UPI unauthorized transfer occurred; telecom cell tower correlation linked MSISDN +919811022334 to C2 communication channel.
            </p>
          </div>

          <div className="shrink-0 flex flex-col gap-2 w-full lg:w-auto">
            <button
              onClick={() => onNavigate('ingestion')}
              className="px-4 py-2 rounded bg-[#1f6feb] hover:bg-[#388bfd] text-white font-mono text-xs font-semibold transition flex items-center justify-center gap-2 border border-[#388bfd]"
            >
              <span className="material-symbols-outlined text-[16px]">play_arrow</span>
              BEGIN PROTOCOL (MOD-01: INGESTION)
            </button>
            <span className="text-[10px] font-mono text-[#8b949e] text-center">
              Protocol: ISO/IEC 27037:2012 Dual-Hashing
            </span>
          </div>
        </div>

        {/* 3 CLINICAL PILLARS (WHAT / WHO / WHY) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-4">
          <div className="p-3.5 rounded bg-[#161b22] border border-[#30363d]">
            <div className="flex items-center gap-2 mb-1.5 font-mono text-xs font-bold text-[#58a6ff]">
              <span className="material-symbols-outlined text-[16px]">device_hub</span>
              1. Platform Function
            </div>
            <p className="text-xs text-[#8b949e] leading-relaxed">
              Standardized forensic instrument correlating 5 disparate input channels (PCAP, EVTX, DoT CDR, UPI banking statements, and optical exhibits) into a unified CASE/UCO 2.0 ontology.
            </p>
          </div>

          <div className="p-3.5 rounded bg-[#161b22] border border-[#30363d]">
            <div className="flex items-center gap-2 mb-1.5 font-mono text-xs font-bold text-[#3fb950]">
              <span className="material-symbols-outlined text-[16px]">gavel</span>
              2. Target Jurisdiction & Users
            </div>
            <p className="text-xs text-[#8b949e] leading-relaxed">
              Operational cyber cells (CyPAD, CERT-In, state forensic science laboratories) and court-appointed forensic examiners requiring evidence that survives rigorous legal scrutiny.
            </p>
          </div>

          <div className="p-3.5 rounded bg-[#161b22] border border-[#30363d]">
            <div className="flex items-center gap-2 mb-1.5 font-mono text-xs font-bold text-[#d29922]">
              <span className="material-symbols-outlined text-[16px]">verified</span>
              3. Statutory Admissibility
            </div>
            <p className="text-xs text-[#8b949e] leading-relaxed">
              Prevents AI hallucinations by calculating bit-level dual hashes (SHA-256 + BLAKE3) on intake, anchoring all conclusions to verified byte offsets, and generating court-admissible Section 63 BSA certificates.
            </p>
          </div>
        </div>
      </div>

      {/* 2. SEQUENTIAL WORKFLOW PROTOCOL */}
      <div className="instrument-panel p-5">
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#30363d]">
          <div>
            <h2 className="text-sm font-bold text-[#e6edf3] flex items-center gap-2 font-mono">
              <span className="material-symbols-outlined text-[#58a6ff] text-[18px]">account_tree</span>
              STANDARD OPERATING PROCEDURE: 4-PHASE FORENSIC WORKFLOW
            </h2>
            <p className="text-xs text-[#8b949e] mt-0.5">
              Execute phases sequentially to reconstruct the breach, establish chain of custody, and validate judicial admissibility.
            </p>
          </div>
          <span className="calibrated-tag text-[#8b949e]">
            SUTRAM-2026 STANDARDIZED
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* PHASE 1 */}
          <div 
            onClick={() => onNavigate('ingestion')}
            className="cursor-pointer group p-3.5 rounded bg-[#161b22] hover:bg-[#21262d] border border-[#30363d] hover:border-[#58a6ff] transition flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="calibrated-tag text-[#58a6ff] border-[#388bfd]/30">PHASE 1</span>
                <span className="material-symbols-outlined text-[#8b949e] group-hover:text-[#58a6ff] text-[16px]">fingerprint</span>
              </div>
              <h3 className="text-xs font-bold text-[#e6edf3] group-hover:text-[#58a6ff] mb-1">
                Evidence Intake & Hashes
              </h3>
              <p className="text-[11px] text-[#8b949e] leading-relaxed mb-3 font-sans">
                Non-destructive write-blocked ingestion. Real-time SHA-256 + BLAKE3 dual hashes ensure 100% bit preservation.
              </p>
            </div>
            <div className="pt-2 border-t border-[#30363d] flex items-center justify-between text-[10px] font-mono text-[#58a6ff]">
              <span>4 Sealed Exhibits</span>
              <span>OPEN →</span>
            </div>
          </div>

          {/* PHASE 2 */}
          <div 
            onClick={() => onNavigate('overview')}
            className="cursor-pointer group p-3.5 rounded bg-[#161b22] hover:bg-[#21262d] border border-[#30363d] hover:border-[#3fb950] transition flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="calibrated-tag text-[#3fb950] border-[#238636]/30">PHASE 2</span>
                <span className="material-symbols-outlined text-[#8b949e] group-hover:text-[#3fb950] text-[16px]">hub</span>
              </div>
              <h3 className="text-xs font-bold text-[#e6edf3] group-hover:text-[#3fb950] mb-1">
                Attack Topology & Copilot
              </h3>
              <p className="text-[11px] text-[#8b949e] leading-relaxed mb-3 font-sans">
                Interactive ontology graph correlating spear-phish, memory execution, C2 beacons, UPI txn, and cell towers.
              </p>
            </div>
            <div className="pt-2 border-t border-[#30363d] flex items-center justify-between text-[10px] font-mono text-[#3fb950]">
              <span>Zero-Hallucination RAG</span>
              <span>OPEN →</span>
            </div>
          </div>

          {/* PHASE 3 */}
          <div 
            onClick={() => onNavigate('timeline')}
            className="cursor-pointer group p-3.5 rounded bg-[#161b22] hover:bg-[#21262d] border border-[#30363d] hover:border-[#d29922] transition flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="calibrated-tag text-[#d29922] border-[#9e6a03]/30">PHASE 3</span>
                <span className="material-symbols-outlined text-[#8b949e] group-hover:text-[#d29922] text-[16px]">reorder</span>
              </div>
              <h3 className="text-xs font-bold text-[#e6edf3] group-hover:text-[#d29922] mb-1">
                Super-Timeline Engine
              </h3>
              <p className="text-[11px] text-[#8b949e] leading-relaxed mb-3 font-sans">
                Microsecond chronological event replay powered by ClickHouse OLAP across host, network, and bank records.
              </p>
            </div>
            <div className="pt-2 border-t border-[#30363d] flex items-center justify-between text-[10px] font-mono text-[#d29922]">
              <span>ClickHouse OLAP</span>
              <span>OPEN →</span>
            </div>
          </div>

          {/* PHASE 4 */}
          <div 
            onClick={() => onNavigate('certificate')}
            className="cursor-pointer group p-3.5 rounded bg-[#161b22] hover:bg-[#21262d] border border-[#30363d] hover:border-[#3fb950] transition flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="calibrated-tag text-[#3fb950] border-[#238636]/30">PHASE 4</span>
                <span className="material-symbols-outlined text-[#8b949e] group-hover:text-[#3fb950] text-[16px]">verified</span>
              </div>
              <h3 className="text-xs font-bold text-[#e6edf3] group-hover:text-[#3fb950] mb-1">
                BSA Sec 63 Certification
              </h3>
              <p className="text-[11px] text-[#8b949e] leading-relaxed mb-3 font-sans">
                Automated statutory court certificate with examiner cryptographic signature and exportable PDF dossier.
              </p>
            </div>
            <div className="pt-2 border-t border-[#30363d] flex items-center justify-between text-[10px] font-mono text-[#3fb950]">
              <span>Court Dossier Export</span>
              <span>OPEN →</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. LABORATORY EVIDENCE LEDGER & ATTRIBUTION TABLE */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 instrument-panel p-5">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#30363d]">
            <h3 className="text-xs font-bold text-[#e6edf3] flex items-center gap-2 font-mono">
              <span className="material-symbols-outlined text-[#58a6ff] text-[16px]">inventory_2</span>
              INTAKE EVIDENCE LEDGER & CHAIN OF CUSTODY
            </h3>
            <span className="calibrated-tag text-[#3fb950] border-[#238636]/30">
              HASH INTEGRITY: PASS (0 BITS ALTERED)
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs">
              <thead>
                <tr className="border-b border-[#30363d] text-[#8b949e] text-[10px] uppercase">
                  <th className="pb-2">Exhibit Name</th>
                  <th className="pb-2">Evidence Class</th>
                  <th className="pb-2">SHA-256 Digest</th>
                  <th className="pb-2 text-right">Integrity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#21262d] text-[#c9d1d9]">
                <tr>
                  <td className="py-2.5 font-bold text-[#e6edf3]">disk_image_srv04.E01</td>
                  <td className="py-2.5 text-[#58a6ff]">Physical Bitstream E01</td>
                  <td className="py-2.5 text-[#8b949e]">8a7c8801bfe49a71...</td>
                  <td className="py-2.5 text-right text-[#3fb950] font-semibold">VERIFIED</td>
                </tr>
                <tr>
                  <td className="py-2.5 font-bold text-[#e6edf3]">sample_traffic.pcap</td>
                  <td className="py-2.5 text-[#58a6ff]">Network Raw Dump</td>
                  <td className="py-2.5 text-[#8b949e]">7ca73ba8e34053a5...</td>
                  <td className="py-2.5 text-right text-[#3fb950] font-semibold">VERIFIED</td>
                </tr>
                <tr>
                  <td className="py-2.5 font-bold text-[#e6edf3]">airtel_cdr_suspect_tower.csv</td>
                  <td className="py-2.5 text-[#d29922]">Telecom CDR (DoT)</td>
                  <td className="py-2.5 text-[#8b949e]">c4ca4238a0b92382...</td>
                  <td className="py-2.5 text-right text-[#3fb950] font-semibold">VERIFIED</td>
                </tr>
                <tr>
                  <td className="py-2.5 font-bold text-[#e6edf3]">npci_upi_fastlog_txn.csv</td>
                  <td className="py-2.5 text-[#d29922]">NPCI Bank Ledger</td>
                  <td className="py-2.5 text-[#8b949e]">d41d8cd98f00b204...</td>
                  <td className="py-2.5 text-right text-[#3fb950] font-semibold">VERIFIED</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Investigative Attribution */}
        <div className="instrument-panel p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#30363d]">
              <h3 className="text-xs font-bold text-[#e6edf3] flex items-center gap-2 font-mono">
                <span className="material-symbols-outlined text-[#d29922] text-[16px]">verified</span>
                ATTRIBUTION ANALYSIS
              </h3>
              <span className="calibrated-tag text-[#d29922] border-[#9e6a03]/30">
                FIDELITY: 98.4%
              </span>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div>
                <span className="text-[#8b949e] text-[10px] block">PRIMARY THREAT ACTOR</span>
                <span className="font-bold text-[#e6edf3]">APT-IND // Tracked Cell 99</span>
              </div>
              <div>
                <span className="text-[#8b949e] text-[10px] block">INITIAL VECTOR</span>
                <span className="text-[#c9d1d9]">Spear-Phishing PDF (Invoice #991.pdf)</span>
              </div>
              <div>
                <span className="text-[#8b949e] text-[10px] block">UNAUTHORIZED DRAIN</span>
                <span className="text-[#3fb950] font-bold">₹50,000 via fraudster99@ybl</span>
              </div>
              <div>
                <span className="text-[#8b949e] text-[10px] block">TELECOM CORRELATION</span>
                <span className="text-[#c9d1d9]">+91 98110-XXXXX (IMSI 40445...)</span>
              </div>
            </div>
          </div>

          <div className="pt-3 mt-3 border-t border-[#30363d]">
            <button
              onClick={() => onNavigate('overview')}
              className="w-full py-2 rounded bg-[#161b22] hover:bg-[#21262d] border border-[#30363d] text-[#e6edf3] font-mono text-xs font-semibold transition flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-[16px] text-[#58a6ff]">visibility</span>
              Examine Graph Topology
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
