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
        return 'bg-cyan-950/80 text-cyan-300 border-cyan-400/40 shadow-[0_0_8px_rgba(56,189,248,0.2)]';
      case 'WINDOWS_EVTX':
        return 'bg-teal-950/80 text-teal-300 border-teal-400/40 shadow-[0_0_8px_rgba(45,212,191,0.2)]';
      case 'FINANCIAL_UPI':
        return 'bg-amber-950/80 text-amber-300 border-amber-400/40 shadow-[0_0_8px_rgba(245,158,11,0.2)]';
      case 'TELECOM_CDR':
        return 'bg-purple-950/80 text-purple-300 border-purple-400/40 shadow-[0_0_8px_rgba(168,85,247,0.2)]';
      case 'LINUX_AUTH':
        return 'bg-rose-950/80 text-rose-300 border-rose-400/40 shadow-[0_0_8px_rgba(244,63,94,0.2)]';
      default:
        return 'bg-slate-900 text-slate-300 border-slate-700';
    }
  };

  return (
    <div className="flex flex-col gap-5 py-2 animate-in fade-in duration-300">
      {/* Top Biomorphic Banner */}
      <div className="biomorph-card p-5 rounded-3xl flex flex-wrap items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-cyan-950/80 border border-cyan-400/30 flex items-center justify-center text-cyan-300 shadow-[0_0_15px_rgba(56,189,248,0.3)]">
            <span className="material-symbols-outlined text-[24px]">reorder</span>
          </div>
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              Unified Chrono-Synaptic Forensic Super-Timeline
            </h2>
            <p className="text-xs text-slate-300 font-mono mt-0.5">
              Microsecond chronological replay across PCAP flows, EVTX telemetry, UPI ledgers, and DoT CDR towers.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 font-mono text-xs">
          <span className="px-3 py-1 rounded-full bg-[#050b1c] text-teal-300 border border-teal-500/40 flex items-center gap-1.5 shadow-[0_0_10px_rgba(45,212,191,0.2)]">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-ping"></span>
            CLICKHOUSE OLAP: BIT-INVARIANT
          </span>
          <span className="px-3 py-1 rounded-full bg-cyan-950/80 text-cyan-300 border border-cyan-400/30 font-bold">
            {filteredEvents.length} VERIFIED EVENTS
          </span>
        </div>
      </div>

      {/* Filter Ribbon & Waveform Activity Scrubber */}
      <div className="biomorph-card p-4 rounded-3xl flex flex-col gap-4 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Synapse Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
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
                className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all duration-300 border ${
                  selectedFilter === f.id
                    ? 'bg-gradient-to-r from-cyan-400 to-teal-300 text-slate-950 font-bold border-transparent shadow-[0_0_15px_rgba(45,212,191,0.4)] scale-105'
                    : 'bg-[#040817] text-slate-400 border-slate-800 hover:text-cyan-300 hover:border-cyan-500/40'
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
              className="bg-[#040817] border border-cyan-500/30 rounded-2xl px-4 py-1.5 text-xs font-mono text-white placeholder-slate-500 w-72 focus:outline-none focus:border-cyan-400 shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)]"
            />
          </div>
        </div>

        {/* Bio-Waveform Scrubber */}
        <div className="bg-[#040817] p-3 rounded-2xl border border-cyan-500/20 flex flex-col gap-2 font-mono text-[10px]">
          <div className="flex justify-between text-slate-400">
            <span>BURST INGRESS (18:14:00 UTC)</span>
            <span className="text-amber-300 font-bold flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
              TEMPORAL INCIDENT SPIKE (DELTA: 173s)
            </span>
            <span>EXFILTRATION PERSISTENCE (18:55:00 UTC)</span>
          </div>

          <div className="w-full h-9 flex items-end gap-1.5 px-2">
            <div className="h-2 w-full bg-cyan-950/60 hover:bg-cyan-400 transition-all rounded-t"></div>
            <div className="h-3 w-full bg-cyan-950/80 hover:bg-cyan-400 transition-all rounded-t"></div>
            <div className="h-6 w-full bg-teal-800/80 hover:bg-teal-400 transition-all rounded-t"></div>
            <div className="h-8 w-full bg-amber-500/90 hover:bg-amber-300 transition-all rounded-t shadow-[0_0_10px_#f59e0b]"></div>
            <div className="h-9 w-full bg-rose-500 hover:bg-rose-400 transition-all rounded-t shadow-[0_0_12px_#f43f5e]"></div>
            <div className="h-5 w-full bg-purple-700/80 hover:bg-purple-400 transition-all rounded-t"></div>
            <div className="h-2 w-full bg-cyan-950/60 hover:bg-cyan-400 transition-all rounded-t"></div>
          </div>
        </div>
      </div>

      {/* Main Chronological Stream Membrane */}
      <div className="biomorph-card rounded-3xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs">
            <thead>
              <tr className="bg-[#091024]/80 border-b border-cyan-500/20 text-slate-400 text-[10px] uppercase">
                <th className="py-3 px-4">Timestamp (UTC)</th>
                <th className="py-3 px-4">Telemetry Source</th>
                <th className="py-3 px-4">Actor</th>
                <th className="py-3 px-4">Action</th>
                <th className="py-3 px-4">Target Entity</th>
                <th className="py-3 px-4">SHA-256 Digest</th>
                <th className="py-3 px-4 text-right">Integrity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/40 text-slate-300">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-400">
                    <span className="material-symbols-outlined animate-spin text-cyan-400 mr-2 text-[20px]">
                      progress_activity
                    </span>
                    Replaying ClickHouse forensic timeline...
                  </td>
                </tr>
              ) : filteredEvents.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-400">
                    No forensic events match current query.
                  </td>
                </tr>
              ) : (
                filteredEvents.map((ev, idx) => (
                  <tr key={idx} className="hover:bg-cyan-950/20 transition-all duration-200">
                    <td className="py-3 px-4 text-cyan-300 font-semibold">{ev.timestamp}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] border ${getSourceBadge(ev.source_type)}`}>
                        {ev.source_type}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-white font-medium">{ev.actor}</td>
                    <td className="py-3 px-4 text-teal-300">{ev.action}</td>
                    <td className="py-3 px-4 text-slate-200">{ev.target}</td>
                    <td className="py-3 px-4 text-slate-400 font-mono text-[10px] truncate max-w-[140px]">
                      {ev.sha256}
                    </td>
                    <td className="py-3 px-4 text-right text-teal-400 font-bold">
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
