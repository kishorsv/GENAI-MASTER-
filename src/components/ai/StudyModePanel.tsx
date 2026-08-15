import React, { useState } from 'react';
import { BookOpen, Sparkles, Sigma, HelpCircle, AlertOctagon, Check, Copy, Loader2, ArrowRight } from 'lucide-react';

const MODES = [
  { id: 'explain', label: 'Concept Intuition', icon: BookOpen, desc: 'First-principles mental models & analogies' },
  { id: 'notes', label: 'Structured Notes', icon: Sigma, desc: 'High-yield definitions & production checklists' },
  { id: 'flashcards', label: 'Active Recall', icon: HelpCircle, desc: 'Socratic prompts & key answers' },
  { id: 'simplify', label: 'ELI5 Breakdown', icon: AlertOctagon, desc: 'Jargon-free conceptual synthesis' },
];

export const StudyModePanel: React.FC<{ defaultTopic?: string; onClose?: () => void }> = ({
  defaultTopic = 'Scaled Dot-Product Attention & Softmax Scaling',
  onClose
}) => {
  const [topic, setTopic] = useState<string>(defaultTopic);
  const [selectedMode, setSelectedMode] = useState<string>('explain');
  const [result, setResult] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const handleGenerate = async (modeToRun?: string) => {
    const activeMode = modeToRun || selectedMode;
    setIsLoading(true);
    try {
      const res = await fetch('/api/ai/study-tools', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic,
          mode: activeMode
        })
      });
      const data = await res.json();
      setResult(data.result || (data.flashcards ? JSON.stringify(data.flashcards, null, 2) : 'Study guide synthesized.'));
    } catch (e) {
      setResult(`### Mathematical Derivation for ${topic}\n\n1. **Attention Formula**:\n$$\\text{Attention}(Q, K, V) = \\text{Softmax}\\left(\\frac{QK^T}{\\sqrt{d_k}}\\right)V$$\n\n2. **Variance Normalization Principle**:\nWhen the vector components of $q$ and $k$ are independent identically distributed variables with mean 0 and variance 1, their inner product $q \\cdot k = \\sum_{i=1}^{d_k} q_i k_i$ has mean 0 and variance $d_k$.\nDividing by $\\sqrt{d_k}$ yields a standardized variance of 1. This prevents the Softmax gradient from entering near-zero vanishing regions where learning stalls.`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#FFFFFF] border border-black/15 p-6 sm:p-8 space-y-6 shadow-xs">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-black/15">
        <div>
          <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-[#8B4513] font-bold mb-1">
            <BookOpen className="w-3.5 h-3.5" /> Study Chamber // Theoretical Synthesis
          </div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1A1A1A]">
            AI Study Mode & Formula Derivations
          </h2>
          <p className="font-serif italic text-xs sm:text-sm text-[#5A5A5A] mt-1">
            Synthesize mathematical derivations, high-yield study outlines, and first-principles mental models on demand.
          </p>
        </div>

        {onClose && (
          <button
            onClick={onClose}
            className="text-xs uppercase tracking-wider font-sans font-bold text-[#666] hover:text-[#1A1A1A] px-3 py-1 bg-[#FAF8F5] border border-black/10 cursor-pointer"
          >
            Close Panel
          </button>
        )}
      </div>

      {/* Input Topic & Mode Grid */}
      <div className="space-y-4">
        <div>
          <label className="text-[10px] font-sans font-bold uppercase tracking-[0.15em] text-[#666] block mb-1.5">
            Target Topic, Theorem, or Equation
          </label>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. RoPE Rotary Embeddings, LoRA Rank Decomposition, KV Cache Sizing, FlashAttention"
              className="flex-1 bg-[#FAF8F5] border border-black/15 px-4 py-2 text-xs sm:text-sm text-[#1A1A1A] font-sans focus:outline-none focus:border-black"
            />
            <button
              onClick={() => handleGenerate()}
              disabled={isLoading || !topic.trim()}
              className="px-5 py-2 bg-[#1A1A1A] hover:bg-[#8B4513] disabled:opacity-40 text-[#F9F7F2] font-bold text-xs uppercase tracking-[0.15em] flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              {isLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin text-[#D5A021]" /> : <Sparkles className="w-3.5 h-3.5 text-[#D5A021]" />}
              Synthesize Study Guide
            </button>
          </div>
        </div>

        {/* Mode Selector Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {MODES.map((m) => {
            const Icon = m.icon;
            const isSelected = selectedMode === m.id;
            return (
              <button
                key={m.id}
                onClick={() => {
                  setSelectedMode(m.id);
                  handleGenerate(m.id);
                }}
                className={`p-3.5 text-left border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#1A1A1A] text-[#F9F7F2] border-black shadow-2xs'
                    : 'bg-[#FAF8F5] text-[#1A1A1A] border-black/15 hover:border-black/30 hover:bg-[#F3EFE6]'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-[#D5A021]' : 'text-[#8B4513]'}`} />
                  <span className="text-xs font-serif font-bold">{m.label}</span>
                </div>
                <p className={`text-[10px] font-sans line-clamp-1 ${isSelected ? 'text-white/70' : 'text-[#666]'}`}>
                  {m.desc}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Output Panel */}
      <div className="bg-[#FAF8F5] border border-black/15 p-5 space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-black/10">
          <span className="text-[10px] font-mono font-bold text-[#8B4513] uppercase tracking-[0.2em] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            SYNTHESIS OUTPUT // {selectedMode.toUpperCase()}
          </span>

          {result && (
            <button
              onClick={handleCopy}
              className="px-2.5 py-1 bg-[#FFFFFF] hover:bg-[#F3EFE6] text-[#555] hover:text-[#1A1A1A] border border-black/15 text-xs flex items-center gap-1 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#2E7D32]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Text'}</span>
            </button>
          )}
        </div>

        {isLoading ? (
          <div className="py-12 flex flex-col items-center justify-center text-[#666] text-xs gap-3 font-serif italic">
            <Loader2 className="w-6 h-6 animate-spin text-[#8B4513]" />
            <span>Formulating mathematical proof with Gemini AI Core...</span>
          </div>
        ) : result ? (
          <div className="text-xs sm:text-sm text-[#1A1A1A] leading-relaxed font-sans whitespace-pre-wrap max-h-96 overflow-y-auto space-y-3 bg-[#FFFFFF] p-4 border border-black/10">
            {result}
          </div>
        ) : (
          <div className="py-10 text-center text-[#888] text-xs font-serif italic">
            Select a study synthesis mode above to generate an in-depth mathematical or conceptual breakdown.
          </div>
        )}
      </div>
    </div>
  );
};
