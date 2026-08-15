import React, { useState } from 'react';
import { Cpu, ArrowRight, Layers, Eye } from 'lucide-react';

const TOKENS = ['The', 'animal', 'didn\'t', 'cross', 'the', 'street', 'because', 'it', 'was', 'too', 'tired'];

// Attention weight matrices for different heads
const ATTENTION_HEADS_DATA: Record<number, number[][]> = {
  // Head 1: Pronoun Coreference Resolution (token "it" attends heavily to "animal")
  1: [
    [0.6, 0.2, 0.05, 0.05, 0.02, 0.02, 0.02, 0.02, 0.01, 0.0, 0.01],
    [0.1, 0.7, 0.05, 0.05, 0.02, 0.02, 0.02, 0.02, 0.01, 0.0, 0.01],
    [0.02, 0.1, 0.6, 0.2, 0.02, 0.02, 0.02, 0.01, 0.01, 0.0, 0.0],
    [0.02, 0.2, 0.1, 0.5, 0.05, 0.1, 0.01, 0.01, 0.01, 0.0, 0.0],
    [0.01, 0.01, 0.01, 0.05, 0.5, 0.4, 0.01, 0.01, 0.0, 0.0, 0.0],
    [0.01, 0.05, 0.02, 0.3, 0.1, 0.5, 0.01, 0.01, 0.0, 0.0, 0.0],
    [0.01, 0.05, 0.05, 0.1, 0.02, 0.05, 0.6, 0.05, 0.03, 0.02, 0.02],
    // Index 7 is "it" -> attends 0.78 to "animal" (index 1), 0.08 to "street" (index 5)
    [0.02, 0.78, 0.01, 0.02, 0.01, 0.08, 0.02, 0.04, 0.01, 0.01, 0.0],
    [0.01, 0.1, 0.01, 0.01, 0.01, 0.02, 0.05, 0.3, 0.4, 0.05, 0.05],
    [0.0, 0.01, 0.0, 0.01, 0.0, 0.01, 0.01, 0.02, 0.05, 0.7, 0.2],
    [0.01, 0.65, 0.01, 0.02, 0.01, 0.02, 0.02, 0.1, 0.05, 0.05, 0.06]
  ],
  // Head 2: Adjective-Noun Modifier Alignment ("tired" -> "animal", "too" -> "tired")
  2: [
    [0.8, 0.1, 0.02, 0.02, 0.02, 0.01, 0.01, 0.01, 0.01, 0.0, 0.0],
    [0.2, 0.5, 0.05, 0.05, 0.02, 0.02, 0.01, 0.05, 0.02, 0.03, 0.05],
    [0.05, 0.05, 0.7, 0.15, 0.01, 0.01, 0.01, 0.01, 0.01, 0.0, 0.0],
    [0.02, 0.1, 0.2, 0.4, 0.05, 0.2, 0.01, 0.01, 0.01, 0.0, 0.0],
    [0.01, 0.02, 0.01, 0.1, 0.6, 0.25, 0.01, 0.0, 0.0, 0.0, 0.0],
    [0.01, 0.02, 0.02, 0.2, 0.2, 0.5, 0.01, 0.01, 0.02, 0.01, 0.01],
    [0.01, 0.02, 0.02, 0.05, 0.02, 0.05, 0.7, 0.05, 0.03, 0.02, 0.03],
    [0.02, 0.4, 0.02, 0.05, 0.02, 0.1, 0.05, 0.2, 0.05, 0.04, 0.05],
    [0.01, 0.05, 0.02, 0.02, 0.02, 0.02, 0.05, 0.1, 0.6, 0.05, 0.06],
    [0.0, 0.01, 0.0, 0.01, 0.0, 0.01, 0.01, 0.02, 0.05, 0.4, 0.5],
    [0.01, 0.52, 0.01, 0.02, 0.01, 0.02, 0.02, 0.05, 0.05, 0.15, 0.14]
  ]
};

export const AttentionFlowVisualizer: React.FC = () => {
  const [selectedTokenIdx, setSelectedTokenIdx] = useState<number>(7); // Default on "it"
  const [activeHead, setActiveHead] = useState<number>(1);
  const [showFormula, setShowFormula] = useState<boolean>(true);

  const attentionMatrix = ATTENTION_HEADS_DATA[activeHead] || ATTENTION_HEADS_DATA[1];
  const currentTokenAttention = attentionMatrix[selectedTokenIdx] || [];

  return (
    <div className="bg-[#0e1017] border border-indigo-500/20 rounded-xl p-5 text-gray-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-gray-800 gap-3">
        <div>
          <span className="text-xs font-mono text-indigo-400 uppercase tracking-widest">Neural Architecture Visualizer</span>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Cpu className="w-5 h-5 text-indigo-400" />
            Multi-Head Self-Attention Matrix & Q/K/V Flow
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex bg-gray-900 border border-gray-800 rounded-lg p-0.5 text-xs font-mono">
            <button
              onClick={() => setActiveHead(1)}
              className={`px-3 py-1 rounded-md transition ${
                activeHead === 1 ? 'bg-indigo-600 text-white font-bold' : 'text-gray-400 hover:text-white'
              }`}
            >
              Head 1: Pronoun Coref
            </button>
            <button
              onClick={() => setActiveHead(2)}
              className={`px-3 py-1 rounded-md transition ${
                activeHead === 2 ? 'bg-indigo-600 text-white font-bold' : 'text-gray-400 hover:text-white'
              }`}
            >
              Head 2: Syntactic Modifier
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Sentence Tokens Bar */}
      <div className="mt-5">
        <span className="text-xs font-mono text-gray-400 block mb-2">
          Click any Token to inspect its Query (Q) attention distribution across all Keys (K):
        </span>
        <div className="flex flex-wrap gap-2 p-3 rounded-lg bg-[#07090e] border border-gray-800">
          {TOKENS.map((token, idx) => {
            const isSelected = idx === selectedTokenIdx;
            const weightFromSelected = currentTokenAttention[idx] || 0;
            return (
              <button
                key={idx}
                onClick={() => setSelectedTokenIdx(idx)}
                className={`relative px-3 py-2 rounded-lg font-mono text-sm font-bold transition-all ${
                  isSelected
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/40 ring-2 ring-indigo-400 scale-105'
                    : 'bg-gray-800/80 hover:bg-gray-700 text-gray-300'
                }`}
              >
                {token}
                {!isSelected && weightFromSelected > 0.15 && (
                  <span className="absolute -top-2 -right-1 px-1 py-0.2 bg-emerald-500 text-[9px] text-black font-extrabold rounded-full animate-bounce">
                    {(weightFromSelected * 100).toFixed(0)}%
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Attention Score Breakdown for Selected Token */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-5">
        {/* Active Query Vector Info */}
        <div className="p-4 rounded-lg bg-[#141724]/70 border border-gray-800">
          <span className="text-xs font-mono text-indigo-400 block uppercase font-bold mb-1">
            Active Query Token ($Q$)
          </span>
          <div className="flex items-center gap-3 my-2">
            <span className="text-2xl font-extrabold text-white bg-indigo-950/80 border border-indigo-500/40 px-3 py-1 rounded-md">
              "{TOKENS[selectedTokenIdx]}"
            </span>
            <span className="text-xs text-gray-400 font-mono">Index: #{selectedTokenIdx}</span>
          </div>
          <p className="text-xs text-gray-400 leading-relaxed mt-2">
            The Query vector for <strong className="text-white">"{TOKENS[selectedTokenIdx]}"</strong> is multiplied against the Key vectors ($K^T$) of all tokens in the sequence to compute attention weights.
          </p>

          <div className="mt-4 p-3 bg-gray-900/90 rounded border border-gray-800 text-[11px] font-mono text-indigo-300">
            <code>Attention(Q, K, V) = softmax(Q · K^T / √d_k) · V</code>
          </div>
        </div>

        {/* Softmax Attention Weights Column */}
        <div className="lg:col-span-2 p-4 rounded-lg bg-[#141724]/70 border border-gray-800">
          <div className="flex items-center justify-between text-xs font-mono text-gray-400 mb-3">
            <span>Attention Weights from "{TOKENS[selectedTokenIdx]}" ($softmax$):</span>
            <span className="text-emerald-400 font-bold">Sum = 100%</span>
          </div>

          <div className="space-y-2">
            {TOKENS.map((targetToken, targetIdx) => {
              const weight = currentTokenAttention[targetIdx] || 0;
              const percentage = (weight * 100).toFixed(1);
              const isHigh = weight >= 0.25;
              const isSelf = targetIdx === selectedTokenIdx;

              return (
                <div
                  key={targetIdx}
                  className={`p-2 rounded border transition flex items-center gap-3 ${
                    isHigh
                      ? 'bg-indigo-950/40 border-indigo-500/50'
                      : isSelf
                      ? 'bg-gray-900 border-gray-700'
                      : 'bg-gray-900/40 border-gray-800/40'
                  }`}
                >
                  <span className="font-mono text-xs font-bold text-white w-20 truncate">
                    {targetToken}
                  </span>
                  <div className="flex-1 bg-gray-800 h-2.5 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${
                        isHigh
                          ? 'bg-gradient-to-r from-indigo-500 to-cyan-400'
                          : 'bg-indigo-700/60'
                      }`}
                      style={{ width: `${Math.max(2, weight * 100)}%` }}
                    />
                  </div>
                  <span className={`text-xs font-mono w-14 text-right font-bold ${isHigh ? 'text-cyan-300' : 'text-gray-400'}`}>
                    {percentage}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
