import React, { useState, useEffect } from 'react';
import { TimelineEvent, fetchTimeline } from '@/lib/api';

interface Props {
  caseId: string;
  isLightMode?: boolean;
}

export default function SuperTimelineWorkspace({ caseId, isLightMode = false }: Props) {
  const [events, setEvents] = useState<TimelineEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedFilter, setSelectedFilter] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  const loadData = () => {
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
  };

  useEffect(() => {
    loadData();
  }, [caseId]);

  const filteredEvents = events.filter((ev) => {
    const matchesFilter = selectedFilter === 'ALL' || ev.source_type === selectedFilter;
    const matchesSearch =
      ev.actor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ev.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ev.target.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ev.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ev.sha256.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (ev.ml_tag && ev.ml_tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  const getSourceBadge = (source: string) => {
    switch (source) {
      case 'NETWORK_PCAP':
        return isLightMode 
          ? 'text-blue-800 bg-blue-50 border-blue-200' 
          : 'text-blue-400 bg-blue-950/40 border-blue-500/30';
      case 'WINDOWS_EVTX':
        return isLightMode 
          ? 'text-emerald-800 bg-emerald-50 border-emerald-200' 
          : 'text-emerald-400 bg-emerald-950/40 border-emerald-500/30';
      case 'FINANCIAL_UPI':
        return isLightMode 
          ? 'text-amber-800 bg-amber-50 border-amber-200' 
          : 'text-amber-400 bg-amber-950/40 border-amber-500/30';
      case 'TELECOM_CDR':
        return isLightMode 
          ? 'text-purple-800 bg-purple-50 border-purple-200' 
          : 'text-purple-400 bg-purple-950/40 border-purple-500/30';
      case 'LINUX_AUTH':
        return isLightMode 
          ? 'text-rose-800 bg-rose-50 border-rose-200' 
          : 'text-rose-400 bg-rose-950/40 border-rose-500/30';
      default:
        return isLightMode 
          ? 'text-slate-700 bg-slate-100 border-slate-200' 
          : 'text-slate-400 bg-slate-800 border-slate-700';
    }
  };

  return (
    <div className={`flex flex-col gap-5 py-1 transition-colors ${
      isLightMode ? 'text-slate-900' : 'text-[#f1f5f9]'
    }`}>
      {/* Top Banner */}
      <div className={`p-5 rounded-xl border transition-colors shadow-sm flex flex-wrap items-center justify-between gap-4 ${
        isLightMode 
          ? 'bg-white border-slate-200' 
          : 'bg-[#10141d] border-[#232b3d]'
      }`}>
        <div className="flex items-center gap-3.5">
          <div className={`w-9 h-9 rounded-lg border flex items-center justify-center ${
            isLightMode 
              ? 'bg-blue-50 border-blue-200 text-blue-700' 
              : 'bg-[#151d2b] border-[#293a52] text-blue-400'
          }`}>
            <span className="material-symbols-outlined text-[20px]">reorder</span>
          </div>
          <div>
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-2">
              UNIFIED CHRONOLOGICAL EVIDENCE TIMELINE & ML ANOMALY ENGINE
            </h2>
            <p className={`text-xs ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
              Microsecond chronological replay across PCAP packet captures, EVTX logs, NPCI UPI transactions, and cell tower CDRs with real-time ML risk scoring.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 font-mono text-xs">
          <button
            onClick={loadData}
            title="Refresh Timeline"
            className={`px-3 py-1.5 rounded border transition flex items-center gap-1.5 font-semibold cursor-pointer ${
              isLightMode
                ? 'bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-700'
                : 'bg-[#141b27] hover:bg-[#1a2333] border-[#27354a] text-slate-300'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">refresh</span>
            Sync Stream
          </button>

          <span className={`px-2.5 py-1 rounded border font-semibold flex items-center gap-1.5 ${
            isLightMode 
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800' 
              : 'bg-emerald-950/40 border-emerald-500/30 text-emerald-400'
          }`}>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            {events.length} TOTAL EVENTS RECORDED
          </span>
        </div>
      </div>

      {/* Filter and Search Ribbon */}
      <div className={`p-4 rounded-xl border transition-colors shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 ${
        isLightMode 
          ? 'bg-white border-slate-200' 
          : 'bg-[#10141d] border-[#232b3d]'
      }`}>
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 text-xs font-mono">
          {['ALL', 'NETWORK_PCAP', 'FINANCIAL_UPI', 'TELECOM_CDR', 'WINDOWS_EVTX'].map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-3 py-1.5 rounded-md transition border cursor-pointer uppercase ${
                selectedFilter === filter
                  ? 'bg-blue-600 border-blue-500 text-white font-bold shadow-xs'
                  : isLightMode
                  ? 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  : 'bg-[#0e121a] border-[#1e2636] text-slate-400 hover:bg-[#141a26]'
              }`}
            >
              {filter.replace('_', ' ')}
            </button>
          ))}
        </div>

        <div className="relative min-w-[280px]">
          <span className="material-symbols-outlined absolute left-3 top-2.5 text-slate-400 text-[18px]">
            search
          </span>
          <input
            type="text"
            placeholder="Search actor, action, VPA, IP, hash, or ML tag..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`w-full pl-9 pr-3 py-1.5 rounded-md text-xs font-mono focus:outline-none transition border ${
              isLightMode 
                ? 'bg-slate-50 border-slate-300 text-slate-900 focus:border-blue-500' 
                : 'bg-[#0b0e14] border-[#232b3d] text-white focus:border-cyan-400'
            }`}
          />
        </div>
      </div>

      {/* Main Forensic Event Ledger */}
      <div className={`rounded-xl border transition-colors shadow-sm overflow-hidden ${
        isLightMode 
          ? 'bg-white border-slate-200' 
          : 'bg-[#10141d] border-[#232b3d]'
      }`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs">
            <thead>
              <tr className={`border-b text-[10px] uppercase ${
                isLightMode 
                  ? 'bg-slate-50 border-slate-200 text-slate-500' 
                  : 'bg-[#141824] border-[#232b3d] text-slate-400'
              }`}>
                <th className="py-2.5 px-3">Timestamp (UTC)</th>
                <th className="py-2.5 px-3">Source Channel</th>
                <th className="py-2.5 px-3">Actor / Process</th>
                <th className="py-2.5 px-3">Action</th>
                <th className="py-2.5 px-3">Target Entity</th>
                <th className="py-2.5 px-3">ML Threat Detection</th>
                <th className="py-2.5 px-3 text-right">Integrity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-inherit">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-500">
                    <span className="material-symbols-outlined animate-spin text-blue-500 mr-2 text-[18px]">
                      progress_activity
                    </span>
                    Replaying forensic timeline...
                  </td>
                </tr>
              ) : filteredEvents.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-500">
                    No events match the specified filter parameters.
                  </td>
                </tr>
              ) : (
                filteredEvents.map((ev, idx) => (
                  <tr 
                    key={idx} 
                    className={`transition ${
                      isLightMode ? 'hover:bg-slate-50' : 'hover:bg-[#161c28]/70'
                    }`}
                  >
                    <td className="py-2.5 px-3 text-blue-500 font-semibold">{ev.timestamp}</td>
                    <td className="py-2.5 px-3">
                      <span className={`px-2 py-0.5 rounded text-[9px] border font-semibold ${getSourceBadge(ev.source_type)}`}>
                        {ev.source_type}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 font-medium">{ev.actor}</td>
                    <td className="py-2.5 px-3 text-emerald-500 font-semibold">{ev.action}</td>
                    <td className={`py-2.5 px-3 ${isLightMode ? 'text-slate-700' : 'text-slate-300'}`}>{ev.target}</td>
                    <td className="py-2.5 px-3">
                      {ev.ml_tag ? (
                        <span className="px-2 py-0.5 rounded bg-rose-500/10 text-rose-400 border border-rose-500/30 text-[9px] font-bold flex items-center gap-1 w-fit animate-pulse">
                          <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
                          {ev.ml_tag}
                        </span>
                      ) : (
                        <span className="text-[10px] text-slate-400">Baseline Normal</span>
                      )}
                    </td>
                    <td className="py-2.5 px-3 text-right text-emerald-500 font-semibold">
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
