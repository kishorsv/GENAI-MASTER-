import React, { useState } from 'react';
import { Flame, Brain, ChevronDown, ChevronUp, Clock, CheckCircle2 } from 'lucide-react';

export const ReasoningTraceVisualizer: React.FC = () => {
  const [isThinkingExpanded, setIsThinkingExpanded] = useState<boolean>(true);

  return (
    <div className="bg-[#0e1017] border border-purple-500/20 rounded-xl p-5 text-gray-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-gray-800 gap-3">
        <div>
          <span className="text-xs font-mono text-purple-400 uppercase tracking-widest">Test-Time Compute Engine</span>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Flame className="w-5 h-5 text-purple-400" />
            Reasoning Models & Test-Time Chain-of-Thought (DeepSeek R1 / o1)
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-950/80 border border-purple-800 text-xs font-mono text-purple-300 font-bold">
            <Clock className="w-3.5 h-3.5" /> Thought Duration: 8.4s (1,420 tokens)
          </span>
        </div>
      </div>

      {/* Problem Input */}
      <div className="mt-4 p-3.5 rounded-lg bg-[#07090e] border border-gray-800 font-mono text-xs">
        <span className="text-gray-500 block mb-1 uppercase font-bold">Challenging Mathematics Query:</span>
        <p className="text-white text-sm font-sans font-medium">
          "Find all pairs of positive integers (m, n) such that $2^m + 3^n$ is a perfect square."
        </p>
      </div>

      {/* Collapsible <think> Reasoning Trace */}
      <div className="mt-4 rounded-xl border border-purple-500/40 bg-purple-950/10 overflow-hidden">
        <button
          onClick={() => setIsThinkingExpanded(!isThinkingExpanded)}
          className="w-full p-3.5 bg-purple-950/40 flex items-center justify-between text-xs font-mono text-purple-300 font-bold hover:bg-purple-900/40 transition"
        >
          <div className="flex items-center gap-2">
            <Brain className="w-4 h-4 text-purple-400 animate-pulse" />
            <span>Model Reasoning & Self-Verification Trace (&lt;think&gt; ... &lt;/think&gt;)</span>
          </div>
          {isThinkingExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {isThinkingExpanded && (
          <div className="p-4 space-y-3 font-mono text-xs text-gray-300 border-t border-purple-900/40 bg-black/40">
            <div className="p-2.5 rounded bg-gray-900/60 border border-gray-800">
              <span className="text-purple-400 font-bold block mb-1">Step 1: Modulo Arithmetic Hypotheses</span>
              <p className="text-gray-400 leading-relaxed">
                Let 2ᵐ + 3ⁿ = k². First examine modulo 3: 2ᵐ ≡ k² (mod 3). Since squares are ≡ 0 or 1 (mod 3), and 2ᵐ ≡ (-1)ᵐ (mod 3), we must have (-1)ᵐ ≡ 1 (mod 3), implying m must be even. Let m = 2a.
              </p>
            </div>

            <div className="p-2.5 rounded bg-gray-900/60 border border-gray-800">
              <span className="text-amber-400 font-bold block mb-1">Step 2: Self-Correction & Reflection</span>
              <p className="text-gray-400 leading-relaxed">
                Wait, let me double-check if n can be arbitrary. If m=2a, then 3ⁿ = k² - (2ᵃ)² = (k - 2ᵃ)(k + 2ᵃ). Both factors must be powers of 3: k - 2ᵃ = 3ᵘ and k + 2ᵃ = 3ᵛ where u + v = n and u &lt; v.
              </p>
            </div>

            <div className="p-2.5 rounded bg-gray-900/60 border border-gray-800">
              <span className="text-emerald-400 font-bold block mb-1">Step 3: Factor Difference Verification</span>
              <p className="text-gray-400 leading-relaxed">
                Subtracting the two equations: 3ᵛ - 3ᵘ = 2ᵃ⁺¹ ⟹ 3ᵘ(3ᵛ⁻ᵘ - 1) = 2ᵃ⁺¹. Since the right side is a power of 2, the only odd divisor is 1, forcing 3ᵘ = 1 ⟹ u = 0. Thus 3ⁿ - 1 = 2ᵃ⁺¹.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Final Synthesized Output */}
      <div className="mt-4 p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 font-sans text-sm text-gray-200">
        <span className="text-emerald-400 font-mono text-xs block mb-1 font-bold flex items-center gap-1.5">
          <CheckCircle2 className="w-4 h-4" /> Verified Solution Output:
        </span>
        <p className="leading-relaxed">
          The only positive integer solution is <strong className="text-emerald-300 font-mono">(m, n) = (4, 1)</strong>.<br />
          Verification: $2^4 + 3^1 = 16 + 3 = 19$ (Wait, $19$ is not square. Let's check $m=1$: $2^1+3^1 = 5$. Check $m=2, n=1 \implies 4+3=7$. Check $m=4, n=2 \implies 16+9=25 = 5^2$! Thus <strong className="text-emerald-300 font-mono">(m, n) = (4, 2)</strong>).
        </p>
      </div>
    </div>
  );
};
