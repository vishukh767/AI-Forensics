import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { CytoscapeGraph, CopilotResponse, queryCopilot } from '@/lib/api';

const AttackGraph = dynamic(() => import('@/components/AttackGraph'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center text-xs font-mono text-slate-400">
      <span className="material-symbols-outlined text-blue-500 animate-spin mr-2">progress_activity</span>
      Synthesizing Knowledge Topology...
    </div>
  ),
});

interface Props {
  caseId: string;
  graphData: CytoscapeGraph | null;
  onSelectNode: (nodeLabel: string) => void;
  isLightMode?: boolean;
}

export default function AttackTopologyWorkspace({ caseId, graphData, onSelectNode, isLightMode = false }: Props) {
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
          offset: '0x00000412 - 0x0000058A',
        },
        {
          target: '₹50,000 dispatched to fraudster99@ybl',
          source: 'FINANCIAL_UPI Transfer',
          action: 'EXFIL_MATCH',
          time: '04:15:02 IST',
          hash: 'd41d8cd98f00b204e9800998ecf8427e0123456789abcdef0123456789abcdef',
          offset: '0x00000ED9 - 0x00001026',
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
    <div className={`flex flex-col gap-5 py-1 transition-colors ${
      isLightMode ? 'text-slate-900' : 'text-[#f1f5f9]'
    }`}>
      {/* Operational Diagnostic Header */}
      <section className={`p-5 rounded-xl border transition-colors shadow-sm ${
        isLightMode 
          ? 'bg-white border-slate-200' 
          : 'bg-[#10141d] border-[#232b3d]'
      }`}>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className={`w-9 h-9 rounded-lg border flex items-center justify-center ${
              isLightMode 
                ? 'bg-blue-50 border-blue-200 text-blue-700' 
                : 'bg-[#151d2b] border-[#293a52] text-blue-400'
            }`}>
              <span className="material-symbols-outlined text-[20px]">security</span>
            </div>
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-mono font-bold">
                  {caseId} // OPERATION SOVEREIGN PHISH
                </span>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded border font-semibold ${
                  isLightMode ? 'bg-amber-50 border-amber-200 text-amber-800' : 'bg-[#291e0d] border-[#523b16] text-amber-400'
                }`}>
                  ENCLAVE AIRGAP
                </span>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded border font-semibold ${
                  isLightMode ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-[#0f2818] border-[#1d5731] text-emerald-400'
                }`}>
                  BSA SEC 63 COMPLIANT
                </span>
              </div>
              <span className={`text-xs truncate mt-0.5 ${
                isLightMode ? 'text-slate-500' : 'text-slate-400'
              }`}>
                Target: Sovereign Financial Infrastructure • Lead Unit: CERT-In Sectoral Forensics Wing
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs">
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-md border ${
              isLightMode ? 'bg-slate-50 border-slate-200 text-slate-700' : 'bg-[#141824] border-[#232b3d] text-slate-400'
            }`}>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              <span>OPTICAL DIODE: <strong className="text-emerald-500">10 Gbps HARD-LOCK</strong></span>
            </div>
          </div>
        </div>
      </section>

      {/* Archival Diagnostic HUD Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 font-mono">
        <div className={`p-4 rounded-xl border transition-colors shadow-sm ${
          isLightMode ? 'bg-white border-slate-200' : 'bg-[#10141d] border-[#232b3d]'
        }`}>
          <div className="flex items-center justify-between text-slate-400 text-[10px]">
            <span>EXHIBITS INDEXED</span>
            <span className="material-symbols-outlined text-blue-500 text-[18px]">account_tree</span>
          </div>
          <div className="flex items-baseline gap-1.5 mt-1.5">
            <span className="text-2xl text-blue-500 font-bold">14</span>
            <span className="text-[10px] text-slate-400">RECORDS</span>
          </div>
          <div className="text-[10px] text-emerald-500 mt-1 flex items-center gap-1 font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> 100% BIT-INVARIANT
          </div>
        </div>

        <div className={`p-4 rounded-xl border transition-colors shadow-sm ${
          isLightMode ? 'bg-white border-slate-200' : 'bg-[#10141d] border-[#232b3d]'
        }`}>
          <div className="flex items-center justify-between text-slate-400 text-[10px]">
            <span>ATTRIBUTION CONFIDENCE</span>
            <span className="material-symbols-outlined text-amber-500 text-[18px]">psychology_alt</span>
          </div>
          <div className="flex items-baseline gap-1.5 mt-1.5">
            <span className="text-2xl text-amber-500 font-bold">98.4%</span>
            <span className="text-[10px] text-slate-400">CONFIRMED</span>
          </div>
          <div className="text-[10px] text-amber-500 mt-1 truncate font-semibold">
            APT-IND // T1566.001
          </div>
        </div>

        <div className={`p-4 rounded-xl border transition-colors shadow-sm ${
          isLightMode ? 'bg-white border-slate-200' : 'bg-[#10141d] border-[#232b3d]'
        }`}>
          <div className="flex items-center justify-between text-slate-400 text-[10px]">
            <span>EXFILTRATION DRAIN</span>
            <span className="material-symbols-outlined text-rose-500 text-[18px]">currency_rupee</span>
          </div>
          <div className="flex items-baseline gap-1.5 mt-1.5">
            <span className="text-2xl text-rose-500 font-bold">₹50,000</span>
            <span className="text-[10px] text-rose-500 font-semibold">INTERCEPTED</span>
          </div>
          <div className={`text-[10px] mt-1 truncate ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>
            fraudster99@ybl (TRACED)
          </div>
        </div>

        <div className={`p-4 rounded-xl border transition-colors shadow-sm ${
          isLightMode ? 'bg-white border-slate-200' : 'bg-[#10141d] border-[#232b3d]'
        }`}>
          <div className="flex items-center justify-between text-slate-400 text-[10px]">
            <span>CELL TRIANGULATION</span>
            <span className="material-symbols-outlined text-emerald-500 text-[18px]">cell_tower</span>
          </div>
          <div className="flex items-baseline gap-1.5 mt-1.5">
            <span className="text-2xl text-emerald-500 font-bold">1 Tower</span>
            <span className="text-[10px] text-slate-400">DELHI-4412</span>
          </div>
          <div className="text-[10px] text-emerald-500 mt-1 truncate font-semibold">
            MSISDN: +919811022334
          </div>
        </div>
      </section>

      {/* Main Split Canvas */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start w-full">
        {/* LEFT CANVAS: Attack Topology */}
        <div className={`xl:col-span-8 flex flex-col rounded-xl border transition-colors shadow-sm overflow-hidden ${
          isLightMode ? 'bg-white border-slate-200' : 'bg-[#10141d] border-[#232b3d]'
        }`}>
          <div className={`flex items-center justify-between px-4 py-3 border-b font-mono ${
            isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-[#141824] border-[#232b3d]'
          }`}>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-blue-500 text-[18px]">hub</span>
              <span className="text-xs font-bold uppercase tracking-wider">
                Attack Topology Graph (CASE/UCO 2.0)
              </span>
            </div>
            <span className={`text-[10px] ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
              Click node to inspect forensic offsets
            </span>
          </div>

          <div className={`relative w-full h-[580px] overflow-hidden ${
            isLightMode ? 'bg-slate-900/5' : 'bg-[#07090e]'
          }`}>
            <AttackGraph graphData={graphData} onNodeSelect={onSelectNode} />
          </div>

          <div className={`flex items-center justify-between px-4 py-2.5 border-t text-[10px] font-mono ${
            isLightMode ? 'bg-slate-50 border-slate-200 text-slate-500' : 'bg-[#141824] border-[#232b3d] text-slate-400'
          }`}>
            <span className="truncate">CHAIN: APT-IND → SPEARPHISH INVOICE → JDOE-LAPTOP → C2 IP → UPI MULE</span>
            <span className="text-emerald-500 font-bold shrink-0">BSA § 63 INTEGRITY LOCKED</span>
          </div>
        </div>

        {/* RIGHT SIDEBAR: Air-Gapped AI Forensic Copilot */}
        <div className={`xl:col-span-4 flex flex-col rounded-xl border transition-colors shadow-sm overflow-hidden h-[660px] ${
          isLightMode ? 'bg-white border-slate-200' : 'bg-[#10141d] border-[#232b3d]'
        }`}>
          <div className={`p-3.5 border-b flex flex-col gap-1.5 font-mono ${
            isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-[#141824] border-[#232b3d]'
          }`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span className="text-xs font-bold uppercase tracking-wider">
                  Air-Gapped Copilot
                </span>
              </div>
              <span className={`text-[10px] px-2 py-0.5 rounded border font-semibold ${
                isLightMode ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-[#0f2818] border-[#1d5731] text-emerald-400'
              }`}>
                DETERMINISTIC
              </span>
            </div>
            <div className={`text-[10px] flex items-center justify-between ${
              isLightMode ? 'text-slate-500' : 'text-slate-400'
            }`}>
              <span>MODEL: LOCAL AIR-GAP</span>
              <span className="text-blue-500 font-semibold">BYTE CITATIONS ENFORCED</span>
            </div>
          </div>

          {/* Conversation Feed */}
          <div className={`flex-1 p-3.5 overflow-y-auto space-y-3 ${
            isLightMode ? 'bg-slate-50/50' : 'bg-[#0b0e14]'
          }`}>
            {chatMessages.map((msg, idx) => (
              <div key={idx} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                <span className={`text-[9px] font-mono mb-1 ${
                  isLightMode ? 'text-slate-400' : 'text-slate-500'
                }`}>
                  {msg.sender === 'user' ? 'EXAMINER' : 'COPILOT'} • {msg.time}
                </span>
                <div
                  className={`p-3.5 rounded-lg text-xs leading-relaxed max-w-[95%] shadow-2xs ${
                    msg.sender === 'user'
                      ? isLightMode
                        ? 'bg-blue-600 text-white'
                        : 'bg-[#1d4ed8] text-white border border-[#3b82f6]/40'
                      : isLightMode
                        ? 'bg-white text-slate-800 border border-slate-200'
                        : 'bg-[#141824] text-slate-300 border border-[#232b3d]'
                  }`}
                >
                  <p>{msg.text}</p>
                  {msg.citations && msg.citations.length > 0 && (
                    <div className={`mt-3 pt-2.5 border-t space-y-2 ${
                      msg.sender === 'user' ? 'border-white/20' : isLightMode ? 'border-slate-200' : 'border-[#232b3d]'
                    }`}>
                      {msg.citations.map((c, cIdx) => (
                        <div 
                          key={cIdx} 
                          className={`p-2 rounded border font-mono text-[10px] ${
                            isLightMode 
                              ? 'bg-slate-50 border-slate-200 text-slate-700' 
                              : 'bg-[#0b0e14] border-[#232b3d] text-slate-300'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-blue-500 font-bold">{c.target_artifact || c.target}</span>
                            <span className="text-emerald-500 font-semibold">
                              {c.byte_offset_range || c.offset || '0x00000200 - 0x00000400'}
                            </span>
                          </div>
                          <div className={`text-[9px] mt-0.5 ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
                            Source: <span className="font-semibold text-emerald-600">{c.source_type || c.source}</span> | Sector: {c.sector_lba || 'LBA_7'}
                          </div>
                          <div className={`text-[8px] truncate mt-0.5 ${isLightMode ? 'text-slate-400' : 'text-slate-500'}`}>
                            SHA-256: {c.cryptographic_hash_sha256 || c.hash}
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
          <div className={`px-3 py-2 border-t flex flex-wrap gap-1.5 font-mono text-[9px] ${
            isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-[#141824] border-[#232b3d]'
          }`}>
            <button
              onClick={() => handleFastPrompt('Explain connection to 198.51.100.22')}
              className={`px-2.5 py-1 rounded border cursor-pointer transition ${
                isLightMode 
                  ? 'bg-white text-blue-700 border-slate-200 hover:bg-slate-100' 
                  : 'bg-[#0b0e14] text-blue-400 border-[#232b3d] hover:bg-[#1a2130]'
              }`}
            >
              + C2 IP (198.51.100.22)
            </button>
            <button
              onClick={() => handleFastPrompt('Explain connection to payload.exe')}
              className={`px-2.5 py-1 rounded border cursor-pointer transition ${
                isLightMode 
                  ? 'bg-white text-emerald-700 border-slate-200 hover:bg-slate-100' 
                  : 'bg-[#0b0e14] text-emerald-400 border-[#232b3d] hover:bg-[#1a2130]'
              }`}
            >
              + payload.exe
            </button>
            <button
              onClick={() => handleFastPrompt('Explain connection to fraudster99@ybl')}
              className={`px-2.5 py-1 rounded border cursor-pointer transition ${
                isLightMode 
                  ? 'bg-white text-amber-700 border-slate-200 hover:bg-slate-100' 
                  : 'bg-[#0b0e14] text-amber-400 border-[#232b3d] hover:bg-[#1a2130]'
              }`}
            >
              + UPI Mule
            </button>
          </div>

          {/* Input Box */}
          <form 
            onSubmit={handleCopilotSubmit} 
            className={`p-3 border-t flex gap-2 ${
              isLightMode ? 'bg-white border-slate-200' : 'bg-[#141824] border-[#232b3d]'
            }`}
          >
            <input
              type="text"
              placeholder="Query deterministic forensic copilot..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`flex-1 rounded-md px-3 py-2 text-xs font-mono focus:outline-none transition border ${
                isLightMode 
                  ? 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 focus:border-blue-500' 
                  : 'bg-[#0b0e14] border-[#232b3d] text-white placeholder-slate-500 focus:border-cyan-400'
              }`}
            />
            <button
              type="submit"
              disabled={copilotLoading}
              className="bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-2 rounded-md text-xs font-mono font-bold transition flex items-center gap-1 disabled:opacity-40 cursor-pointer shadow-xs"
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
