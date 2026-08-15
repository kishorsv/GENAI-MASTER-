import React, { useState } from 'react';
import { Sliders, Cpu, HardDrive, CheckCircle2, XCircle, Info, Sparkles } from 'lucide-react';

const PRESET_MODELS = [
  { name: 'LLaMA 3 8B', params: 8.0, d_model: 4096, n_layers: 32, n_heads: 32, n_kv_heads: 8 },
  { name: 'Mistral 7B', params: 7.2, d_model: 4096, n_layers: 32, n_heads: 32, n_kv_heads: 8 },
  { name: 'Gemma 2 9B', params: 9.2, d_model: 3584, n_layers: 42, n_heads: 16, n_kv_heads: 8 },
  { name: 'LLaMA 3 70B', params: 70.6, d_model: 8192, n_layers: 80, n_heads: 64, n_kv_heads: 8 }
];

export const LoraCalculator: React.FC = () => {
  const [selectedModel, setSelectedModel] = useState(PRESET_MODELS[0]);
  const [rank, setRank] = useState<number>(16);
  const [alpha, setAlpha] = useState<number>(32);
  const [quantization, setQuantization] = useState<'fp16' | 'int8' | 'int4'>('int4');
  const [targetAllLinears, setTargetAllLinears] = useState<boolean>(true);
  const [batchSize, setBatchSize] = useState<number>(4);
  const [seqLen, setSeqLen] = useState<number>(2048);

  const bytesPerParam = quantization === 'fp16' ? 2 : quantization === 'int8' ? 1 : 0.5;
  const baseModelVramGb = (selectedModel.params * 1e9 * bytesPerParam) / (1024 ** 3);

  const numProjMatrices = targetAllLinears ? 7 : 2;
  const loraParamsPerLayer = numProjMatrices * 2 * selectedModel.d_model * rank;
  const totalLoraParams = loraParamsPerLayer * selectedModel.n_layers;
  const loraParamsMillion = totalLoraParams / 1e6;
  const percentTrainable = (totalLoraParams / (selectedModel.params * 1e9)) * 100;

  const loraVramGb = (totalLoraParams * (2 + 8 + 4)) / (1024 ** 3);
  const kvCacheVramGb =
    (2 * 2 * batchSize * seqLen * selectedModel.n_layers * selectedModel.n_kv_heads * 128) / (1024 ** 3);
  const activationVramGb = batchSize * seqLen * selectedModel.d_model * selectedModel.n_layers * 0.000002;

  const totalVramGb = baseModelVramGb + loraVramGb + kvCacheVramGb + activationVramGb + 1.2;

  const GPUs = [
    { name: 'NVIDIA RTX 4090', vram: 24, costPerHour: '$0.45/hr' },
    { name: 'NVIDIA A100 (40GB)', vram: 40, costPerHour: '$1.20/hr' },
    { name: 'NVIDIA A100 (80GB)', vram: 80, costPerHour: '$1.85/hr' },
    { name: 'NVIDIA H100 (80GB)', vram: 80, costPerHour: '$3.50/hr' }
  ];

  return (
    <div className="bg-[#FFFFFF] border border-black/15 p-6 sm:p-8 space-y-6 shadow-2xs">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-black/15">
        <div>
          <div className="flex items-center gap-2 text-[10px] font-mono text-[#8B4513] font-bold uppercase tracking-[0.2em] mb-1">
            <Sliders className="w-3.5 h-3.5" /> Hardware Sizing // Parameter Efficiency
          </div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1A1A1A]">
            Interactive LoRA & QLoRA Memory / VRAM Calculator
          </h2>
          <p className="font-serif italic text-xs sm:text-sm text-[#5A5A5A] mt-1">
            Calculate exact trainable adapter parameters, precision trade-offs, and GPU hardware feasibility.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Configuration Controls */}
        <div className="lg:col-span-6 space-y-4">
          <div>
            <label className="text-[10px] font-sans font-bold uppercase tracking-[0.15em] text-[#666] block mb-1.5">
              Select Base Model
            </label>
            <div className="grid grid-cols-2 gap-2">
              {PRESET_MODELS.map((m) => (
                <button
                  key={m.name}
                  onClick={() => setSelectedModel(m)}
                  className={`p-3 border text-left text-xs transition-all cursor-pointer ${
                    selectedModel.name === m.name
                      ? 'bg-[#1A1A1A] text-[#F9F7F2] border-black shadow-2xs'
                      : 'bg-[#FAF8F5] border-black/15 text-[#1A1A1A] hover:bg-[#F3EFE6]'
                  }`}
                >
                  <div className="font-serif font-bold">{m.name}</div>
                  <div className={`text-[10px] font-mono mt-0.5 ${selectedModel.name === m.name ? 'text-[#D5A021]' : 'text-[#777]'}`}>
                    {m.params}B params • {m.n_layers} layers
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Quantization */}
          <div>
            <label className="text-[10px] font-sans font-bold uppercase tracking-[0.15em] text-[#666] block mb-1.5">
              Quantization Precision (Base Model)
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'fp16', label: '16-bit FP16' },
                { id: 'int8', label: '8-bit INT8' },
                { id: 'int4', label: '4-bit NF4 (QLoRA)' }
              ].map((q) => (
                <button
                  key={q.id}
                  onClick={() => setQuantization(q.id as any)}
                  className={`p-2.5 border text-center text-xs font-sans uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                    quantization === q.id
                      ? 'bg-[#1A1A1A] text-[#F9F7F2] border-black shadow-2xs'
                      : 'bg-[#FAF8F5] border-black/15 text-[#555] hover:text-[#1A1A1A]'
                  }`}
                >
                  {q.label}
                </button>
              ))}
            </div>
          </div>

          {/* LoRA Rank & Alpha Sliders */}
          <div className="bg-[#FAF8F5] p-4 border border-black/15 space-y-4">
            <div>
              <div className="flex items-center justify-between text-xs mb-1 font-sans">
                <span className="text-[#555]">LoRA Rank (r):</span>
                <span className="font-mono text-[#8B4513] font-bold">r = {rank}</span>
              </div>
              <input
                type="range"
                min="4"
                max="128"
                step="4"
                value={rank}
                onChange={(e) => setRank(parseInt(e.target.value))}
                className="w-full accent-[#8B4513] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-[#777] mt-1 font-mono">
                <span>r=4 (Minimal)</span>
                <span>r=16 (Standard)</span>
                <span>r=64 (Deep)</span>
                <span>r=128</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-black/10 text-xs">
              <label className="text-[#333] cursor-pointer flex items-center gap-2 font-sans">
                <input
                  type="checkbox"
                  checked={targetAllLinears}
                  onChange={(e) => setTargetAllLinears(e.target.checked)}
                  className="accent-[#8B4513] w-4 h-4 cursor-pointer"
                />
                Target All Linear Projections (q, k, v, o, gate, up, down)
              </label>
            </div>
          </div>
        </div>

        {/* Right: VRAM Breakdown & GPU Compatibility */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-[#FAF8F5] p-5 border border-black/15 space-y-4">
            <h3 className="text-[10px] font-sans font-bold uppercase tracking-[0.15em] text-[#666] flex items-center gap-1.5">
              <HardDrive className="w-3.5 h-3.5 text-[#8B4513]" />
              Required VRAM & Parameter Footprint
            </h3>

            {/* Total VRAM Callout */}
            <div className="p-4 bg-[#FFFFFF] border border-black/15 flex items-center justify-between shadow-2xs">
              <div>
                <div className="text-[10px] font-sans uppercase tracking-wider text-[#777]">Peak Fine-Tuning VRAM:</div>
                <div className="text-2xl font-bold font-mono text-[#8B4513] mt-0.5">
                  {totalVramGb.toFixed(2)} GB
                </div>
              </div>
              <div className="text-right">
                <div className="text-[10px] font-sans uppercase tracking-wider text-[#777]">Trainable Parameters:</div>
                <div className="text-sm font-bold font-mono text-[#2E7D32]">
                  {loraParamsMillion.toFixed(2)}M ({percentTrainable.toFixed(3)}%)
                </div>
              </div>
            </div>

            {/* Detailed Table */}
            <div className="space-y-2 text-xs font-mono">
              <div className="flex justify-between text-[#555] pb-1 border-b border-black/10">
                <span>1. Base Model Weights ({quantization.toUpperCase()}):</span>
                <span className="text-[#1A1A1A] font-bold">{baseModelVramGb.toFixed(2)} GB</span>
              </div>
              <div className="flex justify-between text-[#555] pb-1 border-b border-black/10">
                <span>2. LoRA Adapters + AdamW States:</span>
                <span className="text-[#8B4513] font-bold">{loraVramGb.toFixed(2)} GB</span>
              </div>
              <div className="flex justify-between text-[#555] pb-1 border-b border-black/10">
                <span>3. KV-Cache & Forward Activations:</span>
                <span className="text-[#1A1A1A]">{(kvCacheVramGb + activationVramGb).toFixed(2)} GB</span>
              </div>
              <div className="flex justify-between text-[#555]">
                <span>4. CUDA Context Overhead:</span>
                <span className="text-[#1A1A1A]">1.20 GB</span>
              </div>
            </div>
          </div>

          {/* GPU Hardware Feasibility Grid */}
          <div className="bg-[#FAF8F5] p-4 border border-black/15 space-y-2">
            <div className="text-[10px] font-sans font-bold uppercase tracking-[0.15em] text-[#666] mb-1">
              GPU Hardware Sizing & Compatibility
            </div>
            {GPUs.map((gpu) => {
              const canFit = gpu.vram >= totalVramGb;
              return (
                <div
                  key={gpu.name}
                  className={`flex items-center justify-between p-2.5 border text-xs font-sans ${
                    canFit
                      ? 'bg-[#E8F5E9] border-[#C8E6C9] text-[#1B5E20]'
                      : 'bg-[#FFEBEE] border-[#FFCDD2] text-[#B71C1C]'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {canFit ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#2E7D32]" />
                    ) : (
                      <XCircle className="w-3.5 h-3.5 text-[#C62828]" />
                    )}
                    <span className="font-bold">{gpu.name} ({gpu.vram}GB)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[11px] text-[#666] font-mono">{gpu.costPerHour}</span>
                    <span
                      className={`px-2 py-0.5 font-mono text-[9px] font-bold uppercase border ${
                        canFit
                          ? 'bg-[#FFFFFF] text-[#2E7D32] border-[#A5D6A7]'
                          : 'bg-[#FFFFFF] text-[#C62828] border-[#EF9A9A]'
                      }`}
                    >
                      {canFit ? 'Feasible' : 'OOM'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
