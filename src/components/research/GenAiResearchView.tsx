import React, { useState } from 'react';
import { Microscope, Sparkles, ExternalLink, Search, Filter, BookOpen, Layers, CheckCircle2, Globe, RefreshCw, ArrowRight } from 'lucide-react';
import { ALL_GENAI_CONCEPTS } from '../../data/genAiMasterData';
import { GenAiResearchBreakdown } from '../../types';

export const GenAiResearchView: React.FC<{ onSelectConcept: (id: string) => void }> = ({ onSelectConcept }) => {
  const [search, setSearch] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  // Live Google Search Grounding state (gemini-3.5-flash + googleSearch)
  const [groundedQuery, setGroundedQuery] = useState<string>('');
  const [isGroundedSearching, setIsGroundedSearching] = useState<boolean>(false);
  const [groundedResult, setGroundedResult] = useState<{ text: string; sources: Array<{ title: string; url: string }> } | null>(null);
  const [groundedError, setGroundedError] = useState<string | null>(null);

  const allPapers: (GenAiResearchBreakdown & { conceptId: string; conceptName: string })[] = ALL_GENAI_CONCEPTS.flatMap(
    c => c.researchPapers.map(p => ({ ...p, conceptId: c.id, conceptName: c.name }))
  );

  const filteredPapers = allPapers.filter(p => {
    const matchesSearch =
      search.trim() === '' ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.authors.toLowerCase().includes(search.toLowerCase()) ||
      p.coreIdea.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ['All', ...Array.from(new Set(allPapers.map(p => p.category)))];

  const handleLiveSearchGrounding = async (queryToRun?: string) => {
    const q = queryToRun || groundedQuery;
    if (!q.trim()) return;

    setIsGroundedSearching(true);
    setGroundedError(null);
    try {
      const res = await fetch('/api/ai/search-grounded', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: q, topic: q })
      });
      if (!res.ok) throw new Error('Failed to retrieve search grounded research data');
      const data = await res.json();
      setGroundedResult({
        text: data.text,
        sources: data.sources || []
      });
    } catch (err: any) {
      setGroundedError(err?.message || 'Error executing Google Search Grounding.');
    } finally {
      setIsGroundedSearching(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8 text-gray-100 font-sans" id="genai-research-view-root">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-purple-950/60 via-[#0a0c14] to-[#040609] border border-purple-500/20 p-8 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950 border border-purple-500/30 text-purple-400 text-xs font-mono font-bold uppercase">
          <Microscope className="w-3.5 h-3.5" /> LEVEL 19 — RESEARCH BREAKTHROUGH HUB
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          Landmark Generative AI ArXiv Papers
        </h1>
        <p className="text-gray-300 text-sm max-w-2xl leading-relaxed">
          Every foundational milestone deconstructed: Attention Is All You Need, LoRA, FlashAttention, Chain-of-Thought, DPO, and DeepSeek-R1.
        </p>
      </div>

      {/* Live Google Search Grounding Panel (Powered by gemini-3.5-flash with googleSearch tool) */}
      <div className="p-6 rounded-3xl bg-[#080B13] border border-cyan-500/30 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-800 pb-3">
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-cyan-400" />
            <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider">
              Google Search Grounding • Live Research & Benchmarks
            </h3>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 border border-cyan-500/40 text-cyan-300">
            Model: gemini-3.5-flash (googleSearch)
          </span>
        </div>

        <p className="text-xs text-gray-400 font-sans">
          Query live web research papers, real-time benchmark scores (e.g., LiveCodeBench, SWE-bench, GSM8K), and newly published generative models grounded in Google Search data:
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="e.g. DeepSeek-R1 vs Claude 3.7 Sonnet reasoning benchmarks and test-time compute"
            value={groundedQuery}
            onChange={(e) => setGroundedQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleLiveSearchGrounding()}
            className="flex-1 bg-black/60 border border-gray-700/80 rounded-xl px-4 py-2.5 text-xs font-mono text-white placeholder-gray-500 focus:border-cyan-400 outline-none"
          />
          <button
            onClick={() => handleLiveSearchGrounding()}
            disabled={isGroundedSearching || !groundedQuery.trim()}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white text-xs font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition disabled:opacity-50 cursor-pointer"
          >
            {isGroundedSearching ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Grounding...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5" />
                <span>Search Live Web</span>
              </>
            )}
          </button>
        </div>

        {/* Quick Suggestion Chips */}
        <div className="flex flex-wrap gap-2 pt-1">
          <span className="text-[11px] font-mono text-gray-500">Quick Searches:</span>
          {[
            'DeepSeek R1 GRPO architecture',
            'FlashAttention-3 FP8 CUDA speedup',
            'Claude 3.7 hybrid reasoning mode',
            'vLLM Chunked Prefill vs SGLang benchmarks'
          ].map((prompt) => (
            <button
              key={prompt}
              onClick={() => {
                setGroundedQuery(prompt);
                handleLiveSearchGrounding(prompt);
              }}
              className="text-[10px] font-mono px-2.5 py-1 rounded-lg bg-gray-900/90 border border-gray-800 hover:border-cyan-500/50 text-gray-300 hover:text-cyan-300 transition cursor-pointer"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Grounded Results Output */}
        {groundedResult && (
          <div className="mt-4 p-5 rounded-2xl bg-black/70 border border-cyan-500/40 space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-gray-800 pb-2">
              <span className="text-xs font-mono text-cyan-400 font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                Live Grounded Search Synthesis
              </span>
              <span className="text-[10px] font-mono text-gray-400">
                {groundedResult.sources.length} Verified Sources Grounded
              </span>
            </div>

            <div className="text-xs font-sans text-gray-200 leading-relaxed whitespace-pre-wrap">
              {groundedResult.text}
            </div>

            {groundedResult.sources.length > 0 && (
              <div className="space-y-1.5 pt-3 border-t border-gray-800">
                <span className="text-[11px] font-mono text-gray-400 block font-bold">Web Grounding Sources:</span>
                <div className="flex flex-wrap gap-2">
                  {groundedResult.sources.map((s, idx) => (
                    <a
                      key={idx}
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-mono px-2.5 py-1 rounded bg-gray-900 border border-gray-700 hover:border-cyan-400 text-cyan-300 transition"
                    >
                      <span>{s.title}</span>
                      <ExternalLink className="w-3 h-3 text-gray-400" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {groundedError && (
          <div className="p-3 rounded-xl bg-red-950/60 border border-red-500/40 text-xs text-red-200">
            {groundedError}
          </div>
        )}
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-[#0c0e15] p-3.5 rounded-2xl border border-gray-800">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            type="text"
            placeholder="Search papers, authors, equations..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-[#06080d] border border-gray-800 rounded-xl pl-9 pr-4 py-2 text-xs font-mono text-gray-200 focus:border-purple-500 outline-none"
          />
        </div>

        <div className="flex gap-1.5 overflow-x-auto w-full sm:w-auto">
          {categories.map(c => (
            <button
              key={c}
              onClick={() => setSelectedCategory(c)}
              className={`px-3 py-1 rounded-lg text-xs font-mono whitespace-nowrap transition border ${
                selectedCategory === c
                  ? 'bg-purple-950 border-purple-500 text-purple-300 font-bold'
                  : 'bg-gray-900 border-gray-800 text-gray-400'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Papers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredPapers.map(paper => (
          <div
            key={paper.id}
            className="p-6 rounded-2xl bg-[#090b11] border border-purple-500/20 hover:border-purple-500/50 transition-all space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-gray-400">
                <span className="px-2 py-0.5 rounded bg-purple-950 border border-purple-800 text-purple-300 font-bold">
                  {paper.year} • {paper.category}
                </span>
                <a
                  href={paper.arxivUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 text-purple-400 hover:text-purple-300"
                >
                  ArXiv <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <h3 className="text-base font-bold text-white leading-snug">{paper.title}</h3>
              <p className="text-xs font-mono text-gray-400">{paper.authors}</p>

              <div className="space-y-2 pt-2 border-t border-gray-800/80 text-xs">
                <div className="p-2.5 rounded bg-gray-900/60 border border-gray-800">
                  <span className="text-red-400 font-bold font-mono block mb-0.5">Problem:</span>
                  <p className="text-gray-300 font-sans leading-relaxed">{paper.problemSolved}</p>
                </div>

                <div className="p-2.5 rounded bg-gray-900/60 border border-gray-800">
                  <span className="text-emerald-400 font-bold font-mono block mb-0.5">Breakthrough:</span>
                  <p className="text-gray-300 font-sans leading-relaxed">{paper.coreIdea}</p>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-gray-800 flex items-center justify-between">
              <span className="text-xs font-mono text-gray-500">
                Part of: <strong className="text-purple-300">{paper.conceptName}</strong>
              </span>
              <button
                onClick={() => onSelectConcept(paper.conceptId)}
                className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-mono font-bold transition cursor-pointer"
              >
                Learn Concept →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
