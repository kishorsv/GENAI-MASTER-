import React, { useState, useMemo, useEffect } from 'react';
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
  Flame,
  Award,
  Terminal,
  Compass,
  Cpu,
  Layers,
  ChevronRight,
  TrendingUp,
  Brain,
  Code2,
  Check,
  Clock,
  Circle,
  Play,
  FileText,
  Target,
  BarChart2,
  ShieldCheck,
  ExternalLink,
  Sliders,
  Send,
  Binary,
  Bot
} from 'lucide-react';
import { ALL_GENAI_LEVELS, ALL_GENAI_CONCEPTS } from '../../data/genAiMasterData';
import { GenAiLevel, GenAiConcept, UserProfile } from '../../types';
import { TiltCard } from './TiltCard';
import { AiPipelineFlow } from './AiPipelineFlow';
import { ActivityHeatmap } from '../profile/ActivityHeatmap';

interface GenAiRoadmapViewProps {
  userProfile: UserProfile;
  onSelectConcept: (conceptId: string) => void;
  onSelectTab?: (tab: string) => void;
  onOpenAiTutor?: (context?: string) => void;
}

export const GenAiRoadmapView: React.FC<GenAiRoadmapViewProps> = ({
  userProfile,
  onSelectConcept,
  onSelectTab,
  onOpenAiTutor
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [viewMode, setViewMode] = useState<'timeline' | 'grid'>('timeline');
  const [activeLevelAccordion, setActiveLevelAccordion] = useState<string | null>('lvl-04');
  const [floatingXp, setFloatingXp] = useState<number | null>(null);

  // Daily Mission state
  const [missionTasks, setMissionTasks] = useState([
    { id: 1, text: 'Understand dense vector embeddings (bge-large)', done: true },
    { id: 2, text: 'Construct document chunks with 10% sliding overlap', done: true },
    { id: 3, text: 'Index 1,000 documents into Qdrant Vector Collection', done: true },
    { id: 4, text: 'Perform Hybrid BM25 + Cosine Similarity search', done: false },
    { id: 5, text: 'Synthesize grounded answer with Gemini 2.5 Flash', done: false }
  ]);

  // Dark Sandbox Mini Live State
  const [sandboxPrompt, setSandboxPrompt] = useState('Analyze multi-head latent attention memory footprint vs standard MHA.');
  const [sandboxTemperature, setSandboxTemperature] = useState(0.3);
  const [sandboxOutput, setSandboxOutput] = useState(
    'MLA (Multi-Head Latent Attention) projects Key & Value matrices into a low-rank latent vector prior to caching. This reduces KV-cache memory bandwidth by ~93.3% relative to standard Multi-Head Attention (MHA).'
  );
  const [isInferencing, setIsInferencing] = useState(false);

  const handleRunInference = () => {
    setIsInferencing(true);
    setTimeout(() => {
      setSandboxOutput(
        `[vLLM FP8 Engine] Processed prompt "${sandboxPrompt.slice(0, 32)}..." at temp=${sandboxTemperature}.\n` +
        `• KV-Cache Allocation: 0.84 GB / 80GB VRAM\n` +
        `• Time-To-First-Token (TTFT): 42ms\n` +
        `• Generation Speed: 148.6 tokens/sec\n` +
        `• Softmax Attention Distribution: Normal (Max Logit: 14.88)`
      );
      setIsInferencing(false);
    }, 600);
  };

  const toggleTask = (id: number) => {
    setMissionTasks((prev) =>
      prev.map((t) => {
        if (t.id === id) {
          const newDone = !t.done;
          if (newDone) {
            setFloatingXp(100);
            setTimeout(() => setFloatingXp(null), 1600);
          }
          return { ...t, done: newDone };
        }
        return t;
      })
    );
  };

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
    'GenAI Evaluation',
    'GenAI Safety',
    'Advanced GenAI',
    'GenAI Research'
  ];

  const filteredLevels = useMemo(() => {
    return ALL_GENAI_LEVELS.filter((lvl) => {
      const matchesCategory =
        selectedCategory === 'All' || lvl.category === selectedCategory;
      const matchesSearch =
        searchQuery.trim() === '' ||
        lvl.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lvl.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lvl.concepts.some((c) => c.name.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const completedCount = userProfile.completedConceptIds?.length || 3;
  const totalConcepts = ALL_GENAI_CONCEPTS.length;
  const progressPercent = Math.round((completedCount / Math.max(1, totalConcepts)) * 100);

  return (
    <div className="space-y-16 py-6 font-sans">
      {/* 1. EDITORIAL HERO SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Hero Editorial Typography */}
          <div className="lg:col-span-8 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#111111] text-[#F4F0E8] text-xs font-mono font-bold tracking-widest uppercase">
                <span className="w-2 h-2 rounded-full bg-[#C5A059]" />
                <span>YOUR AI ENGINEERING JOURNEY</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-editorial font-bold text-[#111111] leading-[1.08] tracking-tight">
                MASTER GENERATIVE AI.<br />
                <span className="text-[#4A4742] italic">BUILD WHAT COMES NEXT.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#4A4742] max-w-2xl font-sans leading-relaxed">
                The master-level engineering platform and workstation for Transformers, Scaled Dot-Product Attention, Hybrid RAG, Autonomous ReAct Agents, and Production MLOps.
              </p>
            </div>

            {/* Action Buttons Group */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => {
                  const current = ALL_GENAI_CONCEPTS.find((c) => c.id === userProfile.currentConceptId) || ALL_GENAI_CONCEPTS[2];
                  onSelectConcept(current.id);
                }}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#111111] hover:bg-[#242220] text-[#F4F0E8] font-mono font-bold text-xs uppercase tracking-wider transition-all duration-200 shadow-md hover:scale-[1.02] active:scale-[0.98] cursor-pointer group"
                data-cursor-text="CONTINUE"
              >
                <span>CONTINUE LEARNING</span>
                <ArrowRight className="w-4 h-4 text-[#C5A059] group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => {
                  const el = document.getElementById('curriculum-timeline-section');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-5 py-3 rounded-xl bg-[#FFFFFF] hover:bg-[#EEE9DF] border border-[#111111]/30 hover:border-[#111111] text-[#111111] font-mono font-bold text-xs uppercase tracking-wider transition shadow-sm cursor-pointer"
                data-cursor-text="VIEW"
              >
                VIEW CURRICULUM
              </button>

              {onOpenAiTutor && (
                <button
                  onClick={() => onOpenAiTutor('Scaled Dot-Product Attention & Multi-Head Projections')}
                  className="flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FAF8F2] hover:bg-[#EEE9DF] border-2 border-[#111111] text-[#111111] font-mono font-bold text-xs uppercase tracking-wider transition shadow-sm cursor-pointer"
                  data-cursor-text="MENTOR"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#B8860B]" />
                  <span>✦ ASK AI MENTOR</span>
                </button>
              )}
            </div>
          </div>

          {/* Right Column: Live Technical System Status Card */}
          <div className="lg:col-span-4">
            <TiltCard
              className="h-full bg-[#111111] text-[#F4F0E8] border-2 border-[#111111] rounded-2xl p-6 flex flex-col justify-between card-editorial-shadow font-mono space-y-6"
              cursorText="STATUS"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-[#242220] pb-3 text-xs">
                  <span className="text-[#77736C]">SYSTEM TELEMETRY</span>
                  <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    ONLINE
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="text-[11px] text-[#77736C] uppercase">MODEL KNOWLEDGE</div>
                  <div className="text-lg font-bold text-[#F4F0E8] flex items-center justify-between">
                    <span>██████████████░░</span>
                    <span className="text-[#C5A059]">86%</span>
                  </div>
                </div>

                <div className="space-y-1 text-xs">
                  <div className="flex justify-between py-1 border-b border-[#242220]">
                    <span className="text-[#77736C]">ENGINEERING LEVEL</span>
                    <span className="text-[#C5A059] font-bold">LEVEL 04 / 19</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#242220]">
                    <span className="text-[#77736C]">INFERENCE KERNEL</span>
                    <span className="text-[#F4F0E8]">vLLM v0.6 + FlashAttn</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#242220]">
                    <span className="text-[#77736C]">RETRIEVAL TOP-K</span>
                    <span className="text-[#F4F0E8]">Qdrant Dense + BM25</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-[#77736C]">STUDY STREAK</span>
                    <span className="text-amber-300 font-bold">🔥 14 DAYS ACTIVE</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 text-[10px] text-[#77736C] border-t border-[#242220] flex items-center justify-between">
                <span>WORKSTATION READY</span>
                <span className="text-[#C5A059]">GENAI MASTER OS</span>
              </div>
            </TiltCard>
          </div>
        </div>
      </section>

      {/* 2. STATS & PROGRESS OVERVIEW METRICS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <TiltCard className="p-5 bg-[#FFFFFF] border-2 border-[#111111] rounded-2xl card-editorial-shadow flex flex-col justify-between space-y-2">
            <span className="text-xs font-mono text-[#77736C] uppercase font-bold">
              CURRICULUM LEVEL
            </span>
            <div className="text-3xl font-editorial font-bold text-[#111111]">
              Level 04 <span className="text-sm font-sans font-normal text-[#77736C]">/ 19</span>
            </div>
            <div className="w-full bg-[#EEE9DF] h-1.5 rounded-full overflow-hidden mt-1">
              <div className="bg-[#111111] h-full rounded-full" style={{ width: '25%' }} />
            </div>
          </TiltCard>

          <TiltCard className="p-5 bg-[#FFFFFF] border-2 border-[#111111] rounded-2xl card-editorial-shadow flex flex-col justify-between space-y-2">
            <span className="text-xs font-mono text-[#77736C] uppercase font-bold">
              MASTERED CONCEPTS
            </span>
            <div className="text-3xl font-editorial font-bold text-[#111111]">
              {completedCount} <span className="text-sm font-sans font-normal text-[#77736C]">/ {totalConcepts}</span>
            </div>
            <div className="w-full bg-[#EEE9DF] h-1.5 rounded-full overflow-hidden mt-1">
              <div className="bg-[#B8860B] h-full rounded-full" style={{ width: `${progressPercent}%` }} />
            </div>
          </TiltCard>

          <TiltCard className="p-5 bg-[#FFFFFF] border-2 border-[#111111] rounded-2xl card-editorial-shadow flex flex-col justify-between space-y-2">
            <span className="text-xs font-mono text-[#77736C] uppercase font-bold">
              SIMULATION LABS
            </span>
            <div className="text-3xl font-editorial font-bold text-[#111111]">
              9 <span className="text-sm font-sans font-normal text-[#77736C]">Interactive</span>
            </div>
            <p className="text-[11px] font-mono text-[#77736C]">RAG, Prompt, Vectors, Agents</p>
          </TiltCard>

          <TiltCard className="p-5 bg-[#FFFFFF] border-2 border-[#111111] rounded-2xl card-editorial-shadow flex flex-col justify-between space-y-2">
            <span className="text-xs font-mono text-[#77736C] uppercase font-bold">
              ENGINEERING VELOCITY
            </span>
            <div className="text-3xl font-editorial font-bold text-amber-600 flex items-center gap-1.5">
              <Flame className="w-7 h-7 fill-amber-500" />
              <span>{userProfile.streakDays || 14} Days</span>
            </div>
            <p className="text-[11px] font-mono text-[#77736C]">{userProfile.xp?.toLocaleString() || '1,450'} XP Accumulated</p>
          </TiltCard>
        </div>
      </section>

      {/* 2B. ANNUAL ENGINEERING ACTIVITY HEATMAP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ActivityHeatmap
          userProfile={userProfile}
          lastActiveDate={userProfile.lastActiveDate}
          streakDays={userProfile.streakDays}
          title="Engineering Activity & Study Heatmap"
          subtitle="Continuous 52-week ledger visualizing daily study cadence, interactive laboratory executions, and active streaks."
        />
      </section>

      {/* 3. CONTINUE LEARNING CURRENT FOCUSED MODULE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FAF8F2] border-2 border-[#111111] rounded-2xl p-6 sm:p-8 card-editorial-shadow space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#111111]/15 pb-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-[#111111] text-[#C5A059] text-[10px] font-mono font-bold uppercase">
                  CURRENT ACTIVE MODULE
                </span>
                <span className="text-xs font-mono text-[#77736C]">Level 04 • Transformers</span>
              </div>
              <h3 className="text-2xl font-editorial font-bold text-[#111111]">
                Scaled Dot-Product Attention & Foundation Architectures
              </h3>
            </div>

            <button
              onClick={() => {
                const current = ALL_GENAI_CONCEPTS.find((c) => c.id === userProfile.currentConceptId) || ALL_GENAI_CONCEPTS[2];
                onSelectConcept(current.id);
              }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#111111] hover:bg-[#242220] text-[#F4F0E8] text-xs font-mono font-bold uppercase tracking-wider transition cursor-pointer self-start sm:self-auto"
            >
              <span>ENTER WORKSTATION</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#C5A059]" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-[#FFFFFF] border border-[#111111]/20 rounded-xl space-y-2">
              <span className="text-[11px] font-mono text-[#77736C] uppercase font-bold">1. Mathematical Foundation</span>
              <p className="text-xs text-[#242220] font-mono leading-relaxed">
                {"Attention(Q,K,V) = Softmax((QK^T) / sqrt(d_k)) * V"}
              </p>
            </div>

            <div className="p-4 bg-[#FFFFFF] border border-[#111111]/20 rounded-xl space-y-2">
              <span className="text-[11px] font-mono text-[#77736C] uppercase font-bold">2. Systems Engineering</span>
              <p className="text-xs text-[#242220] font-sans leading-relaxed">
                PagedAttention KV-cache management, continuous batching, and FlashAttention-3 GPU tensor cores.
              </p>
            </div>

            <div className="p-4 bg-[#FFFFFF] border border-[#111111]/20 rounded-xl space-y-2">
              <span className="text-[11px] font-mono text-[#77736C] uppercase font-bold">3. ArXiv Landmark Paper</span>
              <p className="text-xs text-[#242220] font-sans leading-relaxed">
                <em>Attention Is All You Need</em> (Vaswani et al., 2017) — full architecture deconstruction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. DAILY ENGINEERING MISSION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FFFFFF] border-2 border-[#111111] rounded-2xl p-6 sm:p-8 card-editorial-shadow space-y-6 relative overflow-hidden">
          {/* Floating XP Reward Floater */}
          {floatingXp && (
            <div className="absolute top-6 right-6 px-3 py-1.5 bg-[#111111] text-[#C5A059] border border-[#C5A059] rounded-xl font-mono text-xs font-bold animate-float-xp shadow-lg">
              +{floatingXp} XP EARNED
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#111111]/15 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-[#B8860B]" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#77736C]">
                  DAILY ENGINEERING MISSION
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-editorial font-bold text-[#111111] mt-1">
                Build a Production Hybrid RAG Pipeline
              </h3>
            </div>

            <div className="text-xs font-mono text-[#111111] bg-[#FAF8F2] px-3 py-1.5 border border-[#111111]/20 rounded-lg">
              Progress: <strong>{missionTasks.filter((t) => t.done).length} / {missionTasks.length}</strong> Completed
            </div>
          </div>

          <div className="space-y-2.5">
            {missionTasks.map((task) => (
              <div
                key={task.id}
                onClick={() => toggleTask(task.id)}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                  task.done
                    ? 'bg-[#FAF8F2] border-[#111111]/40 text-[#4A4742]'
                    : 'bg-[#FFFFFF] border-[#111111]/20 text-[#111111] hover:border-[#111111]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-5 h-5 rounded-md border flex items-center justify-center transition ${
                      task.done
                        ? 'bg-[#111111] border-[#111111] text-[#F4F0E8]'
                        : 'border-[#111111]/40 bg-white'
                    }`}
                  >
                    {task.done && <Check className="w-3.5 h-3.5 text-[#C5A059]" />}
                  </div>
                  <span className={`text-xs sm:text-sm font-sans ${task.done ? 'line-through text-[#77736C]' : 'font-medium'}`}>
                    {task.text}
                  </span>
                </div>

                <span className="text-[11px] font-mono text-[#77736C]">
                  {task.done ? '✓ Completed' : '+100 XP'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE AI PIPELINE: FROM PROMPT TO PRODUCTION */}
      <AiPipelineFlow />

      {/* 6. BLACK / DARK FEATURE SECTION: AI ENGINEERING LAB & LIVE SANDBOX */}
      <section className="bg-[#111111] text-[#F4F0E8] py-16 border-y-2 border-[#111111]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#242220] pb-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[#242220] text-[#C5A059] text-[11px] font-mono font-bold uppercase tracking-widest">
                <Terminal className="w-3.5 h-3.5" />
                <span>AI Engineering Laboratory</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-editorial font-bold text-[#F4F0E8]">
                INTERACTIVE INFERENCE SANDBOX
              </h2>
              <p className="text-sm text-[#77736C] max-w-xl font-sans">
                Real-time GPU simulator with continuous token batching, KV-cache bandwidth estimation, and temperature scaling.
              </p>
            </div>

            <div className="flex items-center gap-2">
              {onSelectTab && (
                <button
                  onClick={() => onSelectTab('sandbox')}
                  className="px-4 py-2.5 rounded-xl bg-[#C5A059] hover:bg-[#B8860B] text-[#111111] font-mono font-bold text-xs uppercase tracking-wider transition cursor-pointer"
                >
                  OPEN ALL 9 LABS →
                </button>
              )}
            </div>
          </div>

          {/* Sandbox Visualizer Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Controls Box */}
            <div className="lg:col-span-5 bg-[#181818] border border-[#2A2A2A] rounded-2xl p-6 space-y-5 font-mono text-xs">
              <div className="space-y-2">
                <label className="text-[#C5A059] font-bold block uppercase text-[11px]">
                  Prompt Input & Hyperparameters
                </label>
                <textarea
                  rows={3}
                  value={sandboxPrompt}
                  onChange={(e) => setSandboxPrompt(e.target.value)}
                  className="w-full bg-[#111111] border border-[#2A2A2A] rounded-xl p-3 text-xs text-[#F4F0E8] focus:outline-none focus:border-[#C5A059]"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-[11px] text-[#77736C]">
                  <span>Temperature</span>
                  <span className="text-[#F4F0E8] font-bold">{sandboxTemperature}</span>
                </div>
                <input
                  type="range"
                  min="0.0"
                  max="1.0"
                  step="0.05"
                  value={sandboxTemperature}
                  onChange={(e) => setSandboxTemperature(parseFloat(e.target.value))}
                  className="w-full accent-[#C5A059] cursor-pointer"
                />
              </div>

              <button
                onClick={handleRunInference}
                disabled={isInferencing}
                className="w-full py-3 bg-[#C5A059] hover:bg-[#B8860B] disabled:opacity-50 text-[#111111] font-bold rounded-xl flex items-center justify-center gap-2 uppercase tracking-wider transition cursor-pointer"
              >
                {isInferencing ? (
                  <span>Synthesizing Tokens...</span>
                ) : (
                  <>
                    <Zap className="w-4 h-4" />
                    <span>Run Inference Kernel</span>
                  </>
                )}
              </button>
            </div>

            {/* Terminal Live Output Box */}
            <div className="lg:col-span-7 bg-[#181818] border border-[#2A2A2A] rounded-2xl p-6 flex flex-col justify-between font-mono text-xs space-y-4">
              <div className="flex items-center justify-between border-b border-[#2A2A2A] pb-3 text-[#77736C]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  <span className="text-[11px] ml-2 text-[#F4F0E8]">vllm-engine.terminal</span>
                </div>
                <span className="text-[#C5A059]">FP8 TENSOR CORES</span>
              </div>

              <pre className="text-xs sm:text-sm text-[#F4F0E8] whitespace-pre-wrap leading-relaxed flex-1 overflow-x-auto">
                {sandboxOutput}
              </pre>

              <div className="text-[10px] text-[#77736C] border-t border-[#2A2A2A] pt-2 flex justify-between">
                <span>GPU Cluster: 8x NVIDIA H100 SXM5</span>
                <span>Latency P99: 14.2ms</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. 19-LEVEL CURRICULUM EXPLORER & TIMELINE */}
      <section id="curriculum-timeline-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#111111]/15 pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[#111111] text-[#F4F0E8] text-[11px] font-mono font-bold uppercase tracking-widest">
              <BookOpen className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Full 19-Level Syllabus</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-editorial font-bold text-[#111111]">
              CURRICULUM TIMELINE & LESSON MATRIX
            </h2>
            <p className="text-sm text-[#4A4742] max-w-2xl font-sans">
              From mathematical token foundations to autonomous multi-agent swarms and frontier multimodal research.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex bg-[#FFFFFF] border border-[#111111]/20 rounded-xl p-1 shadow-sm">
              <button
                onClick={() => setViewMode('timeline')}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
                  viewMode === 'timeline' ? 'bg-[#111111] text-[#F4F0E8]' : 'text-[#77736C]'
                }`}
              >
                Timeline
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
                  viewMode === 'grid' ? 'bg-[#111111] text-[#F4F0E8]' : 'text-[#77736C]'
                }`}
              >
                Grid
              </button>
            </div>
          </div>
        </div>

        {/* Filter Categories Chips Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono whitespace-nowrap transition cursor-pointer border ${
                selectedCategory === cat
                  ? 'bg-[#111111] text-[#F4F0E8] border-[#111111] font-bold shadow-sm'
                  : 'bg-[#FFFFFF] text-[#4A4742] border-[#111111]/15 hover:border-[#111111]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Timeline / Grid Level Cards */}
        <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
          {filteredLevels.map((lvl) => {
            const isUnlocked = lvl.levelNumber <= (userProfile.level || 4) + 1;
            const isCurrent = lvl.levelNumber === (userProfile.level || 4);
            const levelConcepts = ALL_GENAI_CONCEPTS.filter((c) => c.levelNumber === lvl.levelNumber);

            return (
              <TiltCard
                key={lvl.id}
                className={`p-6 bg-[#FFFFFF] border-2 rounded-2xl transition-all ${
                  isCurrent
                    ? 'border-[#111111] card-editorial-shadow ring-2 ring-[#B8860B]/40'
                    : isUnlocked
                    ? 'border-[#111111]/30 hover:border-[#111111]'
                    : 'border-[#111111]/15 opacity-70'
                }`}
                cursorText={isUnlocked ? 'EXPLORE' : 'LOCKED'}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-[#111111]/10 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 bg-[#111111] text-[#C5A059] font-mono text-[10px] font-bold rounded">
                        LEVEL {String(lvl.levelNumber).padStart(2, '0')}
                      </span>
                      <span className="text-xs font-mono text-[#77736C] uppercase font-bold">
                        {lvl.category}
                      </span>
                    </div>

                    <div className="text-xs font-mono text-[#77736C]">
                      {isUnlocked ? (
                        isCurrent ? (
                          <span className="text-[#B8860B] font-bold flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full bg-[#B8860B] animate-ping" />
                            ACTIVE LEVEL
                          </span>
                        ) : (
                          '✓ UNLOCKED'
                        )
                      ) : (
                        '🔒 LOCKED'
                      )}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-editorial font-bold text-[#111111]">
                      {lvl.title}
                    </h3>
                    <p className="text-xs text-[#4A4742] font-sans mt-1 leading-relaxed">
                      {lvl.tagline}
                    </p>
                  </div>

                  {/* Concept Direct Launchers */}
                  <div className="pt-2 border-t border-[#111111]/10 space-y-2">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#77736C] font-bold block">
                      Curriculum Modules ({levelConcepts.length}):
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {levelConcepts.map((c) => {
                        const isDone = userProfile.completedConceptIds?.includes(c.id);
                        return (
                          <button
                            key={c.id}
                            onClick={() => onSelectConcept(c.id)}
                            className={`px-2.5 py-1 rounded-lg text-xs font-mono transition flex items-center gap-1.5 cursor-pointer border ${
                              isDone
                                ? 'bg-[#FAF8F2] text-[#4A4742] border-[#111111]/30 font-bold'
                                : 'bg-[#FFFFFF] text-[#111111] border-[#111111]/20 hover:border-[#111111]'
                            }`}
                          >
                            <span>{isDone ? '✓' : '○'}</span>
                            <span>{c.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </section>

      {/* 8. CERTIFICATIONS & ACHIEVEMENTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FAF8F2] border-2 border-[#111111] rounded-2xl p-6 sm:p-8 card-editorial-shadow space-y-6">
          <div className="flex items-center justify-between border-b border-[#111111]/15 pb-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#77736C]">
                <Award className="w-4 h-4 text-[#B8860B]" />
                <span>Verified Engineering Credentials</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-editorial font-bold text-[#111111] mt-1">
                Certificates & Industry Credentials
              </h3>
            </div>

            {onSelectTab && (
              <button
                onClick={() => onSelectTab('certificate')}
                className="px-4 py-2 bg-[#111111] text-[#F4F0E8] hover:bg-[#242220] rounded-xl text-xs font-mono font-bold uppercase transition cursor-pointer"
              >
                VIEW CERTIFICATES →
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { title: 'ATTENTION ENGINEER', badge: '⚡ Softmax & KV' },
              { title: 'HYBRID RAG SPECIALIST', badge: '🔍 RRF & Vectors' },
              { title: 'AGENT ARCHITECT', badge: '🤖 ReAct Swarms' },
              { title: 'PEFT & LORA TUNER', badge: '📐 Low-Rank Adapters' },
              { title: 'EVALUATION & MLOPS', badge: '⚖️ LLM-as-a-Judge' },
              { title: 'FRONTIER RESEARCHER', badge: '🔬 ArXiv Landmarks' }
            ].map((cert, idx) => (
              <div
                key={idx}
                className="p-4 bg-[#FFFFFF] border border-[#111111]/25 hover:border-[#111111] rounded-xl card-editorial-hover text-center space-y-2 cursor-pointer"
              >
                <div className="w-8 h-8 rounded-full bg-[#111111] text-[#C5A059] flex items-center justify-center mx-auto text-xs font-bold font-mono">
                  GM
                </div>
                <div className="text-xs font-editorial font-bold text-[#111111]">{cert.title}</div>
                <div className="text-[10px] font-mono text-[#77736C]">{cert.badge}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
