import React, { useState } from 'react';
import { 
  Sparkles, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  Activity, 
  Plus, 
  Trash2,
  FileCheck2,
  HelpCircle
} from 'lucide-react';
import { evaluateHypothesis, HypothesisResult, AssertionItem } from '@/lib/api';

interface Props {
  caseId: string;
}

export default function HypothesisView({ caseId }: Props) {
  const [theoryTitle, setTheoryTitle] = useState('External Spearphishing Breach with Financial Exfiltration');
  const [assertions, setAssertions] = useState<AssertionItem[]>([
    {
      claim: 'Initial intrusion occurred via malicious spearphishing invoice payload',
      keywords: ['phish', 'invoice', 't1566'],
      expected: true,
    },
    {
      claim: 'Adversary established registry persistence and executed privileged commands',
      keywords: ['powershell', 't1059', 't1547'],
      expected: true,
    },
    {
      claim: 'Stolen credentials resulted in immediate unauthorized UPI funds transfer',
      keywords: ['upi', 'transfer', 'okhdfcbank'],
      expected: true,
    },
    {
      claim: 'Legitimate internal administrator triggered the data purge',
      keywords: ['admin_cleanup', 'scheduled_purge'],
      expected: false,
    },
  ]);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<HypothesisResult | null>(null);

  const handleAddAssertion = () => {
    setAssertions([
      ...assertions,
      { claim: 'New evidentiary hypothesis claim', keywords: ['keyword'], expected: true },
    ]);
  };

  const handleRemoveAssertion = (index: number) => {
    setAssertions(assertions.filter((_, i) => i !== index));
  };

  const handleUpdateClaim = (index: number, newClaim: string) => {
    const updated = [...assertions];
    updated[index].claim = newClaim;
    setAssertions(updated);
  };

  const handleUpdateKeywords = (index: number, kwString: string) => {
    const updated = [...assertions];
    updated[index].keywords = kwString.split(',').map((k) => k.trim()).filter(Boolean);
    setAssertions(updated);
  };

  const handleToggleExpected = (index: number) => {
    const updated = [...assertions];
    updated[index].expected = !updated[index].expected;
    setAssertions(updated);
  };

  const handleRunEvaluation = async () => {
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
    <div className="h-full flex flex-col bg-slate-900/30 border border-slate-900 rounded-xl p-4 overflow-hidden animate-in fade-in duration-300">
      <div className="flex items-center justify-between pb-3 border-b border-slate-900 shrink-0">
        <div>
          <h2 className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
            <Sparkles className="h-4 w-4 text-cyan-400" /> Automated Hypothesis Testing & Theory Scorer (F8.7)
          </h2>
          <p className="text-[10px] text-slate-400">
            Formulate investigative theories and automatically score evidentiary support vs contradiction
          </p>
        </div>

        <button
          onClick={handleRunEvaluation}
          disabled={loading || assertions.length === 0}
          className="bg-cyan-600 hover:bg-cyan-500 text-white px-3 py-1.5 rounded-lg text-xs font-medium transition flex items-center gap-1.5 disabled:opacity-40"
        >
          {loading ? (
            <>
              <Activity className="h-3.5 w-3.5 animate-spin" /> Correlating Records...
            </>
          ) : (
            <>
              <FileCheck2 className="h-3.5 w-3.5" /> Evaluate Hypothesis
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-12 gap-4 flex-1 overflow-hidden mt-3">
        {/* Left Column: Theory Formulation */}
        <div className="col-span-7 flex flex-col overflow-hidden bg-slate-950/60 border border-slate-900 rounded-xl p-3">
          <label className="text-[10px] font-mono text-slate-400 block mb-1">THEORY TITLE / CASE HYPOTHESIS</label>
          <input
            type="text"
            value={theoryTitle}
            onChange={(e) => setTheoryTitle(e.target.value)}
            className="bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-100 font-sans focus:outline-none focus:border-cyan-500 mb-3"
          />

          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono text-slate-400">ASSERTIONS & GROUNDING KEYWORDS</span>
            <button
              onClick={handleAddAssertion}
              className="text-[10px] text-cyan-400 hover:text-cyan-300 flex items-center gap-1 font-mono"
            >
              <Plus className="h-3 w-3" /> Add Assertion
            </button>
          </div>

          <div className="flex-1 overflow-y-auto space-y-2 pr-1">
            {assertions.map((a, idx) => (
              <div key={idx} className="p-2.5 bg-slate-900/50 border border-slate-800/80 rounded-lg flex items-start gap-2">
                <div className="flex-1 space-y-1.5">
                  <input
                    type="text"
                    value={a.claim}
                    onChange={(e) => handleUpdateClaim(idx, e.target.value)}
                    placeholder="Investigative claim..."
                    className="w-full bg-slate-950 border border-slate-800 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                  />
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={a.keywords.join(', ')}
                      onChange={(e) => handleUpdateKeywords(idx, e.target.value)}
                      placeholder="Keywords (e.g. upi, invoice, c2)..."
                      className="flex-1 bg-slate-950 border border-slate-800 rounded px-2 py-0.5 text-[10px] font-mono text-slate-400 focus:outline-none focus:border-cyan-500"
                    />
                    <button
                      onClick={() => handleToggleExpected(idx)}
                      className={`text-[9px] font-mono px-2 py-0.5 rounded border transition ${
                        a.expected
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                          : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                      }`}
                    >
                      {a.expected ? 'EXPECT SUPPORT' : 'EXPECT REFUTE'}
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => handleRemoveAssertion(idx)}
                  className="text-slate-600 hover:text-rose-400 pt-1 transition"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Grounded Results & Scoring */}
        <div className="col-span-5 flex flex-col bg-slate-950/60 border border-slate-900 rounded-xl p-3 overflow-hidden">
          <div className="text-[10px] font-mono text-slate-400 mb-2">SCORING & CITATION EVIDENCE</div>

          {result ? (
            <div className="flex-1 overflow-y-auto space-y-3 pr-1">
              {/* Score Card */}
              <div className="p-3 bg-slate-900/60 border border-slate-800 rounded-xl flex items-center justify-between">
                <div>
                  <span className="text-[9px] font-mono text-slate-500 block">EVIDENTIARY VERDICT</span>
                  <span className={`text-xs font-bold font-mono ${
                    result.overall_verdict === 'STRONGLY_SUPPORTED' ? 'text-emerald-400' : 'text-amber-400'
                  }`}>
                    {result.overall_verdict}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[9px] font-mono text-slate-500 block">CONFIDENCE INDEX</span>
                  <span className="text-sm font-bold text-cyan-400 font-mono">{result.confidence_score}</span>
                </div>
              </div>

              {/* Assertion Breakdown */}
              <div className="space-y-1.5">
                {result.evaluated_assertions.map((ea: any, idx: number) => (
                  <div key={idx} className="p-2 bg-slate-900/30 border border-slate-900 rounded-lg text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-300 text-[11px] truncate max-w-[200px]">{ea.claim}</span>
                      <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded border ${
                        ea.status === 'CONFIRMED'
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                          : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                      }`}>
                        {ea.status}
                      </span>
                    </div>
                    <div className="text-[9px] font-mono text-slate-500">
                      Corroborating records: {ea.evidence_count} | Confidence: {(ea.confidence * 100).toFixed(0)}%
                    </div>
                  </div>
                ))}
              </div>

              {/* Legal Notes */}
              <div className="text-[10px] font-mono text-slate-400 bg-slate-900/40 p-2 rounded border border-slate-800/80">
                {result.court_admissibility_notes}
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-slate-600 text-center p-4">
              <HelpCircle className="h-8 w-8 mb-2 stroke-1" />
              <p className="text-xs font-mono text-slate-400">
                Click 'Evaluate Hypothesis' to test the current investigative assertions against evidence.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
