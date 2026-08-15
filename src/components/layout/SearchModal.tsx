import React, { useState, useEffect, useMemo } from 'react';
import { Search, X, BookOpen, Layers, FileText, ArrowRight, Terminal, Sparkles, Compass } from 'lucide-react';
import { ALL_GENAI_CONCEPTS, ALL_GENAI_LEVELS } from '../../data/genAiMasterData';
import { GenAiConcept } from '../../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectConcept: (conceptId: string) => void;
  onSelectTab: (tab: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectConcept,
  onSelectTab
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    if (!query.trim()) return { concepts: [], levels: [], papers: [] };
    const q = query.toLowerCase();

    const matchedConcepts = ALL_GENAI_CONCEPTS.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.tagline.toLowerCase().includes(q) ||
        c.whatIsIt.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q)
    ).slice(0, 6);

    const matchedLevels = ALL_GENAI_LEVELS.filter(
      (l) =>
        l.title.toLowerCase().includes(q) ||
        l.tagline.toLowerCase().includes(q) ||
        l.category.toLowerCase().includes(q)
    ).slice(0, 3);

    const matchedPapers: { conceptId: string; paper: any }[] = [];
    ALL_GENAI_CONCEPTS.forEach((c) => {
      (c.researchPapers || []).forEach((p) => {
        if (
          p.title.toLowerCase().includes(q) ||
          p.authors.toLowerCase().includes(q) ||
          p.coreIdea.toLowerCase().includes(q)
        ) {
          if (matchedPapers.length < 4) {
            matchedPapers.push({ conceptId: c.id, paper: p });
          }
        }
      });
    });

    return { concepts: matchedConcepts, levels: matchedLevels, papers: matchedPapers };
  }, [query]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/60 backdrop-blur-sm font-sans">
      <div className="w-full max-w-2xl bg-[#FFFFFF] border-2 border-[#111111] rounded-2xl shadow-2xl overflow-hidden card-editorial-shadow animate-fadeIn">
        {/* Search Bar Input */}
        <div className="flex items-center px-4 py-3.5 border-b border-[#111111]/15 bg-[#FAF8F2]">
          <Search className="w-4 h-4 text-[#111111] mr-3 shrink-0" />
          <input
            type="text"
            autoFocus
            placeholder="Search concepts, RAG, LoRA, Attention, arXiv papers, DeepSeek-R1..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-sm text-[#111111] placeholder-[#77736C] focus:outline-none font-sans"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-[#77736C] hover:text-[#111111] mr-2 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            onClick={onClose}
            className="px-2 py-0.5 text-[10px] font-mono uppercase bg-[#EEE9DF] border border-[#111111]/30 text-[#111111] rounded cursor-pointer font-bold"
          >
            ESC
          </button>
        </div>

        {/* Search Results Area */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-4">
          {!query.trim() ? (
            <div className="text-center py-8 space-y-2">
              <div className="text-xs font-mono text-[#77736C] uppercase tracking-wider font-bold">
                Quick Navigation &amp; Suggestions
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                {[
                  'Scaled Dot-Product Attention',
                  'Reciprocal Rank Fusion',
                  'ReAct Agent Loops',
                  'LoRA Adapters',
                  'Multi-Head Latent Attention',
                  'vLLM Paged Memory'
                ].map((s) => (
                  <button
                    key={s}
                    onClick={() => setQuery(s)}
                    className="px-3 py-1.5 rounded-lg bg-[#FAF8F2] hover:bg-[#EEE9DF] text-xs font-mono text-[#111111] border border-[#111111]/20 transition cursor-pointer"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {results.concepts.length === 0 &&
              results.levels.length === 0 &&
              results.papers.length === 0 ? (
                <div className="text-center py-8 text-xs font-mono text-[#77736C]">
                  No technical modules matched &quot;{query}&quot;. Try searching for &quot;Attention&quot;, &quot;RAG&quot;, or &quot;LoRA&quot;.
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Concepts */}
                  {results.concepts.length > 0 && (
                    <div className="space-y-2">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-[#77736C] font-bold">
                        Curriculum Concepts ({results.concepts.length})
                      </div>
                      <div className="space-y-1.5">
                        {results.concepts.map((c) => (
                          <div
                            key={c.id}
                            onClick={() => {
                              onSelectConcept(c.id);
                              onClose();
                            }}
                            className="p-3 bg-[#FAF8F2] hover:bg-[#EEE9DF] border border-[#111111]/15 rounded-xl cursor-pointer transition flex items-center justify-between group"
                          >
                            <div className="space-y-0.5">
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-mono font-bold px-1.5 py-0.5 bg-[#111111] text-[#C5A059] rounded text-[10px]">
                                  L{c.levelNumber}
                                </span>
                                <span className="text-xs font-bold text-[#111111] group-hover:text-black">
                                  {c.name}
                                </span>
                              </div>
                              <p className="text-[11px] text-[#4A4742] line-clamp-1">
                                {c.tagline}
                              </p>
                            </div>
                            <ArrowRight className="w-4 h-4 text-[#77736C] group-hover:text-[#111111] group-hover:translate-x-0.5 transition" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Levels */}
                  {results.levels.length > 0 && (
                    <div className="space-y-2">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-[#77736C] font-bold">
                        Levels ({results.levels.length})
                      </div>
                      <div className="space-y-1.5">
                        {results.levels.map((lvl) => (
                          <div
                            key={lvl.id}
                            onClick={() => {
                              onSelectTab('curriculum');
                              onClose();
                            }}
                            className="p-3 bg-[#FAF8F2] hover:bg-[#EEE9DF] border border-[#111111]/15 rounded-xl cursor-pointer transition flex items-center justify-between"
                          >
                            <div>
                              <div className="text-xs font-bold text-[#111111]">
                                Level {lvl.levelNumber}: {lvl.title}
                              </div>
                              <p className="text-[11px] text-[#4A4742]">{lvl.tagline}</p>
                            </div>
                            <ArrowRight className="w-4 h-4 text-[#77736C]" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
