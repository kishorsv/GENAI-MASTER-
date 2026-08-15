import React, { useState } from 'react';
import {
  Cpu,
  Layers,
  Search,
  Bot,
  Sliders,
  ShieldCheck,
  Zap,
  Activity,
  ArrowRight,
  Terminal,
  CheckCircle2,
  Lock
} from 'lucide-react';

interface Stage {
  id: string;
  name: string;
  step: string;
  icon: React.ElementType;
  metric: string;
  tech: string;
  description: string;
}

const STAGES: Stage[] = [
  {
    id: 'tokens',
    step: '01',
    name: 'Tokenization & Logits',
    icon: Cpu,
    metric: '128k Vocab Size',
    tech: 'BPE / Byte-Pair Encoding',
    description: 'Deconstruct arbitrary unicode input into high-dimensional embedding spaces and logits distribution.'
  },
  {
    id: 'attention',
    step: '02',
    name: 'Multi-Head Attention',
    icon: Layers,
    metric: 'O(N²) Scaled Dot-Product',
    tech: 'FlashAttention-3 / GQA',
    description: 'Compute dynamic contextual affinity tensors across multi-layer projection spaces with KV cache reuse.'
  },
  {
    id: 'rag',
    step: '03',
    name: 'Vector Retrieval (RAG)',
    icon: Search,
    metric: '< 12ms HNSW ANN Latency',
    tech: 'Reciprocal Rank Fusion',
    description: 'Ground generative outputs with dense vector indexes, hybrid lexical rerankers, and chunk provenance.'
  },
  {
    id: 'agents',
    step: '04',
    name: 'Autonomous Agent Loops',
    icon: Bot,
    metric: 'ReAct Trajectories',
    tech: 'Function Calling & Tool Use',
    description: 'Execute iterative thought-action-observation cycles with persistent memory graphs and self-reflection.'
  },
  {
    id: 'alignment',
    step: '05',
    name: 'PEFT & DPO Alignment',
    icon: Sliders,
    metric: '0.1% Parameter LoRA',
    tech: 'Direct Preference Optimization',
    description: 'Fine-tune low-rank adaptation matrices to align model reasoning paths without catastrophic forgetting.'
  },
  {
    id: 'production',
    step: '06',
    name: 'Production Evals & Guardrails',
    icon: ShieldCheck,
    metric: '99.8% Safety Pass Rate',
    tech: 'LLM-as-a-Judge & Evals',
    description: 'Continuous benchmark telemetry against hallucination, toxicity, and multi-turn reasoning rubrics.'
  }
];

export const AuthPipelineVisualizer: React.FC = () => {
  const [activeStage, setActiveStage] = useState<Stage>(STAGES[1]); // Default to Attention

  return (
    <div className="h-full flex flex-col justify-between p-6 sm:p-8 lg:p-10 bg-[#111111] text-[#F4F0E8] rounded-2xl sm:rounded-3xl border border-[#2A2A2A] relative overflow-hidden">
      {/* Background Subtle Technical Grid */}
      <div className="absolute inset-0 bg-grid-dark opacity-30 pointer-events-none" />

      {/* Top Ambient Glow */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#C5A059]/5 rounded-full blur-3xl pointer-events-none" />

      {/* Top Header & Enclave Badge */}
      <div className="relative z-10 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#FAF8F2] text-[#111111] flex items-center justify-center font-editorial font-bold text-sm shadow-sm">
              GM
            </div>
            <span className="font-editorial text-lg font-bold tracking-tight text-[#FAF8F2]">
              GENAI MASTER
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#1F1E1B] border border-[#C5A059]/30 text-[10px] font-mono text-[#C5A059]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] animate-pulse" />
            <span>SECURE AI ACCESS ENCLAVE</span>
          </div>
        </div>

        <div className="pt-2">
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold tracking-tight text-[#FAF8F2] leading-tight">
            The Frontier AI Engineering Curriculum
          </h2>
          <p className="text-xs sm:text-sm text-[#A8A49C] mt-1.5 font-sans leading-relaxed">
            From scaled dot-product attention to production multi-agent architectures. Enter the collaborative laboratory for frontier engineers.
          </p>
        </div>
      </div>

      {/* Center Interactive AI Pipeline */}
      <div className="relative z-10 my-6 sm:my-8 space-y-3.5">
        <div className="flex items-center justify-between text-[11px] font-mono text-[#77736C]">
          <span className="flex items-center gap-1.5 text-[#C5A059]">
            <Activity className="w-3.5 h-3.5" />
            <span>INTERACTIVE ENGINEERING PIPELINE</span>
          </span>
          <span>STAGE {activeStage.step}/06</span>
        </div>

        {/* 6-Stage Flow Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {STAGES.map((stage) => {
            const isSelected = activeStage.id === stage.id;
            const Icon = stage.icon;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveStage(stage)}
                className={`p-2.5 rounded-xl border text-left transition-all duration-200 cursor-pointer flex flex-col justify-between min-h-[82px] relative group ${
                  isSelected
                    ? 'bg-[#1E1D1A] border-[#C5A059] text-[#FAF8F2] shadow-sm ring-1 ring-[#C5A059]'
                    : 'bg-[#161514] border-[#2A2A2A] text-[#77736C] hover:border-[#4A4742] hover:text-[#D8D1C5]'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="text-[10px] font-mono font-bold text-[#C5A059]">
                    {stage.step}
                  </span>
                  <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-[#C5A059]' : 'text-[#77736C]'}`} />
                </div>
                <div className="text-[10px] font-medium leading-tight mt-1 line-clamp-2">
                  {stage.name}
                </div>
                {isSelected && (
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-[#C5A059] rounded-full" />
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Stage Detail Card */}
        <div className="p-4 rounded-xl bg-[#181716] border border-[#2E2C28] space-y-2.5 transition-all">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-[#C5A059]/15 text-[#C5A059] text-[10px] font-mono font-bold border border-[#C5A059]/30">
                {activeStage.tech}
              </span>
              <span className="text-xs font-bold text-[#FAF8F2] font-mono">
                {activeStage.name}
              </span>
            </div>
            <span className="text-[11px] font-mono text-[#C5A059] font-bold">
              {activeStage.metric}
            </span>
          </div>
          <p className="text-xs text-[#C5C0B6] font-sans leading-relaxed">
            {activeStage.description}
          </p>
        </div>
      </div>

      {/* Bottom Telemetry & Security Metrics */}
      <div className="relative z-10 pt-4 border-t border-[#2A2A2A] space-y-4">
        {/* Metric Badges */}
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="p-2 rounded-xl bg-[#181716] border border-[#2A2A2A]">
            <div className="font-editorial text-base sm:text-lg font-bold text-[#FAF8F2]">19</div>
            <div className="text-[9px] font-mono text-[#77736C] uppercase tracking-wider">Levels</div>
          </div>
          <div className="p-2 rounded-xl bg-[#181716] border border-[#2A2A2A]">
            <div className="font-editorial text-base sm:text-lg font-bold text-[#C5A059]">12,400+</div>
            <div className="text-[9px] font-mono text-[#77736C] uppercase tracking-wider">AI Fellows</div>
          </div>
          <div className="p-2 rounded-xl bg-[#181716] border border-[#2A2A2A]">
            <div className="font-editorial text-base sm:text-lg font-bold text-[#FAF8F2]">48</div>
            <div className="text-[9px] font-mono text-[#77736C] uppercase tracking-wider">arXiv Papers</div>
          </div>
        </div>

        {/* Security Clearances Footer */}
        <div className="flex items-center justify-between text-[10px] font-mono text-[#77736C]">
          <span className="flex items-center gap-1">
            <Lock className="w-3 h-3 text-[#C5A059]" />
            <span>256-BIT ENCRYPTED</span>
          </span>
          <span>ARGON2ID • OAUTH 2.0 PKCE</span>
          <span className="text-[#C5A059] font-bold">FRONT-END READY</span>
        </div>
      </div>
    </div>
  );
};
