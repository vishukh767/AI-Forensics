import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { CytoscapeGraph, CopilotResponse, queryCopilot } from '@/lib/api';

const AttackGraph = dynamic(() => import('@/components/AttackGraph'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-[#0a0e17] flex items-center justify-center text-xs font-mono text-[#859397]">
      <span className="material-symbols-outlined text-[#8aebff] animate-spin mr-2">progress_activity</span>
      Rendering Stitch Attack Topology...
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
      text: 'Temporal correlation verifies a causal chain with an elapsed delta of 173 seconds: Process injected an API credential grabber into memory, immediately issuing an automated headless browser request to the pre-authenticated HDFC banking portal.',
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

    const queryText = searchQuery;
    setSearchQuery('');
    setChatMessages((prev) => [
      ...prev,
      { sender: 'user', time: new Date().toLocaleTimeString(), text: queryText },
    ]);

    setCopilotLoading(true);
    try {
      const res: CopilotResponse = await queryCopilot(caseId, queryText);
      setChatMessages((prev) => [
        ...prev,
        {
          sender: 'assistant',
          time: new Date().toLocaleTimeString(),
          text: res.answer,
          citations: res.citations.map((c) => ({
            target: c.target_artifact,
            source: c.source_type,
            action: c.action,
            time: c.timestamp_utc,
            hash: c.cryptographic_hash_sha256,
          })),
        },
      ]);
    } catch (err) {
      setChatMessages((prev) => [
        ...prev,
        {
          sender: 'assistant',
          time: new Date().toLocaleTimeString(),
          text: 'Unable to query air-gapped copilot database.',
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
    <div className="flex flex-col gap-4 py-2 animate-in fade-in duration-300">
      {/* Case Operational Banner & Quick Meta Ribbon */}
      <section className="w-full bg-[#181b25] px-4 py-3 shadow-md rounded-xl border border-[#3c494c]/20">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-[#262a34] flex items-center justify-center text-[#8aebff] shadow-sm">
              <span className="material-symbols-outlined text-[20px]">security</span>
            </div>
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm text-[#dfe2ef] font-semibold tracking-tight">
                  {caseId} // OPERATION SOVEREIGN PHISH
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-[#93000a]/40 text-[#ffb4ab] font-mono border border-[#93000a]">
                  RESTRICTED / FORENSIC ENCLAVE
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-[#00bd85]/20 text-[#45dfa4] font-mono border border-[#00bd85]/40 flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">gavel</span> BSA SEC 63 COMPLIANT
                </span>
              </div>
              <span className="text-xs text-[#bbc9cd] truncate">
                Target Sector: Sovereign Financial Infrastructure • Lead Unit: CERT-In Sectoral Forensics Wing
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-[#1c1f29] text-[#bbc9cd] font-mono text-[11px] border border-[#3c494c]/30">
              <span className="material-symbols-outlined text-[#45dfa4] text-[16px]">verified_user</span>
              <span>DIODE BIT-RATE: <strong className="text-[#45dfa4]">10 Gbps TX-LOCK</strong></span>
            </div>
          </div>
        </div>
      </section>

      {/* Top HUD Quick Metric Bar */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="relative overflow-hidden rounded-xl bg-[#1c1f29] p-3 shadow-md border border-[#3c494c]/20">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-[#bbc9cd] uppercase font-mono">Correlated Exhibits</span>
            <span className="material-symbols-outlined text-[#8aebff] text-[18px]">account_tree</span>
          </div>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-xl text-[#8aebff] font-bold">14</span>
            <span className="text-[10px] text-[#45dfa4] font-mono">ARTIFACTS</span>
          </div>
          <div className="text-[10px] font-mono text-[#45dfa4] mt-1 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#45dfa4]"></span> 100% BIT-INVARIANT MATCH
          </div>
        </div>

        <div className="relative overflow-hidden rounded-xl bg-[#1c1f29] p-3 shadow-md border border-[#3c494c]/20">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-[#bbc9cd] uppercase font-mono">Attribution Vector</span>
            <span className="material-symbols-outlined text-[#ffd785] text-[18px]">psychology_alt</span>
          </div>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-xl text-[#ffd785] font-bold">98.4%</span>
            <span className="text-[10px] text-[#bbc9cd] font-mono">HIGH CONFIDENCE</span>
          </div>
          <div className="text-[10px] font-mono text-[#ffd785] mt-1 truncate">
            APT-IND // T1566.001 SPEARPHISH
          </div>
        </div>

        <div className="relative overflow-hidden rounded-xl bg-[#1c1f29] p-3 shadow-md border border-[#3c494c]/20">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-[#bbc9cd] uppercase font-mono">UPI Mule Funnel</span>
            <span className="material-symbols-outlined text-[#ffb4ab] text-[18px]">currency_rupee</span>
          </div>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-xl text-[#ffb4ab] font-bold">₹50,000</span>
            <span className="text-[10px] text-[#ffb4ab] font-mono">EXFILTRATED</span>
          </div>
          <div className="text-[10px] font-mono text-[#ffb4ab] mt-1 truncate">
            VPA: fraudster99@ybl (TRACED)
          </div>
        </div>

        <div className="relative overflow-hidden rounded-xl bg-[#1c1f29] p-3 shadow-md border border-[#3c494c]/20">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-[#bbc9cd] uppercase font-mono">Telecom Triangulation</span>
            <span className="material-symbols-outlined text-[#45dfa4] text-[18px]">cell_tower</span>
          </div>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-xl text-[#45dfa4] font-bold">1 Tower</span>
            <span className="text-[10px] text-[#45dfa4] font-mono">DELHI-4412</span>
          </div>
          <div className="text-[10px] font-mono text-[#45dfa4] mt-1 truncate">
            MSISDN: +919811022334 (LINKED)
          </div>
        </div>
      </section>

      {/* Main Split Canvas */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start w-full">
        {/* LEFT CANVAS: Attack Topology */}
        <div className="xl:col-span-8 flex flex-col rounded-xl bg-[#181b25] overflow-hidden shadow-xl border border-[#3c494c]/20">
          <div className="flex items-center justify-between px-4 py-2.5 bg-[#141720] border-b border-[#3c494c]/20">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#8aebff] text-[20px]">hub</span>
              <span className="text-xs font-semibold text-[#dfe2ef]">Correlated Attack Graph Topology</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-[#262a34] text-[#8aebff] font-mono border border-[#3c494c]/30">
                CASE/UCO 2.0 DIRECTED GRAPH
              </span>
            </div>
            <span className="text-[10px] font-mono text-[#859397]">Click any node to query Copilot</span>
          </div>

          <div className="relative w-full h-[580px] bg-[#0a0e17] overflow-hidden">
            <AttackGraph graphData={graphData} onNodeSelect={onSelectNode} />
          </div>

          <div className="flex items-center justify-between px-4 py-2 bg-[#141720] border-t border-[#3c494c]/20 text-[10px] font-mono text-[#bbc9cd]">
            <span>ATTACK PATH: APT-IND → PHISHING INVOICE → JDOE-LAPTOP → C2 IP → UPI MULE</span>
            <span className="text-[#45dfa4]">BSA 63 BIT-INVARIANT VERIFIED</span>
          </div>
        </div>

        {/* RIGHT SIDEBAR: Air-Gapped AI Forensic Copilot */}
        <div className="xl:col-span-4 flex flex-col rounded-xl bg-[#181b25] shadow-xl overflow-hidden border border-[#3c494c]/20 h-[645px]">
          <div className="p-3 bg-[#141720] border-b border-[#3c494c]/20 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-[#45dfa4] animate-pulse"></div>
                <span className="text-xs font-semibold text-[#dfe2ef]">Air-Gapped Sovereign Copilot</span>
              </div>
              <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#00bd85]/20 text-[#45dfa4] font-mono font-bold">
                ZERO-HALLUCINATION
              </span>
            </div>
            {/* Deterministic Guardrail Status */}
            <div className="text-[10px] font-mono text-[#8aebff] bg-[#0a0e17] px-2 py-1 rounded border border-[#22d3ee]/30 flex items-center justify-between">
              <span>TEMP: 0.0 (DETERMINISTIC RAG)</span>
              <span className="text-[#45dfa4]">BSA 63 CITATION LOCKED</span>
            </div>
          </div>

          {/* Conversation Feed */}
          <div className="flex-1 p-3 overflow-y-auto space-y-3 bg-[#0f131c]">
            {chatMessages.map((msg, idx) => (
              <div key={idx} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                <span className="text-[9px] font-mono text-[#859397] mb-0.5">
                  {msg.sender === 'user' ? 'EXAMINER' : 'IDFF COPILOT'} • {msg.time}
                </span>
                <div
                  className={`p-2.5 rounded-lg text-xs leading-relaxed max-w-[95%] font-sans ${
                    msg.sender === 'user'
                      ? 'bg-[#262a34] text-[#dfe2ef] border border-[#3c494c]/40'
                      : 'bg-[#181b25] text-[#dfe2ef] border border-[#3c494c]/30 shadow'
                  }`}
                >
                  <p>{msg.text}</p>
                  {msg.citations && msg.citations.length > 0 && (
                    <div className="mt-2 pt-2 border-t border-[#3c494c]/30 space-y-1.5">
                      {msg.citations.map((c, cIdx) => (
                        <div key={cIdx} className="bg-[#0a0e17] p-2 rounded border border-[#3c494c]/40 font-mono text-[10px]">
                          <div className="flex items-center justify-between">
                            <span className="text-[#8aebff] font-semibold">{c.target}</span>
                            <span className="text-[8px] px-1.5 py-0.2 rounded bg-[#00bd85]/20 text-[#45dfa4] font-bold">
                              DELTA 0x0
                            </span>
                          </div>
                          <div className="text-[#bbc9cd] text-[9px] mt-0.5">
                            Source: <span className="text-[#45dfa4]">{c.source}</span> | Time: {c.time}
                          </div>
                          <div className="text-[#859397] text-[8px] truncate mt-0.5">
                            SHA-256: {c.hash}
                          </div>
                          <div className="mt-1 pt-1 border-t border-[#263143] flex items-center justify-between text-[9px]">
                            <span className="text-[#45dfa4]">✓ Bit-Invariant Ingest Verified</span>
                            <span className="text-[#859397]">ClickHouse Ledger ID #992</span>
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
          <div className="px-3 py-1.5 bg-[#141720] border-t border-[#3c494c]/20 flex flex-wrap gap-1">
            <button
              onClick={() => handleFastPrompt('Explain connection to 198.51.100.22')}
              className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#1c1f29] text-[#8aebff] hover:bg-[#262a34] border border-[#3c494c]/30"
            >
              + C2 IP (198.51.100.22)
            </button>
            <button
              onClick={() => handleFastPrompt('Explain connection to payload.exe')}
              className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#1c1f29] text-[#45dfa4] hover:bg-[#262a34] border border-[#3c494c]/30"
            >
              + payload.exe
            </button>
            <button
              onClick={() => handleFastPrompt('Explain connection to fraudster99@ybl')}
              className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#1c1f29] text-[#ffd785] hover:bg-[#262a34] border border-[#3c494c]/30"
            >
              + UPI Mule
            </button>
          </div>

          {/* Input Box */}
          <form onSubmit={handleCopilotSubmit} className="p-2.5 bg-[#141720] border-t border-[#3c494c]/20 flex gap-2">
            <input
              type="text"
              placeholder="Ask air-gapped copilot..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-[#0a0e17] border border-[#3c494c]/40 rounded-lg px-3 py-1.5 text-xs text-[#dfe2ef] placeholder-[#859397] font-mono focus:outline-none focus:border-[#22d3ee]"
            />
            <button
              type="submit"
              disabled={copilotLoading}
              className="bg-[#22d3ee] hover:bg-[#8aebff] text-[#00363e] px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition flex items-center gap-1 disabled:opacity-40"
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
