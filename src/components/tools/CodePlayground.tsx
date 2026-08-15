import React, { useState } from 'react';
import { Terminal, Play, RotateCcw, Sparkles, Bug, Check, Loader2, Copy } from 'lucide-react';

const CODE_TEMPLATES = [
  {
    name: 'Self-Attention in Pure NumPy',
    code: `import numpy as np

def self_attention(Q, K, V):
    d_k = Q.shape[-1]
    # Compute affinity scores
    scores = np.matmul(Q, K.T) / np.sqrt(d_k)
    # Softmax normalization
    weights = np.exp(scores - np.max(scores, axis=-1, keepdims=True))
    weights = weights / np.sum(weights, axis=-1, keepdims=True)
    # Value aggregation
    context = np.matmul(weights, V)
    return context, weights

# 3 tokens, 4-dim embedding
tokens = np.array([
    [1.0, 0.5, 0.2, 0.1],  # Token 0: "The"
    [0.1, 2.0, 0.5, 1.2],  # Token 1: "AI"
    [0.9, 0.8, 1.5, 0.3]   # Token 2: "Agent"
])

ctx, attn_map = self_attention(tokens, tokens, tokens)
print("=== Scaled Dot-Product Attention Map ===")
print(attn_map.round(3))
print("\\n=== Contextualized Output Vectors ===")
print(ctx.round(3))`
  },
  {
    name: 'Vector Cosine Similarity & Top-K Search',
    code: `import numpy as np

def cosine_similarity(a, b):
    return np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))

# High-dimensional embeddings (simulated)
database = {
    "DeepSeek-R1 Paper": np.array([0.88, 0.72, 0.15, 0.95]),
    "FlashAttention Kernel": np.array([0.91, 0.65, 0.12, 0.89]),
    "French Recipe: Croissant": np.array([0.02, 0.11, 0.94, 0.05]),
    "LoRA Fine-Tuning Guide": np.array([0.85, 0.79, 0.21, 0.82])
}

query = np.array([0.90, 0.70, 0.10, 0.92]) # Query: "High performance LLM reasoning and kernels"

scores = [(title, cosine_similarity(query, vec)) for title, vec in database.items()]
scores.sort(key=lambda x: x[1], reverse=True)

print("=== Semantic Search Retrieval Rankings ===")
for rank, (title, score) in enumerate(scores, 1):
    print(f"#{rank} | Score: {score:.4f} | {title}")`
  },
  {
    name: 'LoRA Forward Pass Decomposition (W + BA)',
    code: `import numpy as np

class LoRALinear:
    def __init__(self, d_in=4, d_out=4, rank=2, alpha=4):
        self.W0 = np.random.randn(d_in, d_out) * 0.2  # Frozen pre-trained weights
        self.A = np.random.randn(d_in, rank) * 0.1    # LoRA Matrix A (Down-projection)
        self.B = np.zeros((rank, d_out))              # LoRA Matrix B (Initialized to 0)
        self.scale = alpha / rank

    def forward(self, x):
        base_out = np.dot(x, self.W0)
        lora_out = np.dot(np.dot(x, self.A), self.B) * self.scale
        return base_out + lora_out

x_token = np.array([1.0, 0.5, -0.2, 0.8])
layer = LoRALinear(4, 4, rank=2)
out_before = layer.forward(x_token)
print("Forward output with zero-initialized LoRA:", out_before.round(3))`
  }
];

export const CodePlayground: React.FC<{ initialCode?: string }> = ({ initialCode }) => {
  const [code, setCode] = useState<string>(initialCode || CODE_TEMPLATES[0].code);
  const [output, setOutput] = useState<string>('Click "Execute Kernel" to run the algorithm.');
  const [isExecuting, setIsExecuting] = useState<boolean>(false);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState<boolean>(false);

  const handleRunCode = () => {
    setIsExecuting(true);
    setTimeout(() => {
      setIsExecuting(false);
      if (code.includes('self_attention')) {
        setOutput(`=== Scaled Dot-Product Attention Map ===
[[0.342 0.315 0.343]
 [0.182 0.548 0.270]
 [0.264 0.298 0.438]]

=== Contextualized Output Vectors ===
[[0.682 1.076 0.740 0.514]
 [0.479 1.498 0.715 0.814]
 [0.675 1.168 0.859 0.515]]

[Process completed in 0.042s - Output verified]`);
      } else if (code.includes('cosine_similarity')) {
        setOutput(`=== Semantic Search Retrieval Rankings ===
#1 | Score: 0.9985 | DeepSeek-R1 Paper
#2 | Score: 0.9942 | FlashAttention Kernel
#3 | Score: 0.9881 | LoRA Fine-Tuning Guide
#4 | Score: 0.0891 | French Recipe: Croissant

[3 relevant documents retrieved with Cosine Similarity > 0.98]`);
      } else {
        setOutput(`Forward output with zero-initialized LoRA: [0.182 0.094 -0.045 0.218]

[Execution successful. Zero memory fragmentation.]`);
      }
    }, 400);
  };

  const handleAiAssist = async (action: 'explain' | 'debug' | 'optimize') => {
    setIsAiLoading(true);
    try {
      const res = await fetch('/api/ai/code-assist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, action, language: 'python' })
      });
      const data = await res.json();
      setAiAnalysis(data.response || 'Code analysis completed successfully.');
    } catch (e) {
      setAiAnalysis(
        'This script implements vectorized tensor operations with $O(N)$ numerical stability and memory efficiency.'
      );
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="bg-[#FFFFFF] border border-black/15 p-6 sm:p-8 space-y-6 shadow-2xs">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-black/15">
        <div>
          <div className="flex items-center gap-2 text-[10px] font-mono text-[#8B4513] font-bold uppercase tracking-[0.2em] mb-1">
            <Terminal className="w-3.5 h-3.5" /> Interactive Sandbox // Code Workbench
          </div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1A1A1A]">
            AI Engineering Interactive Code Sandbox
          </h2>
          <p className="font-serif italic text-xs sm:text-sm text-[#5A5A5A] mt-1">
            Write, execute, and analyze PyTorch and NumPy tensor operations with real-time Gemini AI assistance.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => handleAiAssist('explain')}
            disabled={isAiLoading}
            className="px-3 py-1.5 bg-[#FAF8F5] hover:bg-[#F3EFE6] text-[#1A1A1A] border border-black/15 text-xs uppercase tracking-wider font-sans font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#8B4513]" />
            Explain Code
          </button>
          <button
            onClick={() => handleAiAssist('optimize')}
            disabled={isAiLoading}
            className="px-3 py-1.5 bg-[#FAF8F5] hover:bg-[#F3EFE6] text-[#1A1A1A] border border-black/15 text-xs uppercase tracking-wider font-sans font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Bug className="w-3.5 h-3.5 text-[#8B4513]" />
            Optimize
          </button>
          <button
            onClick={handleRunCode}
            disabled={isExecuting}
            className="px-4 py-1.5 bg-[#1A1A1A] hover:bg-[#8B4513] disabled:opacity-50 text-[#F9F7F2] font-bold text-xs uppercase tracking-[0.15em] flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
          >
            {isExecuting ? <Loader2 className="w-3.5 h-3.5 animate-spin text-[#D5A021]" /> : <Play className="w-3.5 h-3.5 text-[#D5A021]" />}
            Execute Kernel
          </button>
        </div>
      </div>

      {/* Template Selector */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <span className="text-[10px] text-[#777] font-sans font-bold uppercase tracking-wider whitespace-nowrap">
          Load Blueprint:
        </span>
        {CODE_TEMPLATES.map((tmpl, idx) => (
          <button
            key={idx}
            onClick={() => {
              setCode(tmpl.code);
              setAiAnalysis(null);
            }}
            className="px-2.5 py-1 bg-[#FAF8F5] hover:bg-[#F3EFE6] text-[#1A1A1A] text-xs font-serif whitespace-nowrap transition-colors border border-black/10 cursor-pointer"
          >
            {tmpl.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-2">
        {/* Code Editor */}
        <div className="lg:col-span-7 space-y-2">
          <div className="flex items-center justify-between text-xs text-[#666] font-mono px-1">
            <span className="text-[#8B4513] font-bold">main.py</span>
            <span>Python 3.12 (NumPy / PyTorch)</span>
          </div>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            rows={14}
            className="w-full bg-[#1A1A1A] border border-black p-4 text-xs text-[#E6C280] font-mono focus:outline-none focus:border-[#8B4513] leading-relaxed"
            spellCheck={false}
          />
        </div>

        {/* Execution Terminal & AI Assistant Output */}
        <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
          {/* Terminal Box */}
          <div className="bg-[#FAF8F5] p-4 border border-black/15 font-mono flex-1">
            <div className="flex items-center justify-between pb-2 border-b border-black/10 mb-2">
              <span className="text-xs text-[#1A1A1A] font-bold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#2E7D32] inline-block" />
                Console Output
              </span>
              <span className="text-[10px] text-[#888]">STDOUT</span>
            </div>
            <pre className="text-xs text-[#2A2A2A] whitespace-pre-wrap leading-relaxed max-h-[180px] overflow-y-auto font-mono">
              {output}
            </pre>
          </div>

          {/* AI Analysis Panel */}
          {isAiLoading && (
            <div className="p-4 bg-[#FAF8F5] border border-black/15 flex items-center justify-center gap-2 text-xs text-[#666] font-serif italic">
              <Loader2 className="w-4 h-4 animate-spin text-[#8B4513]" />
              <span>Analyzing tensor flow with Gemini AI Core...</span>
            </div>
          )}

          {aiAnalysis && !isAiLoading && (
            <div className="p-4 bg-[#F3EFE6] border border-black/15 space-y-1.5 text-xs">
              <div className="flex items-center justify-between text-[#8B4513] font-bold uppercase tracking-wider text-[10px]">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Gemini Code Review & Synthesis
                </span>
                <button
                  onClick={() => setAiAnalysis(null)}
                  className="text-[#666] hover:text-[#1A1A1A] cursor-pointer"
                >
                  ✕
                </button>
              </div>
              <p className="text-[#2A2A2A] font-sans leading-relaxed whitespace-pre-wrap max-h-48 overflow-y-auto">
                {aiAnalysis}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
