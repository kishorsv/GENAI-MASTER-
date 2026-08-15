import React, { useState } from 'react';
import { Cpu, Play, RotateCcw, CheckCircle2, Terminal, ArrowRight, Sparkles, Wrench } from 'lucide-react';

interface AgentStep {
  stepNumber: number;
  thought: string;
  action: {
    toolName: string;
    params: Record<string, any>;
  };
  observation: string;
  status: 'pending' | 'running' | 'completed';
}

const AGENT_SCENARIOS = [
  {
    goal: 'Analyze the memory savings and speedup of LoRA fine-tuning for a 7B model and summarize recommendations.',
    steps: [
      {
        stepNumber: 1,
        thought: 'I need to calculate the exact trainable parameter reduction for a 7B LLaMA model when using LoRA rank r=16 versus full fine-tuning.',
        action: { toolName: 'python_repl', params: { code: 'full = 7e9; lora = 4096 * 16 * 2 * 32; print(f"{lora/full*100:.3f}%")' } },
        observation: 'Executed Python Code. Output: "0.059% trainable parameters (16.7M params vs 7.0B params)".'
      },
      {
        stepNumber: 2,
        thought: 'Now I should query the internal knowledge base to check VRAM requirements on an NVIDIA RTX 4090 GPU (24GB).',
        action: { toolName: 'vector_search', params: { query: 'LoRA 7B 4bit QLoRA VRAM requirements RTX 4090' } },
        observation: 'Retrieved 2 chunks: "QLoRA 4-bit requires ~6.5GB VRAM for 7B base weights + 1.2GB for LoRA adapters + batch KV cache, easily fitting inside 24GB VRAM."'
      },
      {
        stepNumber: 3,
        thought: 'I have verified all mathematical and hardware constraints. I can now synthesize the final engineering briefing.',
        action: { toolName: 'final_answer', params: { status: 'COMPLETE' } },
        observation: 'Goal accomplished with verified technical precision.'
      }
    ]
  }
];

export const AgentLoopVisualizer: React.FC = () => {
  const [currentScenario] = useState(AGENT_SCENARIOS[0]);
  const [currentStepIdx, setCurrentStepIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const handleNextStep = () => {
    if (currentStepIdx < currentScenario.steps.length) {
      setCurrentStepIdx(prev => prev + 1);
    }
  };

  const handleReset = () => {
    setCurrentStepIdx(0);
    setIsPlaying(false);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-slate-100 shadow-xl">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
              <Cpu className="w-5 h-5" />
            </span>
            <h3 className="text-lg font-bold text-white">Autonomous AI Agent (ReAct) Execution Engine</h3>
          </div>
          <p className="text-sm text-slate-400 mt-1">
            Observe the iterative <span className="font-mono text-purple-300">Thought ➔ Action ➔ Observation ➔ Reflection</span> cycle.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleReset}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors"
          >
            <RotateCcw className="w-4 h-4" /> Reset
          </button>
          <button
            onClick={handleNextStep}
            disabled={currentStepIdx >= currentScenario.steps.length}
            className="px-4 py-2 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white font-bold rounded-lg text-xs flex items-center gap-2 transition-colors shadow-lg shadow-purple-600/20"
          >
            <Play className="w-3.5 h-3.5" />
            {currentStepIdx >= currentScenario.steps.length ? 'Completed' : `Execute Step ${currentStepIdx + 1}`}
          </button>
        </div>
      </div>

      {/* Goal Banner */}
      <div className="mt-5 p-4 bg-slate-950 border border-slate-800 rounded-xl">
        <div className="text-[11px] font-bold text-purple-400 uppercase tracking-wider mb-1">
          Agent High-Level Objective (Goal)
        </div>
        <p className="text-sm font-medium text-slate-200">{currentScenario.goal}</p>
      </div>

      {/* ReAct Execution Timeline */}
      <div className="mt-6 space-y-4">
        {currentScenario.steps.map((step, idx) => {
          const isUnlocked = idx <= currentStepIdx - 1;
          const isCurrent = idx === currentStepIdx;

          return (
            <div
              key={idx}
              className={`p-5 rounded-xl border transition-all duration-300 ${
                isUnlocked
                  ? 'bg-slate-950/80 border-purple-500/40 shadow-md'
                  : isCurrent
                  ? 'bg-slate-950/40 border-purple-500/20 opacity-80'
                  : 'bg-slate-950/20 border-slate-800/40 opacity-40'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-purple-500/20 text-purple-400 text-xs font-mono font-bold flex items-center justify-center border border-purple-500/30">
                    {step.stepNumber}
                  </span>
                  <h4 className="text-sm font-bold text-white">
                    Iteration {step.stepNumber}: ReAct Loop
                  </h4>
                </div>

                {isUnlocked ? (
                  <span className="flex items-center gap-1 text-xs font-mono text-emerald-400 font-semibold bg-emerald-500/10 px-2.5 py-1 rounded">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Step Finished
                  </span>
                ) : isCurrent ? (
                  <span className="text-xs font-mono text-amber-400 font-semibold bg-amber-500/10 px-2.5 py-1 rounded">
                    Ready to Execute
                  </span>
                ) : (
                  <span className="text-xs font-mono text-slate-600">Pending</span>
                )}
              </div>

              {/* Step Content */}
              {isUnlocked && (
                <div className="space-y-3 text-xs">
                  {/* Thought */}
                  <div className="p-3 bg-purple-950/20 border border-purple-500/20 rounded-lg">
                    <span className="font-bold text-purple-300 uppercase tracking-wider block mb-1">
                      🧠 Thought:
                    </span>
                    <p className="text-slate-300 font-sans leading-relaxed">{step.thought}</p>
                  </div>

                  {/* Action */}
                  <div className="p-3 bg-slate-900 border border-slate-800 rounded-lg font-mono">
                    <div className="flex items-center gap-1.5 text-amber-400 font-bold mb-1">
                      <Wrench className="w-3.5 h-3.5" />
                      Action: {step.action.toolName}
                    </div>
                    <div className="text-slate-400 text-[11px] overflow-x-auto">
                      {JSON.stringify(step.action.params, null, 2)}
                    </div>
                  </div>

                  {/* Observation */}
                  <div className="p-3 bg-emerald-950/20 border border-emerald-500/20 rounded-lg">
                    <span className="font-bold text-emerald-400 uppercase tracking-wider block mb-1">
                      👁️ Observation:
                    </span>
                    <p className="text-slate-300 font-sans leading-relaxed">{step.observation}</p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
