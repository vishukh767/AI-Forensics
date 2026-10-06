import React from 'react';
import { ActiveModule } from '../types/forensics';
import { EVIDENCE_LOCKER } from '../data/forensicData';

interface OperationsOverviewViewProps {
  onNavigate: (module: ActiveModule) => void;
  onOpenDocketPDF: () => void;
  onOpenIngestModal: () => void;
}

export const OperationsOverviewView: React.FC<OperationsOverviewViewProps> = ({
  onNavigate,
  onOpenDocketPDF,
  onOpenIngestModal,
}) => {
  return (
    <div className="flex flex-col gap-6">
      {/* DOSSIER BANNER & FORMAL PROTOCOL HEADER */}
      <div className="bg-white border border-slate-200 rounded shadow-xs p-6 relative overflow-hidden">
        {/* Archival watermark stamp top-right */}
        <div className="absolute right-6 top-5 pointer-events-none opacity-15 select-none hidden md:block">
          <div className="border-2 border-slate-900 px-4 py-2 font-mono text-[22px] tracking-widest text-center rotate-[-4deg] uppercase font-bold text-slate-900">
            SOVEREIGN ARCHIVE<br />
            <span className="text-[12px] font-sans tracking-normal">PEER REVIEWED // BSA S.63</span>
          </div>
        </div>

        {/* Metric Tick Bar (Laboratory precision indicator) */}
        <div className="h-1.5 w-full metric-notch mb-4 opacity-70"></div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 border-b border-slate-200 pb-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono uppercase text-slate-500 mb-1">
              <span className="px-1.5 py-0.5 bg-slate-100 rounded text-slate-700 font-semibold border border-slate-200">
                DOSSIER MONOGRAPH
              </span>
              <span>/</span>
              <span>
                FORENSIC PROTOCOL REF: <strong className="text-slate-900 font-bold">IN-2026-CR-001</strong>
              </span>
              <span>/</span>
              <span className="text-amber-800 font-medium">CODENAME: OPERATION VAJRA PHISH</span>
            </div>
            <h1 className="font-serif text-2xl lg:text-3xl font-bold tracking-tight text-slate-950 mb-2">
              Incident Command &amp; Forensic Launchpad
            </h1>
            <p className="font-sans text-sm text-slate-600 max-w-3xl leading-relaxed">
              Empirical cyber-telemetry inquiry into unauthorized credential synthesis, token duplication, and unauthorized batch transfer execution against Apex National Banking Core financial infrastructure.
            </p>
          </div>

          {/* Formal Action Docket Controls */}
          <div className="flex items-center gap-2.5 self-start lg:self-center shrink-0 flex-wrap">
            <button
              onClick={onOpenDocketPDF}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-mono font-medium rounded border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 shadow-xs transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px] text-slate-500">article</span>
              <span>Export Case Docket (PDF)</span>
            </button>
            <button
              onClick={onOpenIngestModal}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-mono font-medium rounded bg-blue-700 hover:bg-blue-800 text-white shadow-xs transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">add_circle</span>
              <span>Ingest Exhibit Bitstream</span>
            </button>
          </div>
        </div>

        {/* Protocol Metadata Strip (CERN / Journal Specification Bar) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 text-xs font-mono text-slate-600">
          <div>
            <span className="text-slate-400 block text-[10px] uppercase tracking-wider">Principal Examiner:</span>
            <span className="font-semibold text-slate-900">Sharma, A. (EXP-7049)</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px] uppercase tracking-wider">Target Domain:</span>
            <span className="font-semibold text-slate-900">Apex National Banking Core</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px] uppercase tracking-wider">Chain of Custody Standard:</span>
            <span className="font-semibold text-emerald-800 flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">verified</span> ISO/IEC 27037:2012
            </span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px] uppercase tracking-wider">Hypothesis Likelihood λ:</span>
            <button
              onClick={() => onNavigate('hypothesis')}
              className="font-semibold text-blue-800 hover:underline cursor-pointer"
            >
              λ = 98.4% (p &lt; 0.001)
            </button>
          </div>
        </div>
      </div>

      {/* SCIENTIFIC METRIC INSTRUMENT TILES (4 Precision Quadrants) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Tile 1: Evidence Artifacts */}
        <div
          onClick={() => onNavigate('evidence')}
          className="bg-white border border-slate-200 rounded p-4 shadow-xs relative hover:border-slate-400 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-semibold">
              Fig 0.1 // Physical Artifacts
            </span>
            <span className="text-slate-400 font-mono text-[10px]">RAW / E01</span>
          </div>
          <div className="flex items-baseline gap-2 mb-1">
            <span className="font-serif text-3xl font-bold text-slate-950 group-hover:text-blue-800 transition-colors">
              14
            </span>
            <span className="font-mono text-xs text-slate-600">Bitstream Images</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-mono text-slate-600 pt-2 border-t border-slate-100">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
            <span>+3 awaiting SHA-256 validation</span>
          </div>
          <div className="mt-2 h-1 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className="bg-blue-700 h-full w-[82%]"></div>
          </div>
        </div>

        {/* Tile 2: Financial Magnitude */}
        <div className="bg-white border border-slate-200 rounded p-4 shadow-xs relative hover:border-slate-400 transition-all">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-semibold">
              Fig 0.2 // Capital Diverted
            </span>
            <span className="text-amber-800 bg-amber-50 px-1 py-0.2 rounded font-mono text-[10px] border border-amber-200 font-semibold">
              CRITICAL
            </span>
          </div>
          <div className="flex items-baseline gap-2 mb-1">
            <span className="font-serif text-3xl font-bold text-slate-950">₹4.82 Cr</span>
            <span className="font-mono text-xs text-rose-700 font-semibold">(48,210,000 INR)</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-800 pt-2 border-t border-slate-100">
            <span className="material-symbols-outlined text-[13px]">lock</span>
            <span>₹1.18 Cr sequestered (3 mule tiers)</span>
          </div>
          <div className="mt-2 h-1 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className="bg-rose-600 h-full w-[100%]"></div>
          </div>
        </div>

        {/* Tile 3: Empirical Temporal Window */}
        <div
          onClick={() => onNavigate('spectrogram')}
          className="bg-white border border-slate-200 rounded p-4 shadow-xs relative hover:border-slate-400 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-semibold">
              Fig 0.3 // Chrono Delta (Δt)
            </span>
            <span className="text-slate-400 font-mono text-[10px]">NTP-SYNC ±2ms</span>
          </div>
          <div className="flex items-baseline gap-2 mb-1">
            <span className="font-serif text-3xl font-bold text-slate-950 group-hover:text-blue-800 transition-colors">
              14m 32s
            </span>
            <span className="font-mono text-xs text-slate-600">872.4 sec total</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-mono text-slate-600 pt-2 border-t border-slate-100 truncate">
            <span className="text-slate-900 font-medium">04:11:42</span>
            <span className="text-slate-400">→</span>
            <span className="text-slate-900 font-medium">04:26:14 IST</span>
          </div>
          <div className="mt-2 h-1 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className="bg-slate-700 h-full w-[45%]"></div>
          </div>
        </div>

        {/* Tile 4: Judicial Admissibility Standard */}
        <div
          onClick={() => onNavigate('certificates')}
          className="bg-white border border-slate-200 rounded p-4 shadow-xs relative hover:border-slate-400 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-semibold">
              Fig 0.4 // BSA §63 Status
            </span>
            <span className="text-emerald-800 bg-emerald-50 px-1 py-0.2 rounded font-mono text-[10px] border border-emerald-200 font-semibold">
              VALIDATED
            </span>
          </div>
          <div className="flex items-baseline gap-2 mb-1">
            <span className="font-serif text-3xl font-bold text-emerald-800 group-hover:text-emerald-900 transition-colors">
              5 of 5
            </span>
            <span className="font-mono text-xs text-slate-600">Statutory Tests</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-800 pt-2 border-t border-slate-100">
            <span className="material-symbols-outlined text-[14px]">gavel</span>
            <span>Direct Court-Admissible Format</span>
          </div>
          <div className="mt-2 h-1 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className="bg-emerald-600 h-full w-[100%]"></div>
          </div>
        </div>
      </div>

      {/* MAIN LABORATORY INFORMATICS LAYOUT (Grid 8 : 4) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: Workspace Indices & Incident Attack Chronology (8 Cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Section: Analytical Workspaces (Monograph Cards) */}
          <div className="bg-white border border-slate-200 rounded shadow-xs p-5">
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[19px] text-blue-700">science</span>
                <h2 className="font-serif text-lg font-bold text-slate-950">Laboratory Analysis Sub-Instruments</h2>
              </div>
              <span className="font-mono text-[11px] text-slate-500 uppercase tracking-wider">Select Vector Probe</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {/* Sub-Instrument 1 */}
              <div
                onClick={() => onNavigate('spectrogram')}
                className="p-3.5 border border-slate-200 rounded hover:border-blue-700 hover:shadow-xs transition-all bg-slate-50/50 group flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <span className="text-[9px] font-mono px-1.5 py-0.5 border border-slate-300 rounded text-slate-600 bg-white">
                      MOD-01 // PLASO
                    </span>
                    <span className="material-symbols-outlined text-[16px] text-slate-400 group-hover:text-blue-700 transition-colors">
                      north_east
                    </span>
                  </div>
                  <h3 className="font-serif font-bold text-slate-900 text-sm mt-2 mb-1 group-hover:text-blue-700 transition-colors">
                    Super-Timeline Synchronizer
                  </h3>
                  <p className="text-xs text-slate-600 font-sans leading-relaxed">
                    Log2timeline engine reconciling MFT, Shimcache, EVTX, and syslog traces.
                  </p>
                </div>
                <div className="mt-3 pt-2 border-t border-slate-200 flex items-center justify-between font-mono text-[11px]">
                  <span className="text-slate-500">842,910 Events</span>
                  <span className="text-emerald-700 font-medium">Δ-Merged</span>
                </div>
              </div>

              {/* Sub-Instrument 2 */}
              <div
                onClick={() => onNavigate('attack-graph')}
                className="p-3.5 border border-slate-200 rounded hover:border-blue-700 hover:shadow-xs transition-all bg-slate-50/50 group flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <span className="text-[9px] font-mono px-1.5 py-0.5 border border-slate-300 rounded text-slate-600 bg-white">
                      MOD-02 // GRAPH
                    </span>
                    <span className="material-symbols-outlined text-[16px] text-slate-400 group-hover:text-blue-700 transition-colors">
                      north_east
                    </span>
                  </div>
                  <h3 className="font-serif font-bold text-slate-900 text-sm mt-2 mb-1 group-hover:text-blue-700 transition-colors">
                    Attack Topology &amp; Copilot
                  </h3>
                  <p className="text-xs text-slate-600 font-sans leading-relaxed">
                    Graph theory heuristic identifying lateral movement pathways across DC/Host roots.
                  </p>
                </div>
                <div className="mt-3 pt-2 border-t border-slate-200 flex items-center justify-between font-mono text-[11px]">
                  <span className="text-slate-500">6 Lateral Pivots</span>
                  <span className="text-rose-700 font-medium">High Criticality</span>
                </div>
              </div>

              {/* Sub-Instrument 3 */}
              <div
                onClick={() => onNavigate('evidence')}
                className="p-3.5 border border-slate-200 rounded hover:border-blue-700 hover:shadow-xs transition-all bg-slate-50/50 group flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <span className="text-[9px] font-mono px-1.5 py-0.5 border border-slate-300 rounded text-slate-600 bg-white">
                      MOD-03 // STORAGE
                    </span>
                    <span className="material-symbols-outlined text-[16px] text-slate-400 group-hover:text-blue-700 transition-colors">
                      north_east
                    </span>
                  </div>
                  <h3 className="font-serif font-bold text-slate-900 text-sm mt-2 mb-1 group-hover:text-blue-700 transition-colors">
                    Bitstream Ingestion Vault
                  </h3>
                  <p className="text-xs text-slate-600 font-sans leading-relaxed">
                    Forensic raw images cryptographically sealed with hardware write-protection hashes.
                  </p>
                </div>
                <div className="mt-3 pt-2 border-t border-slate-200 flex items-center justify-between font-mono text-[11px]">
                  <span className="text-slate-500">4 Block Streams</span>
                  <span className="text-emerald-700 font-medium">Immutable</span>
                </div>
              </div>

              {/* Sub-Instrument 4 */}
              <div
                onClick={() => onNavigate('certificates')}
                className="p-3.5 border border-slate-200 rounded hover:border-blue-700 hover:shadow-xs transition-all bg-slate-50/50 group flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <span className="text-[9px] font-mono px-1.5 py-0.5 border border-slate-300 rounded text-slate-600 bg-white">
                      MOD-04 // STATUTE
                    </span>
                    <span className="material-symbols-outlined text-[16px] text-slate-400 group-hover:text-blue-700 transition-colors">
                      north_east
                    </span>
                  </div>
                  <h3 className="font-serif font-bold text-slate-900 text-sm mt-2 mb-1 group-hover:text-blue-700 transition-colors">
                    BSA §63 Statutory Enclave
                  </h3>
                  <p className="text-xs text-slate-600 font-sans leading-relaxed">
                    Automated generator for Section 63 evidentiary declarations superseding Form 65B.
                  </p>
                </div>
                <div className="mt-3 pt-2 border-t border-slate-200 flex items-center justify-between font-mono text-[11px]">
                  <span className="text-slate-500">Form 65B Superseded</span>
                  <span className="text-blue-700 font-medium">Court Seal Ready</span>
                </div>
              </div>
            </div>
          </div>

          {/* Section: Critical Incident Attack Path (Scientific Monograph Chronology) */}
          <div className="bg-white border border-slate-200 rounded shadow-xs p-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 mb-4 border-b border-slate-200 gap-2">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-semibold">
                  Table 1.0 // Empirical Vector Timeline
                </div>
                <h2 className="font-serif text-lg font-bold text-slate-950">Incident Chronology &amp; Artifact Verification</h2>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-mono text-emerald-800 bg-emerald-50 px-2 py-0.5 border border-emerald-200 rounded font-medium">
                  CONFIDENCE: 99.8% (BAYES λ=0.998)
                </span>
                <button
                  onClick={() => onNavigate('spectrogram')}
                  className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
                  title="Inspect in Super-Timeline Spectrogram"
                >
                  <span className="material-symbols-outlined text-[17px]">filter_list</span>
                </button>
              </div>
            </div>

            {/* Formal Laboratory Chronology Table / Row Ledger */}
            <div className="space-y-3 font-mono">
              {/* Entry 1 */}
              <div
                onClick={() => onNavigate('spectrogram')}
                className="border border-slate-200 rounded p-3.5 bg-slate-50/70 hover:bg-white hover:border-slate-300 transition-all crosshair-target cursor-pointer"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 text-xs mb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full border border-slate-300 bg-white font-bold text-slate-900 flex items-center justify-center text-[10px]">
                      01
                    </span>
                    <span className="text-slate-900 font-bold">04:11:42.108 IST</span>
                    <span className="px-1.5 py-0.2 bg-slate-200 text-slate-700 rounded text-[10px]">SURAKSHA-SRV-04</span>
                    <span className="px-1.5 py-0.2 bg-red-50 text-red-700 border border-red-200 rounded text-[10px] font-semibold">
                      TA0001: INITIAL ACCESS
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-800 text-[11px]">
                    <span className="material-symbols-outlined text-[14px]">check_circle</span>
                    <span>MD5 &amp; Sysmon Confirmed</span>
                  </div>
                </div>
                <div className="font-sans text-sm text-slate-900 font-medium pl-7 mb-1">
                  Spearphishing delivery &amp; execution via weaponized invoice PDF container
                </div>
                <div className="text-[11px] text-slate-500 pl-7 flex flex-wrap gap-x-4 gap-y-1">
                  <span>Parent: <strong className="text-slate-700">OUTLOOK.EXE (PID 1928)</strong></span>
                  <span>Spawned: <strong className="text-slate-700">rundll32.exe (PID 4182)</strong></span>
                  <span>Artifact: <code className="text-slate-800 bg-slate-100 px-1 rounded">inv_3408_mar.pdf:zone.identifier</code></span>
                </div>
              </div>

              {/* Entry 2 */}
              <div
                onClick={() => onNavigate('spectrogram')}
                className="border border-slate-200 rounded p-3.5 bg-slate-50/70 hover:bg-white hover:border-slate-300 transition-all crosshair-target cursor-pointer"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 text-xs mb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full border border-slate-300 bg-white font-bold text-slate-900 flex items-center justify-center text-[10px]">
                      02
                    </span>
                    <span className="text-slate-900 font-bold">04:12:09.441 IST</span>
                    <span className="px-1.5 py-0.2 bg-slate-200 text-slate-700 rounded text-[10px]">SURAKSHA-SRV-04</span>
                    <span className="px-1.5 py-0.2 bg-amber-50 text-amber-800 border border-amber-200 rounded text-[10px] font-semibold">
                      TA0004: PRIVILEGE ESCALATION
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-800 text-[11px]">
                    <span className="material-symbols-outlined text-[14px]">check_circle</span>
                    <span>Handle Duplicate Verified</span>
                  </div>
                </div>
                <div className="font-sans text-sm text-slate-900 font-medium pl-7 mb-1">
                  Primary token impersonation &amp; memory handle acquisition targeted at lsass.exe
                </div>
                <div className="text-[11px] text-slate-500 pl-7 flex flex-wrap gap-x-4 gap-y-1">
                  <span>Privilege: <strong className="text-slate-700">SeDebugPrivilege Granted</strong></span>
                  <span>API: <strong className="text-slate-700">MiniDumpWriteDump</strong></span>
                  <span>Injected Buffer: <code className="text-slate-800 bg-slate-100 px-1 rounded">0x7FFE0044 [RWX]</code></span>
                </div>
              </div>

              {/* Entry 3 */}
              <div
                onClick={() => onNavigate('spectrogram')}
                className="border border-slate-200 rounded p-3.5 bg-slate-50/70 hover:bg-white hover:border-slate-300 transition-all crosshair-target cursor-pointer"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 text-xs mb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full border border-slate-300 bg-white font-bold text-slate-900 flex items-center justify-center text-[10px]">
                      03
                    </span>
                    <span className="text-slate-900 font-bold">04:12:25.890 IST</span>
                    <span className="px-1.5 py-0.2 bg-slate-200 text-slate-700 rounded text-[10px]">10.14.8.44 → 185.220.101.44</span>
                    <span className="px-1.5 py-0.2 bg-blue-50 text-blue-800 border border-blue-200 rounded text-[10px] font-semibold">
                      TA0011: COMMAND &amp; CONTROL
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-800 text-[11px]">
                    <span className="material-symbols-outlined text-[14px]">check_circle</span>
                    <span>PCAP TLS 1.3 Signature</span>
                  </div>
                </div>
                <div className="font-sans text-sm text-slate-900 font-medium pl-7 mb-1">
                  Encrypted reverse socket initialized to external proxy exit node via SNI masquerade
                </div>
                <div className="text-[11px] text-slate-500 pl-7 flex flex-wrap gap-x-4 gap-y-1">
                  <span>Destination Port: <strong className="text-slate-700">TCP/8443</strong></span>
                  <span>Spoofed SNI: <strong className="text-slate-700">telemetry.gov.in.cdn</strong></span>
                  <span>JA3S Fingerprint: <code className="text-slate-800 bg-slate-100 px-1 rounded">ae4d6739bf82</code></span>
                </div>
              </div>

              {/* Entry 4 */}
              <div
                onClick={() => onNavigate('spectrogram')}
                className="border border-slate-200 rounded p-3.5 bg-slate-50/70 hover:bg-white hover:border-slate-300 transition-all crosshair-target cursor-pointer"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 text-xs mb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full border border-slate-300 bg-white font-bold text-slate-900 flex items-center justify-center text-[10px]">
                      04
                    </span>
                    <span className="text-slate-900 font-bold">04:15:02.012 IST</span>
                    <span className="px-1.5 py-0.2 bg-slate-200 text-slate-700 rounded text-[10px]">NPCI-GATEWAY-IN</span>
                    <span className="px-1.5 py-0.2 bg-red-50 text-red-700 border border-red-200 rounded text-[10px] font-semibold">
                      TA0040: EXFILTRATION &amp; IMPACT
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-800 text-[11px]">
                    <span className="material-symbols-outlined text-[14px]">check_circle</span>
                    <span>Ledger Hash Matched</span>
                  </div>
                </div>
                <div className="font-sans text-sm text-slate-900 font-medium pl-7 mb-1">
                  Automated batch dispatch of 142 forged IMPS/UPI transfers into designated mule matrix
                </div>
                <div className="text-[11px] text-slate-500 pl-7 flex flex-wrap gap-x-4 gap-y-1">
                  <span>HSM Bypass Signature: <strong className="text-slate-700">ID-89412-B</strong></span>
                  <span>Total Capital: <strong className="text-rose-700 font-bold">₹4,82,10,000</strong></span>
                  <span>Transaction Batch: <code className="text-slate-800 bg-slate-100 px-1 rounded">NPCI-2026-B994</code></span>
                </div>
              </div>
            </div>

            {/* Scientific Calibration Note Footer */}
            <div className="mt-4 pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between text-[11px] font-mono text-slate-500">
              <div>Sensor Correlation: 4/4 Independent Instruments (PCAP + EVTX + E01 + NPCI Log)</div>
              <div className="text-slate-700 font-semibold">Standard Error: σ = ±0.0041 ms</div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Enclave Rig Status & Exhibit Register (4 Cols) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Scientific Card: Physical & Cryptographic Enclave Status */}
          <div className="bg-white border border-slate-200 rounded shadow-xs p-5">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-emerald-700">lock</span>
                <h3 className="font-serif font-bold text-slate-950 text-sm">Forensic Apparatus Telemetry</h3>
              </div>
              <span className="font-mono text-[10px] px-1.5 py-0.5 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded font-semibold">
                ENCLAVE SECURE
              </span>
            </div>

            {/* Sub Instrument 1: Write-Blocker */}
            <div className="p-3 bg-slate-50/70 border border-slate-200 rounded mb-3 font-mono text-xs">
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-semibold text-slate-900">Tableau Bridge T8u (USB 3.2)</span>
                <span className="text-[10px] px-1 bg-emerald-100 text-emerald-800 rounded font-bold border border-emerald-200">
                  READ-ONLY
                </span>
              </div>
              <div className="text-slate-500 text-[11px] mb-2">Hardware Write-Block Intercept Active</div>
              <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden mb-1">
                <div className="bg-emerald-600 h-full w-full"></div>
              </div>
              <div className="flex justify-between text-[10px] text-slate-500">
                <span>Intercepted Write Bytes: 0</span>
                <span>Signal Line: Locked</span>
              </div>
            </div>

            {/* Sub Instrument 2: Offline Model Enclave */}
            <div className="p-3 bg-slate-50/70 border border-slate-200 rounded font-mono text-xs">
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-semibold text-slate-900">LLM Rig: Llama-3-70B Forensics</span>
                <span className="text-[10px] px-1 bg-blue-100 text-blue-800 rounded font-bold border border-blue-200">
                  INT4 OFFLINE
                </span>
              </div>
              <div className="text-slate-500 text-[11px] mb-1">Optical Air-Gap Node / RAM Disk Sandbox</div>
              <div className="flex justify-between items-center text-[10px] text-slate-600 pt-1 border-t border-slate-200">
                <span>Telemetry Transmit: OFF</span>
                <span className="text-emerald-700 font-semibold">Strict Secure Boot</span>
              </div>
            </div>
          </div>

          {/* Scientific Card: Recent Evidence Log & Hash Ledger */}
          <div className="bg-white border border-slate-200 rounded shadow-xs p-5">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-semibold">
                  Exhibit Registry
                </div>
                <h3 className="font-serif font-bold text-slate-950 text-sm">Sealed Evidence Locker</h3>
              </div>
              <span className="font-mono text-xs text-slate-500">4 of 14 Listed</span>
            </div>

            {/* Artifact list */}
            <div className="space-y-2.5 font-mono">
              {EVIDENCE_LOCKER.slice(0, 4).map((art) => (
                <div
                  key={art.id}
                  onClick={() => onNavigate('evidence')}
                  className="p-2.5 bg-slate-50/70 border border-slate-200 rounded hover:border-slate-300 transition-all text-xs cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-slate-900 truncate max-w-[190px]">{art.fileName}</span>
                    <span className="text-slate-500 text-[11px]">{art.size}</span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-slate-500">
                    <span className="text-slate-700">SHA256: {art.sha256.slice(0, 6)}...{art.sha256.slice(-4)}</span>
                    <span className="text-emerald-700 flex items-center gap-0.5 font-semibold">
                      <span className="material-symbols-outlined text-[12px]">done</span> Verified
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Ledger Action Button */}
            <button
              onClick={() => onNavigate('evidence')}
              className="w-full mt-3 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-300 rounded text-xs font-mono font-medium text-slate-700 transition-colors flex items-center justify-center gap-1.5 shadow-2xs cursor-pointer"
            >
              <span>View Full Custody Ledger (14 items)</span>
              <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
            </button>
          </div>

          {/* Scientific Examiner Sign-off Seal Box */}
          <div className="border border-slate-300 rounded p-4 bg-white/70 font-mono text-[11px] text-slate-600 shadow-2xs">
            <div className="flex items-center justify-between mb-2">
              <span className="font-semibold text-slate-900 uppercase">Examiner Attestation</span>
              <span className="text-[9px] px-1 py-0.2 bg-slate-200 text-slate-800 rounded font-mono font-semibold">
                SEALED
              </span>
            </div>
            <p className="font-sans text-[11px] text-slate-600 leading-normal mb-3">
              "I hereby attest that the mathematical integrity of all 14 ingested forensic bitstreams has been confirmed under zero-alteration conditions conforming to Section 63 of Bharatiya Sakshya Adhiniyam."
            </p>
            <div className="pt-2 border-t border-slate-200 flex items-center justify-between">
              <span className="text-slate-400">DIGITAL SIG:</span>
              <span className="font-mono text-slate-900 font-semibold">RSA-4096-EXP-7049</span>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER PROTOCOL MONOGRAPH */}
      <footer className="mt-4 pt-4 pb-4 border-t border-slate-300 text-xs font-mono text-slate-500 flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-4 flex-wrap">
          <span>INSTITUTE FOR FORENSIC CRYPTANALYSIS</span>
          <span>•</span>
          <span>INDIAN EVIDENCE CODE REVISION 2026</span>
          <span>•</span>
          <span>ISO 17025 ACCREDITED</span>
        </div>
        <div className="flex items-center gap-3">
          <span>DOSSIER: OP-VAJRA-EXP7049</span>
          <span className="px-2 py-0.5 bg-slate-200 text-slate-800 rounded text-[10px] font-semibold">
            ALL LOGS SYNCHRONIZED
          </span>
        </div>
      </footer>
    </div>
  );
};
