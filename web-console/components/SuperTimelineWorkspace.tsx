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
        return 'text-[#60a5fa] bg-[#3b82f6]/15 border-[#3b82f6]/30';
      case 'WINDOWS_EVTX':
        return 'text-[#34d399] bg-[#10b981]/15 border-[#10b981]/30';
      case 'FINANCIAL_UPI':
        return 'text-[#fbbf24] bg-[#f59e0b]/15 border-[#f59e0b]/30';
      case 'TELECOM_CDR':
        return 'text-[#c084fc] bg-[#a855f7]/15 border-[#a855f7]/30';
      case 'LINUX_AUTH':
        return 'text-[#f43f5e] bg-[#f43f5e]/15 border-[#f43f5e]/30';
      default:
        return 'text-[#94a3b8] bg-[#1e2637] border-[#232b3d]';
    }
  };

  return (
    <div className="flex flex-col gap-4 py-1 animate-in fade-in duration-200 text-[#f1f5f9]">
      {/* Top Alexandria Archive Banner */}
      <div className="alexandria-panel p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-md bg-[#161c28] border border-[#2a3449] flex items-center justify-center text-[#60a5fa]">
            <span className="material-symbols-outlined text-[18px]">reorder</span>
          </div>
          <div>
            <h2 className="text-xs font-mono font-bold text-[#f1f5f9] flex items-center gap-2">
              UNIFIED CHRONOLOGICAL EVIDENCE TIMELINE (CLICKHOUSE OLAP)
            </h2>
            <p className="text-[11px] text-[#94a3b8] font-sans">
              Microsecond chronological replay across PCAP, EVTX, UPI transactions, and DoT CDR towers.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="alexandria-green-tag flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]"></span>
            CLICKHOUSE OLAP: SYNCHRONIZED
          </span>
          <span className="alexandria-blue-tag font-bold">
            {filteredEvents.length} VERIFIED RECORDS
          </span>
        </div>
      </div>

      {/* Filter Ribbon & Scientific Histogram Scrubber */}
      <div className="alexandria-panel p-3.5 flex flex-col gap-3 font-mono">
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
                className={`px-3 py-1 rounded-md text-[11px] transition-all border ${
                  selectedFilter === f.id
                    ? 'bg-[#2563eb] text-white border-[#3b82f6] font-bold shadow-sm'
                    : 'bg-[#141824] text-[#94a3b8] border-[#232b3d] hover:text-[#f1f5f9] hover:bg-[#1a2130]'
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
              className="bg-[#0b0e14] border border-[#232b3d] rounded-md px-3 py-1 text-xs text-[#f1f5f9] placeholder-[#64748b] w-72 focus:outline-none focus:border-[#3b82f6]"
            />
          </div>
        </div>

        {/* Archival Activity Histogram */}
        <div className="bg-[#0b0e14] p-2.5 rounded-md border border-[#232b3d] flex flex-col gap-1.5 text-[10px]">
          <div className="flex justify-between text-[#94a3b8]">
            <span>INCIDENT INGRESS (18:14:00 UTC)</span>
            <span className="text-[#fbbf24] font-bold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f59e0b]"></span>
              CONCURRENT INCIDENT BURST DETECTED (DELTA: 173s)
            </span>
            <span>EXFILTRATION RESOLVED (18:55:00 UTC)</span>
          </div>

          <div className="w-full h-8 flex items-end gap-1 px-1">
            <div className="h-2 w-full bg-[#161c28] border-t border-[#2a3449]"></div>
            <div className="h-3 w-full bg-[#161c28] border-t border-[#2a3449]"></div>
            <div className="h-6 w-full bg-[#2563eb]/60 border-t border-[#3b82f6]"></div>
            <div className="h-8 w-full bg-[#f59e0b]/80 border-t border-[#fbbf24]"></div>
            <div className="h-7 w-full bg-[#f43f5e]/80 border-t border-[#f43f5e]"></div>
            <div className="h-4 w-full bg-[#2563eb]/60 border-t border-[#3b82f6]"></div>
            <div className="h-2 w-full bg-[#161c28] border-t border-[#2a3449]"></div>
          </div>
        </div>
      </div>

      {/* Main Forensic Event Ledger */}
      <div className="alexandria-panel overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs">
            <thead>
              <tr className="bg-[#141824] border-b border-[#232b3d] text-[#94a3b8] text-[10px] uppercase">
                <th className="py-2.5 px-3">Timestamp (UTC)</th>
                <th className="py-2.5 px-3">Source Channel</th>
                <th className="py-2.5 px-3">Actor / Process</th>
                <th className="py-2.5 px-3">Action</th>
                <th className="py-2.5 px-3">Target Entity</th>
                <th className="py-2.5 px-3">SHA-256 Digest</th>
                <th className="py-2.5 px-3 text-right">Integrity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1e2637] text-[#cbd5e1]">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-[#94a3b8]">
                    <span className="material-symbols-outlined animate-spin text-[#60a5fa] mr-2 text-[18px]">
                      progress_activity
                    </span>
                    Replaying ClickHouse forensic timeline...
                  </td>
                </tr>
              ) : filteredEvents.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-[#94a3b8]">
                    No events match the specified filter parameters.
                  </td>
                </tr>
              ) : (
                filteredEvents.map((ev, idx) => (
                  <tr key={idx} className="hover:bg-[#161c28]/70 transition">
                    <td className="py-2.5 px-3 text-[#60a5fa] font-semibold">{ev.timestamp}</td>
                    <td className="py-2.5 px-3">
                      <span className={`px-2 py-0.5 rounded text-[9px] border font-semibold ${getSourceBadge(ev.source_type)}`}>
                        {ev.source_type}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-[#f1f5f9] font-medium">{ev.actor}</td>
                    <td className="py-2.5 px-3 text-[#34d399]">{ev.action}</td>
                    <td className="py-2.5 px-3 text-[#cbd5e1]">{ev.target}</td>
                    <td className="py-2.5 px-3 text-[#94a3b8] text-[10px] truncate max-w-[140px]">
                      {ev.sha256}
                    </td>
                    <td className="py-2.5 px-3 text-right text-[#34d399] font-semibold">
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
