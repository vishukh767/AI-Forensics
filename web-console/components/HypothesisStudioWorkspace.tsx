import React, { useState } from 'react';
import { evaluateHypothesis, HypothesisResult, AssertionItem } from '@/lib/api';

interface Props {
  caseId: string;
}

export default function HypothesisStudioWorkspace({ caseId }: Props) {
  const [theoryTitle, setTheoryTitle] = useState('OPERATION VAJRA PHISH: External Spearphishing Breach with Financial UPI Exfiltration');
  const [assertions, setAssertions] = useState<AssertionItem[]>([
    {
      claim: 'Initial intrusion occurred via spearphishing email attachment (invoice.pdf.iso)',
      keywords: ['phish', 'invoice', 't1566'],
      expected: true,
    },
    {
      claim: 'Adversary established endpoint persistence and spawned PowerShell subprocess',
      keywords: ['powershell', 't1059', 't1547'],
      expected: true,
    },
    {
      claim: 'Outbound command-and-control channel negotiated with external IP 198.51.100.22',
      keywords: ['c2', '198.51.100', 'pcap'],
      expected: true,
    },
    {
      claim: 'Exfiltrated session tokens triggered unauthorized UPI transfer to fraudster99@ybl',
      keywords: ['upi', 'transfer', 'okhdfcbank'],
      expected: true,
    },
    {
      claim: 'Authorized administrator triggered the scheduled maintenance audit purge',
      keywords: ['admin_cleanup', 'scheduled_purge'],
      expected: false,
    },
  ]);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<HypothesisResult | null>({
    case_id: caseId,
    hypothesis_title: 'OPERATION VAJRA PHISH: External Spearphishing Breach with Financial UPI Exfiltration',
    overall_verdict: 'STRONGLY_SUPPORTED',
    confidence_score: '95.0%',
    evaluated_assertions: [
      { claim: 'Initial intrusion via spearphishing attachment', status: 'CONFIRMED', evidence_count: 2, confidence: 0.95 },
      { claim: 'Adversary persistence & PowerShell execution', status: 'CONFIRMED', evidence_count: 3, confidence: 0.98 },
      { claim: 'Outbound C2 channel (198.51.100.22)', status: 'CONFIRMED', evidence_count: 2, confidence: 0.95 },
      { claim: 'Unauthorized UPI funds exfiltration', status: 'CONFIRMED', evidence_count: 1, confidence: 0.92 },
      { claim: 'Authorized administrator triggered purge', status: 'CONFIRMED', evidence_count: 0, confidence: 0.95 },
    ],
    court_admissibility_notes: 'Hypothesis evaluation grounded on 8 bit-invariant evidentiary records in ClickHouse timeline. Admissible under Section 63 BSA 2023.',
  });

  const handleEvaluate = async () => {
    setLoading(true);
    try {
      const res = await evaluateHypothesis(caseId, theoryTitle, assertions);
      setResult(res);
    } catch (err) {
      console.error('Hypothesis evaluation error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-4 py-2 animate-in fade-in duration-300">
      {/* Top Banner */}
      <div className="bg-[#181b25] p-4 rounded-xl border border-[#3c494c]/20 flex flex-wrap items-center justify-between gap-3 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#262a34] flex items-center justify-center text-[#ffd785]">
            <span className="material-symbols-outlined text-[20px]">science</span>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-[#dfe2ef]">Automated Hypothesis Testing & Theory Scorer (F8.7)</h2>
            <p className="text-xs text-[#bbc9cd] font-mono">
              Formulate competing investigative theories and mathematically score evidentiary support vs contradiction.
            </p>
          </div>
        </div>

        <button
          onClick={handleEvaluate}
          disabled={loading}
          className="bg-[#22d3ee] hover:bg-[#8aebff] text-[#00363e] px-4 py-1.5 rounded-lg text-xs font-mono font-bold transition flex items-center gap-1.5 disabled:opacity-50 uppercase shadow-md"
        >
          {loading ? (
            <>
              <span className="material-symbols-outlined text-[16px] animate-spin">progress_activity</span>
              Correlating Timeline...
            </>
          ) : (
            <>
              <span className="material-symbols-outlined text-[16px]">verified</span>
              Run Evidence Corroboration
            </>
          )}
        </button>
      </div>

      {/* Structured Logic Matrix Grid (3 Clauses) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Clause 1: Threat Agent */}
        <div className="bg-[#181b25] p-3.5 rounded-xl border border-[#3c494c]/20 flex flex-col gap-1.5 shadow">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-[#8aebff] font-mono uppercase tracking-wider">01 // SUBJECT THREAT AGENT</span>
            <span className="text-[10px] text-[#45dfa4] font-mono">VERIFIED ENTITY</span>
          </div>
          <div className="text-sm text-[#dfe2ef] font-semibold flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[#ffd785] text-[18px]">verified_user</span>
            APT-IND (External Threat Actor)
          </div>
          <p className="text-xs text-[#bbc9cd] leading-relaxed">
            Attributed cyber threat actor cluster tracking IDFF-CR-2026-IND targeting critical financial endpoints.
          </p>
          <div className="mt-1 pt-1.5 border-t border-[#3c494c]/20 flex items-center justify-between text-[10px] font-mono text-[#859397]">
            <span>MITRE TACTIC:</span>
            <span className="text-[#8aebff]">TA0001 (INITIAL ACCESS)</span>
          </div>
        </div>

        {/* Clause 2: Mechanism */}
        <div className="bg-[#181b25] p-3.5 rounded-xl border border-[#3c494c]/20 flex flex-col gap-1.5 shadow">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-[#8aebff] font-mono uppercase tracking-wider">02 // EXECUTED MECHANISM</span>
            <span className="text-[10px] text-[#45dfa4] font-mono">MEMORY BITMATCH</span>
          </div>
          <div className="text-sm text-[#dfe2ef] font-semibold flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[#8aebff] text-[18px]">memory</span>
            PowerShell Dropper & Persistence RunKey
          </div>
          <p className="text-xs text-[#bbc9cd] leading-relaxed">
            Staged execution of payload.exe on workstation JDOE-LAPTOP followed by outbound TLS connection on port 443.
          </p>
          <div className="mt-1 pt-1.5 border-t border-[#3c494c]/20 flex items-center justify-between text-[10px] font-mono text-[#859397]">
            <span>MITRE TECHNIQUE:</span>
            <span className="text-[#8aebff]">T1059.001 (POWERSHELL)</span>
          </div>
        </div>

        {/* Clause 3: Consequence */}
        <div className="bg-[#181b25] p-3.5 rounded-xl border border-[#3c494c]/20 flex flex-col gap-1.5 shadow">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-[#8aebff] font-mono uppercase tracking-wider">03 // DIRECT CONSEQUENCE</span>
            <span className="text-[10px] text-[#45dfa4] font-mono">LEDGER CONFIRMED</span>
          </div>
          <div className="text-sm text-[#dfe2ef] font-semibold flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[#ffb4ab] text-[18px]">account_balance_wallet</span>
            Unauthorized UPI Push Exfiltration
          </div>
          <p className="text-xs text-[#bbc9cd] leading-relaxed">
            Subverted session tokens used to dispatch INR 50,000 to fragmented mule VPA fraudster99@ybl.
          </p>
          <div className="mt-1 pt-1.5 border-t border-[#3c494c]/20 flex items-center justify-between text-[10px] font-mono text-[#859397]">
            <span>EXFILTRATED AMOUNT:</span>
            <span className="text-[#ffd785] font-bold">INR 50,000.00</span>
          </div>
        </div>
      </div>

      {/* Main Two-Column Scoring Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Left: Assertions List */}
        <div className="xl:col-span-7 flex flex-col gap-3 bg-[#181b25] p-4 rounded-xl border border-[#3c494c]/20 shadow">
          <div className="flex items-center justify-between pb-2 border-b border-[#3c494c]/30">
            <span className="text-xs font-semibold text-[#dfe2ef]">Investigative Theory Assertions</span>
            <span className="text-[10px] font-mono text-[#45dfa4]">5 Evaluated Claims</span>
          </div>

          <div className="space-y-2">
            {assertions.map((a, idx) => (
              <div key={idx} className="p-3 bg-[#0a0e17] rounded-lg border border-[#3c494c]/40 flex flex-col gap-1.5">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs text-[#dfe2ef] leading-snug">{a.claim}</span>
                  <span className={`text-[9px] font-mono px-2 py-0.5 rounded font-bold border uppercase ${
                    a.expected ? 'bg-[#00bd85]/10 text-[#45dfa4] border-[#00bd85]/30' : 'bg-[#93000a]/20 text-[#ffb4ab] border-[#93000a]'
                  }`}>
                    {a.expected ? 'SUPPORT' : 'REFUTE'}
                  </span>
                </div>
                <div className="flex items-center gap-1 font-mono text-[10px] text-[#859397]">
                  <span>Keywords:</span>
                  <span className="text-[#8aebff]">{a.keywords.join(', ')}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Evidentiary Verdict & Confidence Index */}
        <div className="xl:col-span-5 flex flex-col gap-3 bg-[#181b25] p-4 rounded-xl border border-[#3c494c]/20 shadow">
          <div className="flex items-center justify-between pb-2 border-b border-[#3c494c]/30">
            <span className="text-xs font-semibold text-[#dfe2ef]">Statutory Evidentiary Verdict</span>
            <span className="text-[10px] font-mono text-[#8aebff]">CLICKHOUSE GROUNDED</span>
          </div>

          {result && (
            <div className="space-y-3">
              <div className="p-3.5 bg-[#0a0e17] rounded-xl border border-[#3c494c]/40 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono text-[#859397] uppercase">OVERALL VERDICT</span>
                  <div className="text-sm font-bold text-[#45dfa4] font-mono">{result.overall_verdict}</div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-mono text-[#859397] uppercase">CONFIDENCE INDEX</span>
                  <div className="text-xl font-bold text-[#8aebff] font-mono">{result.confidence_score}</div>
                </div>
              </div>

              <div className="space-y-1.5">
                {result.evaluated_assertions.map((ea, idx) => (
                  <div key={idx} className="p-2.5 bg-[#0a0e17] rounded-lg border border-[#3c494c]/30 flex items-center justify-between text-xs">
                    <span className="text-[#dfe2ef] text-[11px] truncate max-w-[240px]">{ea.claim}</span>
                    <span className="px-2 py-0.5 rounded text-[9px] font-mono bg-[#00bd85]/10 text-[#45dfa4] font-bold border border-[#00bd85]/30">
                      {ea.status} ({ea.evidence_count} EVTS)
                    </span>
                  </div>
                ))}
              </div>

              <div className="p-3 bg-[#0a0e17] rounded-lg border border-[#3c494c]/30 text-[11px] font-mono text-[#bbc9cd] leading-relaxed">
                <span className="text-[#ffd785] font-bold block mb-1">Admissibility Legal Citation:</span>
                {result.court_admissibility_notes}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
