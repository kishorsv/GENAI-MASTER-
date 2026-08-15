import React, { useState } from 'react';
import {
  MessageSquare,
  Cpu,
  Binary,
  Search,
  Bot,
  CheckCircle2,
  Rocket,
  ArrowRight,
  Sparkles,
  Terminal,
  Layers,
  Database,
  ShieldCheck,
  Zap
} from 'lucide-react';

interface PipelineStep {
  id: string;
  number: string;
  name: string;
  tagline: string;
  icon: any;
  techBadge: string;
  equationOrCode: string;
  description: string;
  benchmarks: string;
}

const PIPELINE_STEPS: PipelineStep[] = [
  {
    id: 'prompt',
    number: '01',
    name: 'PROMPT & TOKENIZATION',
    tagline: 'Byte-Pair Encoding, Token Embeddings & Context Structuring',
    icon: MessageSquare,
    techBadge: 'TikToken / SentencePiece',
    equationOrCode: 'Tokens = BPE_Encode("System: Act as Staff LLM Architect")',
    description: 'Transform raw textual prompts into discrete vocabulary IDs ($V \\in \\mathbb{R}^{128k}$) and positional embeddings prior to attention projection.',
    benchmarks: '< 0.5ms Tokenization Latency'
  },
  {
    id: 'model',
    number: '02',
    name: 'FOUNDATION MODEL INFERENCE',
    tagline: 'Multi-Head Latent Attention, RoPE & KV-Cache Paged Memory',
    icon: Cpu,
    techBadge: 'vLLM / FlashAttention-3',
    equationOrCode: 'Attention(Q, K, V) = Softmax(QK^T / sqrt(d_k)) * V',
    description: 'Execute deep autoregressive decoding with chunked prefill, FP8 / INT4 quantized weights, and continuous speculative draft batching.',
    benchmarks: '120 tokens/sec • 3.2x FlashAttn speedup'
  },
  {
    id: 'embeddings',
    number: '03',
    name: 'DENSE VECTOR EMBEDDINGS',
    tagline: 'High-Dimensional Semantic Projections (1536d / 3072d)',
    icon: Binary,
    techBadge: 'text-embedding-3-large',
    equationOrCode: 'v_doc = Normalize(Transformer_Encoder(Chunk)) in R^3072',
    description: 'Map structured knowledge snippets into metric vector spaces where cosine similarity accurately reflects factual semantics and intent.',
    benchmarks: 'Cosine Sim >= 0.88 Threshold'
  },
  {
    id: 'retrieval',
    number: '04',
    name: 'HYBRID RETRIEVAL & RERANK',
    tagline: 'Reciprocal Rank Fusion (BM25 + Dense Vectors) + Cross-Encoder',
    icon: Search,
    techBadge: 'Qdrant / Cohere Rerank v3',
    equationOrCode: 'RRF_Score(d) = Sum(1 / (60 + Rank_dense(d))) + BM25(d)',
    description: 'Overcome semantic blindspots by blending sparse BM25 lexical matches with dense vector distance and cross-attention precision scoring.',
    benchmarks: 'Recall@5: 94.2% • Top-k Latency: 12ms'
  },
  {
    id: 'agent',
    number: '05',
    name: 'AUTONOMOUS REACTION AGENT',
    tagline: 'Thought-Action-Observation Loops & External Tool Execution',
    icon: Bot,
    techBadge: 'LangGraph / Semantic Kernel',
    equationOrCode: 'Trajectory = (Thought_t -> Action_t(Args) -> Obs_t -> Final_Answer)',
    description: 'Enable foundational LLMs to interact with database APIs, execute live sandbox Python code, and recursively refine reasoning paths.',
    benchmarks: 'Tool Invocation Precision: 98.6%'
  },
  {
    id: 'evaluation',
    number: '06',
    name: 'LLM-AS-A-JUDGE & EVALUATION',
    tagline: 'Faithfulness, Answer Relevance & Hallucination Guardrails',
    icon: CheckCircle2,
    techBadge: 'Ragas / DeepEval',
    equationOrCode: 'Faithfulness = (Verifiable Claims in Context) / Total Claims',
    description: 'Automated continuous evaluation pipelines testing hallucination rates, toxic injection vulnerabilities, and latency budget compliance.',
    benchmarks: 'Hallucination Rate < 1.2%'
  },
  {
    id: 'deployment',
    number: '07',
    name: 'PRODUCTION DEPLOYMENT',
    tagline: 'TensorRT-LLM, Ray Serve & Scaled High-Throughput Gateways',
    icon: Rocket,
    techBadge: 'Triton / Kubernetes / Cloud Run',
    equationOrCode: 'TTFT < 85ms • Inter-Token Latency < 12ms (P99)',
    description: 'Deploy battle-tested inference clusters with dynamic autoscaling, circuit breaker fallback nodes, and live observability metrics.',
    benchmarks: '99.99% Production Uptime'
  }
];

export const AiPipelineFlow: React.FC = () => {
  const [activeStepId, setActiveStepId] = useState<string>('model');

  const activeStep = PIPELINE_STEPS.find((s) => s.id === activeStepId) || PIPELINE_STEPS[1];

  return (
    <section className="py-12 border-y border-[#111111]/15 bg-[#FAF8F2] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#111111]/10 pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[#111111] text-[#F4F0E8] text-[11px] font-mono font-bold tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Full-Stack AI Lifecycle</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-editorial font-bold text-[#111111] tracking-tight">
              FROM PROMPT TO PRODUCTION
            </h2>
            <p className="text-sm sm:text-base text-[#4A4742] max-w-2xl font-sans">
              The rigorous 7-stage architectural pipeline powering modern frontier AI applications, from raw tokenization to production MLOps deployment.
            </p>
          </div>

          <div className="text-xs font-mono text-[#77736C] flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#111111] animate-ping" />
            <span>INTERACTIVE ARCHITECTURE WORKBENCH</span>
          </div>
        </div>

        {/* Pipeline Stepper Nodes */}
        <div className="relative">
          {/* Connector Line */}
          <div className="hidden lg:block absolute top-1/2 left-4 right-4 h-[2px] bg-[#111111]/20 -translate-y-1/2 z-0" />

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 relative z-10">
            {PIPELINE_STEPS.map((step) => {
              const Icon = step.icon;
              const isActive = step.id === activeStepId;
              return (
                <button
                  key={step.id}
                  onClick={() => setActiveStepId(step.id)}
                  className={`text-left p-3.5 rounded-xl border transition-all duration-200 cursor-pointer flex flex-col justify-between h-36 ${
                    isActive
                      ? 'bg-[#111111] text-[#F4F0E8] border-[#111111] card-editorial-shadow scale-[1.03]'
                      : 'bg-[#FFFFFF] text-[#111111] border-[#111111]/20 hover:border-[#111111] hover:bg-[#EEE9DF]/60'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span
                      className={`text-[10px] font-mono font-bold tracking-wider ${
                        isActive ? 'text-[#C5A059]' : 'text-[#77736C]'
                      }`}
                    >
                      {step.number}
                    </span>
                    <div
                      className={`p-1.5 rounded-lg ${
                        isActive ? 'bg-[#242220] text-[#C5A059]' : 'bg-[#FAF8F2] text-[#111111]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <div>
                    <h4
                      className={`text-xs font-bold font-mono tracking-tight line-clamp-1 ${
                        isActive ? 'text-[#F4F0E8]' : 'text-[#111111]'
                      }`}
                    >
                      {step.name.split(' ')[0]}
                    </h4>
                    <p
                      className={`text-[10px] line-clamp-2 mt-0.5 ${
                        isActive ? 'text-[#C5A059]' : 'text-[#77736C]'
                      }`}
                    >
                      {step.techBadge}
                    </p>
                  </div>

                  <div
                    className={`text-[10px] font-mono font-bold flex items-center gap-1 ${
                      isActive ? 'text-[#F4F0E8]' : 'text-[#111111]/60'
                    }`}
                  >
                    <span>{isActive ? '● ACTIVE' : '○ INSPECT'}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Detailed Stage Deep-Dive Card */}
        <div className="bg-[#FFFFFF] border-2 border-[#111111] rounded-2xl p-6 sm:p-8 card-editorial-shadow space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#111111]/10 pb-5">
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-0.5 rounded bg-[#111111] text-[#C5A059] text-xs font-mono font-bold">
                  STAGE {activeStep.number}
                </span>
                <span className="text-xs font-mono text-[#77736C] uppercase tracking-wider font-bold">
                  {activeStep.techBadge}
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-editorial font-bold text-[#111111]">
                {activeStep.name}
              </h3>
              <p className="text-xs sm:text-sm text-[#4A4742] font-sans">
                {activeStep.tagline}
              </p>
            </div>

            <div className="px-3.5 py-2 bg-[#FAF8F2] border border-[#111111]/20 rounded-xl text-xs font-mono text-[#111111] flex items-center gap-2 self-start lg:self-auto">
              <Zap className="w-4 h-4 text-[#B8860B]" />
              <span>Target Benchmark: <strong>{activeStep.benchmarks}</strong></span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Description */}
            <div className="lg:col-span-6 space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-widest text-[#77736C] font-bold">
                Engineering Mechanism
              </h4>
              <p className="text-sm sm:text-base text-[#242220] leading-relaxed font-sans">
                {activeStep.description}
              </p>
            </div>

            {/* Code / Formulation Box */}
            <div className="lg:col-span-6 bg-[#111111] text-[#F4F0E8] p-4 sm:p-5 rounded-xl border border-[#242220] space-y-2 font-mono">
              <div className="flex items-center justify-between text-[11px] text-[#C5A059] border-b border-[#242220] pb-2">
                <span className="flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>Execution Formula / Kernel</span>
                </span>
                <span>PyTorch / CUDA</span>
              </div>
              <div className="text-xs sm:text-sm text-[#FAF8F2] pt-1 overflow-x-auto leading-relaxed">
                <code>{activeStep.equationOrCode}</code>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
