import React, { useState } from 'react';
import { Play, RotateCcw, Sparkles, Sliders, CheckCircle2 } from 'lucide-react';

interface TokenCandidate {
  token: string;
  logit: number;
  prob: number;
  cumulativeProb: number;
  inTopK: boolean;
  inTopP: boolean;
}

export const TokenSamplingVisualizer: React.FC = () => {
  const [temperature, setTemperature] = useState<number>(0.7);
  const [topK, setTopK] = useState<number>(5);
  const [topP, setTopP] = useState<number>(0.9);
  const [prefix, setPrefix] = useState<string>('The neural network generated');
  const [history, setHistory] = useState<string[]>([]);
  const [lastSampled, setLastSampled] = useState<string | null>(null);

  const rawCandidates = [
    { token: ' an', logit: 3.4 },
    { token: ' novel', logit: 2.9 },
    { token: ' accurate', logit: 2.5 },
    { token: ' creative', logit: 2.1 },
    { token: ' complex', logit: 1.8 },
    { token: ' unexpected', logit: 1.2 },
    { token: ' chaotic', logit: 0.6 },
    { token: ' random', logit: 0.2 },
    { token: ' quantum', logit: -0.5 },
    { token: ' banana', logit: -2.0 }
  ];

  // Compute temperature-scaled softmax
  const temp = Math.max(0.01, temperature);
  const scaled = rawCandidates.map(c => ({
    ...c,
    scaledLogit: c.logit / temp
  }));
  const maxScaled = Math.max(...scaled.map(s => s.scaledLogit));
  const expValues = scaled.map(s => Math.exp(s.scaledLogit - maxScaled));
  const sumExp = expValues.reduce((a, b) => a + b, 0);
  const probs = expValues.map(e => e / sumExp);

  // Compute Top-K and Top-P cumulative
  let cumulative = 0;
  const processed: TokenCandidate[] = rawCandidates.map((c, idx) => {
    const p = probs[idx];
    cumulative += p;
    return {
      token: c.token,
      logit: c.logit,
      prob: p,
      cumulativeProb: cumulative,
      inTopK: idx < topK,
      inTopP: cumulative - p < topP // inclusive of first exceeding token
    };
  });

  const validCandidates = processed.filter(c => c.inTopK && c.inTopP);

  const handleSample = () => {
    if (validCandidates.length === 0) return;
    const totalValidProb = validCandidates.reduce((acc, c) => acc + c.prob, 0);
    let rand = Math.random() * totalValidProb;
    let chosen = validCandidates[0];
    for (const cand of validCandidates) {
      if (rand < cand.prob) {
        chosen = cand;
        break;
      }
      rand -= cand.prob;
    }
    setLastSampled(chosen.token);
    setPrefix(prev => prev + chosen.token);
    setHistory(prev => [...prev, chosen.token]);
  };

  const handleReset = () => {
    setPrefix('The neural network generated');
    setHistory([]);
    setLastSampled(null);
  };

  return (
    <div className="bg-[#0e1017] border border-emerald-500/20 rounded-xl p-5 text-gray-200">
      <div className="flex items-center justify-between pb-4 border-b border-gray-800">
        <div>
          <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest">Interactive Simulation</span>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-emerald-400" />
            Next-Token Logits & Sampling Engine
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleReset}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gray-800 hover:bg-gray-700 text-xs font-medium text-gray-300 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
          <button
            onClick={handleSample}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white shadow-lg shadow-emerald-900/40 transition active:scale-95"
          >
            <Play className="w-3.5 h-3.5" /> Sample Next Token
          </button>
        </div>
      </div>

      {/* Live Prompt Stream */}
      <div className="mt-4 p-4 rounded-lg bg-[#07090e] border border-gray-800 font-mono text-sm">
        <span className="text-gray-500 text-xs block mb-1 uppercase font-semibold">Active Context Window:</span>
        <span className="text-gray-300">{prefix}</span>
        {lastSampled && (
          <span className="inline-block px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold ml-1 animate-pulse">
            {lastSampled}
          </span>
        )}
      </div>

      {/* Control Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5 p-4 rounded-lg bg-[#141724]/60 border border-gray-800/80">
        <div>
          <div className="flex justify-between text-xs font-mono mb-1.5">
            <span className="text-gray-400">Temperature (T)</span>
            <span className="text-emerald-400 font-bold">{temperature.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min="0.05"
            max="2.0"
            step="0.05"
            value={temperature}
            onChange={e => setTemperature(parseFloat(e.target.value))}
            className="w-full accent-emerald-400 bg-gray-800 h-1.5 rounded-lg cursor-pointer"
          />
          <span className="text-[11px] text-gray-500 block mt-1">
            {temperature < 0.3 ? 'Deterministic (Greedy)' : temperature > 1.2 ? 'Highly Creative / Random' : 'Balanced Generation'}
          </span>
        </div>

        <div>
          <div className="flex justify-between text-xs font-mono mb-1.5">
            <span className="text-gray-400">Top-K Cutoff</span>
            <span className="text-cyan-400 font-bold">{topK}</span>
          </div>
          <input
            type="range"
            min="1"
            max="10"
            step="1"
            value={topK}
            onChange={e => setTopK(parseInt(e.target.value))}
            className="w-full accent-cyan-400 bg-gray-800 h-1.5 rounded-lg cursor-pointer"
          />
          <span className="text-[11px] text-gray-500 block mt-1">Restricts to top {topK} highest logit candidates</span>
        </div>

        <div>
          <div className="flex justify-between text-xs font-mono mb-1.5">
            <span className="text-gray-400">Top-P (Nucleus)</span>
            <span className="text-purple-400 font-bold">{topP.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min="0.1"
            max="1.0"
            step="0.05"
            value={topP}
            onChange={e => setTopP(parseFloat(e.target.value))}
            className="w-full accent-purple-400 bg-gray-800 h-1.5 rounded-lg cursor-pointer"
          />
          <span className="text-[11px] text-gray-500 block mt-1">Cumulative mass cutoff ({(topP * 100).toFixed(0)}%)</span>
        </div>
      </div>

      {/* Vocabulary Probability Distribution Table */}
      <div className="mt-5">
        <div className="flex items-center justify-between text-xs font-mono text-gray-400 mb-2">
          <span>Vocabulary Candidate Distribution (Softmax P(w_i)):</span>
          <span>{validCandidates.length} of {processed.length} tokens eligible</span>
        </div>
        <div className="space-y-2">
          {processed.map((cand, idx) => {
            const isEligible = cand.inTopK && cand.inTopP;
            const percentage = (cand.prob * 100).toFixed(1);
            return (
              <div
                key={idx}
                className={`p-2.5 rounded-lg border transition-all ${
                  isEligible
                    ? 'bg-gray-900/80 border-emerald-500/30'
                    : 'bg-gray-900/30 border-gray-800/40 opacity-40'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono mb-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white bg-gray-800 px-2 py-0.5 rounded text-xs">
                      "{cand.token}"
                    </span>
                    <span className="text-gray-500">Logit: {cand.logit.toFixed(1)}</span>
                    {!cand.inTopK && <span className="text-[10px] text-red-400 bg-red-950/40 px-1.5 py-0.5 rounded">Filtered by Top-K</span>}
                    {!cand.inTopP && cand.inTopK && <span className="text-[10px] text-amber-400 bg-amber-950/40 px-1.5 py-0.5 rounded">Filtered by Top-P</span>}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-400 font-bold">{percentage}%</span>
                    {isEligible && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                  </div>
                </div>
                {/* Visual Probability Bar */}
                <div className="w-full bg-gray-800/80 h-2 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      isEligible ? 'bg-gradient-to-r from-emerald-500 to-cyan-400' : 'bg-gray-600'
                    }`}
                    style={{ width: `${Math.max(2, cand.prob * 100)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
