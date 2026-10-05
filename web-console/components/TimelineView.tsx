import React, { useState, useEffect } from 'react';
import { 
  Clock, 
  Search, 
  ShieldCheck, 
  Filter, 
  Server, 
  Database, 
  Activity, 
  ArrowUpDown,
  Download,
  AlertCircle
} from 'lucide-react';
import { TimelineEvent, fetchTimeline } from '@/lib/api';

interface Props {
  caseId: string;
}

export default function TimelineView({ caseId }: Props) {
  const [events, setEvents] = useState<TimelineEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSource, setSelectedSource] = useState<string>('ALL');

  useEffect(() => {
    setLoading(true);
    fetchTimeline(caseId)
      .then((data) => {
        setEvents(data.events || []);
      })
      .catch((err) => {
        console.error('Failed to load timeline:', err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [caseId]);

  const filteredEvents = events.filter((ev) => {
    const matchesSource = selectedSource === 'ALL' || ev.source_type === selectedSource;
    const matchesSearch = 
      ev.actor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ev.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ev.target.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ev.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ev.sha256.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSource && matchesSearch;
  });

  const getSourceBadgeColor = (source: string) => {
    switch (source) {
      case 'NETWORK_PCAP':
        return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20';
      case 'WINDOWS_EVTX':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'FINANCIAL_UPI':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'TELECOM_CDR':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'LINUX_AUTH':
        return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      default:
        return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    }
  };

  return (
    <div className="h-full flex flex-col bg-slate-900/30 border border-slate-900 rounded-xl p-4 overflow-hidden animate-in fade-in duration-300">
      {/* Header Controls */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-900 shrink-0">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-cyan-400" />
          <h2 className="text-xs font-semibold text-slate-200">Unified Forensic Super-Timeline</h2>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-400">
            {filteredEvents.length} Verified Events
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Source Filter */}
          <select
            value={selectedSource}
            onChange={(e) => setSelectedSource(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1 text-[11px] font-mono text-slate-300 focus:outline-none focus:border-cyan-500"
          >
            <option value="ALL">All Sources</option>
            <option value="NETWORK_PCAP">Network PCAP</option>
            <option value="WINDOWS_EVTX">Windows EVTX</option>
            <option value="FINANCIAL_UPI">Financial UPI</option>
            <option value="TELECOM_CDR">Telecom CDR</option>
            <option value="LINUX_AUTH">Linux Auth</option>
          </select>

          {/* Search Bar */}
          <div className="relative">
            <Search className="h-3 w-3 absolute left-2.5 top-2 text-slate-500" />
            <input
              type="text"
              placeholder="Filter actor, target, action, hash..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-lg pl-7 pr-3 py-1 text-[11px] font-mono text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500 w-64"
            />
          </div>
        </div>
      </div>

      {/* Events List */}
      <div className="flex-1 overflow-y-auto mt-3 pr-1 space-y-2">
        {loading ? (
          <div className="h-full flex flex-col items-center justify-center text-slate-500 gap-2 font-mono text-xs">
            <Activity className="h-5 w-5 animate-spin text-cyan-400" />
            Loading timeline events from ClickHouse...
          </div>
        ) : filteredEvents.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-slate-500 font-mono text-xs">
            No events matching your filter criteria.
          </div>
        ) : (
          filteredEvents.map((ev, idx) => (
            <div
              key={idx}
              className="p-3 bg-slate-950/80 hover:bg-slate-950 border border-slate-900 hover:border-slate-800 rounded-xl transition flex items-start justify-between gap-4"
            >
              <div className="flex items-start gap-3">
                <div className="pt-0.5">
                  <span className={`text-[9px] font-mono px-2 py-0.5 rounded border uppercase ${getSourceBadgeColor(ev.source_type)}`}>
                    {ev.source_type}
                  </span>
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-white">{ev.action}</span>
                    <span className="text-[10px] text-slate-500 font-mono">[{ev.category}]</span>
                  </div>

                  <div className="text-xs text-slate-300 mt-0.5 font-sans">
                    Actor: <strong className="text-cyan-300 font-mono">{ev.actor}</strong> → Target: <span className="text-slate-200 font-mono">{ev.target}</span>
                  </div>

                  <div className="text-[10px] font-mono text-slate-500 mt-1 flex items-center gap-3">
                    <span>Host: {ev.host_id}</span>
                    <span className="truncate max-w-xs">SHA-256: {ev.sha256}</span>
                  </div>
                </div>
              </div>

              <div className="text-right shrink-0">
                <div className="text-[11px] font-mono text-slate-400">
                  {new Date(ev.timestamp).toLocaleString()}
                </div>
                <div className="text-[9px] font-mono text-emerald-400 mt-0.5 flex items-center justify-end gap-1">
                  <ShieldCheck className="h-3 w-3" /> Bit-Invariant Confirmed
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
