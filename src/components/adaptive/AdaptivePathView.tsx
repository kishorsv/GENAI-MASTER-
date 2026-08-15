import React, { useState } from 'react';
import { Sparkles, Compass, CheckCircle2, ArrowRight, Target, Flame, Brain, Cpu, Layers } from 'lucide-react';
import { ALL_GENAI_CONCEPTS, getConceptById } from '../../data/genAiMasterData';
import { UserProfile, GenAiConcept } from '../../types';

interface TrackDefinition {
  id: string;
  name: string;
  roleTitle: string;
  description: string;
  targetConceptIds: string[];
  icon: string;
  badgeColor: string;
}

const ADAPTIVE_TRACKS: TrackDefinition[] = [
  {
    id: 'track-rag',
    name: 'Enterprise RAG Architect',
    roleTitle: 'Production Retrieval & Grounding Engineer',
    description: 'Master dense embeddings, chunking strategies, vector databases (HNSW), Hybrid Search, and Grounding evaluation.',
    icon: '⚡',
    badgeColor: 'border-cyan-500/40 text-cyan-400 bg-cyan-950/40',
    targetConceptIds: [
      'c-tokens-logits',
      'c-embeddings-vectors',
      'c-vector-db-ann',
      'c-rag-fundamentals',
      'c-advanced-rag-reranking',
      'c-eval-ragas-ares'
    ]
  },
  {
    id: 'track-agents',
    name: 'Autonomous AI Agent Developer',
    roleTitle: 'Tool-Calling & Multi-Agent Systems Engineer',
    description: 'Master structured outputs, Function Calling, ReAct planning loops, LangGraph, and multi-agent coordination.',
    icon: '🤖',
    badgeColor: 'border-emerald-500/40 text-emerald-400 bg-emerald-950/40',
    targetConceptIds: [
      'c-prompt-engineering',
      'c-tools-function-calling',
      'c-structured-outputs-json',
      'c-agent-loops-react',
      'c-multi-agent-systems',
      'c-genai-memory'
    ]
  },
  {
    id: 'track-finetune',
    name: 'Post-Training & Fine-Tuning Specialist',
    roleTitle: 'LLM Alignment & Quantization Engineer',
    description: 'Master Low-Rank Adaptation (LoRA/QLoRA), Direct Preference Optimization (DPO), and AWQ/GGUF quantization.',
    icon: '🔥',
    badgeColor: 'border-amber-500/40 text-amber-400 bg-amber-950/40',
    targetConceptIds: [
      'c-transformer-architecture',
      'c-llm-foundations',
      'c-peft-lora-qlora',
      'c-rlhf-dpo-alignment',
      'c-quantization-awq-gguf'
    ]
  },
  {
    id: 'track-research',
    name: 'Frontier GenAI Researcher',
    roleTitle: 'Next-Gen Architecture & Reasoning Scientist',
    description: 'Master Test-Time Compute (DeepSeek R1), Mixture of Experts (MoE), and Diffusion SDE mathematical trajectories.',
    icon: '🔬',
    badgeColor: 'border-purple-500/40 text-purple-400 bg-purple-950/40',
    targetConceptIds: [
      'c-self-attention',
      'c-diffusion-fundamentals',
      'c-moe-architecture',
      'c-reasoning-models-cot',
      'c-research-breakthroughs'
    ]
  }
];

export const AdaptivePathView: React.FC<{
  userProfile: UserProfile;
  onSelectConcept: (id: string) => void;
}> = ({ userProfile, onSelectConcept }) => {
  const [selectedTrackId, setSelectedTrackId] = useState<string>('track-rag');

  const currentTrack = ADAPTIVE_TRACKS.find(t => t.id === selectedTrackId) || ADAPTIVE_TRACKS[0];

  const trackConcepts: GenAiConcept[] = currentTrack.targetConceptIds
    .map(id => getConceptById(id))
    .filter((c): c is GenAiConcept => !!c);

  const completedInTrack = trackConcepts.filter(c => userProfile.completedConceptIds.includes(c.id)).length;
  const trackProgress = trackConcepts.length > 0 ? Math.round((completedInTrack / trackConcepts.length) * 100) : 0;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8 text-gray-100 font-sans">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-950/60 via-[#0a0c14] to-[#040609] border border-emerald-500/20 p-8 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold uppercase">
          <Compass className="w-3.5 h-3.5" /> DYNAMIC ADAPTIVE CURRICULUM ENGINE
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          Adaptive Career-Targeted Learning Paths
        </h1>
        <p className="text-gray-300 text-sm max-w-2xl leading-relaxed">
          Select your target Generative AI specialty. The adaptive engine dynamically rearranges your sequence to achieve direct mastery with zero wasted time.
        </p>
      </div>

      {/* Track Selection Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {ADAPTIVE_TRACKS.map(t => {
          const isSelected = t.id === selectedTrackId;
          return (
            <button
              key={t.id}
              onClick={() => setSelectedTrackId(t.id)}
              className={`p-5 rounded-2xl border text-left transition-all space-y-2 flex flex-col justify-between ${
                isSelected
                  ? 'bg-[#0f1422] border-emerald-400 ring-2 ring-emerald-500/30 shadow-xl'
                  : 'bg-[#080a10] border-gray-800 hover:border-gray-700 hover:bg-gray-900/50'
              }`}
            >
              <div>
                <span className="text-2xl block mb-1">{t.icon}</span>
                <h3 className="text-base font-bold text-white leading-tight">{t.name}</h3>
                <span className="text-[11px] font-mono text-gray-400 block mt-1">{t.roleTitle}</span>
              </div>
              <p className="text-xs text-gray-400 line-clamp-2 mt-2 font-sans">{t.description}</p>
            </button>
          );
        })}
      </div>

      {/* Active Track Sequence Timeline */}
      <div className="bg-[#090b11] border border-gray-800 rounded-3xl p-6 md:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-gray-800 gap-3">
          <div>
            <span className={`text-xs font-mono px-2.5 py-0.5 rounded border font-bold uppercase ${currentTrack.badgeColor}`}>
              Active Adaptive Sequence: {currentTrack.name}
            </span>
            <h2 className="text-xl font-bold text-white mt-1">Recommended Concept Mastery Sequence</h2>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono text-gray-400">
            <span>Progress: {completedInTrack} / {trackConcepts.length} ({trackProgress}%)</span>
            <div className="w-24 bg-gray-800 h-2 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full" style={{ width: `${trackProgress}%` }} />
            </div>
          </div>
        </div>

        {/* Steps Timeline */}
        <div className="space-y-4">
          {trackConcepts.map((concept, idx) => {
            const isDone = userProfile.completedConceptIds.includes(concept.id);
            return (
              <div
                key={concept.id}
                onClick={() => onSelectConcept(concept.id)}
                className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  isDone
                    ? 'bg-emerald-950/20 border-emerald-500/30'
                    : 'bg-[#06080d] border-gray-800 hover:border-emerald-500/40 hover:bg-gray-900/60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gray-900 border border-gray-700 flex items-center justify-center font-mono text-xs font-bold text-gray-300 shrink-0">
                    0{idx + 1}
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-emerald-400 uppercase font-bold block">
                      {concept.levelTitle}
                    </span>
                    <h3 className="text-sm font-bold text-white">{concept.name}</h3>
                    <p className="text-xs text-gray-400 line-clamp-1">{concept.tagline}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-end sm:self-auto">
                  {isDone ? (
                    <span className="flex items-center gap-1 text-xs font-mono text-emerald-400 font-bold">
                      <CheckCircle2 className="w-4 h-4" /> Done
                    </span>
                  ) : (
                    <button className="flex items-center gap-1 px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white transition">
                      Start <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
