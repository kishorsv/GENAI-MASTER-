import React, { useState } from 'react';
import { Cpu, Zap, Layers } from 'lucide-react';

export const LoraWeightsVisualizer: React.FC = () => {
  const [rank, setRank] = useState<number>(16);
  const [dim, setDim] = useState<number>(4096);

  const fullParams = dim * dim;
  const loraParams = (dim * rank) + (rank * dim);
  const reduction = (fullParams / loraParams).toFixed(0);
  const vramFullFP16 = ((fullParams * 2) / (1024 * 1024)).toFixed(1); // MB per layer
  const vramLoraFP16 = ((loraParams * 2) / (1024 * 1024)).toFixed(2);

  return (
    <div className="bg-[#0e1017] border border-emerald-500/20 rounded-xl p-5 text-gray-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-gray-800 gap-3">
        <div>
          <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest">Parameter Efficiency Engine</span>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Cpu className="w-5 h-5 text-emerald-400" />
            LoRA Low-Rank Decomposition: W = W₀ + (α/r)(B · A)
          </h3>
        </div>

        <div className="p-2 bg-emerald-950/60 border border-emerald-500/30 rounded-lg text-xs font-mono text-emerald-300 font-bold">
          ⚡ {reduction}x Fewer Trainable Parameters
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-5">
        {/* Controls */}
        <div className="p-4 rounded-lg bg-[#141724]/70 border border-gray-800 space-y-4">
          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <span className="text-gray-400">LoRA Rank ($r$):</span>
              <span className="text-emerald-400 font-bold">{rank}</span>
            </div>
            <input
              type="range"
              min="4"
              max="64"
              step="4"
              value={rank}
              onChange={e => setRank(parseInt(e.target.value))}
              className="w-full accent-emerald-400 bg-gray-800 h-2 rounded cursor-pointer"
            />
            <span className="text-[11px] text-gray-500 block mt-1">Lower rank = less memory, higher rank = more task expressivity</span>
          </div>

          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <span className="text-gray-400">Hidden Dimension ($d$):</span>
              <span className="text-cyan-400 font-bold">{dim} (LLaMA-70B)</span>
            </div>
            <select
              value={dim}
              onChange={e => setDim(parseInt(e.target.value))}
              className="w-full bg-gray-900 border border-gray-700 rounded p-2 text-xs font-mono text-white outline-none"
            >
              <option value={4096}>4096 (7B / 8B Model)</option>
              <option value={8192}>8192 (70B Model)</option>
            </select>
          </div>
        </div>

        {/* Matrix Visualization Diagram */}
        <div className="lg:col-span-2 p-5 rounded-xl bg-[#06080d] border border-gray-800 flex flex-col justify-center">
          <div className="flex flex-col sm:flex-row items-center justify-around gap-4 text-center font-mono">
            {/* Frozen Base Weight Matrix W0 */}
            <div className="p-4 rounded-lg bg-gray-900 border border-gray-700 flex flex-col items-center">
              <span className="text-xs text-gray-400 mb-1">Frozen Base $W_0$</span>
              <div className="w-24 h-24 rounded bg-gray-800 border-2 border-dashed border-gray-600 flex items-center justify-center text-xs text-gray-300 font-bold">
                {dim} × {dim}
              </div>
              <span className="text-[10px] text-red-400 mt-1 font-bold">Frozen (Zero Gradients)</span>
            </div>

            <span className="text-2xl font-bold text-gray-600">+</span>

            {/* Trainable LoRA Matrices B and A */}
            <div className="p-4 rounded-lg bg-emerald-950/30 border border-emerald-500/40 flex flex-col items-center">
              <span className="text-xs text-emerald-400 mb-1 font-bold">Trainable Low-Rank ($B \cdot A$)</span>
              <div className="flex items-center gap-2">
                <div className="w-8 h-24 rounded bg-emerald-900/80 border border-emerald-400 flex items-center justify-center text-[10px] text-emerald-200">
                  {dim}×{rank}
                </div>
                <span className="text-xs text-emerald-400 font-bold">·</span>
                <div className="w-24 h-8 rounded bg-emerald-900/80 border border-emerald-400 flex items-center justify-center text-[10px] text-emerald-200">
                  {rank}×{dim}
                </div>
              </div>
              <span className="text-[10px] text-emerald-300 mt-1 font-bold">Trainable ({reduction}x smaller)</span>
            </div>
          </div>

          {/* Numerical Comparison Bar */}
          <div className="grid grid-cols-2 gap-4 mt-6 pt-4 border-t border-gray-800 text-xs font-mono">
            <div className="p-3 rounded bg-gray-900 border border-gray-800">
              <span className="text-gray-400 block">Full Fine-Tuning Params:</span>
              <span className="text-base font-bold text-red-400">{(fullParams / 1e6).toFixed(1)} Million</span>
              <span className="text-[10px] text-gray-500 block">VRAM: ~{vramFullFP16} MB / layer</span>
            </div>
            <div className="p-3 rounded bg-emerald-950/40 border border-emerald-800/60">
              <span className="text-emerald-400 block">LoRA Trainable Params:</span>
              <span className="text-base font-bold text-emerald-300">{(loraParams / 1e3).toFixed(0)} Thousand</span>
              <span className="text-[10px] text-emerald-500 block">VRAM: ~{vramLoraFP16} MB / layer</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
