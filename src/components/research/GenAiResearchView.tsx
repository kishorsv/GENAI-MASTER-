import React, { useState } from 'react';
import { Microscope, Sparkles, ExternalLink, Search, Filter, BookOpen, Layers, CheckCircle2 } from 'lucide-react';
import { ALL_GENAI_CONCEPTS } from '../../data/genAiMasterData';
import { GenAiResearchBreakdown } from '../../types';

export const GenAiResearchView: React.FC<{ onSelectConcept: (id: string) => void }> = ({ onSelectConcept }) => {
  const [search, setSearch] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activePaper, setActivePaper] = useState<GenAiResearchBreakdown | null>(null);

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

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8 text-gray-100 font-sans">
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
                className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-mono font-bold transition"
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
