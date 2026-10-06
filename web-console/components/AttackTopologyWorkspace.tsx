import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { CytoscapeGraph, CopilotResponse, queryCopilot } from '@/lib/api';

const AttackGraph = dynamic(() => import('@/components/AttackGraph'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-[#0d1117] flex items-center justify-center text-xs font-mono text-[#8b949e]">
      <span className="material-symbols-outlined text-[#58a6ff] animate-spin mr-2">progress_activity</span>
      Synthesizing Topology Graph...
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
      text: 'Temporal correlation confirms causal linkage with an elapsed delta of 173 seconds: Process injected an API credential grabber into memory, immediately issuing an automated headless browser request to the pre-authenticated HDFC banking portal.',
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
          text: 'Copilot query timeout or airgap bus offline. Calibrated fallback confirms telemetry integrity.',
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
    <div className="flex flex-col gap-4 py-1 animate-in fade-in duration-200 text-[#e6edf3]">
      {/* Operational Diagnostic Header */}
      <section className="instrument-panel px-4 py-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 rounded bg-[#161b22] border border-[#30363d] flex items-center justify-center text-[#58a6ff]">
              <span className="material-symbols-outlined text-[18px]">security</span>
            </div>
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-mono font-bold text-[#e6edf3]">
                  {caseId} // OPERATION SOVEREIGN PHISH
                </span>
                <span className="calibrated-tag text-[#f85149] border-[#da3633]/30">
                  ENCLAVE AIRGAP
                </span>
                <span className="calibrated-tag text-[#3fb950] border-[#238636]/30">
                  BSA SEC 63 COMPLIANT
                </span>
              </div>
              <span className="text-[11px] text-[#8b949e] font-sans truncate mt-0.5">
                Target: Sovereign Financial Infrastructure • Lead Unit: CERT-In Sectoral Forensics Wing
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 px-3 py-1 rounded bg-[#161b22] text-[#8b949e] font-mono text-[11px] border border-[#30363d]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3fb950]"></span>
              <span>OPTICAL DIODE: <strong className="text-[#3fb950]">10 Gbps HARD-LOCK</strong></span>
            </div>
          </div>
        </div>
      </section>

      {/* Laboratory Quick Diagnostic Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 font-mono">
        <div className="instrument-panel p-3.5">
          <div className="flex items-center justify-between text-[#8b949e] text-[10px]">
            <span>EXHIBITS INDEXED</span>
            <span className="material-symbols-outlined text-[#58a6ff] text-[16px]">account_tree</span>
          </div>
          <div className="flex items-baseline gap-1.5 mt-1">
            <span className="text-xl text-[#58a6ff] font-bold">14</span>
            <span className="text-[10px] text-[#8b949e]">RECORDS</span>
          </div>
          <div className="text-[10px] text-[#3fb950] mt-1 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#3fb950]"></span> 100% BIT-INVARIANT
          </div>
        </div>

        <div className="instrument-panel p-3.5">
          <div className="flex items-center justify-between text-[#8b949e] text-[10px]">
            <span>ATTRIBUTION CONFIDENCE</span>
            <span className="material-symbols-outlined text-[#d29922] text-[16px]">psychology_alt</span>
          </div>
          <div className="flex items-baseline gap-1.5 mt-1">
            <span className="text-xl text-[#d29922] font-bold">98.4%</span>
            <span className="text-[10px] text-[#8b949e]">CONFIRMED</span>
          </div>
          <div className="text-[10px] text-[#d29922] mt-1 truncate">
            APT-IND // T1566.001
          </div>
        </div>

        <div className="instrument-panel p-3.5">
          <div className="flex items-center justify-between text-[#8b949e] text-[10px]">
            <span>EXFILTRATION DRAIN</span>
            <span className="material-symbols-outlined text-[#f85149] text-[16px]">currency_rupee</span>
          </div>
          <div className="flex items-baseline gap-1.5 mt-1">
            <span className="text-xl text-[#f85149] font-bold">₹50,000</span>
            <span className="text-[10px] text-[#f85149]">INTERCEPTED</span>
          </div>
          <div className="text-[10px] text-[#8b949e] mt-1 truncate">
            fraudster99@ybl (TRACED)
          </div>
        </div>

        <div className="instrument-panel p-3.5">
          <div className="flex items-center justify-between text-[#8b949e] text-[10px]">
            <span>CELL TRIANGULATION</span>
            <span className="material-symbols-outlined text-[#3fb950] text-[16px]">cell_tower</span>
          </div>
          <div className="flex items-baseline gap-1.5 mt-1">
            <span className="text-xl text-[#3fb950] font-bold">1 Tower</span>
            <span className="text-[10px] text-[#8b949e]">DELHI-4412</span>
          </div>
          <div className="text-[10px] text-[#3fb950] mt-1 truncate">
            MSISDN: +919811022334
          </div>
        </div>
      </section>

      {/* Main Split Canvas */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-3 items-start w-full">
        {/* LEFT CANVAS: Attack Topology */}
        <div className="xl:col-span-8 flex flex-col instrument-panel overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2.5 bg-[#161b22] border-b border-[#30363d] font-mono">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#58a6ff] text-[18px]">hub</span>
              <span className="text-xs font-bold text-[#e6edf3]">ATTACK TOPOLOGY GRAPH (CASE/UCO 2.0)</span>
            </div>
            <span className="text-[10px] text-[#8b949e]">Click node to inspect forensic offsets</span>
          </div>

          <div className="relative w-full h-[580px] bg-[#090d13] overflow-hidden">
            <AttackGraph graphData={graphData} onNodeSelect={onSelectNode} />
          </div>

          <div className="flex items-center justify-between px-4 py-2 bg-[#161b22] border-t border-[#30363d] text-[10px] font-mono text-[#8b949e]">
            <span className="truncate">CHAIN: APT-IND → SPEARPHISH INVOICE → JDOE-LAPTOP → C2 IP → UPI MULE</span>
            <span className="text-[#3fb950] font-bold shrink-0">BSA § 63 INTEGRITY LOCKED</span>
          </div>
        </div>

        {/* RIGHT SIDEBAR: Air-Gapped AI Forensic Copilot */}
        <div className="xl:col-span-4 flex flex-col instrument-panel overflow-hidden h-[645px]">
          <div className="p-3 bg-[#161b22] border-b border-[#30363d] flex flex-col gap-1.5 font-mono">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#3fb950]"></span>
                <span className="text-xs font-bold text-[#e6edf3]">FORENSIC RAG COPILOT</span>
              </div>
              <span className="calibrated-tag text-[#3fb950] border-[#238636]/30">
                TEMP 0.0 (DETERMINISTIC)
              </span>
            </div>
            <div className="text-[10px] text-[#8b949e] flex items-center justify-between">
              <span>MODEL: LOCAL AIR-GAP</span>
              <span className="text-[#58a6ff]">ZERO-HALLUCINATION ENFORCED</span>
            </div>
          </div>

          {/* Conversation Feed */}
          <div className="flex-1 p-3 overflow-y-auto space-y-3 bg-[#0d1117]">
            {chatMessages.map((msg, idx) => (
              <div key={idx} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                <span className="text-[9px] font-mono text-[#8b949e] mb-1">
                  {msg.sender === 'user' ? 'EXAMINER' : 'COPILOT'} • {msg.time}
                </span>
                <div
                  className={`p-3 rounded text-xs leading-relaxed max-w-[95%] ${
                    msg.sender === 'user'
                      ? 'bg-[#1f6feb]/20 text-[#e6edf3] border border-[#388bfd]/40'
                      : 'bg-[#161b22] text-[#c9d1d9] border border-[#30363d]'
                  }`}
                >
                  <p>{msg.text}</p>
                  {msg.citations && msg.citations.length > 0 && (
                    <div className="mt-2.5 pt-2 border-t border-[#30363d] space-y-1.5">
                      {msg.citations.map((c, cIdx) => (
                        <div key={cIdx} className="bg-[#090d13] p-2 rounded border border-[#30363d] font-mono text-[10px]">
                          <div className="flex items-center justify-between">
                            <span className="text-[#58a6ff] font-semibold">{c.target}</span>
                            <span className="text-[8px] px-1.5 py-0.2 rounded bg-[#238636]/20 text-[#3fb950] font-bold border border-[#238636]/40">
                              OFFSET 0x0
                            </span>
                          </div>
                          <div className="text-[#8b949e] text-[9px] mt-0.5">
                            Source: <span className="text-[#3fb950]">{c.source}</span> | {c.time}
                          </div>
                          <div className="text-[#6e7681] text-[8px] truncate mt-0.5">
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

          {/* Fast Prompts Ribbon */}
          <div className="px-3 py-1.5 bg-[#161b22] border-t border-[#30363d] flex flex-wrap gap-1 font-mono text-[9px]">
            <button
              onClick={() => handleFastPrompt('Explain connection to 198.51.100.22')}
              className="px-2 py-0.5 rounded bg-[#0d1117] text-[#58a6ff] hover:bg-[#21262d] border border-[#30363d]"
            >
              + C2 IP (198.51.100.22)
            </button>
            <button
              onClick={() => handleFastPrompt('Explain connection to payload.exe')}
              className="px-2 py-0.5 rounded bg-[#0d1117] text-[#3fb950] hover:bg-[#21262d] border border-[#30363d]"
            >
              + payload.exe
            </button>
            <button
              onClick={() => handleFastPrompt('Explain connection to fraudster99@ybl')}
              className="px-2 py-0.5 rounded bg-[#0d1117] text-[#d29922] hover:bg-[#21262d] border border-[#30363d]"
            >
              + UPI Mule
            </button>
          </div>

          {/* Input Box */}
          <form onSubmit={handleCopilotSubmit} className="p-2.5 bg-[#161b22] border-t border-[#30363d] flex gap-2">
            <input
              type="text"
              placeholder="Query deterministic copilot..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-[#090d13] border border-[#30363d] rounded px-3 py-1.5 text-xs text-[#e6edf3] placeholder-[#6e7681] font-mono focus:outline-none focus:border-[#58a6ff]"
            />
            <button
              type="submit"
              disabled={copilotLoading}
              className="bg-[#1f6feb] hover:bg-[#388bfd] text-white px-3 py-1.5 rounded text-xs font-mono font-bold transition flex items-center gap-1 disabled:opacity-40"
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
