import React from 'react';
import { TabType } from './WorkbenchSidebar';

interface Props {
  caseId: string;
  onNavigate: (tab: TabType) => void;
}

export default function CaseOverviewWorkspace({ caseId, onNavigate }: Props) {
  return (
    <div className="max-w-[1560px] mx-auto py-1 flex flex-col gap-4 text-[#f1f5f9]">
      {/* 1. ARCHIVAL CASE DOSSIER & CUSTODY SEALS */}
      <div className="alexandria-panel p-5">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5 pb-4 border-b border-[#232b3d]">
          <div>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="alexandria-gold-tag">
                FIR CASE REGISTER #2026/089
              </span>
              <span className="alexandria-green-tag">
                EVIDENCE CUSTODY: TAMPER-LOCKED (BSA § 63)
              </span>
              <span className="alexandria-blue-tag">
                CASE DOSSIER: {caseId}
              </span>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-[#f1f5f9] mb-1">
              Sovereign Evidence Archive & Statutory Admissibility Dossier
            </h1>
            <p className="text-xs text-[#94a3b8] max-w-4xl leading-relaxed font-sans">
              <strong>Incident Abstract:</strong> Spear-phishing malicious document delivered to endpoint workstation JDOE-LAPTOP; PowerShell process execution dumped browser credentials from volatile memory; immediate ₹50,000 automated UPI unauthorized transfer occurred; telecom cell tower correlation linked MSISDN +919811022334 to C2 communication channel.
            </p>
          </div>

          <div className="shrink-0 flex flex-col gap-2 w-full lg:w-auto">
            <button
              onClick={() => onNavigate('ingestion')}
              className="px-5 py-2.5 rounded-md bg-[#2563eb] hover:bg-[#3b82f6] text-white font-mono text-xs font-semibold transition flex items-center justify-center gap-2 border border-[#3b82f6] shadow-sm active:scale-95"
            >
              <span className="material-symbols-outlined text-[16px]">play_arrow</span>
              BEGIN INVESTIGATION (PHASE 1: INGESTION)
            </button>
            <span className="text-[10px] font-mono text-[#94a3b8] text-center">
              Protocol: ISO/IEC 27037:2012 Dual-Hashing
            </span>
          </div>
        </div>

        {/* 3 ALEXANDRIAN ARCHIVAL PILLARS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-4">
          <div className="p-3.5 rounded-md bg-[#141824] border border-[#232b3d]">
            <div className="flex items-center gap-2 mb-1.5 font-mono text-xs font-bold text-[#60a5fa]">
              <span className="material-symbols-outlined text-[16px]">account_balance</span>
              1. Sovereign Knowledge Archive
            </div>
            <p className="text-xs text-[#94a3b8] leading-relaxed">
              Air-gapped evidence repository uniting 5 disconnected sources (PCAPs, EVTX event logs, Indian cell tower CDRs, and UPI bank ledgers) into an immutable CASE/UCO 2.0 knowledge graph.
            </p>
          </div>

          <div className="p-3.5 rounded-md bg-[#141824] border border-[#232b3d]">
            <div className="flex items-center gap-2 mb-1.5 font-mono text-xs font-bold text-[#34d399]">
              <span className="material-symbols-outlined text-[16px]">gavel</span>
              2. Judicial Jurisdiction & Custody
            </div>
            <p className="text-xs text-[#94a3b8] leading-relaxed">
              Designed for law enforcement cyber cells (CyPAD, CERT-In, state FSLs) and public prosecutors requiring verifiable digital evidence adhering to the Bharatiya Sakshya Adhiniyam 2023.
            </p>
          </div>

          <div className="p-3.5 rounded-md bg-[#141824] border border-[#232b3d]">
            <div className="flex items-center gap-2 mb-1.5 font-mono text-xs font-bold text-[#fbbf24]">
              <span className="material-symbols-outlined text-[16px]">verified</span>
              3. Unforged Statutory Proof
            </div>
            <p className="text-xs text-[#94a3b8] leading-relaxed">
              Prevents AI hallucinations by calculating mathematical stream-invariant dual hashes (SHA-256 + BLAKE3) on intake, tying every insight to verified byte offsets and generating court dossiers.
            </p>
          </div>
        </div>
      </div>

      {/* 2. THE 4-PHASE ARCHIVAL ROADMAP */}
      <div className="alexandria-panel p-5">
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#232b3d]">
          <div>
            <h2 className="text-sm font-bold text-[#f1f5f9] flex items-center gap-2 font-mono">
              <span className="material-symbols-outlined text-[#fbbf24] text-[18px]">route</span>
              STANDARD INVESTIGATION WORKFLOW: 4-PHASE EVIDENCE PROTOCOL
            </h2>
            <p className="text-xs text-[#94a3b8] mt-0.5">
              Follow these sequential phases to reconstruct the incident trail, seal custody, and produce the Section 63 BSA certificate.
            </p>
          </div>
          <span className="alexandria-gold-tag">
            SUTRAM-2026 ARCHIVE
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* PHASE 1 */}
          <div 
            onClick={() => onNavigate('ingestion')}
            className="cursor-pointer group p-3.5 rounded-md bg-[#141824] hover:bg-[#1a2130] border border-[#232b3d] hover:border-[#3b82f6] transition flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="alexandria-blue-tag">PHASE 1</span>
                <span className="material-symbols-outlined text-[#64748b] group-hover:text-[#60a5fa] text-[16px]">fingerprint</span>
              </div>
              <h3 className="text-xs font-bold text-[#f1f5f9] group-hover:text-[#60a5fa] mb-1">
                Evidence Ingestion & Hashes
              </h3>
              <p className="text-[11px] text-[#94a3b8] leading-relaxed mb-3 font-sans">
                Non-destructive write-blocked evidence intake with SHA-256 + BLAKE3 dual hashing to guarantee 100% bit preservation.
              </p>
            </div>
            <div className="pt-2 border-t border-[#232b3d] flex items-center justify-between text-[10px] font-mono text-[#60a5fa]">
              <span>4 Sealed Exhibits</span>
              <span>INSPECT →</span>
            </div>
          </div>

          {/* PHASE 2 */}
          <div 
            onClick={() => onNavigate('overview')}
            className="cursor-pointer group p-3.5 rounded-md bg-[#141824] hover:bg-[#1a2130] border border-[#232b3d] hover:border-[#10b981] transition flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="alexandria-green-tag">PHASE 2</span>
                <span className="material-symbols-outlined text-[#64748b] group-hover:text-[#34d399] text-[16px]">hub</span>
              </div>
              <h3 className="text-xs font-bold text-[#f1f5f9] group-hover:text-[#34d399] mb-1">
                Attack Topology & Copilot
              </h3>
              <p className="text-[11px] text-[#94a3b8] leading-relaxed mb-3 font-sans">
                Interactive ontology graph mapping initial spear-phish, memory execution, C2 beacons, UPI txn, and cell towers.
              </p>
            </div>
            <div className="pt-2 border-t border-[#232b3d] flex items-center justify-between text-[10px] font-mono text-[#34d399]">
              <span>Zero-Hallucination AI</span>
              <span>INSPECT →</span>
            </div>
          </div>

          {/* PHASE 3 */}
          <div 
            onClick={() => onNavigate('timeline')}
            className="cursor-pointer group p-3.5 rounded-md bg-[#141824] hover:bg-[#1a2130] border border-[#232b3d] hover:border-[#f59e0b] transition flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="alexandria-gold-tag">PHASE 3</span>
                <span className="material-symbols-outlined text-[#64748b] group-hover:text-[#fbbf24] text-[16px]">reorder</span>
              </div>
              <h3 className="text-xs font-bold text-[#f1f5f9] group-hover:text-[#fbbf24] mb-1">
                Super-Timeline Engine
              </h3>
              <p className="text-[11px] text-[#94a3b8] leading-relaxed mb-3 font-sans">
                Microsecond chronological playback powered by ClickHouse OLAP across host, network, and bank records.
              </p>
            </div>
            <div className="pt-2 border-t border-[#232b3d] flex items-center justify-between text-[10px] font-mono text-[#fbbf24]">
              <span>ClickHouse OLAP</span>
              <span>INSPECT →</span>
            </div>
          </div>

          {/* PHASE 4 */}
          <div 
            onClick={() => onNavigate('certificate')}
            className="cursor-pointer group p-3.5 rounded-md bg-[#141824] hover:bg-[#1a2130] border border-[#232b3d] hover:border-[#10b981] transition flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="alexandria-green-tag">PHASE 4</span>
                <span className="material-symbols-outlined text-[#64748b] group-hover:text-[#34d399] text-[16px]">verified</span>
              </div>
              <h3 className="text-xs font-bold text-[#f1f5f9] group-hover:text-[#34d399] mb-1">
                BSA Sec 63 Certification
              </h3>
              <p className="text-[11px] text-[#94a3b8] leading-relaxed mb-3 font-sans">
                Automated statutory court certificate with examiner cryptographic signature and exportable PDF dossier.
              </p>
            </div>
            <div className="pt-2 border-t border-[#232b3d] flex items-center justify-between text-[10px] font-mono text-[#34d399]">
              <span>Judicial Dossier</span>
              <span>INSPECT →</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. ARCHIVAL EVIDENCE LEDGER & ATTRIBUTION */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 alexandria-panel p-5">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#232b3d]">
            <h3 className="text-xs font-bold text-[#f1f5f9] flex items-center gap-2 font-mono">
              <span className="material-symbols-outlined text-[#60a5fa] text-[16px]">inventory_2</span>
              INTAKE EVIDENCE LEDGER & CHAIN OF CUSTODY
            </h3>
            <span className="alexandria-green-tag">
              HASH INTEGRITY: PASS (0 BITS ALTERED)
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs">
              <thead>
                <tr className="border-b border-[#232b3d] text-[#94a3b8] text-[10px] uppercase">
                  <th className="pb-2">Exhibit Name</th>
                  <th className="pb-2">Evidence Class</th>
                  <th className="pb-2">SHA-256 Digest</th>
                  <th className="pb-2 text-right">Integrity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1e2637] text-[#cbd5e1]">
                <tr>
                  <td className="py-2.5 font-bold text-[#f1f5f9]">disk_image_srv04.E01</td>
                  <td className="py-2.5 text-[#60a5fa]">Physical Bitstream E01</td>
                  <td className="py-2.5 text-[#94a3b8]">8a7c8801bfe49a71...</td>
                  <td className="py-2.5 text-right text-[#34d399] font-semibold">VERIFIED</td>
                </tr>
                <tr>
                  <td className="py-2.5 font-bold text-[#f1f5f9]">sample_traffic.pcap</td>
                  <td className="py-2.5 text-[#60a5fa]">Network Raw Dump</td>
                  <td className="py-2.5 text-[#94a3b8]">7ca73ba8e34053a5...</td>
                  <td className="py-2.5 text-right text-[#34d399] font-semibold">VERIFIED</td>
                </tr>
                <tr>
                  <td className="py-2.5 font-bold text-[#f1f5f9]">airtel_cdr_suspect_tower.csv</td>
                  <td className="py-2.5 text-[#fbbf24]">Telecom CDR (DoT)</td>
                  <td className="py-2.5 text-[#94a3b8]">c4ca4238a0b92382...</td>
                  <td className="py-2.5 text-right text-[#34d399] font-semibold">VERIFIED</td>
                </tr>
                <tr>
                  <td className="py-2.5 font-bold text-[#f1f5f9]">npci_upi_fastlog_txn.csv</td>
                  <td className="py-2.5 text-[#fbbf24]">NPCI Bank Ledger</td>
                  <td className="py-2.5 text-[#94a3b8]">d41d8cd98f00b204...</td>
                  <td className="py-2.5 text-right text-[#34d399] font-semibold">VERIFIED</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Investigative Attribution Seal */}
        <div className="alexandria-panel p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#232b3d]">
              <h3 className="text-xs font-bold text-[#f1f5f9] flex items-center gap-2 font-mono">
                <span className="material-symbols-outlined text-[#fbbf24] text-[16px]">verified</span>
                ATTRIBUTION ANALYSIS
              </h3>
              <span className="alexandria-gold-tag">
                FIDELITY: 98.4%
              </span>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div>
                <span className="text-[#94a3b8] text-[10px] block">PRIMARY THREAT ACTOR</span>
                <span className="font-bold text-[#f1f5f9]">APT-IND // Tracked Cell 99</span>
              </div>
              <div>
                <span className="text-[#94a3b8] text-[10px] block">INITIAL VECTOR</span>
                <span className="text-[#cbd5e1]">Spear-Phishing PDF (Invoice #991.pdf)</span>
              </div>
              <div>
                <span className="text-[#94a3b8] text-[10px] block">UNAUTHORIZED DRAIN</span>
                <span className="text-[#34d399] font-bold">₹50,000 via fraudster99@ybl</span>
              </div>
              <div>
                <span className="text-[#94a3b8] text-[10px] block">TELECOM CORRELATION</span>
                <span className="text-[#cbd5e1]">+91 98110-XXXXX (IMSI 40445...)</span>
              </div>
            </div>
          </div>

          <div className="pt-3 mt-3 border-t border-[#232b3d]">
            <button
              onClick={() => onNavigate('overview')}
              className="w-full py-2.5 rounded-md bg-[#141824] hover:bg-[#1a2130] border border-[#232b3d] text-[#f1f5f9] font-mono text-xs font-semibold transition flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-[16px] text-[#60a5fa]">visibility</span>
              Examine Graph Topology
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
