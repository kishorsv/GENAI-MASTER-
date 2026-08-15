import React, { useState } from 'react';
import { Image as ImageIcon, Sparkles, Sliders, RefreshCw } from 'lucide-react';

export const DiffusionDenoiseVisualizer: React.FC = () => {
  const [step, setStep] = useState<number>(35); // 50 to 0
  const [cfgScale, setCfgScale] = useState<number>(7.5);
  const [prompt, setPrompt] = useState<string>('A majestic glowing cyberpunk owl perched on a neon tree branch, 8k cinematic lighting');

  // Calculate noise opacity based on step (0 = clean, 50 = pure noise)
  const noiseOpacity = step / 50;
  const clarity = ((50 - step) / 50) * 100;

  return (
    <div className="bg-[#0e1017] border border-cyan-500/20 rounded-xl p-5 text-gray-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-gray-800 gap-3">
        <div>
          <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">Iterative Latent Denoiser</span>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <ImageIcon className="w-5 h-5 text-cyan-400" />
            Diffusion Denoising Trajectory ($x_T \to x_0$)
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setStep(0)}
            className="px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-xs font-bold text-white transition"
          >
            Jump to Final ($x_0$)
          </button>
          <button
            onClick={() => setStep(50)}
            className="px-3 py-1.5 rounded-lg bg-gray-800 hover:bg-gray-700 text-xs font-medium text-gray-300 transition"
          >
            Reset to Noise ($x_T$)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-5">
        {/* Simulated Diffusion Canvas */}
        <div className="relative rounded-xl overflow-hidden border border-gray-800 bg-black aspect-square max-h-72 flex items-center justify-center">
          {/* Underlying Generated Image Art */}
          <div
            className="absolute inset-0 bg-gradient-to-br from-indigo-950 via-purple-900 to-cyan-950 flex flex-col items-center justify-center p-6 text-center transition-all duration-300"
            style={{
              filter: `blur(${step * 0.4}px) contrast(${1 + (50 - step) * 0.02})`
            }}
          >
            <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-cyan-400 to-purple-500 shadow-2xl shadow-cyan-500/50 flex items-center justify-center">
              <Sparkles className="w-12 h-12 text-white animate-pulse" />
            </div>
            <span className="mt-4 text-xs font-mono text-cyan-200 font-bold max-w-xs">
              "{prompt.slice(0, 48)}..."
            </span>
          </div>

          {/* Dynamic Gaussian Noise Overlay */}
          <div
            className="absolute inset-0 pointer-events-none mix-blend-screen opacity-90 transition-opacity"
            style={{
              opacity: noiseOpacity,
              backgroundImage: `radial-gradient(circle, #ffffff 1px, transparent 1px)`,
              backgroundSize: '4px 4px'
            }}
          />

          {/* Denoising Step Badge */}
          <div className="absolute bottom-3 left-3 px-3 py-1 rounded-md bg-black/80 backdrop-blur border border-gray-700 font-mono text-xs text-white font-bold">
            Timestep t = {step} / 50 ({clarity.toFixed(0)}% resolved)
          </div>
        </div>

        {/* Controls & Math Details */}
        <div className="space-y-4">
          <div className="p-4 rounded-lg bg-[#141724]/70 border border-gray-800">
            <div className="flex justify-between text-xs font-mono mb-2">
              <span className="text-gray-400">Reverse Denoising Step (t):</span>
              <span className="text-cyan-400 font-bold">{step} / 50</span>
            </div>
            <input
              type="range"
              min="0"
              max="50"
              step="1"
              value={step}
              onChange={e => setStep(parseInt(e.target.value))}
              className="w-full accent-cyan-400 bg-gray-800 h-2 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-gray-500 mt-1">
              <span>Pure Output (t=0)</span>
              <span>Gaussian Noise (t=50)</span>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-[#141724]/70 border border-gray-800">
            <div className="flex justify-between text-xs font-mono mb-2">
              <span className="text-gray-400">Classifier-Free Guidance (CFG Scale):</span>
              <span className="text-purple-400 font-bold">{cfgScale.toFixed(1)}</span>
            </div>
            <input
              type="range"
              min="1.0"
              max="20.0"
              step="0.5"
              value={cfgScale}
              onChange={e => setCfgScale(parseFloat(e.target.value))}
              className="w-full accent-purple-400 bg-gray-800 h-2 rounded-lg cursor-pointer"
            />
            <span className="text-[11px] text-gray-400 block mt-1">
              Formula: ε̃ = ε_uncond + {cfgScale} · (ε_cond - ε_uncond)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
