import React from 'react';
import { TabType } from './WorkbenchSidebar';

interface GuideProps {
  activeTab: TabType;
  onNavigate: (tab: TabType) => void;
  onExitDemo: () => void;
}

export default function GuidedDemoBar({ activeTab, onNavigate, onExitDemo }: GuideProps) {
  const steps: Array<{
    id: TabType;
    number: number;
    title: string;
    description: string;
    tag: string;
    tagColor: string;
  }> = [
    {
      id: 'ingestion',
      number: 1,
      title: 'Non-Destructive Intake',
      description: 'Stream-invariant SHA-256 + BLAKE3 hashing & WORM custody locking.',
      tag: 'ISO/IEC 27037',
      tagColor: 'text-[#8aebff] bg-[#22d3ee]/10 border-[#22d3ee]/30',
    },
    {
      id: 'overview',
      number: 2,
      title: 'Attack Graph & Copilot',
      description: 'Cross-source MITRE ATT&CK correlation with zero-hallucination citations.',
      tag: 'Zero-Hallucination RAG',
      tagColor: 'text-[#45dfa4] bg-[#00bd85]/10 border-[#00bd85]/30',
    },
    {
      id: 'timeline',
      number: 3,
      title: 'Super-Timeline Playback',
      description: 'Microsecond chronological event replay powered by ClickHouse OLAP.',
      tag: 'ClickHouse OLAP',
      tagColor: 'text-[#ffd785] bg-[#ffd785]/10 border-[#ffd785]/30',
    },
    {
      id: 'certificate',
      number: 4,
      title: 'Section 63 BSA Court Cert',
      description: 'Statutory admissibility declaration with court-ready PDF dossier.',
      tag: 'BSA 2023 Sec 63',
      tagColor: 'text-[#45dfa4] bg-[#00bd85]/10 border-[#00bd85]/30',
    },
  ];

  return (
    <div className="w-full bg-[#141824] border border-[#22d3ee]/40 rounded-xl p-3 mb-4 shadow-2xl relative overflow-hidden animate-in fade-in duration-300">
      {/* Top Banner Stripe */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#2b3547]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#22d3ee] animate-ping"></span>
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#8aebff]">
            JUDGE PRESENTATION WALKTHROUGH MODE (4-STEP DEFENSE NARRATIVE)
          </span>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#1c2230] text-[#bbc9cd]">
            Click any step below to drive the pitch
          </span>
        </div>

        <button
          onClick={onExitDemo}
          className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#262a34] hover:bg-[#31353f] text-[#ffb4ab] border border-[#ffb4ab]/30 transition"
        >
          ✕ Exit Demo Mode
        </button>
      </div>

      {/* 4 Steps Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        {steps.map((s) => {
          const isActive = activeTab === s.id;
          return (
            <button
              key={s.id}
              onClick={() => onNavigate(s.id)}
              className={`p-2.5 rounded-lg text-left transition-all border flex flex-col justify-between ${
                isActive
                  ? 'bg-[#1c2436] border-[#22d3ee] shadow-lg shadow-[#22d3ee]/10 ring-1 ring-[#22d3ee]'
                  : 'bg-[#0a0e17] border-[#2b3547] hover:border-[#3c494c] opacity-80 hover:opacity-100'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-[10px] font-mono font-bold px-1.5 py-0.2 rounded ${
                    isActive ? 'bg-[#22d3ee] text-[#00363e]' : 'bg-[#262a34] text-[#8aebff]'
                  }`}>
                    STEP {s.number}
                  </span>
                  <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded border ${s.tagColor}`}>
                    {s.tag}
                  </span>
                </div>
                <div className="text-xs font-semibold text-[#dfe2ef] mb-0.5">
                  {s.title}
                </div>
                <p className="text-[10px] text-[#bbc9cd] leading-tight">
                  {s.description}
                </p>
              </div>

              {isActive && (
                <div className="mt-2 pt-1 border-t border-[#22d3ee]/30 text-[9px] font-mono text-[#45dfa4] flex items-center gap-1 font-semibold">
                  <span>● Active Presentation Stage</span>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
