import React, { useState } from 'react';
import { TransformerVisualizer } from '../tools/TransformerVisualizer';
import { RagSimulator } from '../tools/RagSimulator';
import { AgentLoopVisualizer } from '../tools/AgentLoopVisualizer';
import { VectorSpaceVisualizer } from '../tools/VectorSpaceVisualizer';
import { LoraCalculator } from '../tools/LoraCalculator';
import { PromptStudio } from '../tools/PromptStudio';
import { CodePlayground } from '../tools/CodePlayground';
import { VeoVideoAnimator } from '../tools/VeoVideoAnimator';
import { Layers, Cpu, Database, Compass, Calculator, Terminal, Sparkles, Sliders, Play, FileCode, CheckCircle2, Film } from 'lucide-react';

interface LabsHubProps {
  initialTool?: string;
  onOpenAiTutor?: () => void;
}

export const LabsHub: React.FC<LabsHubProps> = ({ initialTool = 'transformer', onOpenAiTutor }) => {
  const [selectedTool, setSelectedTool] = useState<string>(initialTool);

  const tools = [
    {
      id: 'transformer',
      name: 'Attention Matrix',
      subtitle: 'Self-Attention & Multi-Head Projections',
      category: 'Architecture',
      icon: Layers,
      component: TransformerVisualizer,
      dispatch: 'EXP-01'
    },
    {
      id: 'veo',
      name: 'Animate images into video',
      subtitle: 'Veo 3.1 Fast Video Generation & Diffusion',
      category: 'Multimodal Video',
      icon: Film,
      component: VeoVideoAnimator,
      dispatch: 'EXP-02'
    },
    {
      id: 'rag',
      name: 'RAG Pipeline Lab',
      subtitle: 'Chunking, Vector Search & Reranking',
      category: 'Information Retrieval',
      icon: Database,
      component: RagSimulator,
      dispatch: 'EXP-03'
    },
    {
      id: 'agent',
      name: 'Autonomous Agent Loop',
      subtitle: 'ReAct Reasoning, Tool Use & Reflection',
      category: 'Agents & Workflows',
      icon: Cpu,
      component: AgentLoopVisualizer,
      dispatch: 'EXP-04'
    },
    {
      id: 'vectors',
      name: 'Vector Geometry',
      subtitle: 'High-Dimensional Embeddings & Cosine Algebra',
      category: 'Mathematical Spaces',
      icon: Compass,
      component: VectorSpaceVisualizer,
      dispatch: 'EXP-05'
    },
    {
      id: 'lora',
      name: 'LoRA & VRAM Calculator',
      subtitle: 'Rank Decomposition & GPU Hardware Sizing',
      category: 'Fine-Tuning',
      icon: Calculator,
      component: LoraCalculator,
      dispatch: 'EXP-06'
    },
    {
      id: 'prompt',
      name: 'Prompt Engineering Studio',
      subtitle: 'Few-Shot, CoT & Gemini Automated Grading',
      category: 'Prompt Craft',
      icon: Sparkles,
      component: PromptStudio,
      dispatch: 'EXP-07'
    },
    {
      id: 'code',
      name: 'PyTorch Sandbox',
      subtitle: 'Tensor Math, Tokenizer & Model Execution',
      category: 'Engineering Sandbox',
      icon: Terminal,
      component: CodePlayground,
      dispatch: 'EXP-08'
    }
  ];

  const activeToolObj = tools.find((t) => t.id === selectedTool) || tools[0];
  const ActiveComponent = activeToolObj.component;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Editorial Header */}
      <div className="border-b border-black/15 pb-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-sans text-[#8B4513] font-semibold">
              <span>Section II</span>
              <span className="text-black/30">•</span>
              <span>Interactive Laboratories & Simulators</span>
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1A1A1A] mt-1">
              The AI Engineering Workbench
            </h1>
            <p className="text-sm font-serif italic text-[#5A5A5A] mt-1 max-w-3xl">
              Inspect internal neural mechanisms, calculate exact tensor memory requirements, simulate autonomous reasoning trajectories, and execute PyTorch kernels in real time.
            </p>
          </div>

          {onOpenAiTutor && (
            <button
              onClick={onOpenAiTutor}
              className="px-4 py-2 bg-[#FFFFFF] hover:bg-[#F3EFE6] border border-black/20 text-[#1A1A1A] text-xs font-serif font-bold uppercase tracking-wider flex items-center gap-2 transition-colors shadow-xs cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#8B4513]" />
              <span>Consult AI Laboratory Mentor</span>
            </button>
          )}
        </div>
      </div>

      {/* Tool Navigation Grid (Broadsheet Style) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-2">
        {tools.map((tool) => {
          const Icon = tool.icon;
          const isActive = selectedTool === tool.id;
          return (
            <button
              key={tool.id}
              onClick={() => setSelectedTool(tool.id)}
              className={`p-3 text-left transition-all border cursor-pointer flex flex-col justify-between ${
                isActive
                  ? 'bg-[#1A1A1A] text-[#F9F7F2] border-black shadow-sm'
                  : 'bg-[#FFFFFF] text-[#1A1A1A] border-black/15 hover:border-black/40 hover:bg-[#FAF8F5]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-[9px] uppercase tracking-[0.15em] font-mono mb-2">
                  <span className={isActive ? 'text-[#D5A021]' : 'text-[#8B4513]'}>{tool.dispatch}</span>
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#E6C280]' : 'text-[#5A5A5A]'}`} />
                </div>
                <h2 className="font-serif font-bold text-xs sm:text-sm leading-tight">
                  {tool.name}
                </h2>
              </div>
              <p className={`text-[10px] mt-2 line-clamp-2 ${isActive ? 'text-white/70' : 'text-[#666666]'}`}>
                {tool.subtitle}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Laboratory Container */}
      <div className="bg-[#FFFFFF] border border-black/15 p-6 sm:p-8 shadow-xs">
        <div className="border-b border-black/10 pb-4 mb-6 flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[10px] uppercase tracking-[0.2em] font-mono text-[#8B4513] font-bold">
              {activeToolObj.dispatch} // {activeToolObj.category}
            </div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1A1A1A] mt-0.5">
              {activeToolObj.name}
            </h2>
            <p className="text-xs text-[#5A5A5A] font-serif italic mt-0.5">
              {activeToolObj.subtitle}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] uppercase tracking-wider font-mono bg-[#F3EFE6] border border-black/10 text-[#1A1A1A]">
              <CheckCircle2 className="w-3 h-3 text-[#2E7D32]" />
              Live Interactive Engine
            </span>
          </div>
        </div>

        {/* Dynamic Tool Component */}
        <ActiveComponent />
      </div>
    </div>
  );
};
