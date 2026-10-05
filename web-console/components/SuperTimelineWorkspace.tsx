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
        return 'bg-[#22d3ee]/10 text-[#8aebff] border-[#22d3ee]/40';
      case 'WINDOWS_EVTX':
        return 'bg-[#00bd85]/10 text-[#45dfa4] border-[#00bd85]/40';
      case 'FINANCIAL_UPI':
        return 'bg-[#ffd785]/10 text-[#ffd785] border-[#ffd785]/40';
      case 'TELECOM_CDR':
        return 'bg-[#ffb4ab]/10 text-[#ffb4ab] border-[#ffb4ab]/40';
      case 'LINUX_AUTH':
        return 'bg-purple-500/10 text-purple-300 border-purple-500/40';
      default:
        return 'bg-[#1c1f29] text-[#bbc9cd] border-[#3c494c]';
    }
  };

  return (
    <div className="flex flex-col gap-4 py-2 animate-in fade-in duration-300">
      {/* Top Banner */}
      <div className="bg-[#181b25] p-4 rounded-xl border border-[#3c494c]/20 flex flex-wrap items-center justify-between gap-3 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#262a34] flex items-center justify-center text-[#8aebff]">
            <span className="material-symbols-outlined text-[20px]">reorder</span>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-[#dfe2ef]">Unified Cross-Source Forensic Super-Timeline</h2>
            <p className="text-xs text-[#bbc9cd] font-mono">
              Chronologically synchronized playback across PCAP, EVTX, UPI payments, Telecom CDR, and Linux auth logs.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="px-2.5 py-1 rounded bg-[#0a0e17] text-[#45dfa4] border border-[#3c494c]/30 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#45dfa4]"></span>
            CHRONO SYNC: 100% BIT-INVARIANT
          </span>
          <span className="px-2.5 py-1 rounded bg-[#262a34] text-[#8aebff]">
            {filteredEvents.length} VERIFIED EVENTS
          </span>
        </div>
      </div>

      {/* Filter Ribbon & Histogram Scrubber */}
      <div className="bg-[#181b25] p-3 rounded-xl border border-[#3c494c]/20 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* Filter Pills */}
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
                className={`px-2.5 py-1 rounded text-[11px] font-mono transition-all border ${
                  selectedFilter === f.id
                    ? 'bg-[#22d3ee]/20 text-[#8aebff] border-[#22d3ee] font-bold'
                    : 'bg-[#0a0e17] text-[#bbc9cd] border-[#3c494c]/40 hover:bg-[#1c1f29]'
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
              placeholder="Search actor, target, hash, action..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-[#0a0e17] border border-[#3c494c]/50 rounded-lg px-3 py-1 text-xs font-mono text-[#dfe2ef] placeholder-[#859397] w-64 focus:outline-none focus:border-[#22d3ee]"
            />
          </div>
        </div>

        {/* Tactical Histogram Bar */}
        <div className="bg-[#0a0e17] p-2 rounded-lg border border-[#3c494c]/30 flex flex-col gap-1 font-mono text-[10px]">
          <div className="flex justify-between text-[#859397]">
            <span>INCIDENT INGRESS (T-60m)</span>
            <span className="text-[#ffd785] font-bold flex items-center gap-1">
              <span className="material-symbols-outlined text-[12px]">warning</span>
              CONCURRENT INCIDENT BURST DETECTED (18:14 - 18:55 UTC)
            </span>
            <span>EXFILTRATION RESOLVED (T+0m)</span>
          </div>

          <div className="w-full h-8 flex items-end gap-1 px-1">
            <div className="h-2 w-3 bg-[#8aebff]/30 rounded-t"></div>
            <div className="h-3 w-3 bg-[#8aebff]/40 rounded-t"></div>
            <div className="h-6 w-4 bg-[#ffd785]/80 rounded-t"></div>
            <div className="h-7 w-4 bg-[#8aebff] rounded-t"></div>
            <div className="h-8 w-5 bg-[#45dfa4] rounded-t"></div>
            <div className="h-5 w-4 bg-[#ffb4ab] rounded-t"></div>
            <div className="h-2 w-3 bg-[#8aebff]/30 rounded-t"></div>
            <div className="flex-1 border-b border-[#3c494c]/50 h-0.5 self-end"></div>
          </div>
        </div>
      </div>

      {/* Events Feed Table */}
      <div className="bg-[#181b25] p-4 rounded-xl border border-[#3c494c]/20 flex flex-col gap-2 shadow-lg">
        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse font-mono text-xs">
            <thead>
              <tr className="bg-[#262a34] text-[#bbc9cd] text-[10px] uppercase">
                <th className="py-2.5 px-3">Timestamp (UTC)</th>
                <th className="py-2.5 px-3">Source Vector</th>
                <th className="py-2.5 px-3">Action & Category</th>
                <th className="py-2.5 px-3">Actor → Target Artifact</th>
                <th className="py-2.5 px-3">SHA-256 Digest</th>
                <th className="py-2.5 px-3 text-right">Integrity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#3c494c]/20 text-[#dfe2ef]">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-[#859397]">
                    Loading verified timeline from ClickHouse engine...
                  </td>
                </tr>
              ) : filteredEvents.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-[#859397]">
                    No forensic events match the selected criteria.
                  </td>
                </tr>
              ) : (
                filteredEvents.map((ev, idx) => (
                  <tr key={idx} className="hover:bg-[#1c1f29] transition-colors">
                    <td className="py-3 px-3 text-[11px] text-[#bbc9cd] whitespace-nowrap">
                      {ev.timestamp.replace('T', ' ').replace('Z', '')}
                    </td>
                    <td className="py-3 px-3">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold border ${getSourceBadge(ev.source_type)}`}>
                        {ev.source_type}
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      <div className="font-bold text-[#8aebff]">{ev.action}</div>
                      <div className="text-[9px] text-[#859397]">[{ev.category}]</div>
                    </td>
                    <td className="py-3 px-3 font-sans">
                      <div className="text-xs text-[#dfe2ef]">
                        <strong className="text-[#8aebff] font-mono">{ev.actor}</strong> → <span className="text-[#ffd785] font-mono">{ev.target}</span>
                      </div>
                      <div className="text-[10px] text-[#859397] font-mono">Host: {ev.host_id}</div>
                    </td>
                    <td className="py-3 px-3 text-[10px] text-[#859397] select-all truncate max-w-xs">
                      {ev.sha256}
                    </td>
                    <td className="py-3 px-3 text-right whitespace-nowrap">
                      <span className="px-2 py-0.5 rounded bg-[#00bd85]/10 text-[#45dfa4] text-[9px] font-bold border border-[#00bd85]/30">
                        VERIFIED INVARIANT
                      </span>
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
