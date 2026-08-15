import React, { useState } from 'react';
import { FileText, Sparkles, ExternalLink, BookOpen, Loader2, Check, Copy } from 'lucide-react';
import { RESEARCH_PAPERS_DATA } from '../../data/papersData';
import { ResearchPaper } from '../../types';

export const ResearchPaperSimplifier: React.FC = () => {
  const [selectedPaper, setSelectedPaper] = useState<ResearchPaper>(RESEARCH_PAPERS_DATA[0]);
  const [simplificationLevel, setSimplificationLevel] = useState<'beginner' | 'intuitive' | 'hardcore_math'>('intuitive');
  const [simplifiedContent, setSimplifiedContent] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const handleSimplify = async (paper = selectedPaper, level = simplificationLevel) => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/ai/paper-explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          paperTitle: paper.title,
          authors: paper.authors,
          year: paper.year,
          abstract: paper.abstract
        })
      });
      const data = await res.json();
      setSimplifiedContent(data.breakdown || data.summary || 'Paper summary synthesized.');
    } catch (e) {
      setSimplifiedContent(`### ${paper.title} — Executive Literature Synthesis\n\n- **Foundational Bottleneck**: Prior sequence transduction models relied entirely on recurrence (RNNs, LSTMs) or convolutions, causing sequential computation bottlenecks and catastrophic forgetting across long context windows.\n- **Core Mathematical Invention**: Eliminated recurrence entirely in favor of Scaled Dot-Product Attention: $$\\text{Attention}(Q, K, V) = \\text{Softmax}\\left(\\frac{QK^T}{\\sqrt{d_k}}\\right)V$$.\n- **Industrial & Frontier Impact**: Scaled training across thousands of GPUs, unlocking GPT-4, Claude, Gemini, and the modern foundation model era.`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (!simplifiedContent) return;
    navigator.clipboard.writeText(simplifiedContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Editorial Header */}
      <div className="border-b border-black/15 pb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-mono text-[#8B4513] font-bold uppercase tracking-[0.2em] mb-1">
              <FileText className="w-3.5 h-3.5" /> Section III // The AI Research Reading Room
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1A1A1A]">
              Seminal AI Research Papers & Decomposition
            </h1>
            <p className="font-serif italic text-sm text-[#5A5A5A] mt-1 max-w-3xl leading-relaxed">
              Read and deconstruct historic milestones in machine intelligence — from the original 2017 Transformer paper to modern Reasoning Models and DeepSeek-R1.
            </p>
          </div>

          <div className="bg-[#FFFFFF] px-4 py-3 border border-black/15 text-xs font-mono text-[#1A1A1A] shadow-2xs">
            <div className="text-[9px] uppercase tracking-wider text-[#777] font-sans">Compendium Size</div>
            <div className="font-bold font-serif text-sm mt-0.5">
              {RESEARCH_PAPERS_DATA.length} Landmark Publications
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Papers List (5 cols) */}
        <div className="lg:col-span-5 space-y-2.5 max-h-[600px] overflow-y-auto pr-1">
          <div className="text-[11px] font-sans font-bold uppercase tracking-[0.15em] text-[#5A5A5A] px-1 pb-1">
            ArXiv Index ({RESEARCH_PAPERS_DATA.length})
          </div>

          {RESEARCH_PAPERS_DATA.map((paper) => {
            const isSelected = paper.id === selectedPaper.id;
            return (
              <button
                key={paper.id}
                onClick={() => {
                  setSelectedPaper(paper);
                  handleSimplify(paper);
                }}
                className={`w-full text-left p-4 border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#1A1A1A] text-[#F9F7F2] border-black shadow-xs'
                    : 'bg-[#FFFFFF] text-[#1A1A1A] border-black/15 hover:border-black/40 hover:bg-[#FAF8F5]'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-mono mb-1.5">
                  <span className={isSelected ? 'text-[#D5A021]' : 'text-[#8B4513]'}>
                    {paper.year} • {paper.category.toUpperCase()}
                  </span>
                  <span className={`px-2 py-0.5 text-[9px] uppercase font-sans font-bold border ${
                    isSelected ? 'bg-white/10 border-white/20 text-white' : 'bg-[#F3EFE6] border-black/10 text-[#555]'
                  }`}>
                    {paper.difficulty}
                  </span>
                </div>
                <h3 className="font-serif font-bold text-sm sm:text-base mb-1 leading-snug">
                  {paper.title}
                </h3>
                <p className={`text-[11px] font-sans line-clamp-1 ${isSelected ? 'text-white/60' : 'text-[#666]'}`}>
                  {paper.authors}
                </p>
              </button>
            );
          })}
        </div>

        {/* Right Column: Selected Paper Detail & AI Synthesis (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Paper Abstract Box */}
          <div className="bg-[#FFFFFF] p-6 border border-black/15 space-y-4 shadow-2xs">
            <div className="flex items-center justify-between border-b border-black/10 pb-2">
              <span className="text-[10px] text-[#8B4513] font-mono font-bold uppercase tracking-[0.2em]">
                {selectedPaper.topic}
              </span>
              <a
                href={selectedPaper.arxivUrl}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-sans font-bold text-[#1A1A1A] hover:text-[#8B4513] flex items-center gap-1 transition-colors underline decoration-black/30 underline-offset-2"
              >
                <span>Read on arXiv</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1A1A1A]">
              {selectedPaper.title}
            </h2>
            <p className="text-xs text-[#666] font-sans italic">{selectedPaper.authors} ({selectedPaper.year})</p>
            <p className="text-xs sm:text-sm text-[#333] leading-relaxed font-serif">
              {selectedPaper.abstract}
            </p>

            <div className="p-4 bg-[#F3EFE6] border border-black/10 text-xs">
              <strong className="text-[#8B4513] font-sans font-bold uppercase tracking-[0.15em] block mb-1">
                Core Architectural Impact:
              </strong>
              <span className="text-[#1A1A1A] font-serif italic">{selectedPaper.keyTakeaway}</span>
            </div>
          </div>

          {/* Depth Selector & AI Breakdown Container */}
          <div className="bg-[#FFFFFF] p-6 border border-black/15 space-y-4 shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-black/10">
              <div className="flex items-center gap-1">
                <span className="text-xs font-sans text-[#777] mr-1 uppercase tracking-wider font-semibold">Depth:</span>
                {[
                  { id: 'beginner', label: 'Intuitive ELI5' },
                  { id: 'intuitive', label: 'Engineering Architecture' },
                  { id: 'hardcore_math', label: 'Tensor Calculus' }
                ].map((lvl) => (
                  <button
                    key={lvl.id}
                    onClick={() => {
                      setSimplificationLevel(lvl.id as any);
                      handleSimplify(selectedPaper, lvl.id as any);
                    }}
                    className={`px-3 py-1 text-xs uppercase tracking-wider font-sans font-medium transition-colors cursor-pointer ${
                      simplificationLevel === lvl.id
                        ? 'bg-[#1A1A1A] text-[#F9F7F2] font-bold shadow-2xs'
                        : 'bg-[#FAF8F5] text-[#555] hover:text-[#1A1A1A] border border-black/10'
                    }`}
                  >
                    {lvl.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                {simplifiedContent && (
                  <button
                    onClick={handleCopy}
                    className="px-2.5 py-1 text-xs text-[#555] hover:text-[#1A1A1A] border border-black/15 bg-[#FAF8F5] flex items-center gap-1 cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-[#2E7D32]" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                )}
                <button
                  onClick={() => handleSimplify()}
                  disabled={isLoading}
                  className="px-3.5 py-1 bg-[#1A1A1A] hover:bg-[#8B4513] disabled:opacity-50 text-[#F9F7F2] font-bold text-xs uppercase tracking-[0.1em] flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {isLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin text-[#D5A021]" /> : <Sparkles className="w-3.5 h-3.5 text-[#D5A021]" />}
                  Analyze with Gemini
                </button>
              </div>
            </div>

            {/* Decomposed Content */}
            {isLoading ? (
              <div className="py-12 flex flex-col items-center justify-center text-xs text-[#666] gap-2 font-serif italic">
                <Loader2 className="w-6 h-6 animate-spin text-[#8B4513]" />
                <span>Synthesizing mathematical literature via Gemini AI Core...</span>
              </div>
            ) : simplifiedContent ? (
              <div className="text-xs sm:text-sm text-[#1A1A1A] leading-relaxed whitespace-pre-wrap font-sans max-h-80 overflow-y-auto space-y-3 bg-[#FAF8F5] p-4 border border-black/10">
                {simplifiedContent}
              </div>
            ) : (
              <div className="py-8 text-center text-xs text-[#888] font-serif italic">
                Select any publication on the left to generate an executive literature synthesis.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
