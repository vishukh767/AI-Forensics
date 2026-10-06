import React, { useState, useMemo } from 'react';
import { Exhibit, SignalChannel, ActiveModule } from '../types/forensics';
import { EXHIBITS, SPECTRO_BARS } from '../data/forensicData';

interface SuperTimelineViewProps {
  searchQuery: string;
  onNavigate: (module: ActiveModule) => void;
  onOpenVolatiles: (exhibit: Exhibit) => void;
  onLinkHypothesis: (exhibit: Exhibit) => void;
}

export const SuperTimelineView: React.FC<SuperTimelineViewProps> = ({
  searchQuery,
  onNavigate,
  onOpenVolatiles,
  onLinkHypothesis,
}) => {
  const [selectedChannel, setSelectedChannel] = useState<SignalChannel>('all');
  const [timeResolution, setTimeResolution] = useState<'10s' | '1m' | '5m' | '15m' | '1h'>('5m');
  const [selectedExhibitId, setSelectedExhibitId] = useState<string>('#EV-03');
  const [sortAsc, setSortAsc] = useState<boolean>(true);
  const [copiedPayload, setCopiedPayload] = useState<boolean>(false);
  const [hoveredBar, setHoveredBar] = useState<any | null>(null);
  const [showFieldConfig, setShowFieldConfig] = useState<boolean>(false);

  // Field toggles
  const [visibleFields, setVisibleFields] = useState({
    utcTime: true,
    telemetry: true,
    host: true,
    findings: true,
    custody: true,
  });

  // Filtered exhibits based on channel and search
  const filteredExhibits = useMemo(() => {
    return EXHIBITS.filter((ex) => {
      // Channel match
      if (selectedChannel !== 'all' && ex.channel !== selectedChannel) {
        return false;
      }
      // Search match
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesText =
          ex.id.toLowerCase().includes(q) ||
          ex.title.toLowerCase().includes(q) ||
          ex.corroboratedEvidence.toLowerCase().includes(q) ||
          ex.hostEntity.toLowerCase().includes(q) ||
          ex.telemetry.toLowerCase().includes(q) ||
          ex.provenance.decodedPayload.toLowerCase().includes(q);
        if (!matchesText) return false;
      }
      return true;
    }).sort((a, b) => {
      return sortAsc
        ? a.timestampIST.localeCompare(b.timestampIST)
        : b.timestampIST.localeCompare(a.timestampIST);
    });
  }, [selectedChannel, searchQuery, sortAsc]);

  // Currently selected exhibit for provenance pane
  const activeExhibit = useMemo(() => {
    const found = EXHIBITS.find((e) => e.id === selectedExhibitId);
    return found || EXHIBITS[1]; // default #EV-03
  }, [selectedExhibitId]);

  // Copy payload to clipboard
  const handleCopyPayload = () => {
    navigator.clipboard.writeText(activeExhibit.provenance.decodedPayload);
    setCopiedPayload(true);
    setTimeout(() => setCopiedPayload(false), 2000);
  };

  // Download TSV Ledger
  const handleExportTSV = () => {
    const headers = ['EXHIBIT_ID', 'TIMESTAMP_IST', 'TIMESTAMP_UTC', 'TELEMETRY', 'HOST_ENTITY', 'FINDINGS', 'SHA256_HASH', 'CUSTODY_STATUS'];
    const rows = filteredExhibits.map((e) => [
      e.id,
      e.timestampIST,
      e.timestampUTC,
      e.telemetry,
      e.hostEntity,
      `"${e.title.replace(/"/g, '""')} - ${e.corroboratedEvidence.replace(/"/g, '""')}"`,
      e.provenance.sha256Digest,
      e.custodyStatus,
    ]);
    const tsvContent = [headers.join('\t'), ...rows.map((r) => r.join('\t'))].join('\n');
    const blob = new Blob([tsvContent], { type: 'text/tab-separated-values;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `SovereignForensics_CR-CYBER-2026-001_Ledger_${timeResolution}.tsv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col gap-4">
      {/* SECTION 1: Instrumentation Header & Control Bar */}
      <section className="bg-white rounded border border-slate-200 shadow-2xs p-3.5 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Left: Measurement Title & Precision Window */}
          <div className="flex items-center gap-3">
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-serif font-bold text-lg text-slate-900 tracking-tight">
                  Unified Chrono-Spectrogram
                </h1>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-medium uppercase tracking-wider bg-slate-100 text-slate-700 border border-slate-200">
                  Synchronized Resolution: {timeResolution === '10s' ? '0.10s' : timeResolution === '1m' ? '0.50s' : '1.00s'}
                </span>
              </div>
              <p className="text-xs text-slate-500 font-serif italic mt-0.5">
                Chronological correlation of discrete event-streams, atomic NTP drift compensation &amp; BSA Sec 63 evidential chain.
              </p>
            </div>
          </div>

          {/* Right: Exact Window Readout & Controls */}
          <div className="flex items-center gap-2 flex-wrap">
            {/* Observation Range Pill */}
            <div className="flex items-center bg-slate-50 px-3 py-1.5 rounded border border-slate-200 gap-2 shadow-2xs">
              <span className="material-symbols-outlined text-slate-500 text-[16px]">timelapse</span>
              <div className="flex flex-col">
                <span className="font-mono text-xs font-semibold text-slate-800">
                  24 Mar 2026, 04:10:00.000 — 04:30:00.000 IST
                </span>
                <span className="font-mono text-[9px] text-slate-400">
                  23 Mar 2026 22:40:00 UTC • Window Duration: 20m 00s
                </span>
              </div>
            </div>

            {/* Temporal Resolution Selector */}
            <div className="flex items-center bg-slate-100 p-0.5 rounded border border-slate-200 font-mono text-[11px]">
              {(['10s', '1m', '5m', '15m', '1h'] as const).map((res) => (
                <button
                  key={res}
                  onClick={() => setTimeResolution(res)}
                  className={`px-2 py-1 rounded transition cursor-pointer ${
                    timeResolution === res
                      ? 'bg-white text-blue-800 font-semibold border border-slate-200 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {res}
                </button>
              ))}
            </div>

            {/* Export Laboratory Ledger */}
            <button
              onClick={handleExportTSV}
              className="h-8 px-2.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded font-sans text-xs font-medium flex items-center gap-1.5 transition cursor-pointer shadow-2xs"
              title="Download correlated telemetry as TSV Ledger"
            >
              <span className="material-symbols-outlined text-[15px] text-slate-500">file_download</span>
              TSV Ledger
            </button>

            {/* Legal Affidavit Generator */}
            <button
              onClick={() => onNavigate('certificates')}
              className="h-8 px-3 bg-blue-700 hover:bg-blue-800 text-white rounded font-sans text-xs font-semibold flex items-center gap-1.5 shadow-2xs transition cursor-pointer"
            >
              <span className="material-symbols-outlined text-[15px]">verified</span>
              Generate Sec 63 Certificate
            </button>
          </div>
        </div>

        {/* Channel Filters & Sample Telemetry Stats */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-100 flex-wrap gap-2 text-xs">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="font-mono text-[11px] text-slate-400 uppercase tracking-wider mr-1">
              Signal Channels:
            </span>

            {/* All channels */}
            <button
              onClick={() => setSelectedChannel('all')}
              className={`h-6 px-2 rounded-sm font-mono text-[11px] font-medium flex items-center gap-1.5 transition cursor-pointer ${
                selectedChannel === 'all'
                  ? 'bg-slate-900 text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              <span>Total Telemetry</span>
              <span className={`px-1 py-0.2 rounded text-[10px] ${selectedChannel === 'all' ? 'bg-slate-700 text-slate-200' : 'bg-slate-200 text-slate-600'}`}>
                6,783
              </span>
            </button>

            {/* EVTX */}
            <button
              onClick={() => setSelectedChannel(selectedChannel === 'evtx' ? 'all' : 'evtx')}
              className={`h-6 px-2 rounded-sm border font-mono text-[11px] font-medium flex items-center gap-1.5 transition cursor-pointer ${
                selectedChannel === 'evtx'
                  ? 'bg-blue-600 text-white border-blue-700 shadow-2xs'
                  : 'bg-blue-50 text-blue-800 border-blue-200 hover:bg-blue-100'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${selectedChannel === 'evtx' ? 'bg-white' : 'bg-blue-600'}`}></span>
              <span>EVTX / Sysmon [OS Audit]</span>
              <span className={selectedChannel === 'evtx' ? 'text-blue-100' : 'text-blue-900 font-semibold'}>3,892</span>
            </button>

            {/* PCAP */}
            <button
              onClick={() => setSelectedChannel(selectedChannel === 'pcap' ? 'all' : 'pcap')}
              className={`h-6 px-2 rounded-sm border font-mono text-[11px] font-medium flex items-center gap-1.5 transition cursor-pointer ${
                selectedChannel === 'pcap'
                  ? 'bg-sky-600 text-white border-sky-700 shadow-2xs'
                  : 'bg-sky-50 text-sky-800 border-sky-200 hover:bg-sky-100'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${selectedChannel === 'pcap' ? 'bg-white' : 'bg-sky-600'}`}></span>
              <span>PCAP Flow [Wire Diode]</span>
              <span className={selectedChannel === 'pcap' ? 'text-sky-100' : 'text-sky-900 font-semibold'}>1,420</span>
            </button>

            {/* UPI Financial */}
            <button
              onClick={() => setSelectedChannel(selectedChannel === 'upi' ? 'all' : 'upi')}
              className={`h-6 px-2 rounded-sm border font-mono text-[11px] font-medium flex items-center gap-1.5 transition cursor-pointer ${
                selectedChannel === 'upi'
                  ? 'bg-amber-600 text-white border-amber-700 shadow-2xs'
                  : 'bg-amber-50 text-amber-900 border-amber-200 hover:bg-amber-100'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${selectedChannel === 'upi' ? 'bg-white' : 'bg-amber-600'}`}></span>
              <span>UPI / IMPS Financial</span>
              <span className={selectedChannel === 'upi' ? 'text-amber-100' : 'text-amber-950 font-semibold'}>142</span>
            </button>

            {/* CDR Cell */}
            <button
              onClick={() => setSelectedChannel(selectedChannel === 'cdr' ? 'all' : 'cdr')}
              className={`h-6 px-2 rounded-sm border font-mono text-[11px] font-medium flex items-center gap-1.5 transition cursor-pointer ${
                selectedChannel === 'cdr'
                  ? 'bg-emerald-600 text-white border-emerald-700 shadow-2xs'
                  : 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${selectedChannel === 'cdr' ? 'bg-white' : 'bg-emerald-600'}`}></span>
              <span>Cellular CDR [Tower Azimuth]</span>
              <span className={selectedChannel === 'cdr' ? 'text-emerald-100' : 'text-emerald-950 font-semibold'}>810</span>
            </button>

            {/* Linux */}
            <button
              onClick={() => setSelectedChannel(selectedChannel === 'linux' ? 'all' : 'linux')}
              className={`h-6 px-2 rounded-sm border font-mono text-[11px] font-medium flex items-center gap-1.5 transition cursor-pointer ${
                selectedChannel === 'linux'
                  ? 'bg-slate-700 text-white border-slate-800 shadow-2xs'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${selectedChannel === 'linux' ? 'bg-white' : 'bg-slate-500'}`}></span>
              <span>Linux Auditd / SSH</span>
              <span className={selectedChannel === 'linux' ? 'text-slate-100' : 'text-slate-900 font-semibold'}>519</span>
            </button>
          </div>

          {/* Precision Baseline Indicator */}
          <div className="flex items-center gap-3 font-mono text-[11px] text-slate-500">
            <span className="flex items-center gap-1">
              <span className="inline-block w-2 h-0.5 bg-slate-400"></span> Baseline Mean: 24.2 ev/s
            </span>
            <span className="text-slate-300">|</span>
            <span className="text-amber-800 font-medium flex items-center gap-1 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200">
              <span className="material-symbols-outlined text-[13px] text-amber-600">warning</span>
              Burst Deviation: +430% δ (99.8% Conf.)
            </span>
          </div>
        </div>
      </section>

      {/* SECTION 2: Chrono-Spectrogram (Density / Frequency Distribution) */}
      <section className="bg-white rounded border border-slate-200 shadow-2xs p-3.5 flex flex-col gap-2 relative overflow-hidden">
        {/* Title, Graticule Legends & Inspection Reticle */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
          <div className="flex items-center gap-3">
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 font-bold flex items-center gap-1.5">
              <span className="material-symbols-outlined text-slate-400 text-[15px]">equalizer</span>
              Spectrographic Chrono-Frequency Distribution
            </span>
            <span className="text-slate-300">•</span>
            <div className="flex items-center gap-2 text-[10px] font-mono text-slate-600">
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-1.5 bg-blue-600 rounded-2xs"></span> EVTX
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-1.5 bg-sky-500 rounded-2xs"></span> PCAP
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-1.5 bg-amber-500 rounded-2xs"></span> Financial
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-1.5 bg-emerald-600 rounded-2xs"></span> CDR
              </span>
            </div>
          </div>

          {/* Spectrogram Anomaly Range Flag */}
          <div className="flex items-center gap-2 font-mono text-[11px]">
            <span className="text-slate-400 text-[10px]">INSPECTION RETICLE:</span>
            <span className="bg-blue-50 text-blue-800 px-2 py-0.5 rounded border border-blue-200 font-semibold">
              {hoveredBar
                ? `T₀ +${hoveredBar.time.slice(3, 8)} [${hoveredBar.time}]`
                : activeExhibit.timeOffset}
            </span>
          </div>
        </div>

        {/* Micro-Calibrated Millimeter SVG Instrument Canvas */}
        <div className="w-full bg-slate-50/70 border border-slate-200/90 rounded p-2 relative paper-ruled select-none">
          <svg className="w-full h-24 text-slate-700" fill="none" preserveAspectRatio="none" viewBox="0 0 1000 96">
            <defs>
              {/* Pattern for anomaly shaded confidence envelope */}
              <pattern height="6" id="diagonalHatch" patternUnits="userSpaceOnUse" width="6">
                <path d="M-1,1 l2,-2 M0,6 l6,-6 M5,7 l2,-2" opacity="0.35" stroke="#f59e0b" strokeWidth="0.75" />
              </pattern>
              <linearGradient id="anomGradient" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#fee2e2" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#fee2e2" stopOpacity="0.05" />
              </linearGradient>
            </defs>

            {/* Calibrated Reference Gridlines (Y-axis intervals: 25, 50, 75 ev/sec) */}
            <line stroke="#cbd5e1" strokeDasharray="2 3" strokeWidth="0.75" x1="0" x2="1000" y1="18" y2="18" />
            <line stroke="#cbd5e1" strokeDasharray="2 3" strokeWidth="0.75" x1="0" x2="1000" y1="42" y2="42" />
            <line stroke="#cbd5e1" strokeDasharray="2 3" strokeWidth="0.75" x1="0" x2="1000" y1="66" y2="66" />
            <line stroke="#94a3b8" strokeWidth="1" x1="0" x2="1000" y1="88" y2="88" />

            {/* Y-Axis Notation */}
            <text fill="#94a3b8" fontFamily="IBM Plex Mono" fontSize="8" x="4" y="16">
              75 ev/s
            </text>
            <text fill="#94a3b8" fontFamily="IBM Plex Mono" fontSize="8" x="4" y="40">
              50 ev/s
            </text>
            <text fill="#94a3b8" fontFamily="IBM Plex Mono" fontSize="8" x="4" y="64">
              25 ev/s
            </text>

            {/* Anomaly Confidence Interval Region: 04:11:40 - 04:15:30 (x=235 to x=580) */}
            <rect fill="url(#anomGradient)" height="80" width="345" x="235" y="8" />
            <rect fill="url(#diagonalHatch)" height="80" width="345" x="235" y="8" />
            <line stroke="#dc2626" strokeDasharray="3 2" strokeWidth="1.2" x1="235" x2="235" y1="8" y2="88" />
            <line stroke="#dc2626" strokeDasharray="3 2" strokeWidth="1.2" x1="580" x2="580" y1="8" y2="88" />

            {/* Anomaly Stamp in Graphic */}
            <rect fill="#ffffff" height="15" rx="1" stroke="#fca5a5" strokeWidth="0.8" width="170" x="245" y="12" />
            <text fill="#b91c1c" fontFamily="IBM Plex Mono" fontSize="8.5" fontWeight="600" x="250" y="23">
              CRITICAL SYNERGY BURST (p &lt; 0.001)
            </text>

            {/* Dynamic Rendering of SVG Spectrogram Bars */}
            {SPECTRO_BARS.map((bar, idx) => {
              // Calculate x position evenly across 1000px
              const barWidth = 3.6;
              const spacing = (940 - 40) / SPECTRO_BARS.length;
              const xPos = 40 + idx * spacing;
              const yPos = 88 - bar.height;

              // Check if bar matches selected channel filter
              const isDimmed = selectedChannel !== 'all' && bar.category !== selectedChannel && bar.category !== 'baseline';
              const isSelected = bar.exhibit === activeExhibit.id;

              return (
                <rect
                  key={bar.id}
                  className="spectro-bar cursor-pointer"
                  fill={isSelected ? '#1e40af' : bar.color}
                  height={bar.height}
                  opacity={isDimmed ? 0.25 : isSelected ? 1 : 0.85}
                  stroke={isSelected ? '#172554' : 'none'}
                  strokeWidth={isSelected ? 0.75 : 0}
                  width={isSelected ? barWidth + 1.2 : barWidth}
                  x={xPos}
                  y={yPos}
                  onMouseEnter={() => setHoveredBar(bar)}
                  onMouseLeave={() => setHoveredBar(null)}
                  onClick={() => {
                    if (bar.exhibit) {
                      setSelectedExhibitId(bar.exhibit);
                    }
                  }}
                />
              );
            })}

            {/* ACTIVE SPECTROSCOPIC RETICLE INDICATOR LINE at x=300 (EV-03 selected) or dynamic */}
            <line stroke="#1e40af" strokeWidth="1.5" x1="300" x2="300" y1="0" y2="94" />
            <polygon fill="#1e40af" points="296,2 304,2 300,7" />
            <circle cx="300" cy="8" fill="#ffffff" r="3.5" stroke="#1e40af" strokeWidth="1.5" />

            {/* Reticle Tag */}
            <rect fill="#1e40af" height="13" rx="1" width="78" x="306" y="2" />
            <text fill="#ffffff" fontFamily="IBM Plex Mono" fontSize="8" fontWeight="600" x="310" y="11">
              {activeExhibit.id}: {activeExhibit.timestampIST.slice(0, 8)}
            </text>
          </svg>

          {/* Hover Tooltip Popup if user hovers any bar */}
          {hoveredBar && (
            <div className="absolute top-2 right-4 bg-slate-900/90 text-white font-mono text-[10px] px-2.5 py-1 rounded shadow-lg pointer-events-none flex items-center gap-2 border border-slate-700">
              <span className="text-amber-400 font-semibold">{hoveredBar.time}</span>
              <span className="text-slate-400">|</span>
              <span>Density: {hoveredBar.events} ev/s</span>
              {hoveredBar.exhibit && (
                <>
                  <span className="text-slate-400">|</span>
                  <span className="text-blue-300 font-bold">{hoveredBar.exhibit}</span>
                </>
              )}
            </div>
          )}

          {/* Precision Chrono X-Axis Scale Calibration */}
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 pt-1.5 px-2 border-t border-slate-200">
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span> 04:10:00 IST
            </span>
            <span>04:13:20 IST</span>
            <span className="font-bold text-blue-800">04:16:40 IST [Mid-Horizon]</span>
            <span>04:20:00 IST</span>
            <span>04:23:20 IST</span>
            <span>04:26:40 IST</span>
            <span className="flex items-center gap-1">
              04:30:00 IST <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
            </span>
          </div>
        </div>
      </section>

      {/* SECTION 3: Main 70/30 Scientism Analytical Split */}
      <div className="grid grid-cols-12 gap-4 items-start">
        {/* LEFT 70% (8 Cols): Rigorous Chronological Evidentiary Ledger */}
        <section className="col-span-12 xl:col-span-8 bg-white rounded border border-slate-200 shadow-2xs p-3.5 flex flex-col gap-2.5">
          {/* Table Action Controls */}
          <div className="flex items-center justify-between pb-1 border-b border-slate-100 flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <span className="font-serif font-bold text-base text-slate-900">
                Integrated Forensic Chronology
              </span>
              <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">
                Showing {filteredExhibits.length} filtered of 6,783 exhibits
              </span>
            </div>

            <div className="flex items-center gap-3 text-xs font-mono text-slate-500">
              <button
                onClick={() => setShowFieldConfig(!showFieldConfig)}
                className={`flex items-center gap-1 px-1.5 py-0.5 rounded transition cursor-pointer ${
                  showFieldConfig ? 'bg-blue-100 text-blue-800' : 'hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <span className="material-symbols-outlined text-[15px]">tune</span>
                Configure Fields
              </button>

              <button
                onClick={() => setSortAsc(!sortAsc)}
                className="hover:text-slate-900 flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-slate-100 transition cursor-pointer"
                title="Toggle sort direction"
              >
                <span className="material-symbols-outlined text-[15px]">swap_vert</span>
                {sortAsc ? 'Chronological Ascending' : 'Chronological Descending'}
              </button>
            </div>
          </div>

          {/* Quick Field Configuration Pill Bar */}
          {showFieldConfig && (
            <div className="p-2 bg-slate-50 border border-slate-200 rounded flex items-center gap-3 text-xs font-mono text-slate-600 flex-wrap">
              <span className="text-[10px] font-bold uppercase text-slate-400">Toggle Columns:</span>
              <label className="flex items-center gap-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={visibleFields.utcTime}
                  onChange={(e) => setVisibleFields({ ...visibleFields, utcTime: e.target.checked })}
                  className="rounded text-blue-700"
                />
                UTC Drift
              </label>
              <label className="flex items-center gap-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={visibleFields.telemetry}
                  onChange={(e) => setVisibleFields({ ...visibleFields, telemetry: e.target.checked })}
                  className="rounded text-blue-700"
                />
                Telemetry Tag
              </label>
              <label className="flex items-center gap-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={visibleFields.host}
                  onChange={(e) => setVisibleFields({ ...visibleFields, host: e.target.checked })}
                  className="rounded text-blue-700"
                />
                Host Entity
              </label>
              <label className="flex items-center gap-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={visibleFields.custody}
                  onChange={(e) => setVisibleFields({ ...visibleFields, custody: e.target.checked })}
                  className="rounded text-blue-700"
                />
                BSA 63 Custody
              </label>
            </div>
          )}

          {/* Precision Ledger Table */}
          <div className="overflow-x-auto w-full border border-slate-200 rounded">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-100/90 text-slate-600 font-mono text-[10px] uppercase tracking-wider border-b border-slate-200">
                  <th className="py-2.5 px-3 font-semibold w-16 text-center">Exhibit</th>
                  <th className="py-2.5 px-3 font-semibold w-48">Timestamp (IST / UTC)</th>
                  {visibleFields.telemetry && <th className="py-2.5 px-3 font-semibold w-24">Telemetry</th>}
                  {visibleFields.host && <th className="py-2.5 px-3 font-semibold w-36">Host / Node Entity</th>}
                  <th className="py-2.5 px-3 font-semibold">Laboratory Findings &amp; Corroborated Evidence</th>
                  {visibleFields.custody && <th className="py-2.5 px-3 font-semibold w-32 text-right">BSA 63 Custody</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 font-sans text-xs">
                {filteredExhibits.map((item) => {
                  const isSelected = item.id === activeExhibit.id;

                  // Styling tokens matching the reference table
                  const telemetryBadge = {
                    'CDR-CELL': 'bg-emerald-50 text-emerald-800 border-emerald-200',
                    'EVTX-SYS': isSelected ? 'bg-blue-100 text-blue-900 border-blue-300' : 'bg-blue-50 text-blue-800 border-blue-200',
                    'PCAP-WIRE': 'bg-sky-50 text-sky-800 border-sky-200',
                    'UPI-CORE': 'bg-amber-100 text-amber-900 border-amber-300',
                    'AUDITD-SSH': 'bg-slate-100 text-slate-700 border-slate-300',
                  }[item.telemetry];

                  return (
                    <tr
                      key={item.id}
                      onClick={() => setSelectedExhibitId(item.id)}
                      className={`cursor-pointer transition ${
                        isSelected
                          ? 'bg-blue-50/70 border-l-4 border-l-blue-700 shadow-2xs'
                          : item.telemetry === 'UPI-CORE'
                          ? 'hover:bg-amber-50/50 bg-amber-50/20'
                          : 'hover:bg-slate-50/80'
                      }`}
                    >
                      {/* Exhibit ID */}
                      <td
                        className={`py-2.5 px-3 font-mono text-[11px] font-semibold text-center ${
                          isSelected ? 'bg-blue-100/50 text-blue-800 font-bold' : 'bg-slate-50/50 text-slate-500'
                        }`}
                      >
                        <div className="flex items-center justify-center gap-1">
                          {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-blue-700"></span>}
                          {item.id}
                        </div>
                      </td>

                      {/* Timestamp */}
                      <td className="py-2.5 px-3 font-mono text-[11px] whitespace-nowrap">
                        <div className={`font-medium ${isSelected ? 'font-bold text-blue-800' : 'text-slate-800'}`}>
                          {item.timestampIST}
                        </div>
                        {visibleFields.utcTime && (
                          <div className={`text-[10px] ${isSelected ? 'text-blue-700' : 'text-slate-400'}`}>
                            {item.timestampUTC}
                          </div>
                        )}
                      </td>

                      {/* Telemetry Tag */}
                      {visibleFields.telemetry && (
                        <td className="py-2.5 px-3">
                          <span className={`px-2 py-0.5 rounded-sm font-mono text-[10px] font-semibold border inline-block ${telemetryBadge}`}>
                            {item.telemetry}
                          </span>
                        </td>
                      )}

                      {/* Host */}
                      {visibleFields.host && (
                        <td
                          className={`py-2.5 px-3 font-mono text-[11px] whitespace-nowrap ${
                            isSelected ? 'font-bold text-blue-800' : 'text-slate-700'
                          }`}
                        >
                          {item.hostEntity}
                        </td>
                      )}

                      {/* Findings & Evidence */}
                      <td className="py-2.5 px-3">
                        <div
                          className={`font-serif ${
                            isSelected
                              ? 'font-semibold text-slate-950'
                              : item.telemetry === 'UPI-CORE'
                              ? 'font-semibold text-amber-950'
                              : 'font-medium text-slate-900'
                          }`}
                        >
                          {item.title}
                        </div>
                        <div
                          className={`text-[11px] font-mono truncate max-w-md ${
                            isSelected
                              ? 'text-slate-700 font-medium'
                              : item.telemetry === 'UPI-CORE'
                              ? 'text-amber-900'
                              : 'text-slate-500'
                          }`}
                          title={item.corroboratedEvidence}
                        >
                          {item.corroboratedEvidence}
                        </div>
                      </td>

                      {/* BSA 63 Custody Seal */}
                      {visibleFields.custody && (
                        <td className="py-2.5 px-3 text-right whitespace-nowrap">
                          {item.custodyType === 'fips' ? (
                            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-blue-800 font-bold bg-blue-100/80 px-1.5 py-0.5 rounded border border-blue-300">
                              <span className="material-symbols-outlined text-[13px]">lock</span> {item.custodyStatus}
                            </span>
                          ) : item.custodyType === 'flagged' ? (
                            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-amber-800 font-bold bg-amber-100 px-1.5 py-0.5 rounded border border-amber-300">
                              <span className="material-symbols-outlined text-[13px]">warning</span> {item.custodyStatus}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-700 font-medium bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span> {item.custodyStatus}
                            </span>
                          )}
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Table Scientific Footer & Chrono Ledger Paging */}
          <div className="flex items-center justify-between pt-1 font-mono text-[11px] text-slate-500 flex-wrap gap-2">
            <div className="flex items-center gap-3">
              <span>Displaying Range Index: 1 - {filteredExhibits.length} of 6,783 events</span>
              <span className="text-slate-300">|</span>
              <span>Atomic Drift Variance: &lt;0.0002 ms</span>
              <span className="text-slate-300">|</span>
              <span className="text-emerald-700 font-medium flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                Chain Intact: 100% Bitstream Match
              </span>
            </div>

            <div className="flex items-center gap-1">
              <button className="px-2 py-1 bg-slate-100 rounded text-slate-400 cursor-not-allowed">
                Previous
              </button>
              <span className="px-2 py-0.5 bg-white border border-slate-200 rounded font-semibold text-slate-800">
                Page 1 / 1,357
              </span>
              <button className="px-2 py-1 bg-white hover:bg-slate-100 border border-slate-200 rounded text-slate-700 cursor-pointer">
                Next
              </button>
            </div>
          </div>
        </section>

        {/* RIGHT 30% (4 Cols): Exhibit Physical & Cryptographic Provenance Pane */}
        <aside className="col-span-12 xl:col-span-4 bg-white rounded border border-slate-200 shadow-2xs p-4 flex flex-col gap-3.5 sticky top-16">
          {/* Provenance Card Formal Header */}
          <div className="flex items-start justify-between border-b border-slate-200 pb-2.5">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-1.5 py-0.5 rounded bg-blue-100 text-blue-800 font-mono text-[10px] font-bold border border-blue-200">
                  EXHIBIT {activeExhibit.id}
                </span>
                <span className="text-[10px] font-mono text-slate-400">CLASS: FORENSIC ARTIFACT</span>
              </div>
              <h2 className="font-serif font-bold text-base text-slate-900 mt-1">
                {activeExhibit.title.includes(':') ? activeExhibit.title.split(':')[0] + ' Provenance' : activeExhibit.title}
              </h2>
              <div className="text-[11px] font-mono text-slate-500">
                Atomic Time: 2026-03-24T{activeExhibit.timestampIST.slice(0, 12)}+05:30
              </div>
            </div>

            {/* Hypothesis Pinning Control */}
            <button
              onClick={() => onLinkHypothesis(activeExhibit)}
              className="px-2.5 py-1 rounded bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 font-sans text-xs font-semibold flex items-center gap-1 transition cursor-pointer"
              title="Pin this artifact to Hypothesis Studio"
            >
              <span className="material-symbols-outlined text-[15px]">bookmark_add</span>
              Link to Hypothesis
            </button>
          </div>

          {/* Structured Laboratory Metadata Table */}
          <div className="bg-slate-50/80 rounded border border-slate-200 p-2.5 flex flex-col gap-1.5 text-xs font-mono">
            <div className="flex items-center justify-between py-1 border-b border-slate-200/60">
              <span className="text-slate-500">Subject Process</span>
              <span className="font-bold text-slate-900">{activeExhibit.provenance.subjectProcess}</span>
            </div>
            <div className="flex items-center justify-between py-1 border-b border-slate-200/60">
              <span className="text-slate-500">Process Identifier</span>
              <span className="text-slate-800">{activeExhibit.provenance.pid}</span>
            </div>
            <div className="flex items-center justify-between py-1 border-b border-slate-200/60">
              <span className="text-slate-500">Parent Process</span>
              <span className="text-slate-800">{activeExhibit.provenance.parentProcess}</span>
            </div>
            <div className="flex items-center justify-between py-1 border-b border-slate-200/60">
              <span className="text-slate-500">Security Principal</span>
              <span className="font-bold text-red-700 bg-red-50 px-1 rounded border border-red-200">
                {activeExhibit.provenance.securityPrincipal}
              </span>
            </div>
            <div className="flex items-center justify-between py-1 border-b border-slate-200/60">
              <span className="text-slate-500">Token Integrity Level</span>
              <span className="text-slate-800">{activeExhibit.provenance.tokenIntegrity}</span>
            </div>
            <div className="flex items-center justify-between py-1">
              <span className="text-slate-500">Target Host FQDN</span>
              <span className="text-blue-800 font-semibold">{activeExhibit.provenance.targetHostFQDN}</span>
            </div>
          </div>

          {/* Telemetry Hex / Command-Line Spectrogram Box */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold">
                Decoded Execution Payload
              </span>
              <button
                onClick={handleCopyPayload}
                className="font-mono text-[10px] text-slate-600 hover:text-blue-800 flex items-center gap-1 bg-slate-100 hover:bg-slate-200 px-1.5 py-0.5 rounded transition cursor-pointer"
              >
                <span className="material-symbols-outlined text-[13px]">
                  {copiedPayload ? 'check' : 'content_copy'}
                </span>
                {copiedPayload ? 'Copied' : 'Copy Raw'}
              </button>
            </div>

            {/* Terminal-Style Scientific Monospace Dump */}
            <div className="bg-slate-900 text-slate-200 p-2.5 rounded font-mono text-[11px] leading-relaxed border border-slate-800 overflow-x-auto select-all max-h-24">
              <span className="text-blue-400">{activeExhibit.provenance.decodedPayload.slice(0, 52)}</span>
              <span className="text-amber-300"> {activeExhibit.provenance.decodedPayload.slice(52, 90)}</span>
              <span className="text-emerald-400"> {activeExhibit.provenance.decodedPayload.slice(90)}</span>
            </div>
          </div>

          {/* NIST / FIPS 180-4 Cryptographic Bitstream Verification Card */}
          <div className="bg-white rounded border border-slate-200 p-2.5 flex flex-col gap-1.5 shadow-2xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[15px] text-emerald-700">verified</span>
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-700 font-bold">
                  NIST FIPS 180-4 SHA-256 Digest
                </span>
              </div>
              <span className="font-mono text-[9px] bg-emerald-50 text-emerald-800 px-1.5 py-0.2 rounded border border-emerald-200 font-semibold">
                NSRL KNOWN SYSTEM
              </span>
            </div>
            <div className="font-mono text-[10px] text-slate-700 bg-slate-50 p-2 rounded border border-slate-200 break-all select-all font-medium leading-relaxed">
              {activeExhibit.provenance.sha256Digest}
            </div>
            <div className="flex items-center justify-between text-[9px] font-mono text-slate-500 pt-0.5">
              <span>Merkle Leaf Root: {activeExhibit.provenance.merkleLeafRoot}</span>
              <span className="text-emerald-700 font-semibold">{activeExhibit.provenance.knownMatch}</span>
            </div>
          </div>

          {/* Legal Chain of Custody & BSA Section 63 Admissibility */}
          <div className="bg-slate-50/90 rounded border border-slate-200 p-2.5 flex flex-col gap-1 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-serif font-bold text-slate-900 text-xs">BSA Sec 63 Legal Chain of Custody</span>
              <span className="font-mono text-[9px] text-blue-800 font-semibold bg-blue-50 px-1 rounded border border-blue-200">
                Sec 63(4) Certified
              </span>
            </div>
            <div className="font-mono text-[11px] text-slate-700 pt-0.5">
              Physical Image: <span className="font-bold text-slate-900">{activeExhibit.provenance.physicalImage}</span>
            </div>
            <div className="text-[11px] text-slate-600 font-serif leading-tight">
              Acquired via Tableau T8u Hardware Write-Blocker by <span className="font-semibold text-slate-800">Insp. R. Verma (CERT-In Emp# 942)</span>.
            </div>
            <div className="text-[10px] font-mono text-slate-400 mt-0.5">
              Certificate Hash Record: <span className="text-slate-600 font-semibold">{activeExhibit.provenance.certHashRecord}</span>
            </div>
          </div>

          {/* Analytical Pivot Actions */}
          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              onClick={() => onNavigate('attack-graph')}
              className="h-8 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 rounded font-sans text-xs font-semibold flex items-center justify-center gap-1.5 transition shadow-2xs cursor-pointer"
            >
              <span className="material-symbols-outlined text-[15px] text-blue-800">hub</span>
              Pivot in Graph
            </button>

            <button
              onClick={() => onOpenVolatiles(activeExhibit)}
              className="h-8 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 rounded font-sans text-xs font-semibold flex items-center justify-center gap-1.5 transition shadow-2xs cursor-pointer"
            >
              <span className="material-symbols-outlined text-[15px] text-slate-600">memory</span>
              Volatiles Dump
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};
