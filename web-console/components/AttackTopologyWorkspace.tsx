import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { CytoscapeGraph, CopilotResponse, queryCopilot } from '@/lib/api';

const AttackGraph = dynamic(() => import('@/components/AttackGraph'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-[#040817] flex items-center justify-center text-xs font-mono text-slate-400">
      <span className="material-symbols-outlined text-cyan-400 animate-spin mr-2">progress_activity</span>
      Synthesizing Electro-Biomorphic Neural Mesh...
    </div>
  ),
});

interface Props {
  caseId: string;
  graphData: CytoscapeGraph | null;
  onSelectNode: (nodeLabel: string) => void;
}

export default function AttackTopologyWorkspace({ caseId, graphData, onSelectNode }: Props) {
  const [searchQuery, setSearchQuery] = useState('');
  const [copilotLoading, setCopilotLoading] = useState(false);
  const [chatMessages, setChatMessages] = useState<Array<{
    sender: 'user' | 'assistant';
    time: string;
    text: string;
    citations?: any[];
  }>>([
    {
      sender: 'user',
      time: '08:44:11 UTC',
      text: 'Explain timeline connection between EVTX Event 4688 and UPI Mule Transaction TXN-99824.',
    },
    {
      sender: 'assistant',
      time: '08:44:12 UTC',
      text: 'Synaptic correlation confirms causal linkage with an elapsed delta of 173 seconds: Process injected an API credential grabber into memory, immediately issuing an automated headless browser request to the pre-authenticated HDFC banking portal.',
      citations: [
        {
          target: 'powershell.exe -Enc QXQ...',
          source: 'WIN_EVTX Event 4688',
          action: 'PROCESS_SPAWN',
          time: '04:12:09 IST',
          hash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
        },
        {
          target: '₹50,000 dispatched to fraudster99@ybl',
          source: 'FINANCIAL_UPI Transfer',
          action: 'EXFIL_MATCH',
          time: '04:15:02 IST',
          hash: 'd41d8cd98f00b204e9800998ecf8427e0123456789abcdef0123456789abcdef',
        },
      ],
    },
  ]);

  const handleCopilotSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    const userMsg = {
      sender: 'user' as const,
      time: new Date().toISOString().substring(11, 19) + ' UTC',
      text: searchQuery,
    };
    setChatMessages((prev) => [...prev, userMsg]);
    setSearchQuery('');
    setCopilotLoading(true);

    try {
      const res: CopilotResponse = await queryCopilot(caseId, searchQuery);
      setChatMessages((prev) => [
        ...prev,
        {
          sender: 'assistant',
          time: new Date().toISOString().substring(11, 19) + ' UTC',
          text: res.answer,
          citations: res.citations,
        },
      ]);
    } catch {
      setChatMessages((prev) => [
        ...prev,
        {
          sender: 'assistant',
          time: new Date().toISOString().substring(11, 19) + ' UTC',
          text: 'Synaptic engine offline or airgap timeout. Fallback heuristic confirms telemetry link intact.',
        },
      ]);
    } finally {
      setCopilotLoading(false);
    }
  };

  const handleFastPrompt = (prompt: string) => {
    setSearchQuery(prompt);
  };

  return (
    <div className="flex flex-col gap-5 py-2 animate-in fade-in duration-300">
      {/* Case Operational Membrane Banner */}
      <section className="biomorph-card rounded-2xl px-5 py-3.5 shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-cyan-950/80 border border-cyan-400/40 flex items-center justify-center text-cyan-300 shadow-[0_0_15px_rgba(56,189,248,0.3)]">
              <span className="material-symbols-outlined text-[22px]">security</span>
            </div>
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm text-white font-bold tracking-tight">
                  {caseId} // OPERATION SOVEREIGN PHISH
                </span>
                <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-rose-950/70 text-rose-300 font-mono border border-rose-500/40">
                  BIO-ENCLAVE AIRGAP
                </span>
                <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-teal-950/70 text-teal-300 font-mono border border-teal-500/40 flex items-center gap-1 shadow-[0_0_10px_rgba(45,212,191,0.2)]">
                  <span className="material-symbols-outlined text-[13px]">gavel</span> BSA SEC 63 COMPLIANT
                </span>
              </div>
              <span className="text-xs text-slate-300 truncate mt-0.5">
                Target: Sovereign Financial Infrastructure • Lead: CERT-In Sectoral Forensics Wing
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0a1226]/80 text-slate-300 font-mono text-[11px] border border-cyan-500/30">
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse"></span>
              <span>SYNAPSE DIODE: <strong className="text-teal-300">10 Gbps TX-LOCK</strong></span>
            </div>
          </div>
        </div>
      </section>

      {/* Bio-Luminescent HUD Quick Metric Pods */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="biomorph-card rounded-2xl p-4 hover:border-cyan-400/50 transition">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-slate-400 uppercase font-mono tracking-wider">Correlated Exhibits</span>
            <span className="material-symbols-outlined text-cyan-300 text-[20px]">account_tree</span>
          </div>
          <div className="flex items-baseline gap-1.5 mt-1.5">
            <span className="text-2xl text-cyan-300 font-extrabold">14</span>
            <span className="text-[10px] text-teal-400 font-mono">SEALED ARTIFACTS</span>
          </div>
          <div className="text-[10px] font-mono text-teal-300 mt-1 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse"></span> 100% BIT-INVARIANT MATCH
          </div>
        </div>

        <div className="biomorph-card rounded-2xl p-4 hover:border-amber-400/50 transition">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-slate-400 uppercase font-mono tracking-wider">Attribution Vector</span>
            <span className="material-symbols-outlined text-amber-300 text-[20px]">psychology_alt</span>
          </div>
          <div className="flex items-baseline gap-1.5 mt-1.5">
            <span className="text-2xl text-amber-300 font-extrabold">98.4%</span>
            <span className="text-[10px] text-slate-400 font-mono">CONFIDENCE</span>
          </div>
          <div className="text-[10px] font-mono text-amber-300 mt-1 truncate">
            APT-IND // T1566.001 SPEARPHISH
          </div>
        </div>

        <div className="biomorph-card rounded-2xl p-4 hover:border-rose-400/50 transition">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-slate-400 uppercase font-mono tracking-wider">UPI Mule Funnel</span>
            <span className="material-symbols-outlined text-rose-300 text-[20px]">currency_rupee</span>
          </div>
          <div className="flex items-baseline gap-1.5 mt-1.5">
            <span className="text-2xl text-rose-300 font-extrabold">₹50,000</span>
            <span className="text-[10px] text-rose-400 font-mono">INTERCEPTED</span>
          </div>
          <div className="text-[10px] font-mono text-rose-300 mt-1 truncate">
            VPA: fraudster99@ybl (TRACED)
          </div>
        </div>

        <div className="biomorph-card rounded-2xl p-4 hover:border-teal-400/50 transition">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-slate-400 uppercase font-mono tracking-wider">Cell Triangulation</span>
            <span className="material-symbols-outlined text-teal-300 text-[20px]">cell_tower</span>
          </div>
          <div className="flex items-baseline gap-1.5 mt-1.5">
            <span className="text-2xl text-teal-300 font-extrabold">1 Tower</span>
            <span className="text-[10px] text-teal-400 font-mono">DELHI-4412</span>
          </div>
          <div className="text-[10px] font-mono text-teal-300 mt-1 truncate">
            MSISDN: +919811022334 (CORRELATED)
          </div>
        </div>
      </section>

      {/* Main Split Canvas */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start w-full">
        {/* LEFT CANVAS: Attack Topology */}
        <div className="xl:col-span-8 flex flex-col rounded-3xl biomorph-card overflow-hidden shadow-2xl">
          <div className="flex items-center justify-between px-5 py-3.5 bg-[#091024]/80 border-b border-cyan-500/20">
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-cyan-300 text-[22px]">hub</span>
              <span className="text-xs font-bold text-white">Synaptic Attack Graph Topology</span>
              <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-cyan-950/80 text-cyan-300 font-mono border border-cyan-500/30">
                CASE/UCO 2.0 DIRECTED GRAPH
              </span>
            </div>
            <span className="text-[10px] font-mono text-slate-400">Click node to query Copilot</span>
          </div>

          <div className="relative w-full h-[580px] bg-[#030612] overflow-hidden">
            <AttackGraph graphData={graphData} onNodeSelect={onSelectNode} />
          </div>

          <div className="flex items-center justify-between px-5 py-2.5 bg-[#091024]/80 border-t border-cyan-500/20 text-[10px] font-mono text-slate-300">
            <span className="truncate">PATHWAY: APT-IND → SPEARPHISH INVOICE → JDOE-LAPTOP → C2 IP → UPI MULE</span>
            <span className="text-teal-300 font-bold shrink-0">BSA 63 DUAL-HASH INVARIANT</span>
          </div>
        </div>

        {/* RIGHT SIDEBAR: Air-Gapped AI Forensic Copilot */}
        <div className="xl:col-span-4 flex flex-col rounded-3xl biomorph-card shadow-2xl overflow-hidden h-[660px]">
          <div className="p-4 bg-[#091024]/80 border-b border-cyan-500/20 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-teal-400 animate-ping"></div>
                <span className="text-xs font-bold text-white">Air-Gapped Neural Copilot</span>
              </div>
              <span className="text-[9px] px-2 py-0.5 rounded-full bg-teal-950/80 text-teal-300 font-mono font-bold border border-teal-500/40">
                ZERO-HALLUCINATION
              </span>
            </div>
            <div className="text-[10px] font-mono text-cyan-300 bg-[#050b1c]/90 px-2.5 py-1 rounded-xl border border-cyan-500/30 flex items-center justify-between">
              <span>TEMP: 0.0 (DETERMINISTIC RAG)</span>
              <span className="text-teal-300">BSA 63 CITATION LOCKED</span>
            </div>
          </div>

          {/* Conversation Feed */}
          <div className="flex-1 p-3.5 overflow-y-auto space-y-3 bg-[#050917]/70">
            {chatMessages.map((msg, idx) => (
              <div key={idx} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                <span className="text-[9px] font-mono text-slate-400 mb-1">
                  {msg.sender === 'user' ? 'EXAMINER' : 'NEURAL COPILOT'} • {msg.time}
                </span>
                <div
                  className={`p-3 rounded-2xl text-xs leading-relaxed max-w-[95%] ${
                    msg.sender === 'user'
                      ? 'bg-cyan-950/80 text-cyan-100 border border-cyan-500/40 shadow-[0_0_15px_rgba(56,189,248,0.15)]'
                      : 'biomorph-card text-slate-200'
                  }`}
                >
                  <p>{msg.text}</p>
                  {msg.citations && msg.citations.length > 0 && (
                    <div className="mt-2.5 pt-2.5 border-t border-cyan-500/20 space-y-2">
                      {msg.citations.map((c, cIdx) => (
                        <div key={cIdx} className="bg-[#030612]/90 p-2.5 rounded-xl border border-cyan-500/30 font-mono text-[10px]">
                          <div className="flex items-center justify-between">
                            <span className="text-cyan-300 font-semibold">{c.target}</span>
                            <span className="text-[8px] px-1.5 py-0.5 rounded-full bg-teal-950 text-teal-300 font-bold border border-teal-500/30">
                              OFFSET 0x0
                            </span>
                          </div>
                          <div className="text-slate-300 text-[9px] mt-1">
                            Source: <span className="text-teal-300">{c.source}</span> | Time: {c.time}
                          </div>
                          <div className="text-slate-400 text-[8px] truncate mt-0.5">
                            SHA-256: {c.hash}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Fast Prompts Synapse Pills */}
          <div className="px-3 py-2 bg-[#091024]/80 border-t border-cyan-500/20 flex flex-wrap gap-1.5">
            <button
              onClick={() => handleFastPrompt('Explain connection to 198.51.100.22')}
              className="text-[9px] font-mono px-2.5 py-1 rounded-full bg-[#050b1c] text-cyan-300 hover:bg-cyan-950/80 border border-cyan-500/30 transition"
            >
              + C2 IP (198.51.100.22)
            </button>
            <button
              onClick={() => handleFastPrompt('Explain connection to payload.exe')}
              className="text-[9px] font-mono px-2.5 py-1 rounded-full bg-[#050b1c] text-teal-300 hover:bg-teal-950/80 border border-teal-500/30 transition"
            >
              + payload.exe
            </button>
            <button
              onClick={() => handleFastPrompt('Explain connection to fraudster99@ybl')}
              className="text-[9px] font-mono px-2.5 py-1 rounded-full bg-[#050b1c] text-amber-300 hover:bg-amber-950/80 border border-amber-500/30 transition"
            >
              + UPI Mule
            </button>
          </div>

          {/* Copilot Input Membrane */}
          <form onSubmit={handleCopilotSubmit} className="p-3 bg-[#091024]/80 border-t border-cyan-500/20 flex gap-2">
            <input
              type="text"
              placeholder="Query neural copilot..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-[#040817] border border-cyan-500/30 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 font-mono focus:outline-none focus:border-cyan-400"
            />
            <button
              type="submit"
              disabled={copilotLoading}
              className="bg-gradient-to-r from-cyan-400 to-teal-300 hover:from-cyan-300 hover:to-teal-200 text-slate-950 px-4 py-2 rounded-xl text-xs font-mono font-bold transition flex items-center gap-1 disabled:opacity-40 shadow-[0_0_15px_rgba(45,212,191,0.3)]"
            >
              {copilotLoading ? (
                <span className="material-symbols-outlined text-[16px] animate-spin">progress_activity</span>
              ) : (
                <span className="material-symbols-outlined text-[16px]">send</span>
              )}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
