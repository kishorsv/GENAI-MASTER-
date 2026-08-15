import React, { useState } from 'react';
import { Terminal, CheckCircle2, Copy, Sparkles, Play } from 'lucide-react';

export const PromptPlaygroundVisualizer: React.FC = () => {
  const [promptTechnique, setPromptTechnique] = useState<'zero' | 'few' | 'cot' | 'json'>('cot');
  const [systemPrompt, setSystemPrompt] = useState<string>('You are an expert financial reasoning system.');
  const [userPrompt, setUserPrompt] = useState<string>('If an investment yields 8% annually with compounding, how long does it take $10,000 to reach $20,000?');
  const [output, setOutput] = useState<string>('');
  const [isSimulating, setIsSimulating] = useState<boolean>(false);

  const presets = {
    zero: {
      name: 'Zero-Shot',
      system: 'You are a helpful assistant.',
      user: 'What is the Rule of 72 in finance?',
      mockOutput: 'The Rule of 72 is a simple mathematical shortcut used to estimate the number of years required to double your money at a fixed annual rate of return: Years ≈ 72 / Interest Rate.'
    },
    few: {
      name: 'Few-Shot Learning',
      system: 'Classify sentiment as POSITIVE, NEGATIVE, or NEUTRAL with a confidence score.',
      user: 'Example 1: "The app crashed twice." -> NEGATIVE (0.98)\nExample 2: "Great battery life." -> POSITIVE (0.95)\n\nInput: "Delivery was delayed by 3 days but customer support was very helpful."',
      mockOutput: 'Classification: NEUTRAL (0.75)\nReasoning: Contains both negative sentiment (delivery delay) and positive sentiment (helpful support).'
    },
    cot: {
      name: 'Chain-of-Thought (CoT)',
      system: 'You are an expert mathematical reasoning assistant. Always break down logic step-by-step before concluding.',
      user: 'A company has 150 employees. 40% are engineers. Half of the engineers work remotely. How many onsite engineers are there?',
      mockOutput: 'Let\'s think step by step:\n1. Total employees = 150.\n2. Percentage of engineers = 40% = 0.40.\n3. Total engineers = 150 * 0.40 = 60 engineers.\n4. Fraction of engineers working remotely = 1/2.\n5. Remote engineers = 60 / 2 = 30 engineers.\n6. Onsite engineers = 60 - 30 = 30 engineers.\n\nFinal Answer: There are 30 onsite engineers.'
    },
    json: {
      name: 'Strict Structured JSON',
      system: 'Output strictly valid JSON conforming to: {"company": string, "founded": number, "key_products": string[]}. No markdown.',
      user: 'Extract facts for DeepMind founded in 2010 by Demis Hassabis, Shane Legg, and Mustafa Suleyman, creators of AlphaFold and Gemini.',
      mockOutput: '{\n  "company": "Google DeepMind",\n  "founded": 2010,\n  "key_products": [\n    "AlphaFold",\n    "AlphaGo",\n    "Gemini",\n    "Transformer Architecture Research"\n  ]\n}'
    }
  };

  const loadPreset = (key: 'zero' | 'few' | 'cot' | 'json') => {
    setPromptTechnique(key);
    setSystemPrompt(presets[key].system);
    setUserPrompt(presets[key].user);
    setOutput(presets[key].mockOutput);
  };

  const handleRun = () => {
    setIsSimulating(true);
    setOutput('');
    setTimeout(() => {
      setOutput(presets[promptTechnique].mockOutput);
      setIsSimulating(false);
    }, 400);
  };

  return (
    <div className="bg-[#0e1017] border border-emerald-500/20 rounded-xl p-5 text-gray-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-gray-800 gap-3">
        <div>
          <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest">Interactive Prompt Sandbox</span>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Terminal className="w-5 h-5 text-emerald-400" />
            Prompt Engineering & Structured In-Context Steering
          </h3>
        </div>

        {/* Preset Selector */}
        <div className="flex bg-gray-900 border border-gray-800 rounded-lg p-0.5 text-xs font-mono">
          {(['zero', 'few', 'cot', 'json'] as const).map(key => (
            <button
              key={key}
              onClick={() => loadPreset(key)}
              className={`px-3 py-1 rounded-md transition ${
                promptTechnique === key
                  ? 'bg-emerald-600 text-white font-bold'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {presets[key].name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-5">
        {/* Prompt Input Form */}
        <div className="space-y-4">
          <div>
            <label className="text-xs font-mono text-emerald-400 block mb-1 font-bold">
              System Prompt (Persona & Formatting Rules):
            </label>
            <textarea
              value={systemPrompt}
              onChange={e => setSystemPrompt(e.target.value)}
              rows={3}
              className="w-full bg-[#07090e] border border-gray-800 rounded-lg p-3 text-xs font-mono text-gray-200 focus:border-emerald-500 outline-none resize-none"
            />
          </div>

          <div>
            <label className="text-xs font-mono text-cyan-400 block mb-1 font-bold">
              User Prompt (Task & Context):
            </label>
            <textarea
              value={userPrompt}
              onChange={e => setUserPrompt(e.target.value)}
              rows={4}
              className="w-full bg-[#07090e] border border-gray-800 rounded-lg p-3 text-xs font-mono text-gray-200 focus:border-cyan-500 outline-none resize-none"
            />
          </div>

          <button
            onClick={handleRun}
            disabled={isSimulating}
            className="w-full py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white shadow-lg shadow-emerald-900/40 transition active:scale-98 flex items-center justify-center gap-2"
          >
            {isSimulating ? <Sparkles className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
            Test In-Context Execution
          </button>
        </div>

        {/* Model Output Inspector */}
        <div className="p-4 rounded-xl bg-[#06080d] border border-gray-800 flex flex-col">
          <div className="flex items-center justify-between pb-2 border-b border-gray-800 text-xs font-mono text-gray-400">
            <span className="text-emerald-400 font-bold">Model Generation Stream:</span>
            <span>Temperature: 0.0</span>
          </div>

          <div className="mt-3 flex-1 overflow-y-auto font-mono text-xs text-gray-200 whitespace-pre-wrap leading-relaxed">
            {output ? (
              <div className="p-3 bg-gray-950/80 rounded-lg border border-gray-800 text-emerald-300">
                {output}
              </div>
            ) : (
              <span className="text-gray-600 italic">Click "Test In-Context Execution" to generate output...</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
