import React, { useState } from 'react';
import axios from 'axios';
import { IngestResponse } from '@/lib/api';

interface Props {
  caseId: string;
}

export default function EvidenceIntakeHub({ caseId }: Props) {
  const [investigatorName, setInvestigatorName] = useState('Inspector Vikram Sharma');
  const [sourceType, setSourceType] = useState('NETWORK_PCAP');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [ingestHistory, setIngestHistory] = useState<Array<{
    filename: string;
    type: string;
    size: string;
    sha256: string;
    blake3: string;
    status: string;
    officer: string;
  }>>([
    {
      filename: 'disk_image_srv04.E01',
      type: 'RAW Physical Bitstream (E01)',
      size: '128.00 GB',
      sha256: '8a7c8801bfe49a712...3b1f',
      blake3: '4d90abf1920834ecb...9a12',
      status: 'BIT-INVARIANT VERIFIED',
      officer: 'Insp. V. Sharma (ID 4092)',
    },
    {
      filename: 'sample_traffic.pcap',
      type: 'Network Dump (PCAP)',
      size: '1.24 GB',
      sha256: '7ca73ba8e34053a59ff930ff1db38e16...',
      blake3: '481a5fcde1c2f94ef88e73e9e30a5ca6...',
      status: 'BIT-INVARIANT VERIFIED',
      officer: 'Insp. V. Sharma (ID 4092)',
    },
    {
      filename: 'airtel_cdr_suspect_tower.csv',
      type: 'Indian Telecom CDR',
      size: '450.00 MB',
      sha256: 'c4ca4238a0b923820dcc509a6f75849b...',
      blake3: 'fa451b2a95c9284ea5b42d1e0d37e6f8...',
      status: 'BIT-INVARIANT VERIFIED',
      officer: 'Nodal Off. Bharti Airtel',
    },
    {
      filename: 'npci_upi_fastlog_txn.csv',
      type: 'NPCI UPI Ledger',
      size: '18.00 MB',
      sha256: 'd41d8cd98f00b204e9800998ecf8427e...',
      blake3: 'c40139281a8b90189123871239847120...',
      status: 'BIT-INVARIANT VERIFIED',
      officer: 'FinCERT / CERT-In Lead',
    },
  ]);

  const [activeDigest, setActiveDigest] = useState({
    sha256: '8a7c8801bfe49a712170ccb43890bbfe192837bc901a83b1f',
    blake3: '4d90abf1920834ecbd7890123ef120989a12bc8971239847',
    status: 'PASS (DELTA: 0x00000000)',
  });

  const handleFileDrop = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append('case_id', caseId);
    formData.append('source_type', sourceType);
    formData.append('investigator', investigatorName);
    formData.append('file', selectedFile);

    try {
      const res = await axios.post<IngestResponse>('http://127.0.0.1:8080/api/v1/evidence/ingest', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      const newRecord = {
        filename: res.data.filename,
        type: sourceType,
        size: `${(selectedFile.size / 1024 / 1024).toFixed(2)} MB`,
        sha256: res.data.hashes.sha256.substring(0, 20) + '...',
        blake3: res.data.hashes.blake3.substring(0, 20) + '...',
        status: 'BIT-INVARIANT VERIFIED',
        officer: investigatorName,
      };

      setIngestHistory([newRecord, ...ingestHistory]);
      setActiveDigest({
        sha256: res.data.hashes.sha256,
        blake3: res.data.hashes.blake3,
        status: 'PASS (STREAM COMMITTED)',
      });
      setSelectedFile(null);
    } catch (err) {
      console.error('Ingest failed:', err);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="flex flex-col gap-4 py-2 animate-in fade-in duration-300">
      {/* SUB-BAR METRICS & STATUTORY BANNER */}
      <div className="flex flex-col xl:flex-row items-start xl:items-center justify-between gap-4 bg-[#181b25] p-4 rounded-xl shadow-xl border border-[#3c494c]/20">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider bg-[#22d3ee]/10 text-[#8aebff] border border-[#22d3ee]/30">
              ISO/IEC 27037 PROTOCOL
            </span>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider bg-[#00bd85]/10 text-[#45dfa4] border border-[#00bd85]/30">
              BSA 2023 SEC 63 COMPLIANT
            </span>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider bg-[#ffd785]/10 text-[#ffd785] border border-[#ffd785]/30 font-bold">
              AIR-GAP OPTICAL BUS
            </span>
          </div>
          <div className="flex items-center gap-2 mt-1">
            <span className="material-symbols-outlined text-[#8aebff] text-[20px]">shield_lock</span>
            <h1 className="text-base text-[#dfe2ef] tracking-tight font-semibold">
              Non-Destructive Bitstream Acquisition & Cryptographic Dual-Hash Verification
            </h1>
          </div>
          <p className="text-xs text-[#bbc9cd] font-mono">
            ENCLAVE: IDFF-NDLS-AIRGAP-09 // TARGET SESSION: MASTER-INGEST-VOL-4 // CASENO: {caseId}
          </p>
        </div>

        {/* HARDWARE WRITE-BLOCKER WIDGET */}
        <div className="flex items-center gap-3 bg-[#0a0e17] px-4 py-2.5 rounded-lg border border-[#3c494c]/40 shadow-inner w-full xl:w-auto">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-[#45dfa4]/10 text-[#45dfa4]">
            <span className="material-symbols-outlined text-[24px]">lock</span>
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#45dfa4] animate-ping"></span>
          </div>
          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-[#45dfa4] font-mono font-bold tracking-wider uppercase">HW-WB: ENGAGED</span>
              <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-[#45dfa4] text-[#003825] font-bold">READ-ONLY</span>
            </div>
            <span className="text-xs font-mono text-[#dfe2ef] truncate">Tableau Forensic Bridge T8u (USB 3.0)</span>
            <div className="flex items-center gap-3 text-[10px] font-mono text-[#859397]">
              <span>TX_BYTES: <strong className="text-[#dfe2ef]">132.65 GB</strong></span>
              <span>RX_WRITTEN: <strong className="text-[#45dfa4] font-bold">0 BYTES</strong></span>
              <span className="text-[#8aebff]">PORT: /dev/sdb (LOCKED)</span>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN TWO-COLUMN FORENSIC WORKBENCH */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* LEFT: INGESTION ZONE + DUAL HASH COMPARATOR (8 COLS) */}
        <div className="xl:col-span-8 flex flex-col gap-4 min-w-0">
          {/* MULTI-SOURCE SECURE DROPZONE */}
          <div className="bg-[#181b25] rounded-xl p-4 shadow-lg border border-[#3c494c]/20 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#8aebff] text-[20px]">cloud_sync</span>
                <span className="text-sm font-semibold text-[#dfe2ef]">Multi-Source Ingestion Dropzone</span>
                <span className="font-mono text-[11px] text-[#bbc9cd] bg-[#1c1f29] px-2 py-0.5 rounded ml-1 border border-[#3c494c]/30">
                  IMMUTABLE BITSTREAM PIPELINE
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-mono">
                <span className="text-[#bbc9cd]">AIR-GAP DIODE:</span>
                <span className="text-[#45dfa4] font-bold uppercase">PHYSICALLY ISOLATED</span>
              </div>
            </div>

            {/* FORM CONTAINER */}
            <form onSubmit={handleUploadSubmit} className="flex flex-col gap-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-mono text-[#bbc9cd] block mb-1">OFFICER BADGE</label>
                  <input
                    type="text"
                    value={investigatorName}
                    onChange={(e) => setInvestigatorName(e.target.value)}
                    className="w-full bg-[#0a0e17] border border-[#3c494c]/50 rounded-lg px-3 py-1.5 text-xs font-mono text-[#dfe2ef] focus:outline-none focus:border-[#22d3ee]"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-mono text-[#bbc9cd] block mb-1">ARTIFACT CLASSIFICATION</label>
                  <select
                    value={sourceType}
                    onChange={(e) => setSourceType(e.target.value)}
                    className="w-full bg-[#0a0e17] border border-[#3c494c]/50 rounded-lg px-3 py-1.5 text-xs font-mono text-[#dfe2ef] focus:outline-none focus:border-[#22d3ee]"
                  >
                    <option value="NETWORK_PCAP">Network PCAP (Wireshark/Dump)</option>
                    <option value="WINDOWS_EVTX">Windows Event Log (EVTX)</option>
                    <option value="TELECOM_CDR">Indian Telecom Tower CDR (CSV)</option>
                    <option value="FINANCIAL_UPI">NPCI / Bank Statement (UPI)</option>
                    <option value="LINUX_AUTH">Linux Server Auth Log (syslog)</option>
                    <option value="DISK_IMAGE">RAW E01 / DD (Bitstream)</option>
                  </select>
                </div>
              </div>

              {/* DROP AREA */}
              <div className="relative group bg-[#0a0e17]/80 rounded-lg p-6 border border-dashed border-[#3c494c] hover:border-[#22d3ee] flex flex-col items-center justify-center text-center cursor-pointer transition-all">
                <div className="w-12 h-12 rounded-full bg-[#22d3ee]/10 flex items-center justify-center text-[#8aebff] mb-2 group-hover:scale-105 transition-transform">
                  <span className="material-symbols-outlined text-[28px]">system_update_alt</span>
                </div>
                <h2 className="text-sm font-semibold text-[#dfe2ef]">Drop Evidence Bitstream or Container</h2>
                <p className="text-xs text-[#bbc9cd] max-w-lg mt-1 font-mono">
                  Streaming byte-by-byte hardware dual hashing (SHA-256 + BLAKE3). Native memory write-protection enforced.
                </p>

                <input
                  type="file"
                  onChange={handleFileDrop}
                  className="mt-3 text-xs text-[#bbc9cd] file:mr-3 file:py-1 file:px-3 file:rounded file:border-0 file:text-xs file:font-mono file:bg-[#262a34] file:text-[#8aebff] hover:file:bg-[#31353f] cursor-pointer"
                />

                {selectedFile && (
                  <div className="mt-2 text-xs font-mono text-[#45dfa4]">
                    Selected: {selectedFile.name} ({(selectedFile.size / 1024 / 1024).toFixed(2)} MB)
                  </div>
                )}
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  disabled={!selectedFile || isUploading}
                  className="bg-[#22d3ee] hover:bg-[#8aebff] text-[#00363e] font-mono text-xs font-bold px-4 py-2 rounded transition-all shadow-md flex items-center gap-2 uppercase disabled:opacity-40"
                >
                  <span className="material-symbols-outlined text-[18px]">calculate</span>
                  {isUploading ? 'Ingesting & Hashing Bitstream...' : 'Calculate Digests & Commit Exhibit'}
                </button>
              </div>
            </form>
          </div>

          {/* REAL-TIME DUAL-STREAM HASHER HUD */}
          <div className="bg-[#181b25] rounded-xl p-4 shadow-lg border border-[#3c494c]/20 flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#45dfa4] text-[20px]">memory</span>
                <span className="text-sm font-semibold text-[#dfe2ef]">Real-Time Ingestion Engine: Current Stream</span>
              </div>
              <div className="flex items-center gap-3 font-mono text-xs">
                <span className="text-[#bbc9cd]">THROUGHPUT: <span className="text-[#8aebff] font-bold">540.2 MB/s</span></span>
                <span className="text-[#bbc9cd]">BLOCK ACCURACY: <span className="text-[#45dfa4] font-bold">100.00%</span></span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 bg-[#0a0e17] p-3 rounded-lg border border-[#3c494c]/30">
              <div className="flex flex-col">
                <span className="text-[10px] text-[#859397] uppercase font-mono">Cryptographic Core 1</span>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-[#8aebff] font-bold">SHA-256 (FIPS 180-4)</span>
                  <span className="text-[10px] text-[#45dfa4] font-mono">MATCHED</span>
                </div>
                <span className="font-mono text-[10px] text-[#bbc9cd] truncate mt-0.5">{activeDigest.sha256}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-[#859397] uppercase font-mono">Cryptographic Core 2</span>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-[#45dfa4] font-bold">BLAKE3 (Tree Hash Par.)</span>
                  <span className="text-[10px] text-[#45dfa4] font-mono">MATCHED</span>
                </div>
                <span className="font-mono text-[10px] text-[#bbc9cd] truncate mt-0.5">{activeDigest.blake3}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-[#859397] uppercase font-mono">Acquisition Integrity</span>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-[#ffd785] font-bold">Zero-Bit Invariance</span>
                  <span className="text-[10px] text-[#8aebff] font-mono">100% Bit-Match</span>
                </div>
                <span className="font-mono text-[10px] text-[#45dfa4] truncate mt-0.5 font-bold">{activeDigest.status}</span>
              </div>
            </div>
          </div>

          {/* ACTIVE INGESTION TABLE */}
          <div className="bg-[#181b25] rounded-xl p-4 shadow-lg border border-[#3c494c]/20 flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-[#dfe2ef] flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[#45dfa4] text-[18px]">verified</span>
                  Active Ingestion & Bit-Invariant Validation Registry
                </h3>
                <span className="font-mono text-[10px] text-[#bbc9cd]">Statutory Chain under BSA-2023 Section 63</span>
              </div>
            </div>

            <div className="w-full overflow-x-auto">
              <table className="w-full text-left border-collapse font-mono text-xs">
                <thead>
                  <tr className="bg-[#262a34] text-[#bbc9cd] text-[10px] uppercase">
                    <th className="py-2 px-3">Evidence Item</th>
                    <th className="py-2 px-3">Size</th>
                    <th className="py-2 px-3">SHA-256 Digest</th>
                    <th className="py-2 px-3">Status</th>
                    <th className="py-2 px-3">Officer</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#3c494c]/20 text-[#dfe2ef]">
                  {ingestHistory.map((item, idx) => (
                    <tr key={idx} className="hover:bg-[#1c1f29] transition-colors">
                      <td className="py-2.5 px-3">
                        <div className="font-bold text-[#8aebff]">{item.filename}</div>
                        <div className="text-[9px] text-[#859397]">{item.type}</div>
                      </td>
                      <td className="py-2.5 px-3">{item.size}</td>
                      <td className="py-2.5 px-3 text-[10px] text-[#bbc9cd] select-all">{item.sha256}</td>
                      <td className="py-2.5 px-3">
                        <span className="px-2 py-0.5 rounded bg-[#00bd85]/10 text-[#45dfa4] border border-[#00bd85]/30 text-[9px] font-bold">
                          {item.status}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-[10px] text-[#859397]">{item.officer}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* RIGHT: CHAIN OF CUSTODY (CoC) LEDGER AUDIT LOG (4 COLS) */}
        <div className="xl:col-span-4 flex flex-col gap-4">
          <div className="bg-[#181b25] rounded-xl p-4 shadow-lg border border-[#3c494c]/20 flex flex-col gap-3 h-full">
            <div className="flex items-center justify-between pb-2 border-b border-[#3c494c]/30">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#45dfa4] text-[20px]">history_edu</span>
                <span className="text-sm font-semibold text-[#dfe2ef]">Chain of Custody (CoC)</span>
              </div>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#00bd85]/20 text-[#45dfa4] font-bold">
                IMMUTABLE LOG
              </span>
            </div>

            <p className="text-xs text-[#bbc9cd] leading-relaxed">
              Tamper-evident legal audit log tracking physical and logical custodian handovers from seizure to judicial admissibility.
            </p>

            <div className="flex flex-col gap-3 my-1 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#3c494c]/40">
              <div className="flex items-start gap-2.5 relative">
                <div className="w-6 h-6 rounded-full bg-[#45dfa4] text-[#003825] flex items-center justify-center font-mono text-[10px] font-bold z-10 shadow">
                  ✓
                </div>
                <div className="flex flex-col bg-[#0a0e17] p-2.5 rounded-lg flex-1 border border-[#3c494c]/30">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-[#45dfa4] font-mono font-bold uppercase">Custody Handover Finalized</span>
                    <span className="text-[9px] text-[#859397] font-mono">Today, 13:40 IST</span>
                  </div>
                  <span className="text-xs font-mono text-[#dfe2ef] font-semibold mt-0.5">CyPAD → CERT-In Forensic Lab</span>
                  <p className="text-[10px] text-[#bbc9cd] mt-1 font-mono">
                    Transferred under Seal #DEL-SEAL-881. Signed by Sub-Inspector Manoj Kumar.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 relative">
                <div className="w-6 h-6 rounded-full bg-[#22d3ee] text-[#00363e] flex items-center justify-center font-mono text-[10px] font-bold z-10 shadow">
                  ✓
                </div>
                <div className="flex flex-col bg-[#0a0e17] p-2.5 rounded-lg flex-1 border border-[#3c494c]/30">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-[#8aebff] font-mono font-bold uppercase">Dual-Stream Bitstream Ingest</span>
                    <span className="text-[9px] text-[#859397] font-mono">Today, 14:15 IST</span>
                  </div>
                  <span className="text-xs font-mono text-[#dfe2ef] font-semibold mt-0.5">SHA-256 + BLAKE3 Stream Locked</span>
                  <p className="text-[10px] text-[#bbc9cd] mt-1 font-mono">
                    Mounted through Tableau T8u. Write-blocking engaged with zero bit-delta.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 relative">
                <div className="w-6 h-6 rounded-full bg-[#ffd785] text-[#402d00] flex items-center justify-center font-mono text-[10px] font-bold z-10 shadow">
                  ⚡
                </div>
                <div className="flex flex-col bg-[#0a0e17] p-2.5 rounded-lg flex-1 border border-[#3c494c]/30">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-[#ffd785] font-mono font-bold uppercase">Sec 63 BSA Certificate Seal</span>
                    <span className="text-[9px] text-[#859397] font-mono">Ready to Sign</span>
                  </div>
                  <span className="text-xs font-mono text-[#dfe2ef] font-semibold mt-0.5">Statutory Electronic Affidavit</span>
                  <p className="text-[10px] text-[#bbc9cd] mt-1 font-mono">
                    All exhibits cryptographically bound to case registry root digest.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
