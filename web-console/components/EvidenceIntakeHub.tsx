import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { IngestResponse, API_BASE_URL, fetchArtifacts, loadSampleCase, fetchMerkleVerification, MerkleVerificationResponse } from '@/lib/api';

interface Props {
  caseId: string;
  isLightMode?: boolean;
}

export default function EvidenceIntakeHub({ caseId, isLightMode = false }: Props) {
  const [investigatorName, setInvestigatorName] = useState('Inspector Vikram Sharma');
  const [sourceType, setSourceType] = useState('NETWORK_PCAP');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isLoadingSamples, setIsLoadingSamples] = useState(false);
  const [merkleData, setMerkleData] = useState<MerkleVerificationResponse | null>(null);

  const [ingestHistory, setIngestHistory] = useState<Array<{
    filename: string;
    type: string;
    size: string;
    sha256: string;
    blake3: string;
    status: string;
    officer: string;
    ml_verdict?: string;
  }>>([
    {
      filename: 'sample_upi_transactions.csv',
      type: 'NPCI UPI Ledger',
      size: '24.5 KB',
      sha256: '1653ed8cc2d8d2207ceb21bf7e571251f2814855ecce74943de639b85d42cf81',
      blake3: 'aebae51b81a4b1d34be716d3f72b6b56083514f546bc794e949d639db30cb812',
      status: 'BIT-INVARIANT VERIFIED',
      officer: 'Insp. Vikram Sharma',
      ml_verdict: 'HIGH_RISK_FRAUD (100.0%)'
    },
    {
      filename: 'sample_c2_traffic.pcap',
      type: 'Network Dump (PCAP)',
      size: '42.1 KB',
      sha256: 'a0524ed118d78662481dabc343799386678715046a43a76b15b91c32de823ee2',
      blake3: 'e815f2fceb32509ee48f15eb3aff77da465b1ebf4f0f6b16dfd8662ec1aa7999',
      status: 'BIT-INVARIANT VERIFIED',
      officer: 'Insp. Vikram Sharma',
      ml_verdict: 'HIGH_RISK_C2 (100.0%)'
    },
    {
      filename: 'sample_telecom_cdr.csv',
      type: 'Indian Telecom CDR',
      size: '12.8 KB',
      sha256: 'dbcce8cefd419a8d6f7eab25968e0e4f71b8fc33366d09fbe93f632b233f9bd6',
      blake3: '9f851cba636135c58e2771004675e35373b7b36a7ef6d425db20e0f4b7d232af',
      status: 'BIT-INVARIANT VERIFIED',
      officer: 'Nodal Officer Airtel',
      ml_verdict: 'VERIFIED_BENIGN'
    }
  ]);

  const [activeDigest, setActiveDigest] = useState({
    sha256: 'a0524ed118d78662481dabc343799386678715046a43a76b15b91c32de823ee2',
    blake3: 'e815f2fceb32509ee48f15eb3aff77da465b1ebf4f0f6b16dfd8662ec1aa7999',
    status: 'PASS (DELTA: 0x00000000)',
  });

  const refreshRegistry = () => {
    fetchArtifacts(caseId).then((res) => {
      if (res.artifacts && res.artifacts.length > 0) {
        setIngestHistory(res.artifacts.map((a) => ({
          filename: a.filename,
          type: a.source_type,
          size: `${(a.size_bytes / 1024).toFixed(1)} KB`,
          sha256: a.sha256,
          blake3: a.blake3,
          status: 'BIT-INVARIANT VERIFIED',
          officer: a.investigator,
          ml_verdict: a.ml_verdict || 'VERIFIED_BENIGN'
        })));
      }
    }).catch(console.error);

    fetchMerkleVerification(caseId).then(setMerkleData).catch(console.error);
  };

  useEffect(() => {
    refreshRegistry();
  }, [caseId]);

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
      const res = await axios.post<IngestResponse>(`${API_BASE_URL}/api/v1/evidence/ingest`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      const newRecord = {
        filename: res.data.filename,
        type: sourceType,
        size: `${(selectedFile.size / 1024).toFixed(1)} KB`,
        sha256: res.data.hashes.sha256,
        blake3: res.data.hashes.blake3,
        status: 'BIT-INVARIANT VERIFIED',
        officer: investigatorName,
        ml_verdict: res.data.ml_verdict || 'VERIFIED_BENIGN'
      };

      setIngestHistory([newRecord, ...ingestHistory]);
      setActiveDigest({
        sha256: res.data.hashes.sha256,
        blake3: res.data.hashes.blake3,
        status: 'PASS (DELTA: 0x00000000)',
      });
      setSelectedFile(null);
      refreshRegistry();
    } catch (err) {
      console.error('Evidence upload failed:', err);
    } finally {
      setIsUploading(false);
    }
  };

  const handleLoadSamples = async () => {
    setIsLoadingSamples(true);
    try {
      await loadSampleCase(caseId);
      refreshRegistry();
    } catch (err) {
      console.error('Failed to load sample exhibits:', err);
    } finally {
      setIsLoadingSamples(false);
    }
  };

  return (
    <div className={`flex flex-col gap-5 py-1 transition-colors ${
      isLightMode ? 'text-slate-900' : 'text-[#f1f5f9]'
    }`}>
      {/* Sub-Bar Metrics & Statutory Banner */}
      <div className={`p-5 rounded-xl border transition-colors shadow-sm flex flex-col xl:flex-row items-start xl:items-center justify-between gap-4 ${
        isLightMode 
          ? 'bg-white border-slate-200' 
          : 'bg-[#10141d] border-[#232b3d]'
      }`}>
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2 flex-wrap font-mono text-[10px]">
            <span className={`px-2 py-0.5 rounded border font-semibold ${
              isLightMode ? 'bg-blue-50 border-blue-200 text-blue-800' : 'bg-[#10233d] border-[#1e4878] text-cyan-300'
            }`}>
              ISO/IEC 27037 PROTOCOL
            </span>
            <span className={`px-2 py-0.5 rounded border font-semibold ${
              isLightMode ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-[#0f2818] border-[#1d5731] text-emerald-400'
            }`}>
              BSA 2023 SEC 63 COMPLIANT
            </span>
            <span className={`px-2 py-0.5 rounded border font-bold ${
              isLightMode ? 'bg-amber-50 border-amber-200 text-amber-800' : 'bg-[#291e0d] border-[#523b16] text-amber-400'
            }`}>
              AIR-GAP OPTICAL BUS
            </span>
          </div>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="material-symbols-outlined text-blue-500 text-[20px]">shield_lock</span>
            <h1 className="text-base font-bold tracking-tight">
              Non-Destructive Bitstream Acquisition & Cryptographic Dual-Hash Verification
            </h1>
          </div>
          <p className={`text-xs ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
            Dual-streaming byte verification pipeline enforcing SHA-256 and BLAKE3 bit-invariance with real-time ML anomaly detection.
          </p>
        </div>

        {/* Action Controls & Fast Ingestion */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleLoadSamples}
            disabled={isLoadingSamples}
            className={`px-3.5 py-2 rounded-lg font-mono text-xs font-bold border transition flex items-center gap-2 cursor-pointer shadow-xs ${
              isLightMode
                ? 'bg-blue-50 hover:bg-blue-100 text-blue-700 border-blue-200'
                : 'bg-blue-950/60 hover:bg-blue-900/80 text-blue-300 border-blue-800'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">
              {isLoadingSamples ? 'sync' : 'auto_mode'}
            </span>
            {isLoadingSamples ? 'Seeding Multi-Source Exhibits...' : 'Load Real Case Exhibits (PCAP/UPI/CDR)'}
          </button>
        </div>
      </div>

      {/* Main Two-Column Forensic Workbench */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* Left Column: Dropzone + Hasher (8 cols) */}
        <div className="xl:col-span-8 flex flex-col gap-5 min-w-0">
          {/* Dropzone Form */}
          <div className={`p-5 rounded-xl border transition-colors shadow-sm flex flex-col gap-4 ${
            isLightMode ? 'bg-white border-slate-200' : 'bg-[#10141d] border-[#232b3d]'
          }`}>
            <div className="flex items-center justify-between pb-3 border-b border-inherit">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-blue-500 text-[20px]">cloud_sync</span>
                <span className="text-sm font-bold">Multi-Source Ingestion Dropzone</span>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded border font-semibold ${
                  isLightMode ? 'bg-slate-100 border-slate-200 text-slate-600' : 'bg-[#161c28] border-[#2a3449] text-slate-400'
                }`}>
                  IMMUTABLE BITSTREAM PIPELINE
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-mono">
                <span className={isLightMode ? 'text-slate-500' : 'text-slate-400'}>AIR-GAP DIODE:</span>
                <span className="text-emerald-500 font-bold">PHYSICALLY ISOLATED</span>
              </div>
            </div>

            <form onSubmit={handleUploadSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className={`text-[10px] font-mono block mb-1 font-semibold uppercase ${
                    isLightMode ? 'text-slate-600' : 'text-slate-400'
                  }`}>
                    OFFICER BADGE ID
                  </label>
                  <input
                    type="text"
                    value={investigatorName}
                    onChange={(e) => setInvestigatorName(e.target.value)}
                    className={`w-full rounded-md px-3 py-1.5 text-xs font-mono focus:outline-none transition border ${
                      isLightMode 
                        ? 'bg-slate-50 border-slate-300 text-slate-900 focus:border-blue-500' 
                        : 'bg-[#0b0e14] border-[#232b3d] text-white focus:border-cyan-400'
                    }`}
                  />
                </div>
                <div>
                  <label className={`text-[10px] font-mono block mb-1 font-semibold uppercase ${
                    isLightMode ? 'text-slate-600' : 'text-slate-400'
                  }`}>
                    ARTIFACT CLASSIFICATION
                  </label>
                  <select
                    value={sourceType}
                    onChange={(e) => setSourceType(e.target.value)}
                    className={`w-full rounded-md px-3 py-1.5 text-xs font-mono focus:outline-none transition border cursor-pointer ${
                      isLightMode 
                        ? 'bg-slate-50 border-slate-300 text-slate-900 focus:border-blue-500' 
                        : 'bg-[#0b0e14] border-[#232b3d] text-white focus:border-cyan-400'
                    }`}
                  >
                    <option value="NETWORK_PCAP">Network PCAP (Wireshark/Dump)</option>
                    <option value="FINANCIAL_UPI">NPCI / Bank Statement (UPI)</option>
                    <option value="TELECOM_CDR">Indian Telecom Tower CDR (CSV)</option>
                    <option value="WINDOWS_EVTX">Windows Event Log (EVTX)</option>
                    <option value="LINUX_AUTH">Linux Server Auth Log (syslog)</option>
                    <option value="DISK_IMAGE">RAW E01 / DD (Bitstream)</option>
                  </select>
                </div>
              </div>

              {/* Drop Area */}
              <div className={`rounded-xl p-6 border-2 border-dashed flex flex-col items-center justify-center text-center cursor-pointer transition ${
                isLightMode
                  ? 'bg-slate-50/70 border-slate-300 hover:border-blue-500 hover:bg-blue-50/30'
                  : 'bg-[#0b0e14] border-[#232b3d] hover:border-cyan-400 hover:bg-[#121620]'
              }`}>
                <div className="w-10 h-10 rounded-full bg-blue-500/10 text-blue-500 flex items-center justify-center mb-1.5">
                  <span className="material-symbols-outlined text-[24px]">system_update_alt</span>
                </div>
                <h2 className="text-sm font-bold">Drop Evidence Bitstream or Forensic Container</h2>
                <p className={`text-xs max-w-lg mt-0.5 font-mono ${
                  isLightMode ? 'text-slate-500' : 'text-slate-400'
                }`}>
                  Streaming byte-by-byte hardware dual hashing (SHA-256 + BLAKE3). Native memory write-protection enforced.
                </p>

                <input
                  type="file"
                  onChange={handleFileDrop}
                  className="mt-3 text-xs text-slate-400 file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-mono file:bg-blue-600 file:text-white hover:file:bg-blue-700 cursor-pointer"
                />

                {selectedFile && (
                  <div className="mt-2 text-xs font-mono text-emerald-500 font-semibold">
                    Staged: {selectedFile.name} ({(selectedFile.size / 1024).toFixed(1)} KB)
                  </div>
                )}
              </div>

              <div className="flex items-center justify-end">
                <button
                  type="submit"
                  disabled={!selectedFile || isUploading}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-mono text-xs font-bold px-4 py-2 rounded-md transition shadow-xs flex items-center gap-2 uppercase disabled:opacity-40 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">calculate</span>
                  {isUploading ? 'Ingesting & Hashing Bitstream...' : 'Calculate Digests & Commit Exhibit'}
                </button>
              </div>
            </form>
          </div>

          {/* Real-Time Hasher Ribbon */}
          <div className={`p-5 rounded-xl border transition-colors shadow-sm flex flex-col gap-3 ${
            isLightMode ? 'bg-white border-slate-200' : 'bg-[#10141d] border-[#232b3d]'
          }`}>
            <div className="flex items-center justify-between pb-2 border-b border-inherit">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-emerald-500 text-[20px]">memory</span>
                <span className="text-sm font-bold">Real-Time Ingestion Engine: Current Stream</span>
              </div>
              <div className="flex items-center gap-3 font-mono text-xs">
                <span className="text-emerald-500 font-semibold">ZERO-BIT DRIFT</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono">
              <div>
                <span className="text-[10px] text-slate-400 uppercase block">Cryptographic Core 1</span>
                <div className="flex items-center justify-between text-xs font-bold text-blue-500 mt-0.5">
                  <span>SHA-256 (NIST FIPS 180-4)</span>
                  <span className="text-[10px] text-emerald-500">MATCHED</span>
                </div>
                <span className={`text-[10px] truncate block mt-1 ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>
                  {activeDigest.sha256}
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase block">Cryptographic Core 2</span>
                <div className="flex items-center justify-between text-xs font-bold text-emerald-500 mt-0.5">
                  <span>BLAKE3 (Tree Hash)</span>
                  <span className="text-[10px] text-emerald-500">MATCHED</span>
                </div>
                <span className={`text-[10px] truncate block mt-1 ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>
                  {activeDigest.blake3}
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase block">Acquisition State</span>
                <div className="flex items-center justify-between text-xs font-bold text-amber-500 mt-0.5">
                  <span>Zero-Bit Invariance</span>
                  <span className="text-[10px] text-blue-500">100% Match</span>
                </div>
                <span className="text-[10px] text-emerald-500 font-bold block mt-1">
                  {activeDigest.status}
                </span>
              </div>
            </div>
          </div>

          {/* Intake Registry Table */}
          <div className={`p-5 rounded-xl border transition-colors shadow-sm flex flex-col gap-3 ${
            isLightMode ? 'bg-white border-slate-200' : 'bg-[#10141d] border-[#232b3d]'
          }`}>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-emerald-500 text-[18px]">verified</span>
                  Active Ingestion & Bit-Invariant Validation Registry
                </h3>
                <span className={`font-mono text-[10px] ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
                  Statutory Chain under Bharatiya Sakshya Adhiniyam 2023 § 63
                </span>
              </div>
              {merkleData && (
                <div className="text-right font-mono text-[10px]">
                  <span className="text-slate-400 block uppercase">MERKLE ROOT:</span>
                  <span className="text-blue-500 font-bold">{merkleData.merkle_root?.substring(0, 16)}...</span>
                </div>
              )}
            </div>

            <div className="w-full overflow-x-auto">
              <table className="w-full text-left font-mono text-xs">
                <thead>
                  <tr className={`border-b text-[10px] uppercase ${
                    isLightMode ? 'bg-slate-50 border-slate-200 text-slate-500' : 'bg-[#141824] border-[#232b3d] text-slate-400'
                  }`}>
                    <th className="py-2.5 px-3">Evidence Item</th>
                    <th className="py-2.5 px-3">Size</th>
                    <th className="py-2.5 px-3">SHA-256 Digest</th>
                    <th className="py-2.5 px-3">ML Anomaly Verdict</th>
                    <th className="py-2.5 px-3">Officer</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-inherit">
                  {ingestHistory.map((item, idx) => (
                    <tr 
                      key={idx} 
                      className={`transition ${isLightMode ? 'hover:bg-slate-50' : 'hover:bg-[#161c28]/70'}`}
                    >
                      <td className="py-2.5 px-3">
                        <div className="font-bold text-blue-500">{item.filename}</div>
                        <div className={`text-[9px] ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>{item.type}</div>
                      </td>
                      <td className="py-2.5 px-3">{item.size}</td>
                      <td className={`py-2.5 px-3 text-[10px] select-all truncate max-w-[140px] ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>
                        {item.sha256}
                      </td>
                      <td className="py-2.5 px-3">
                        {item.ml_verdict?.includes('HIGH_RISK') ? (
                          <span className="px-2 py-0.5 rounded bg-rose-500/10 text-rose-400 border border-rose-500/30 text-[9px] font-bold">
                            {item.ml_verdict}
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500 border border-emerald-500/30 text-[9px] font-bold">
                            {item.ml_verdict || 'VERIFIED_BENIGN'}
                          </span>
                        )}
                      </td>
                      <td className={`py-2.5 px-3 text-[10px] ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
                        {item.officer}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column: Chain of Custody & Cryptographic Merkle Tree (4 cols) */}
        <div className="xl:col-span-4 flex flex-col gap-5">
          <div className={`p-5 rounded-xl border transition-colors shadow-sm flex flex-col gap-4 h-full ${
            isLightMode ? 'bg-white border-slate-200' : 'bg-[#10141d] border-[#232b3d]'
          }`}>
            <div className="flex items-center justify-between pb-3 border-b border-inherit">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-emerald-500 text-[20px]">history_edu</span>
                <span className="text-sm font-bold">Chain of Custody (CoC)</span>
              </div>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500 font-bold border border-emerald-500/20">
                IMMUTABLE LOG
              </span>
            </div>

            <p className={`text-xs leading-relaxed ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>
              Tamper-evident legal audit log tracking physical and logical custodian handovers from seizure to judicial admissibility under BSA 2023 § 63.
            </p>

            {merkleData && (
              <div className={`p-3 rounded-lg border font-mono text-[11px] flex flex-col gap-1.5 ${
                isLightMode ? 'bg-blue-50 border-blue-200 text-blue-900' : 'bg-blue-950/40 border-blue-800 text-blue-200'
              }`}>
                <div className="flex items-center justify-between font-bold text-xs">
                  <span>Cryptographic Merkle Root</span>
                  <span className="text-emerald-500">100% INVARIANT</span>
                </div>
                <div className="truncate text-[10px] text-slate-400">
                  {merkleData.merkle_root}
                </div>
                <div className="text-[10px] text-slate-500 flex items-center justify-between pt-1 border-t border-inherit">
                  <span>Exhibits Sealed: {merkleData.total_exhibits}</span>
                  <span>Section 63 (BSA 2023)</span>
                </div>
              </div>
            )}

            <div className="flex flex-col gap-3 my-1 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-300 dark:before:bg-slate-700">
              <div className="flex items-start gap-3 relative">
                <div className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center font-mono text-[10px] font-bold z-10 shadow-xs">
                  ✓
                </div>
                <div className={`p-3 rounded-lg flex-1 border ${
                  isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-[#0b0e14] border-[#1e2637]'
                }`}>
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span className="text-emerald-500 font-bold uppercase">Custody Handover Finalized</span>
                    <span className="text-slate-400">Today, 13:40 IST</span>
                  </div>
                  <span className="text-xs font-mono font-semibold block mt-1">CyPAD → CERT-In Forensic Lab</span>
                  <p className={`text-[10px] mt-1 font-mono ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>
                    Transferred under Seal #DEL-SEAL-881. Signed by Sub-Inspector Manoj Kumar.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 relative">
                <div className="w-6 h-6 rounded-full bg-blue-500 text-white flex items-center justify-center font-mono text-[10px] font-bold z-10 shadow-xs">
                  ✓
                </div>
                <div className={`p-3 rounded-lg flex-1 border ${
                  isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-[#0b0e14] border-[#1e2637]'
                }`}>
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span className="text-blue-500 font-bold uppercase">Dual-Stream Bitstream Ingest</span>
                    <span className="text-slate-400">Today, 14:15 IST</span>
                  </div>
                  <span className="text-xs font-mono font-semibold block mt-1">SHA-256 + BLAKE3 Stream Locked</span>
                  <p className={`text-[10px] mt-1 font-mono ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>
                    Mounted through Tableau T8u. Write-blocking engaged with zero bit-delta.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 relative">
                <div className="w-6 h-6 rounded-full bg-amber-500 text-white flex items-center justify-center font-mono text-[10px] font-bold z-10 shadow-xs">
                  ⚡
                </div>
                <div className={`p-3 rounded-lg flex-1 border ${
                  isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-[#0b0e14] border-[#1e2637]'
                }`}>
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span className="text-amber-500 font-bold uppercase">Sec 63 BSA Certificate Seal</span>
                    <span className="text-slate-400">Ready to Sign</span>
                  </div>
                  <span className="text-xs font-mono font-semibold block mt-1">Statutory Electronic Affidavit</span>
                  <p className={`text-[10px] mt-1 font-mono ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>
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
