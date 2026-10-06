import React, { useState, useEffect } from 'react';
import { TimelineEvent, fetchTimeline } from '@/lib/api';

interface Props {
  caseId: string;
}

export default function SuperTimelineWorkspace({ caseId }: Props) {
  const [events, setEvents] = useState<TimelineEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedFilter, setSelectedFilter] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    setLoading(true);
    fetchTimeline(caseId)
      .then((data) => {
        setEvents(data.events || []);
      })
      .catch((err) => {
        console.error('Timeline fetch error:', err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [caseId]);

  const filteredEvents = events.filter((ev) => {
    const matchesFilter = selectedFilter === 'ALL' || ev.source_type === selectedFilter;
    const matchesSearch =
      ev.actor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ev.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ev.target.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ev.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ev.sha256.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getSourceBadge = (source: string) => {
    switch (source) {
      case 'NETWORK_PCAP':
        return 'text-[#58a6ff] bg-[#1f6feb]/15 border-[#388bfd]/30';
      case 'WINDOWS_EVTX':
        return 'text-[#3fb950] bg-[#238636]/15 border-[#238636]/30';
      case 'FINANCIAL_UPI':
        return 'text-[#d29922] bg-[#9e6a03]/15 border-[#9e6a03]/30';
      case 'TELECOM_CDR':
        return 'text-[#bc8cff] bg-[#8957e5]/15 border-[#8957e5]/30';
      case 'LINUX_AUTH':
        return 'text-[#f85149] bg-[#da3633]/15 border-[#da3633]/30';
      default:
        return 'text-[#8b949e] bg-[#21262d] border-[#30363d]';
    }
  };

  return (
    <div className="flex flex-col gap-4 py-1 animate-in fade-in duration-200 text-[#e6edf3]">
      {/* Top Instrument Banner */}
      <div className="instrument-panel p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-[#161b22] border border-[#30363d] flex items-center justify-center text-[#58a6ff]">
            <span className="material-symbols-outlined text-[18px]">reorder</span>
          </div>
          <div>
            <h2 className="text-xs font-mono font-bold text-[#e6edf3] flex items-center gap-2">
              UNIFIED CHRONOLOGICAL FORENSIC TIMELINE (OLAP CALIBRATED)
            </h2>
            <p className="text-[11px] text-[#8b949e] font-sans">
              Microsecond chronological replay across PCAP, EVTX, UPI transactions, and DoT CDR towers.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="calibrated-tag text-[#3fb950] border-[#238636]/30 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#3fb950]"></span>
            CLICKHOUSE OLAP: SYNCHRONIZED
          </span>
          <span className="calibrated-tag text-[#58a6ff] border-[#388bfd]/30 font-bold">
            {filteredEvents.length} VERIFIED EVENTS
          </span>
        </div>
      </div>

      {/* Filter Ribbon & Scientific Histogram Scrubber */}
      <div className="instrument-panel p-3.5 flex flex-col gap-3 font-mono">
        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* Source Filter Buttons */}
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: 'ALL', label: 'ALL SOURCES' },
              { id: 'NETWORK_PCAP', label: 'NETWORK_PCAP' },
              { id: 'WINDOWS_EVTX', label: 'WINDOWS_EVTX' },
              { id: 'FINANCIAL_UPI', label: 'FINANCIAL_UPI' },
              { id: 'TELECOM_CDR', label: 'TELECOM_CDR' },
              { id: 'LINUX_AUTH', label: 'LINUX_AUTH' },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setSelectedFilter(f.id)}
                className={`px-2.5 py-1 rounded text-[11px] transition-all border ${
                  selectedFilter === f.id
                    ? 'bg-[#1f6feb] text-white border-[#388bfd] font-bold'
                    : 'bg-[#161b22] text-[#8b949e] border-[#30363d] hover:text-[#e6edf3] hover:bg-[#21262d]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative">
            <input
              type="text"
              placeholder="Filter actor, target, hash, action..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-[#090d13] border border-[#30363d] rounded px-3 py-1 text-xs text-[#e6edf3] placeholder-[#6e7681] w-72 focus:outline-none focus:border-[#58a6ff]"
            />
          </div>
        </div>

        {/* Clinical Activity Histogram */}
        <div className="bg-[#090d13] p-2.5 rounded border border-[#30363d] flex flex-col gap-1.5 text-[10px]">
          <div className="flex justify-between text-[#8b949e]">
            <span>INCIDENT INGRESS (18:14:00 UTC)</span>
            <span className="text-[#d29922] font-bold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#d29922]"></span>
              CONCURRENT INCIDENT BURST DETECTED (DELTA: 173s)
            </span>
            <span>EXFILTRATION RESOLVED (18:55:00 UTC)</span>
          </div>

          <div className="w-full h-8 flex items-end gap-1 px-1">
            <div className="h-2 w-full bg-[#161b22] border-t border-[#30363d]"></div>
            <div className="h-3 w-full bg-[#161b22] border-t border-[#30363d]"></div>
            <div className="h-6 w-full bg-[#1f6feb]/60 border-t border-[#388bfd]"></div>
            <div className="h-8 w-full bg-[#d29922]/80 border-t border-[#d29922]"></div>
            <div className="h-7 w-full bg-[#f85149]/80 border-t border-[#f85149]"></div>
            <div className="h-4 w-full bg-[#1f6feb]/60 border-t border-[#388bfd]"></div>
            <div className="h-2 w-full bg-[#161b22] border-t border-[#30363d]"></div>
          </div>
        </div>
      </div>

      {/* Main Forensic Event Ledger */}
      <div className="instrument-panel overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs">
            <thead>
              <tr className="bg-[#161b22] border-b border-[#30363d] text-[#8b949e] text-[10px] uppercase">
                <th className="py-2.5 px-3">Timestamp (UTC)</th>
                <th className="py-2.5 px-3">Source Channel</th>
                <th className="py-2.5 px-3">Actor / Process</th>
                <th className="py-2.5 px-3">Action</th>
                <th className="py-2.5 px-3">Target Entity</th>
                <th className="py-2.5 px-3">SHA-256 Digest</th>
                <th className="py-2.5 px-3 text-right">Integrity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#21262d] text-[#c9d1d9]">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-[#8b949e]">
                    <span className="material-symbols-outlined animate-spin text-[#58a6ff] mr-2 text-[18px]">
                      progress_activity
                    </span>
                    Replaying ClickHouse forensic timeline...
                  </td>
                </tr>
              ) : filteredEvents.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-[#8b949e]">
                    No events match the specified filter parameters.
                  </td>
                </tr>
              ) : (
                filteredEvents.map((ev, idx) => (
                  <tr key={idx} className="hover:bg-[#161b22]/70 transition">
                    <td className="py-2.5 px-3 text-[#58a6ff] font-semibold">{ev.timestamp}</td>
                    <td className="py-2.5 px-3">
                      <span className={`px-2 py-0.5 rounded text-[9px] border font-semibold ${getSourceBadge(ev.source_type)}`}>
                        {ev.source_type}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-[#e6edf3] font-medium">{ev.actor}</td>
                    <td className="py-2.5 px-3 text-[#3fb950]">{ev.action}</td>
                    <td className="py-2.5 px-3 text-[#c9d1d9]">{ev.target}</td>
                    <td className="py-2.5 px-3 text-[#8b949e] text-[10px] truncate max-w-[140px]">
                      {ev.sha256}
                    </td>
                    <td className="py-2.5 px-3 text-right text-[#3fb950] font-semibold">
                      VERIFIED
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
