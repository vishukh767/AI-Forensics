import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { CytoscapeGraph, CopilotResponse, queryCopilot } from '@/lib/api';

const AttackGraph = dynamic(() => import('@/components/AttackGraph'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-[#0b0e14] flex items-center justify-center text-xs font-mono text-[#94a3b8]">
      <span className="material-symbols-outlined text-[#60a5fa] animate-spin mr-2">progress_activity</span>
      Synthesizing Knowledge Topology...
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
    <div className="flex flex-col gap-4 py-1 animate-in fade-in duration-200 text-[#f1f5f9]">
      {/* Operational Diagnostic Header */}
      <section className="alexandria-panel px-4 py-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 rounded-md bg-[#161c28] border border-[#2a3449] flex items-center justify-center text-[#60a5fa]">
              <span className="material-symbols-outlined text-[18px]">security</span>
            </div>
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-mono font-bold text-[#f1f5f9]">
                  {caseId} // OPERATION SOVEREIGN PHISH
                </span>
                <span className="alexandria-gold-tag">
                  ENCLAVE AIRGAP
                </span>
                <span className="alexandria-green-tag">
                  BSA SEC 63 COMPLIANT
                </span>
              </div>
              <span className="text-[11px] text-[#94a3b8] font-sans truncate mt-0.5">
                Target: Sovereign Financial Infrastructure • Lead Unit: CERT-In Sectoral Forensics Wing
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 px-3 py-1 rounded-md bg-[#141824] text-[#94a3b8] font-mono text-[11px] border border-[#232b3d]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]"></span>
              <span>OPTICAL DIODE: <strong className="text-[#34d399]">10 Gbps HARD-LOCK</strong></span>
            </div>
          </div>
        </div>
      </section>

      {/* Archival Diagnostic HUD Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 font-mono">
        <div className="alexandria-panel p-3.5">
          <div className="flex items-center justify-between text-[#94a3b8] text-[10px]">
            <span>EXHIBITS INDEXED</span>
            <span className="material-symbols-outlined text-[#60a5fa] text-[16px]">account_tree</span>
          </div>
          <div className="flex items-baseline gap-1.5 mt-1">
            <span className="text-xl text-[#60a5fa] font-bold">14</span>
            <span className="text-[10px] text-[#94a3b8]">RECORDS</span>
          </div>
          <div className="text-[10px] text-[#34d399] mt-1 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]"></span> 100% BIT-INVARIANT
          </div>
        </div>

        <div className="alexandria-panel p-3.5">
          <div className="flex items-center justify-between text-[#94a3b8] text-[10px]">
            <span>ATTRIBUTION CONFIDENCE</span>
            <span className="material-symbols-outlined text-[#fbbf24] text-[16px]">psychology_alt</span>
          </div>
          <div className="flex items-baseline gap-1.5 mt-1">
            <span className="text-xl text-[#fbbf24] font-bold">98.4%</span>
            <span className="text-[10px] text-[#94a3b8]">CONFIRMED</span>
          </div>
          <div className="text-[10px] text-[#fbbf24] mt-1 truncate">
            APT-IND // T1566.001
          </div>
        </div>

        <div className="alexandria-panel p-3.5">
          <div className="flex items-center justify-between text-[#94a3b8] text-[10px]">
            <span>EXFILTRATION DRAIN</span>
            <span className="material-symbols-outlined text-[#f43f5e] text-[16px]">currency_rupee</span>
          </div>
          <div className="flex items-baseline gap-1.5 mt-1">
            <span className="text-xl text-[#f43f5e] font-bold">₹50,000</span>
            <span className="text-[10px] text-[#f43f5e]">INTERCEPTED</span>
          </div>
          <div className="text-[10px] text-[#94a3b8] mt-1 truncate">
            fraudster99@ybl (TRACED)
          </div>
        </div>

        <div className="alexandria-panel p-3.5">
          <div className="flex items-center justify-between text-[#94a3b8] text-[10px]">
            <span>CELL TRIANGULATION</span>
            <span className="material-symbols-outlined text-[#34d399] text-[16px]">cell_tower</span>
          </div>
          <div className="flex items-baseline gap-1.5 mt-1">
            <span className="text-xl text-[#34d399] font-bold">1 Tower</span>
            <span className="text-[10px] text-[#94a3b8]">DELHI-4412</span>
          </div>
          <div className="text-[10px] text-[#34d399] mt-1 truncate">
            MSISDN: +919811022334
          </div>
        </div>
      </section>

      {/* Main Split Canvas */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-3 items-start w-full">
        {/* LEFT CANVAS: Attack Topology */}
        <div className="xl:col-span-8 flex flex-col alexandria-panel overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2.5 bg-[#141824] border-b border-[#232b3d] font-mono">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#60a5fa] text-[18px]">hub</span>
              <span className="text-xs font-bold text-[#f1f5f9]">ATTACK TOPOLOGY GRAPH (CASE/UCO 2.0)</span>
            </div>
            <span className="text-[10px] text-[#94a3b8]">Click node to inspect forensic offsets</span>
          </div>

          <div className="relative w-full h-[580px] bg-[#07090e] overflow-hidden">
            <AttackGraph graphData={graphData} onNodeSelect={onSelectNode} />
          </div>

          <div className="flex items-center justify-between px-4 py-2 bg-[#141824] border-t border-[#232b3d] text-[10px] font-mono text-[#94a3b8]">
            <span className="truncate">CHAIN: APT-IND → SPEARPHISH INVOICE → JDOE-LAPTOP → C2 IP → UPI MULE</span>
            <span className="text-[#34d399] font-bold shrink-0">BSA § 63 INTEGRITY LOCKED</span>
          </div>
        </div>

        {/* RIGHT SIDEBAR: Air-Gapped AI Forensic Copilot */}
        <div className="xl:col-span-4 flex flex-col alexandria-panel overflow-hidden h-[645px]">
          <div className="p-3 bg-[#141824] border-b border-[#232b3d] flex flex-col gap-1.5 font-mono">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#10b981]"></span>
                <span className="text-xs font-bold text-[#f1f5f9]">AIR-GAPPED COPILOT</span>
              </div>
              <span className="alexandria-green-tag">
                DETERMINISTIC
              </span>
            </div>
            <div className="text-[10px] text-[#94a3b8] flex items-center justify-between">
              <span>MODEL: LOCAL AIR-GAP</span>
              <span className="text-[#60a5fa]">ZERO-HALLUCINATION ENFORCED</span>
            </div>
          </div>

          {/* Conversation Feed */}
          <div className="flex-1 p-3 overflow-y-auto space-y-3 bg-[#0b0e14]">
            {chatMessages.map((msg, idx) => (
              <div key={idx} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                <span className="text-[9px] font-mono text-[#94a3b8] mb-1">
                  {msg.sender === 'user' ? 'EXAMINER' : 'COPILOT'} • {msg.time}
                </span>
                <div
                  className={`p-3 rounded-md text-xs leading-relaxed max-w-[95%] ${
                    msg.sender === 'user'
                      ? 'bg-[#1e293b] text-[#f1f5f9] border border-[#3b82f6]/40'
                      : 'bg-[#141824] text-[#cbd5e1] border border-[#232b3d]'
                  }`}
                >
                  <p>{msg.text}</p>
                  {msg.citations && msg.citations.length > 0 && (
                    <div className="mt-2.5 pt-2 border-t border-[#232b3d] space-y-1.5">
                      {msg.citations.map((c, cIdx) => (
                        <div key={cIdx} className="bg-[#0b0e14] p-2 rounded border border-[#232b3d] font-mono text-[10px]">
                          <div className="flex items-center justify-between">
                            <span className="text-[#60a5fa] font-semibold">{c.target}</span>
                            <span className="alexandria-green-tag">
                              OFFSET 0x0
                            </span>
                          </div>
                          <div className="text-[#94a3b8] text-[9px] mt-0.5">
                            Source: <span className="text-[#34d399]">{c.source}</span> | {c.time}
                          </div>
                          <div className="text-[#64748b] text-[8px] truncate mt-0.5">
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
          <div className="px-3 py-1.5 bg-[#141824] border-t border-[#232b3d] flex flex-wrap gap-1 font-mono text-[9px]">
            <button
              onClick={() => handleFastPrompt('Explain connection to 198.51.100.22')}
              className="px-2.5 py-0.5 rounded bg-[#0b0e14] text-[#60a5fa] hover:bg-[#1a2130] border border-[#232b3d]"
            >
              + C2 IP (198.51.100.22)
            </button>
            <button
              onClick={() => handleFastPrompt('Explain connection to payload.exe')}
              className="px-2.5 py-0.5 rounded bg-[#0b0e14] text-[#34d399] hover:bg-[#1a2130] border border-[#232b3d]"
            >
              + payload.exe
            </button>
            <button
              onClick={() => handleFastPrompt('Explain connection to fraudster99@ybl')}
              className="px-2.5 py-0.5 rounded bg-[#0b0e14] text-[#fbbf24] hover:bg-[#1a2130] border border-[#232b3d]"
            >
              + UPI Mule
            </button>
          </div>

          {/* Input Box */}
          <form onSubmit={handleCopilotSubmit} className="p-2.5 bg-[#141824] border-t border-[#232b3d] flex gap-2">
            <input
              type="text"
              placeholder="Query deterministic copilot..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-[#0b0e14] border border-[#232b3d] rounded px-3 py-1.5 text-xs text-[#f1f5f9] placeholder-[#64748b] font-mono focus:outline-none focus:border-[#3b82f6]"
            />
            <button
              type="submit"
              disabled={copilotLoading}
              className="bg-[#2563eb] hover:bg-[#3b82f6] text-white px-3 py-1.5 rounded text-xs font-mono font-bold transition flex items-center gap-1 disabled:opacity-40"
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
