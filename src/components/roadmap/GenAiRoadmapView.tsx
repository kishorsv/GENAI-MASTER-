import React, { useState } from 'react';
import {
  Sparkles,
  Search,
  CheckCircle2,
  Lock,
  ArrowRight,
  Zap,
  Grid,
  GitCommit,
  BookOpen,
  Filter,
  Microscope
} from 'lucide-react';
import { ALL_GENAI_LEVELS, ALL_GENAI_CONCEPTS } from '../../data/genAiMasterData';
import { GenAiLevel, GenAiConcept, UserProfile } from '../../types';

interface GenAiRoadmapViewProps {
  userProfile: UserProfile;
  onSelectConcept: (conceptId: string) => void;
}

export const GenAiRoadmapView: React.FC<GenAiRoadmapViewProps> = ({
  userProfile,
  onSelectConcept
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [viewMode, setViewMode] = useState<'track' | 'grid'>('track');

  const categories = [
    'All',
    'Fundamentals',
    'Core GenAI',
    'Embeddings',
    'Transformers',
    'LLMs',
    'Prompt Engineering',
    'Post-Training',
    'RAG',
    'Vector Databases',
    'AI Agents',
    'Multimodal GenAI',
    'Diffusion Models',
    'Fine-Tuning',
    'GenAI Memory',
    'Tools & Function Calling',
    'GenAI Evaluation',
    'GenAI Safety',
    'Advanced GenAI',
    'GenAI Research'
  ];

  const filteredLevels = ALL_GENAI_LEVELS.filter(lvl => {
    const matchesCategory = selectedCategory === 'All' || lvl.category === selectedCategory;
    const matchesSearch =
      searchQuery.trim() === '' ||
      lvl.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lvl.concepts.some(c =>
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.tagline.toLowerCase().includes(searchQuery.toLowerCase())
      );
    return matchesCategory && matchesSearch;
  });

  const totalConcepts = ALL_GENAI_CONCEPTS.length;
  const completedCount = userProfile.completedConceptIds.length;
  const progressPercent = totalConcepts > 0 ? Math.round((completedCount / totalConcepts) * 100) : 0;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8 text-gray-100 font-sans">
      {/* Top Futuristic Hero */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#0e121d] via-[#090b12] to-[#040609] border border-emerald-500/20 p-8 text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold tracking-widest uppercase">
          <Sparkles className="w-3.5 h-3.5" /> PURE GENERATIVE AI ROADMAP (LEVELS 01 — 19)
        </div>

        <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          GENAI <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-cyan-400 to-purple-400">MASTER</span>
        </h1>
        <p className="text-gray-300 text-base max-w-2xl mx-auto leading-relaxed">
          From first-principles tokens, attention matrices, and RAG to autonomous multi-agent loops, latent diffusion, and frontier research papers.
        </p>

        {/* Global Progress Bar */}
        <div className="max-w-md mx-auto pt-4 space-y-2">
          <div className="flex justify-between text-xs font-mono text-gray-400">
            <span>Overall Curriculum Mastery:</span>
            <span className="text-emerald-400 font-bold">{progressPercent}% ({completedCount}/{totalConcepts} Concepts)</span>
          </div>
          <div className="w-full bg-gray-900 h-2.5 rounded-full overflow-hidden border border-gray-800">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 via-cyan-400 to-purple-500 transition-all duration-500"
              style={{ width: `${Math.max(2, progressPercent)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-[#0c0e15] p-4 rounded-2xl border border-gray-800">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            type="text"
            placeholder="Search concepts, RAG, LoRA, MoE..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full bg-[#06080d] border border-gray-800 rounded-xl pl-9 pr-4 py-2 text-xs font-mono text-gray-200 placeholder-gray-600 focus:border-emerald-500 outline-none"
          />
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center gap-2 self-end md:self-auto">
          <div className="flex bg-gray-900 border border-gray-800 rounded-xl p-1 text-xs font-mono">
            <button
              onClick={() => setViewMode('track')}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg transition ${
                viewMode === 'track' ? 'bg-emerald-600 text-white font-bold' : 'text-gray-400 hover:text-white'
              }`}
            >
              <GitCommit className="w-3.5 h-3.5" /> Node Track
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg transition ${
                viewMode === 'grid' ? 'bg-emerald-600 text-white font-bold' : 'text-gray-400 hover:text-white'
              }`}
            >
              <Grid className="w-3.5 h-3.5" /> Grid View
            </button>
          </div>
        </div>
      </div>

      {/* Category Horizontal Filter */}
      <div className="overflow-x-auto pb-2 flex gap-1.5 scrollbar-thin">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono whitespace-nowrap transition border ${
              selectedCategory === cat
                ? 'bg-emerald-950 border-emerald-500 text-emerald-300 font-bold'
                : 'bg-gray-900/50 border-gray-800 text-gray-400 hover:text-gray-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* ROADMAP LEVELS CONTAINER */}
      <div className="space-y-6">
        {filteredLevels.map((level, lvlIdx) => {
          const levelConcepts = level.concepts;
          const levelCompleted = levelConcepts.every(c => userProfile.completedConceptIds.includes(c.id));
          const levelCompletedCount = levelConcepts.filter(c => userProfile.completedConceptIds.includes(c.id)).length;

          return (
            <div
              key={level.id}
              className="rounded-2xl bg-[#090b11] border border-gray-800/80 hover:border-emerald-500/30 transition-all p-6 space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-gray-800/80 gap-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-950/80 border border-emerald-500/30 flex items-center justify-center font-mono font-extrabold text-sm text-emerald-400">
                    {level.levelNumber < 10 ? `0${level.levelNumber}` : level.levelNumber}
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-emerald-400 font-bold block uppercase">
                      Level {level.levelNumber} • {level.category}
                    </span>
                    <h2 className="text-lg font-extrabold text-white">{level.title.split(' — ')[1] || level.title}</h2>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono text-gray-400">
                  <span className="px-2 py-1 rounded bg-gray-900 border border-gray-800">
                    {levelCompletedCount} / {levelConcepts.length} Completed
                  </span>
                  {levelCompleted && (
                    <span className="px-2 py-1 rounded bg-emerald-950 text-emerald-400 font-bold border border-emerald-800">
                      MASTERED
                    </span>
                  )}
                </div>
              </div>

              <p className="text-xs text-gray-400 leading-relaxed max-w-4xl">
                {level.description}
              </p>

              {/* Concepts List */}
              <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 gap-3 pt-2' : 'space-y-2 pt-2'}>
                {levelConcepts.map((concept, cIdx) => {
                  const isDone = userProfile.completedConceptIds.includes(concept.id);

                  return (
                    <div
                      key={concept.id}
                      onClick={() => onSelectConcept(concept.id)}
                      className={`group p-4 rounded-xl border transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                        isDone
                          ? 'bg-emerald-950/20 border-emerald-500/30 hover:border-emerald-500'
                          : 'bg-[#06080d] border-gray-800/90 hover:border-gray-700 hover:bg-gray-900/60'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          {isDone ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                          ) : (
                            <div className="w-4 h-4 rounded-full border border-gray-600 shrink-0" />
                          )}
                          <h3 className="text-sm font-bold text-white group-hover:text-emerald-300 transition">
                            {concept.name}
                          </h3>
                        </div>
                        <p className="text-xs text-gray-400 line-clamp-1 pl-6">
                          {concept.tagline}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 self-end sm:self-auto pl-6 sm:pl-0">
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-gray-900 text-gray-400 border border-gray-800">
                          ⏱️ {concept.estimatedMinutes}m
                        </span>
                        <button className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600/80 hover:bg-emerald-500 text-xs font-bold text-white transition">
                          Learn <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
