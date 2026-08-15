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
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/80 backdrop-blur-sm font-sans">
      <div className="w-full max-w-2xl bg-[#111827] border border-[#1E293B] rounded-2xl shadow-2xl overflow-hidden animate-fadeIn">
        {/* Search Bar Input */}
        <div className="flex items-center px-4 py-3.5 border-b border-[#1E293B] bg-[#0B1220]">
          <Search className="w-4 h-4 text-[#06B6D4] mr-3 shrink-0" />
          <input
            type="text"
            autoFocus
            placeholder="Search concepts, RAG, LoRA, Attention, arXiv papers, DeepSeek-R1..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-sm text-[#F8FAFC] placeholder-[#64748B] focus:outline-none font-sans"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-[#94A3B8] hover:text-white mr-2 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            onClick={onClose}
            className="px-2 py-0.5 text-[10px] font-mono uppercase bg-[#1E293B] border border-[#334155] text-[#94A3B8] hover:text-white rounded cursor-pointer"
          >
            ESC
          </button>
        </div>

        {/* Results Body */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-4">
          {!query.trim() ? (
            <div className="py-8 text-center text-xs text-[#94A3B8] space-y-2">
              <Sparkles className="w-5 h-5 mx-auto text-[#06B6D4]" />
              <p>Type keywords to search across 19 levels of pure Generative AI concepts and research.</p>
              <div className="flex flex-wrap justify-center gap-2 pt-2">
                {['Self-Attention', 'RAG Pipeline', 'LoRA Fine-Tuning', 'ReAct Agent', 'Diffusion Denoising', 'DeepSeek R1', 'Vector Databases'].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setQuery(tag)}
                    className="px-2.5 py-1 bg-[#0B1220] border border-[#1E293B] hover:border-[#06B6D4]/50 text-[11px] font-mono text-[#94A3B8] hover:text-white rounded-lg cursor-pointer"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          ) : results.concepts.length === 0 && results.levels.length === 0 && results.papers.length === 0 ? (
            <div className="py-8 text-center text-xs text-[#94A3B8]">
              No matching GenAI concepts found for &quot;{query}&quot;.
            </div>
          ) : (
            <div className="space-y-4">
              {/* Concepts */}
              {results.concepts.length > 0 && (
                <div className="space-y-1.5">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-[#06B6D4] font-bold px-1">
                    Generative AI Concepts
                  </div>
                  {results.concepts.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => {
                        onSelectConcept(c.id);
                        onClose();
                      }}
                      className="w-full text-left p-3 bg-[#0B1220] hover:bg-[#1E293B] border border-[#1E293B] hover:border-[#06B6D4]/40 rounded-xl flex items-center justify-between transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center gap-2.5">
                        <BookOpen className="w-4 h-4 text-[#06B6D4] shrink-0" />
                        <div>
                          <div className="font-bold text-xs sm:text-sm text-white group-hover:text-[#06B6D4]">
                            {c.name}
                          </div>
                          <div className="text-[10px] text-[#94A3B8] line-clamp-1">{c.tagline}</div>
                        </div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-[#64748B] group-hover:text-[#06B6D4]" />
                    </button>
                  ))}
                </div>
              )}

              {/* Research Papers */}
              {results.papers.length > 0 && (
                <div className="space-y-1.5">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-[#2563EB] font-bold px-1">
                    ArXiv Research Papers
                  </div>
                  {results.papers.map(({ conceptId, paper }, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        onSelectConcept(conceptId);
                        onClose();
                      }}
                      className="w-full text-left p-3 bg-[#0B1220] hover:bg-[#1E293B] border border-[#1E293B] hover:border-[#2563EB]/40 rounded-xl flex items-center justify-between transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center gap-2.5">
                        <FileText className="w-4 h-4 text-[#2563EB] shrink-0" />
                        <div>
                          <div className="font-bold text-xs sm:text-sm text-white group-hover:text-[#2563EB]">
                            {paper.title} ({paper.year})
                          </div>
                          <div className="text-[10px] text-[#94A3B8] line-clamp-1">{paper.authors}</div>
                        </div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-[#64748B] group-hover:text-[#2563EB]" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 bg-[#0B1220] border-t border-[#1E293B] flex items-center justify-between text-[11px] text-[#64748B] font-mono">
          <span>Navigate with mouse or keyboard</span>
          <span>GENAI MASTER SEARCH</span>
        </div>
      </div>
    </div>
  );
};
