import React, { useState } from 'react';
import { Layers, ArrowRight, Database, Search, FileText, CheckCircle, Play, RotateCcw } from 'lucide-react';

export const RagPipelineVisualizer: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const steps = [
    {
      id: 0,
      title: '1. User Query',
      desc: 'User submits a natural language question.',
      data: {
        query: 'What is our 2026 enterprise remote work and expense reimbursement policy?'
      }
    },
    {
      id: 1,
      title: '2. Embedding Generation',
      desc: 'Query is converted into a 1536-dimensional dense vector representation.',
      data: {
        vector: '[0.0124, -0.0481, 0.0892, 0.1543, -0.0021, ...]'
      }
    },
    {
      id: 2,
      title: '3. Vector DB Search (ANN / HNSW)',
      desc: 'High-speed cosine similarity search executes across 250,000 corporate document chunks.',
      data: {
        topMatches: [
          { doc: 'HR_Handbook_2026.pdf (Chunk #42)', score: '0.942 (94.2%)' },
          { doc: 'Finance_Expenses_Guide.pdf (Chunk #18)', score: '0.915 (91.5%)' },
          { doc: 'Security_Guidelines.pdf (Chunk #03)', score: '0.840 (84.0%)' }
        ]
      }
    },
    {
      id: 3,
      title: '4. Context Injection & Prompt Augmentation',
      desc: 'Retrieved verified text chunks are injected into the LLM system prompt context.',
      data: {
        assembledPrompt: 'System: You are an enterprise assistant. Answer ONLY using the provided verified context.\n\n[CONTEXT 1: HR_Handbook_2026.pdf]\n"Employees may work remotely up to 3 days per week with manager approval. Remote employees receive a $500 home office allowance."\n\n[CONTEXT 2: Finance_Expenses_Guide.pdf]\n"Internet expenses are reimbursed up to $75/month upon receipt submission."\n\nQuestion: What is our remote work and expense policy?'
      }
    },
    {
      id: 4,
      title: '5. Grounded Generation with Citations',
      desc: 'LLM generates a factual, hallucination-free response with source citations.',
      data: {
        groundedAnswer: 'According to company policy:\n\n1. Remote Work: Employees can work remotely up to 3 days per week with manager approval [Source 1: HR_Handbook_2026.pdf].\n2. Home Office Setup: A one-time $500 stipend is provided for equipment [Source 1: HR_Handbook_2026.pdf].\n3. Internet Reimbursement: Up to $75 per month is reimbursable upon receipt submission [Source 2: Finance_Expenses_Guide.pdf].'
      }
    }
  ];

  const handleNext = () => {
    setCurrentStep(prev => (prev < steps.length - 1 ? prev + 1 : 0));
  };

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  return (
    <div className="bg-[#0e1017] border border-cyan-500/20 rounded-xl p-5 text-gray-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-gray-800 gap-3">
        <div>
          <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">End-to-End Pipeline Simulator</span>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-cyan-400" />
            Retrieval-Augmented Generation (RAG) Architecture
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
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-xs font-bold text-white shadow-lg shadow-cyan-900/40 transition active:scale-95"
          >
            <Play className="w-3.5 h-3.5" />
            {currentStep === steps.length - 1 ? 'Restart Flow' : 'Step Next →'}
          </button>
        </div>
      </div>

      {/* Step Pipeline Flow Indicator */}
      <div className="grid grid-cols-5 gap-2 my-5">
        {steps.map((s, idx) => {
          const isActive = idx === currentStep;
          const isDone = idx < currentStep;
          return (
            <button
              key={s.id}
              onClick={() => setCurrentStep(idx)}
              className={`p-2.5 rounded-lg border text-left transition-all ${
                isActive
                  ? 'bg-cyan-950/60 border-cyan-400 ring-2 ring-cyan-500/30'
                  : isDone
                  ? 'bg-gray-900/80 border-cyan-900/50 text-gray-400'
                  : 'bg-gray-900/30 border-gray-800/40 text-gray-600'
              }`}
            >
              <span className="text-[10px] font-mono block uppercase font-bold text-cyan-400">Step 0{idx + 1}</span>
              <span className="text-xs font-bold text-white block truncate">{s.title.split('. ')[1]}</span>
            </button>
          );
        })}
      </div>

      {/* Active Step Details Container */}
      <div className="p-5 rounded-xl bg-[#06080d] border border-gray-800">
        <div className="flex items-center justify-between pb-3 border-b border-gray-800/80">
          <div>
            <h4 className="text-base font-bold text-cyan-300">{steps[currentStep].title}</h4>
            <p className="text-xs text-gray-400 mt-0.5">{steps[currentStep].desc}</p>
          </div>
          <span className="text-xs font-mono px-2.5 py-1 rounded bg-cyan-950 border border-cyan-800 text-cyan-300">
            Step {currentStep + 1} / 5
          </span>
        </div>

        {/* Dynamic Step Content */}
        <div className="mt-4 font-mono text-xs">
          {currentStep === 0 && (
            <div className="p-3 bg-gray-900 rounded border border-gray-800 text-cyan-200">
              <span className="text-gray-500 block mb-1">User Input Query:</span>
              <p className="text-sm font-sans font-medium text-white">{steps[0].data.query}</p>
            </div>
          )}

          {currentStep === 1 && (
            <div className="p-3 bg-gray-900 rounded border border-gray-800 text-purple-300 space-y-2">
              <span className="text-gray-500 block">Encoder Model: text-embedding-3-small (1536 dims)</span>
              <div className="bg-black/50 p-2 rounded text-emerald-400 overflow-x-auto">
                {steps[1].data.vector}
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-2">
              <span className="text-gray-500 block">Top-3 Nearest Neighbor Vectors Retrieved from Qdrant/Pinecone:</span>
              {steps[2].data.topMatches?.map((match, i) => (
                <div key={i} className="p-2.5 bg-gray-900 rounded border border-gray-800 flex justify-between items-center">
                  <span className="text-white font-sans font-medium">{match.doc}</span>
                  <span className="text-cyan-400 font-bold">Sim: {match.score}</span>
                </div>
              ))}
            </div>
          )}

          {currentStep === 3 && (
            <div className="p-3 bg-gray-900 rounded border border-gray-800 text-gray-300 whitespace-pre-wrap max-h-52 overflow-y-auto">
              <span className="text-gray-500 block mb-1">Injected Grounding Prompt to LLM:</span>
              {steps[3].data.assembledPrompt}
            </div>
          )}

          {currentStep === 4 && (
            <div className="p-4 bg-emerald-950/20 border border-emerald-500/40 rounded-lg text-gray-200 whitespace-pre-wrap font-sans text-sm leading-relaxed">
              <span className="text-emerald-400 font-mono text-xs block mb-2 font-bold flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4" /> 100% Grounded Answer with Source Citations
              </span>
              {steps[4].data.groundedAnswer}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
