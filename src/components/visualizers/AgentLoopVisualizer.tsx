import React, { useState } from 'react';
import { Bot, Wrench, Eye, ArrowRight, Play, RotateCcw, CheckCircle2 } from 'lucide-react';

interface AgentStep {
  cycle: number;
  type: 'thought' | 'action' | 'observation' | 'final';
  title: string;
  content: string;
  badgeColor: string;
}

export const AgentLoopVisualizer: React.FC = () => {
  const [activeCycle, setActiveCycle] = useState<number>(0);

  const steps: AgentStep[] = [
    {
      cycle: 0,
      type: 'thought',
      title: '1. User Goal Received',
      content: 'Goal: "Find the current stock price of Apple (AAPL), compute 15% capital gains tax on 50 shares bought at $180, and email the report to finance@company.com."',
      badgeColor: 'text-cyan-400 bg-cyan-950/80 border-cyan-800'
    },
    {
      cycle: 1,
      type: 'thought',
      title: 'Thought 1: Planning Next Step',
      content: 'I need to know the current real-time price of AAPL before I can calculate the tax or send an email. I will call the `get_stock_price` tool.',
      badgeColor: 'text-indigo-400 bg-indigo-950/80 border-indigo-800'
    },
    {
      cycle: 2,
      type: 'action',
      title: 'Action 1: Tool Invocation',
      content: 'call_tool("get_stock_price", { ticker: "AAPL" })',
      badgeColor: 'text-amber-400 bg-amber-950/80 border-amber-800'
    },
    {
      cycle: 3,
      type: 'observation',
      title: 'Observation 1: Environment Result',
      content: '{ ticker: "AAPL", current_price: 232.50, currency: "USD", timestamp: "2026-03-12T14:30:00Z" }',
      badgeColor: 'text-emerald-400 bg-emerald-950/80 border-emerald-800'
    },
    {
      cycle: 4,
      type: 'thought',
      title: 'Thought 2: Mathematical Computation',
      content: 'Current price is $232.50. Cost basis was $180. Gain per share = $232.50 - $180 = $52.50. Total gain on 50 shares = 50 * $52.50 = $2,625.00. Tax at 15% = 0.15 * $2,625 = $393.75. Now I will invoke `send_email`.',
      badgeColor: 'text-indigo-400 bg-indigo-950/80 border-indigo-800'
    },
    {
      cycle: 5,
      type: 'action',
      title: 'Action 2: Tool Invocation (Email)',
      content: 'call_tool("send_email", { to: "finance@company.com", subject: "AAPL Tax Analysis", body: "Total Gain: $2,625.00 | Tax Due (15%): $393.75" })',
      badgeColor: 'text-amber-400 bg-amber-950/80 border-amber-800'
    },
    {
      cycle: 6,
      type: 'observation',
      title: 'Observation 2: Email API Result',
      content: '{ status: "success", message_id: "msg_98412", sent_at: "14:30:04Z" }',
      badgeColor: 'text-emerald-400 bg-emerald-950/80 border-emerald-800'
    },
    {
      cycle: 7,
      type: 'final',
      title: 'Final Output: Task Completed',
      content: '✅ AAPL stock is currently $232.50. On 50 shares purchased at $180, your total capital gain is $2,625.00. The estimated 15% tax due is $393.75. The complete executive report has been emailed to finance@company.com.',
      badgeColor: 'text-emerald-300 bg-emerald-950 border-emerald-500'
    }
  ];

  const handleNext = () => {
    setActiveCycle(prev => (prev < steps.length - 1 ? prev + 1 : 0));
  };

  const handleReset = () => {
    setActiveCycle(0);
  };

  return (
    <div className="bg-[#0e1017] border border-emerald-500/20 rounded-xl p-5 text-gray-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-gray-800 gap-3">
        <div>
          <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest">Autonomous Loop Simulator</span>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Bot className="w-5 h-5 text-emerald-400" />
            AI Agent ReAct (Reason + Act) Execution Loop
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleReset}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gray-800 hover:bg-gray-700 text-xs font-medium text-gray-300 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
          <button
            onClick={handleNext}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white shadow-lg shadow-emerald-900/40 transition active:scale-95"
          >
            <Play className="w-3.5 h-3.5" />
            {activeCycle === steps.length - 1 ? 'Restart Loop' : 'Step Next (ReAct) →'}
          </button>
        </div>
      </div>

      {/* Execution Cycle Timeline */}
      <div className="mt-5 space-y-3">
        {steps.slice(0, activeCycle + 1).map((s, idx) => (
          <div
            key={idx}
            className={`p-3.5 rounded-lg border transition-all ${
              idx === activeCycle
                ? 'bg-gray-900 border-emerald-500/50 ring-1 ring-emerald-500/30'
                : 'bg-gray-950/60 border-gray-800/80 opacity-80'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className={`text-[11px] font-mono px-2 py-0.5 rounded border font-bold ${s.badgeColor}`}>
                {s.title}
              </span>
              <span className="text-[10px] font-mono text-gray-500">Step {idx + 1} / {steps.length}</span>
            </div>
            <p className="font-mono text-xs text-gray-200 whitespace-pre-wrap leading-relaxed">
              {s.content}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
