import React, { useState, useMemo } from 'react';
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
  ExternalLink
} from 'lucide-react';
import { ALL_GENAI_LEVELS, ALL_GENAI_CONCEPTS } from '../../data/genAiMasterData';
import { GenAiLevel, GenAiConcept, UserProfile } from '../../types';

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
  const [viewMode, setViewMode] = useState<'track' | 'grid'>('track');
  const [completedMission, setCompletedMission] = useState<boolean>(false);
  const [activeLevelAccordion, setActiveLevelAccordion] = useState<string | null>('lvl-04');

  // Mission Checklist items
  const [missionTasks, setMissionTasks] = useState([
    { id: 1, text: 'Understand dense vector embeddings', done: true },
    { id: 2, text: 'Create document chunks with overlap', done: true },
    { id: 3, text: 'Generate dense vectors with bge-large', done: true },
    { id: 4, text: 'Perform cosine similarity search', done: false },
    { id: 5, text: 'Generate grounded final response', done: false }
  ]);

  const toggleTask = (id: number) => {
    setMissionTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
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

  const skillMapData = [
    { name: 'LLMs', percent: 84, level: 'Advanced' },
    { name: 'Prompt Engineering', percent: 91, level: 'Master' },
    { name: 'Transformers', percent: 88, level: 'Advanced' },
    { name: 'Vector Databases', percent: 78, level: 'Intermediate' },
    { name: 'RAG Systems', percent: 72, level: 'Intermediate' },
    { name: 'AI Agents', percent: 61, level: 'Intermediate' },
    { name: 'Evaluation & Benchmarks', percent: 65, level: 'Intermediate' },
    { name: 'AI Security & Guardrails', percent: 50, level: 'Foundational' },
    { name: 'Fine-Tuning (LoRA/PEFT)', percent: 43, level: 'Foundational' },
    { name: 'MLOps & Inference Sizing', percent: 32, level: 'Foundational' }
  ];

  const recentActivity = [
    {
      date: 'Today',
      title: 'Completed Transformer Architecture',
      xp: '+80 XP',
      type: 'concept'
    },
    {
      date: 'Yesterday',
      title: 'Completed Prompt Engineering Quiz',
      xp: '+50 XP',
      type: 'quiz'
    },
    {
      date: 'Aug 13',
      title: 'Finished Attention Mechanism Deep-Dive',
      xp: '+100 XP',
      type: 'research'
    }
  ];

  const achievements = [
    { id: 1, icon: '🏆', title: 'First RAG Pipeline', desc: 'Hybrid retrieval + RRF' },
    { id: 2, icon: '⚡', title: '14 Day Streak', desc: 'Consistent engineering flow' },
    { id: 3, icon: '🧠', title: 'Prompt Engineer', desc: 'Chain-of-Thought & DSPy' },
    { id: 4, icon: '🔬', title: 'Research Explorer', desc: 'ArXiv landmark papers read' },
    { id: 5, icon: '🤖', title: 'Agent Builder', desc: 'ReAct loops with tools' },
    { id: 6, icon: '🚀', title: 'Deployment Ready', desc: 'vLLM & KV-Cache sized' }
  ];

  const filteredLevels = useMemo(() => {
    return ALL_GENAI_LEVELS.filter((lvl) => {
      const matchesCategory =
        selectedCategory === 'All' || lvl.category === selectedCategory;
      const matchesSearch =
        searchQuery.trim() === '' ||
        lvl.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lvl.concepts.some(
          (c) =>
            c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            c.tagline.toLowerCase().includes(searchQuery.toLowerCase())
        );
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const totalConcepts = ALL_GENAI_CONCEPTS.length;
  const completedCount = userProfile.completedConceptIds.length;
  const progressPercent =
    totalConcepts > 0 ? Math.round((completedCount / totalConcepts) * 100) : 0;

  const currentConceptId = userProfile.currentConceptId || 'c-rag-fundamentals';

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10 text-[#F8FAFC]">
      {/* 1. DASHBOARD HERO SECTION */}
      <section className="relative overflow-hidden rounded-3xl bg-[#111827] border border-[#1E293B] p-6 sm:p-8 lg:p-10 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#06B6D4]/10 via-[#2563EB]/5 to-transparent blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Headline and Call to Actions */}
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#06B6D4]/10 border border-[#06B6D4]/30 text-[#06B6D4] text-xs font-mono font-bold tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              YOUR AI ENGINEERING JOURNEY
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold tracking-tight text-white leading-tight">
              Master Generative AI from Foundations to Production
            </h1>

            <p className="text-sm sm:text-base text-[#94A3B8] max-w-2xl leading-relaxed">
              Build the knowledge, systems, and practical skills required to design, evaluate, deploy, and scale modern generative AI applications.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onSelectConcept(currentConceptId)}
                className="px-5 py-3 rounded-xl bg-gradient-to-r from-[#06B6D4] to-[#2563EB] hover:opacity-95 text-[#0B1220] font-heading font-bold text-sm flex items-center gap-2 shadow-lg shadow-[#06B6D4]/25 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <span>Continue Learning</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  const el = document.getElementById('curriculum-timeline-section');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-5 py-3 rounded-xl bg-[#1E293B] hover:bg-[#334155] border border-[#334155] text-white font-heading font-bold text-sm flex items-center gap-2 transition-colors cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-[#06B6D4]" />
                <span>View Curriculum</span>
              </button>
            </div>
          </div>

          {/* Right Column: Compact Progress Visualizer */}
          <div className="lg:col-span-5">
            <div className="p-6 rounded-2xl bg-[#0B1220] border border-[#1E293B] space-y-4 shadow-xl">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-mono text-[#06B6D4] font-bold uppercase tracking-wider block">
                    TRACK PROGRESS
                  </span>
                  <h3 className="text-base sm:text-lg font-heading font-bold text-white">
                    GENAI ENGINEERING
                  </h3>
                </div>
                <div className="px-3 py-1 rounded-lg bg-[#D4A72C]/10 border border-[#D4A72C]/30 text-[#D4A72C] font-mono font-bold text-xs">
                  LEVEL 04
                </div>
              </div>

              {/* Progress bar */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-[#94A3B8]">Curriculum Completion</span>
                  <span className="text-[#06B6D4] font-bold">72%</span>
                </div>
                <div className="w-full bg-[#1E293B] h-3 rounded-full overflow-hidden p-0.5 border border-[#334155]">
                  <div
                    className="h-full bg-gradient-to-r from-[#06B6D4] to-[#2563EB] rounded-full transition-all duration-500"
                    style={{ width: '72%' }}
                  />
                </div>
              </div>

              <div className="pt-2 border-t border-[#1E293B] flex items-center justify-between text-xs">
                <div>
                  <span className="text-[10px] text-[#64748B] uppercase font-mono block">Total XP</span>
                  <span className="text-sm font-bold text-white font-mono">{userProfile.xp.toLocaleString()} XP</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-[#64748B] uppercase font-mono block">Next Milestone</span>
                  <span className="text-xs font-bold text-[#06B6D4] font-sans">RAG Systems</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FOUR COMPACT LEARNING PROGRESS METRIC CARDS */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1 */}
        <div className="p-5 rounded-2xl bg-[#111827] border border-[#1E293B] hover:border-[#06B6D4]/40 transition-all space-y-2 shadow-lg">
          <div className="flex items-center justify-between text-[#94A3B8]">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider">Current Level</span>
            <div className="p-2 rounded-lg bg-[#06B6D4]/10 text-[#06B6D4]">
              <Zap className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-heading font-extrabold text-white">Level 4</div>
          <p className="text-xs text-[#94A3B8] font-sans">Foundation → Intermediate</p>
        </div>

        {/* Card 2 */}
        <div className="p-5 rounded-2xl bg-[#111827] border border-[#1E293B] hover:border-[#D4A72C]/40 transition-all space-y-2 shadow-lg">
          <div className="flex items-center justify-between text-[#94A3B8]">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider">Learning Streak</span>
            <div className="p-2 rounded-lg bg-[#D4A72C]/10 text-[#D4A72C]">
              <Flame className="w-4 h-4 fill-[#D4A72C]" />
            </div>
          </div>
          <div className="text-2xl font-heading font-extrabold text-white">14 Days</div>
          <p className="text-xs text-[#D4A72C] font-mono font-medium">+120 XP today</p>
        </div>

        {/* Card 3 */}
        <div className="p-5 rounded-2xl bg-[#111827] border border-[#1E293B] hover:border-emerald-500/40 transition-all space-y-2 shadow-lg">
          <div className="flex items-center justify-between text-[#94A3B8]">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider">Courses Completed</span>
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-heading font-extrabold text-white">27 / 42</div>
          <p className="text-xs text-emerald-400 font-mono font-medium">64% Mastery</p>
        </div>

        {/* Card 4 */}
        <div className="p-5 rounded-2xl bg-[#111827] border border-[#1E293B] hover:border-purple-500/40 transition-all space-y-2 shadow-lg">
          <div className="flex items-center justify-between text-[#94A3B8]">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider">AI Skills</span>
            <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
              <Brain className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-heading font-extrabold text-white">18 Mastered</div>
          <p className="text-xs text-[#94A3B8] font-sans">6 in progress</p>
        </div>
      </section>

      {/* 3. CONTINUE LEARNING & DAILY MISSION GRID */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Continue Learning Featured Card */}
        <div className="lg:col-span-7 p-6 sm:p-7 rounded-3xl bg-[#111827] border border-[#1E293B] space-y-5 shadow-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#06B6D4] animate-pulse" />
              <span className="text-xs font-mono font-bold text-[#06B6D4] uppercase tracking-wider">
                CONTINUE LEARNING
              </span>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-[#1E293B] border border-[#334155] text-[11px] font-mono text-[#94A3B8]">
              Level 04
            </span>
          </div>

          <div>
            <h3 className="text-xl sm:text-2xl font-heading font-bold text-white tracking-tight">
              Retrieval-Augmented Generation
            </h3>
            <p className="text-xs sm:text-sm text-[#94A3B8] mt-1 leading-relaxed">
              Enterprise architecture combining dense semantic retrieval, reciprocal rank fusion, and grounded generation.
            </p>
          </div>

          {/* Topic Pills */}
          <div className="space-y-1.5">
            <span className="text-[11px] font-mono text-[#64748B] uppercase">Current Topics:</span>
            <div className="flex flex-wrap gap-1.5">
              {['Embeddings', 'Vector Databases', 'Chunking', 'Retrieval', 'Reranking'].map((topic) => (
                <span
                  key={topic}
                  className="px-2.5 py-1 rounded-lg bg-[#0B1220] border border-[#1E293B] text-xs font-mono text-gray-300"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>

          {/* Progress & Launch Button */}
          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#1E293B]">
            <div className="space-y-1 flex-1 max-w-xs">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-[#94A3B8]">Progress</span>
                <span className="text-[#06B6D4] font-bold">72%</span>
              </div>
              <div className="w-full bg-[#1E293B] h-2 rounded-full overflow-hidden">
                <div className="h-full bg-[#06B6D4] rounded-full" style={{ width: '72%' }} />
              </div>
            </div>

            <button
              onClick={() => onSelectConcept('c-rag-fundamentals')}
              className="px-5 py-2.5 rounded-xl bg-[#06B6D4] hover:bg-[#22D3EE] text-[#0B1220] font-heading font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md shadow-[#06B6D4]/20"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Daily Mission / Today's Challenge */}
        <div className="lg:col-span-5 p-6 sm:p-7 rounded-3xl bg-[#111827] border border-[#1E293B] space-y-4 shadow-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-[#D4A72C]" />
              <span className="text-xs font-mono font-bold text-[#D4A72C] uppercase tracking-wider">
                TODAY'S MISSION
              </span>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-[#D4A72C]/10 border border-[#D4A72C]/30 text-[11px] font-mono text-[#D4A72C] font-bold">
              +100 XP
            </span>
          </div>

          <div>
            <h4 className="text-base font-heading font-bold text-white">
              Build a basic RAG pipeline
            </h4>
            <p className="text-xs text-[#94A3B8] mt-0.5">
              Complete the pipeline checklist to claim daily XP.
            </p>
          </div>

          {/* Interactive Checklist */}
          <div className="space-y-2 text-xs">
            {missionTasks.map((t) => (
              <button
                key={t.id}
                onClick={() => toggleTask(t.id)}
                className={`w-full flex items-center justify-between p-2 rounded-xl text-left transition border cursor-pointer ${
                  t.done
                    ? 'bg-[#0B1220] border-emerald-500/30 text-[#94A3B8]'
                    : 'bg-[#1E293B]/60 border-[#334155] text-white hover:border-[#06B6D4]/40'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-4 h-4 rounded flex items-center justify-center text-[10px] ${
                      t.done
                        ? 'bg-emerald-500 text-[#0B1220] font-bold'
                        : 'border border-[#64748B]'
                    }`}
                  >
                    {t.done && <Check className="w-3 h-3" />}
                  </div>
                  <span className={t.done ? 'line-through text-[#64748B]' : ''}>{t.text}</span>
                </div>
              </button>
            ))}
          </div>

          <button
            onClick={() => {
              setCompletedMission(true);
              onSelectConcept('c-rag-fundamentals');
            }}
            className="w-full py-2.5 rounded-xl bg-[#1E293B] hover:bg-[#06B6D4] hover:text-[#0B1220] text-[#06B6D4] border border-[#06B6D4]/30 font-heading font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <span>{completedMission ? '✓ Mission Completed (+100 XP)' : 'Start Mission →'}</span>
          </button>
        </div>
      </section>

      {/* 4. INTERACTIVE SANDBOX SECTION */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-[#06B6D4]" />
              <h3 className="text-xl font-heading font-extrabold text-white tracking-tight">
                Interactive AI Engineering Sandbox
              </h3>
            </div>
            <p className="text-xs text-[#94A3B8] font-sans mt-0.5">
              Live mathematical visualizers, retrieval simulators, and execution playgrounds.
            </p>
          </div>

          {onSelectTab && (
            <button
              onClick={() => onSelectTab('sandbox')}
              className="text-xs font-mono text-[#06B6D4] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>All 9 Simulators</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1: Prompt Lab */}
          <div className="p-5 rounded-2xl bg-[#111827] border border-[#1E293B] hover:border-[#06B6D4]/50 transition-all space-y-3 shadow-lg group flex flex-col justify-between">
            <div className="space-y-2">
              <div className="w-8 h-8 rounded-lg bg-[#06B6D4]/10 border border-[#06B6D4]/20 flex items-center justify-center text-[#06B6D4]">
                <Code2 className="w-4 h-4" />
              </div>
              <h4 className="text-base font-heading font-bold text-white group-hover:text-[#06B6D4] transition-colors">
                Prompt Lab
              </h4>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Experiment with system prompts, DSPy optimization, Few-Shot, and Chain-of-Thought.
              </p>
            </div>
            <button
              onClick={() => onSelectTab && onSelectTab('sandbox')}
              className="pt-2 text-xs font-mono font-bold text-[#06B6D4] flex items-center gap-1 group-hover:translate-x-1 transition-transform cursor-pointer"
            >
              <span>Open Lab →</span>
            </button>
          </div>

          {/* Card 2: RAG Simulator */}
          <div className="p-5 rounded-2xl bg-[#111827] border border-[#1E293B] hover:border-[#06B6D4]/50 transition-all space-y-3 shadow-lg group flex flex-col justify-between">
            <div className="space-y-2">
              <div className="w-8 h-8 rounded-lg bg-[#2563EB]/10 border border-[#2563EB]/20 flex items-center justify-center text-[#2563EB]">
                <Layers className="w-4 h-4" />
              </div>
              <h4 className="text-base font-heading font-bold text-white group-hover:text-[#06B6D4] transition-colors">
                RAG Simulator
              </h4>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Test chunking strategies, hybrid BM25 + dense retrieval, and reranking pipelines.
              </p>
            </div>
            <button
              onClick={() => onSelectTab && onSelectTab('sandbox')}
              className="pt-2 text-xs font-mono font-bold text-[#06B6D4] flex items-center gap-1 group-hover:translate-x-1 transition-transform cursor-pointer"
            >
              <span>Launch Simulator →</span>
            </button>
          </div>

          {/* Card 3: Embedding Explorer */}
          <div className="p-5 rounded-2xl bg-[#111827] border border-[#1E293B] hover:border-[#06B6D4]/50 transition-all space-y-3 shadow-lg group flex flex-col justify-between">
            <div className="space-y-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <Brain className="w-4 h-4" />
              </div>
              <h4 className="text-base font-heading font-bold text-white group-hover:text-[#06B6D4] transition-colors">
                Embedding Explorer
              </h4>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Visualize high-dimensional semantic spaces, cosine similarity, and vector geometry.
              </p>
            </div>
            <button
              onClick={() => onSelectTab && onSelectTab('sandbox')}
              className="pt-2 text-xs font-mono font-bold text-[#06B6D4] flex items-center gap-1 group-hover:translate-x-1 transition-transform cursor-pointer"
            >
              <span>Explore →</span>
            </button>
          </div>

          {/* Card 4: Agent Playground */}
          <div className="p-5 rounded-2xl bg-[#111827] border border-[#1E293B] hover:border-[#06B6D4]/50 transition-all space-y-3 shadow-lg group flex flex-col justify-between">
            <div className="space-y-2">
              <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                <Cpu className="w-4 h-4" />
              </div>
              <h4 className="text-base font-heading font-bold text-white group-hover:text-[#06B6D4] transition-colors">
                Agent Playground
              </h4>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Build autonomous ReAct workflows, tool invocation loops, and memory caches.
              </p>
            </div>
            <button
              onClick={() => onSelectTab && onSelectTab('sandbox')}
              className="pt-2 text-xs font-mono font-bold text-[#06B6D4] flex items-center gap-1 group-hover:translate-x-1 transition-transform cursor-pointer"
            >
              <span>Launch →</span>
            </button>
          </div>
        </div>
      </section>

      {/* 5. CURRICULUM TIMELINE & SKILL MAP (2-Column Grid) */}
      <section id="curriculum-timeline-section" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Structured Curriculum Timeline */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between border-b border-[#1E293B] pb-3">
            <div>
              <h3 className="text-xl font-heading font-bold text-white">Curriculum Timeline</h3>
              <p className="text-xs text-[#94A3B8]">19-Level structured progression from foundations to frontier research</p>
            </div>
            <span className="text-xs font-mono text-[#06B6D4] font-bold">19 Levels</span>
          </div>

          {/* Timeline Nodes */}
          <div className="space-y-2.5">
            {[
              { num: '01', title: 'AI & Machine Learning Foundations', status: 'completed', badge: '✓ Completed' },
              { num: '02', title: 'Neural Networks & Optimization', status: 'completed', badge: '✓ Completed' },
              { num: '03', title: 'Transformers & Scaled Attention', status: 'completed', badge: '✓ Completed' },
              { num: '04', title: 'Generative AI & LLM Fundamentals', status: 'current', badge: '→ Current' },
              { num: '05', title: 'Prompt Engineering & In-Context Learning', status: 'upcoming', badge: '○ Upcoming' },
              { num: '06', title: 'RAG Systems & Vector Databases', status: 'locked', badge: '○ Locked' }
            ].map((node) => (
              <div
                key={node.num}
                onClick={() => {
                  const targetConcept = ALL_GENAI_CONCEPTS.find(c => c.levelNumber === parseInt(node.num, 10));
                  if (targetConcept) onSelectConcept(targetConcept.id);
                }}
                className={`p-4 rounded-2xl border transition-all flex items-center justify-between cursor-pointer ${
                  node.status === 'current'
                    ? 'bg-[#111827] border-[#06B6D4] shadow-lg shadow-[#06B6D4]/10'
                    : node.status === 'completed'
                    ? 'bg-[#0B1220] border-emerald-500/30 hover:border-emerald-500/60'
                    : 'bg-[#0B1220]/60 border-[#1E293B] opacity-75 hover:opacity-100 hover:border-[#334155]'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-8 h-8 rounded-xl font-mono font-bold text-xs flex items-center justify-center ${
                      node.status === 'current'
                        ? 'bg-[#06B6D4] text-[#0B1220]'
                        : node.status === 'completed'
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : 'bg-[#1E293B] text-[#64748B]'
                    }`}
                  >
                    {node.num}
                  </div>
                  <div>
                    <h4 className="text-sm font-heading font-bold text-white">
                      {node.title}
                    </h4>
                    <span className="text-[11px] text-[#94A3B8] font-mono">
                      {node.status === 'current' ? 'Active Focus Unit' : 'Core Engineering Track'}
                    </span>
                  </div>
                </div>

                <span
                  className={`text-xs font-mono font-bold px-2.5 py-1 rounded-lg ${
                    node.status === 'current'
                      ? 'bg-[#06B6D4]/10 text-[#06B6D4] border border-[#06B6D4]/30'
                      : node.status === 'completed'
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                      : 'bg-[#1E293B] text-[#64748B]'
                  }`}
                >
                  {node.badge}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: AI Engineering Skill Map */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between border-b border-[#1E293B] pb-3">
            <div>
              <h3 className="text-xl font-heading font-bold text-white">AI Engineering Skill Map</h3>
              <p className="text-xs text-[#94A3B8]">Domain mastery benchmarks</p>
            </div>
            <span className="text-xs font-mono text-[#D4A72C] font-bold">10 Domains</span>
          </div>

          <div className="p-5 rounded-3xl bg-[#111827] border border-[#1E293B] space-y-3.5 shadow-xl">
            {skillMapData.map((skill) => (
              <div key={skill.name} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-white">{skill.name}</span>
                  <span className="font-mono text-[#06B6D4] font-bold">{skill.percent}%</span>
                </div>
                <div className="w-full bg-[#0B1220] h-2 rounded-full overflow-hidden border border-[#1E293B]">
                  <div
                    className="h-full bg-gradient-to-r from-[#06B6D4] to-[#2563EB] rounded-full transition-all duration-500"
                    style={{ width: `${skill.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ACHIEVEMENTS & RECENT ACTIVITY (2-Column Grid) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Achievements */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between border-b border-[#1E293B] pb-3">
            <h3 className="text-xl font-heading font-bold text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-[#D4A72C]" />
              <span>Engineering Achievements</span>
            </h3>
            <span className="text-xs font-mono text-[#D4A72C]">6 Unlocked</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {achievements.map((ach) => (
              <div
                key={ach.id}
                className="p-3.5 rounded-2xl bg-[#111827] border border-[#1E293B] hover:border-[#D4A72C]/40 transition-all space-y-1.5 text-center shadow-md"
              >
                <div className="text-2xl">{ach.icon}</div>
                <h5 className="text-xs font-bold text-white truncate">{ach.title}</h5>
                <p className="text-[10px] text-[#94A3B8] line-clamp-1">{ach.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between border-b border-[#1E293B] pb-3">
            <h3 className="text-xl font-heading font-bold text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#06B6D4]" />
              <span>Recent Activity</span>
            </h3>
            <span className="text-xs font-mono text-[#64748B]">Audit Log</span>
          </div>

          <div className="p-4 rounded-3xl bg-[#111827] border border-[#1E293B] space-y-3 shadow-xl">
            {recentActivity.map((act, i) => (
              <div
                key={i}
                className="p-3 rounded-xl bg-[#0B1220] border border-[#1E293B] flex items-center justify-between text-xs"
              >
                <div className="space-y-0.5">
                  <span className="text-[10px] font-mono text-[#64748B] block">{act.date}</span>
                  <p className="font-semibold text-white">{act.title}</p>
                </div>
                <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono font-bold text-[11px]">
                  {act.xp}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FULL 19-LEVEL ROADMAP EXPLORER (Search & Filter) */}
      <section className="space-y-6 pt-4 border-t border-[#1E293B]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-2xl font-heading font-extrabold text-white tracking-tight">
              19-Level Curriculum Explorer
            </h3>
            <p className="text-xs text-[#94A3B8] font-sans">
              Dive deep into all 80+ Generative AI concepts from token math to autonomous agent swarms.
            </p>
          </div>

          {/* View Mode Toggle */}
          <div className="flex bg-[#111827] border border-[#1E293B] rounded-xl p-1 text-xs font-mono self-start sm:self-auto">
            <button
              onClick={() => setViewMode('track')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition cursor-pointer ${
                viewMode === 'track'
                  ? 'bg-[#06B6D4] text-[#0B1220] font-bold shadow-xs'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              <GitCommit className="w-3.5 h-3.5" />
              <span>Node Track</span>
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-[#06B6D4] text-[#0B1220] font-bold shadow-xs'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
              <span>Grid View</span>
            </button>
          </div>
        </div>

        {/* Filter and Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-[#111827] p-3.5 rounded-2xl border border-[#1E293B]">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
            <input
              type="text"
              placeholder="Search concepts, RAG, LoRA, Attention, arXiv..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#0B1220] border border-[#1E293B] rounded-xl pl-9 pr-4 py-2 text-xs font-mono text-[#F8FAFC] placeholder-[#64748B] focus:border-[#06B6D4] outline-none"
            />
          </div>

          <div className="text-xs font-mono text-[#94A3B8]">
            Showing <strong className="text-white">{filteredLevels.length}</strong> of 19 Levels
          </div>
        </div>

        {/* Horizontal Category Filter Pills */}
        <div className="overflow-x-auto pb-2 flex gap-1.5 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono whitespace-nowrap transition border cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#06B6D4]/10 border-[#06B6D4] text-[#06B6D4] font-bold shadow-sm'
                  : 'bg-[#111827] border-[#1E293B] text-[#94A3B8] hover:text-white hover:border-[#334155]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Levels Grid / Track List */}
        <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 gap-5' : 'space-y-4'}>
          {filteredLevels.map((level) => {
            const levelConcepts = level.concepts;
            const completedInLevel = levelConcepts.filter((c) =>
              userProfile.completedConceptIds.includes(c.id)
            ).length;
            const isAllCompleted = completedInLevel === levelConcepts.length && levelConcepts.length > 0;

            return (
              <div
                key={level.id}
                className="rounded-3xl bg-[#111827] border border-[#1E293B] hover:border-[#06B6D4]/40 transition-all p-6 space-y-4 shadow-xl"
              >
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[#1E293B] gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#0B1220] border border-[#1E293B] flex items-center justify-center font-mono font-bold text-sm text-[#06B6D4]">
                      {level.levelNumber < 10 ? `0${level.levelNumber}` : level.levelNumber}
                    </div>
                    <div>
                      <span className="text-[11px] font-mono text-[#06B6D4] font-bold block uppercase">
                        Level {level.levelNumber} • {level.category}
                      </span>
                      <h4 className="text-base sm:text-lg font-heading font-bold text-white">
                        {level.title.split(' — ')[1] || level.title}
                      </h4>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-mono text-[#94A3B8]">
                    <span className="px-2.5 py-1 rounded-lg bg-[#0B1220] border border-[#1E293B]">
                      {completedInLevel} / {levelConcepts.length} Completed
                    </span>
                    {isAllCompleted && (
                      <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold">
                        ✓ Done
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-xs text-[#94A3B8] font-sans leading-relaxed">
                  {level.tagline}
                </p>

                {/* Concept Cards inside this level */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2">
                  {levelConcepts.map((concept) => {
                    const isDone = userProfile.completedConceptIds.includes(concept.id);

                    return (
                      <button
                        key={concept.id}
                        onClick={() => onSelectConcept(concept.id)}
                        className={`p-3.5 rounded-2xl border text-left transition-all group flex flex-col justify-between gap-2 cursor-pointer ${
                          isDone
                            ? 'bg-[#0B1220] border-emerald-500/30 hover:border-emerald-500/60'
                            : 'bg-[#0B1220] border-[#1E293B] hover:border-[#06B6D4]/50'
                        }`}
                      >
                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono uppercase tracking-wider text-[#64748B] group-hover:text-[#06B6D4]">
                              {concept.estimatedTimeMinutes} min
                            </span>
                            {isDone ? (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                            ) : (
                              <ArrowRight className="w-3.5 h-3.5 text-[#64748B] group-hover:text-[#06B6D4] group-hover:translate-x-0.5 transition-transform" />
                            )}
                          </div>
                          <h5 className="text-xs font-heading font-bold text-white group-hover:text-[#06B6D4] transition-colors line-clamp-1">
                            {concept.name}
                          </h5>
                          <p className="text-[11px] text-[#94A3B8] line-clamp-2 leading-relaxed">
                            {concept.tagline}
                          </p>
                        </div>

                        <div className="pt-2 border-t border-[#1E293B] flex items-center justify-between text-[10px] font-mono text-[#64748B]">
                          <span>{concept.category}</span>
                          <span className="text-[#06B6D4] font-bold">+50 XP</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
