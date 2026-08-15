import React, { useState } from 'react';
import { Play, Sparkles, Layers, Sliders, Info, RotateCcw } from 'lucide-react';

export const TransformerVisualizer: React.FC = () => {
  const [tokens, setTokens] = useState<string[]>(['The', 'AI', 'Engineer', 'Builds', 'Agents']);
  const [activeTokenIdx, setActiveTokenIdx] = useState<number>(1);
  const [temperature, setTemperature] = useState<number>(1.0);
  const [activeStep, setActiveStep] = useState<'tokens' | 'qkv' | 'attention' | 'output'>('attention');
  const [customInput, setCustomInput] = useState<string>('The AI Engineer Builds Agents');

  const handleUpdateTokens = (e: React.FormEvent) => {
    e.preventDefault();
    const splitTokens = customInput.trim().split(/\s+/).slice(0, 6);
    if (splitTokens.length > 0) {
      setTokens(splitTokens);
      setActiveTokenIdx(0);
    }
  };

  // Mock Q, K, V vectors (dimension = 4)
  const d_k = 4;
  const mockVectors = tokens.map((_, i) => {
    const seed = (i + 1) * 1.37;
    return {
      q: [Math.sin(seed), Math.cos(seed * 0.8), Math.sin(seed * 1.5), Math.cos(seed * 2.1)].map(v => Number(v.toFixed(2))),
      k: [Math.cos(seed), Math.sin(seed * 1.1), Math.cos(seed * 0.9), Math.sin(seed * 1.8)].map(v => Number(v.toFixed(2))),
      v: [Math.sin(seed * 0.5), Math.cos(seed * 1.2), Math.sin(seed * 2.3), Math.cos(seed * 0.7)].map(v => Number(v.toFixed(2))),
    };
  });

  // Calculate raw scores and softmax attention weights
  const rawScoresMatrix = tokens.map((_, i) => {
    const q = mockVectors[i].q;
    return tokens.map((_, j) => {
      const k = mockVectors[j].k;
      const dot = q.reduce((sum, val, idx) => sum + val * k[idx], 0);
      return dot / Math.sqrt(d_k);
    });
  });

  const attentionWeightsMatrix = rawScoresMatrix.map(row => {
    const scaled = row.map(s => s / Math.max(0.1, temperature));
    const maxVal = Math.max(...scaled);
    const exps = scaled.map(s => Math.exp(s - maxVal));
    const sumExps = exps.reduce((a, b) => a + b, 0);
    return exps.map(e => e / sumExps);
  });

  const currentAttentions = attentionWeightsMatrix[activeTokenIdx] || [];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-slate-100 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-lg bg-amber-500/10 text-amber-400">
              <Layers className="w-5 h-5" />
            </span>
            <h3 className="text-lg font-bold text-white">Interactive Transformer Self-Attention Visualizer</h3>
          </div>
          <p className="text-sm text-slate-400 mt-1">
            Explore how Query, Key, and Value matrices interact via <span className="font-mono text-amber-300">Softmax(QKᵀ / √dₖ) V</span>
          </p>
        </div>

        <form onSubmit={handleUpdateTokens} className="flex items-center gap-2">
          <input
            type="text"
            value={customInput}
            onChange={(e) => setCustomInput(e.target.value)}
            className="px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-amber-500"
            placeholder="Type tokens (up to 6)..."
          />
          <button
            type="submit"
            className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold rounded-lg text-sm transition-colors"
          >
            Update Tokens
          </button>
        </form>
      </div>

      {/* Step Tabs */}
      <div className="flex items-center gap-2 my-5">
        {[
          { id: 'tokens', label: '1. Tokens & Embeddings' },
          { id: 'qkv', label: '2. Q, K, V Projections' },
          { id: 'attention', label: '3. Attention Affinity Heatmap' },
          { id: 'output', label: '4. Contextualized Output' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveStep(tab.id as any)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeStep === tab.id
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                : 'bg-slate-800/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Main Interactive Stage */}
      {activeStep === 'attention' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Token Sequence Selector */}
          <div className="lg:col-span-4 bg-slate-950/60 p-4 rounded-xl border border-slate-800/80">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Target Query Token</span>
              <span className="text-xs text-amber-400 font-medium">Click to inspect</span>
            </div>

            <div className="space-y-2">
              {tokens.map((token, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTokenIdx(idx)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    activeTokenIdx === idx
                      ? 'bg-amber-500/20 border border-amber-500/50 text-amber-300 font-semibold'
                      : 'bg-slate-900 border border-slate-800/60 text-slate-300 hover:bg-slate-850'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-slate-800 text-slate-400 text-xs flex items-center justify-center font-mono">
                      {idx}
                    </span>
                    <span>"{token}"</span>
                  </div>
                  {activeTokenIdx === idx && (
                    <span className="text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30">
                      Query Active
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* Temperature Slider */}
            <div className="mt-6 pt-4 border-t border-slate-800">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="text-slate-400 flex items-center gap-1">
                  <Sliders className="w-3.5 h-3.5" /> Softmax Temperature:
                </span>
                <span className="font-mono text-amber-400 font-bold">{temperature.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="2.5"
                step="0.1"
                value={temperature}
                onChange={(e) => setTemperature(parseFloat(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
                <span>0.1 (Sharp/Peak)</span>
                <span>1.0 (Standard)</span>
                <span>2.5 (Uniform)</span>
              </div>
            </div>
          </div>

          {/* Right: Attention Weights & Heatmap Bar Chart */}
          <div className="lg:col-span-8 bg-slate-950/60 p-5 rounded-xl border border-slate-800/80 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-sm font-semibold text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  Attention Distribution for Query: <span className="text-amber-400 font-mono">"{tokens[activeTokenIdx]}"</span>
                </h4>
                <span className="text-xs font-mono bg-slate-800 px-2 py-1 rounded text-slate-400">
                  d_k = 4 | Scaling: 1/√4 = 0.5
                </span>
              </div>

              {/* Affinity Bars */}
              <div className="space-y-3">
                {tokens.map((keyToken, keyIdx) => {
                  const weight = currentAttentions[keyIdx] || 0;
                  const percent = Math.round(weight * 100);
                  const isSelf = keyIdx === activeTokenIdx;

                  return (
                    <div key={keyIdx} className="bg-slate-900/90 p-3 rounded-lg border border-slate-800">
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-slate-400 text-[11px]">Key [{keyIdx}]:</span>
                          <span className="font-semibold text-white">"{keyToken}"</span>
                          {isSelf && <span className="text-[10px] text-amber-400 font-mono">(Self-Attention)</span>}
                        </div>
                        <span className="font-mono text-amber-400 font-bold">{percent}% ({weight.toFixed(3)})</span>
                      </div>

                      {/* Bar fill */}
                      <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-amber-500 to-yellow-400 transition-all duration-300 rounded-full"
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Mathematical Summary Card */}
            <div className="mt-5 p-3.5 bg-amber-500/5 border border-amber-500/20 rounded-lg text-xs text-slate-300">
              <span className="font-bold text-amber-300">Mathematical Insight:</span> The Query vector for <span className="font-mono text-white">"{tokens[activeTokenIdx]}"</span> computes dot products against all Key vectors. After dividing by <span className="font-mono text-amber-400">√4 = 2.0</span> and applying Softmax, these weights scale the corresponding Value vectors to formulate the contextual output representation.
            </div>
          </div>
        </div>
      )}

      {activeStep === 'qkv' && (
        <div className="space-y-4">
          <div className="text-xs text-slate-400">
            Linear projections: Each input token is multiplied by learned weight matrices <span className="text-amber-300 font-mono">W_Q, W_K, W_V</span> to create 3 specialized 4-dimensional vectors.
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {tokens.map((token, i) => (
              <div key={i} className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs">
                <div className="font-bold text-amber-400 mb-2 pb-1 border-b border-slate-800">
                  Token {i}: "{token}"
                </div>
                <div className="text-sky-300 mb-1">Q: [{mockVectors[i].q.join(', ')}]</div>
                <div className="text-emerald-300 mb-1">K: [{mockVectors[i].k.join(', ')}]</div>
                <div className="text-purple-300">V: [{mockVectors[i].v.join(', ')}]</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeStep === 'tokens' && (
        <div className="p-6 bg-slate-950 rounded-xl border border-slate-800 text-center space-y-4">
          <h4 className="text-sm font-bold text-white">Input Tokens & Embedding Table Lookup</h4>
          <p className="text-xs text-slate-400 max-w-xl mx-auto">
            Input strings are tokenized into discrete integer token IDs, then passed to the Embedding Table <span className="font-mono text-amber-400">W_E</span> to produce dense continuous vectors before entering the first Transformer block.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            {tokens.map((t, i) => (
              <div key={i} className="px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl font-mono text-sm">
                <div className="text-amber-400 font-bold">"{t}"</div>
                <div className="text-xs text-slate-500 mt-1">ID: #{1042 + i * 83}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeStep === 'output' && (
        <div className="p-6 bg-slate-950 rounded-xl border border-slate-800 space-y-4">
          <h4 className="text-sm font-bold text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            Layer Normalization & Residual Addition
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            The weighted Value vectors are summed and added to the original residual stream:
            <br />
            <span className="font-mono text-amber-300 font-bold text-sm block my-2">
              x_out = LayerNorm(x + MultiHeadAttention(x))
            </span>
            This bypass path ensures gradients propagate smoothly across hundreds of stacked transformer layers without vanishing or exploding.
          </p>
        </div>
      )}
    </div>
  );
};
