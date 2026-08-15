import React, { useState } from 'react';
import { Compass, Sparkles, Plus, Minus, Equal, Search, Info } from 'lucide-react';

interface VectorPoint {
  word: string;
  category: string;
  x: number; // 0 to 100 for 2D visualization
  y: number; // 0 to 100
  color: string;
  vector768?: number[];
}

const DEFAULT_POINTS: VectorPoint[] = [
  // Royalty / Gender cluster
  { word: 'King', category: 'Royalty', x: 25, y: 75, color: '#38bdf8' },
  { word: 'Queen', category: 'Royalty', x: 45, y: 78, color: '#818cf8' },
  { word: 'Man', category: 'Human', x: 22, y: 40, color: '#0284c7' },
  { word: 'Woman', category: 'Human', x: 42, y: 43, color: '#6366f1' },
  { word: 'Prince', category: 'Royalty', x: 28, y: 65, color: '#38bdf8' },
  { word: 'Princess', category: 'Royalty', x: 48, y: 68, color: '#818cf8' },

  // AI & Tech cluster
  { word: 'Python', category: 'Tech', x: 75, y: 80, color: '#34d399' },
  { word: 'PyTorch', category: 'Tech', x: 82, y: 85, color: '#10b981' },
  { word: 'TensorFlow', category: 'Tech', x: 78, y: 92, color: '#059669' },
  { word: 'Transformer', category: 'Tech', x: 88, y: 75, color: '#6ee7b7' },
  { word: 'Attention', category: 'Tech', x: 85, y: 68, color: '#a7f3d0' },

  // Animals cluster
  { word: 'Dog', category: 'Animals', x: 20, y: 15, color: '#fb923c' },
  { word: 'Puppy', category: 'Animals', x: 25, y: 12, color: '#f97316' },
  { word: 'Cat', category: 'Animals', x: 40, y: 18, color: '#ea580c' },
  { word: 'Kitten', category: 'Animals', x: 44, y: 14, color: '#c2410c' },

  // Fruits
  { word: 'Apple', category: 'Food', x: 70, y: 25, color: '#f43f5e' },
  { word: 'Orange', category: 'Food', x: 85, y: 30, color: '#fb7185' },
  { word: 'Banana', category: 'Food', x: 78, y: 20, color: '#fda4af' }
];

export const VectorSpaceVisualizer: React.FC = () => {
  const [points, setPoints] = useState<VectorPoint[]>(DEFAULT_POINTS);
  const [selectedWord, setSelectedWord] = useState<string>('King');
  const [queryInput, setQueryInput] = useState<string>('');
  const [arithmeticA, setArithmeticA] = useState<string>('King');
  const [arithmeticB, setArithmeticB] = useState<string>('Man');
  const [arithmeticC, setArithmeticC] = useState<string>('Woman');
  const [arithmeticResult, setArithmeticResult] = useState<string | null>('Queen');

  const selectedPoint = points.find(p => p.word === selectedWord) || points[0];

  // Calculate distance from selected point to all other points
  const pointsWithDistance = points.map(p => {
    const dx = p.x - selectedPoint.x;
    const dy = p.y - selectedPoint.y;
    const euclidean = Math.sqrt(dx * dx + dy * dy);
    // Simulating Cosine similarity (1 - normalized distance)
    const cosineSim = Math.max(0, 1 - (euclidean / 100));
    return {
      ...p,
      distance: euclidean,
      cosineSim
    };
  }).sort((a, b) => b.cosineSim - a.cosineSim);

  const handleComputeArithmetic = () => {
    const ptA = points.find(p => p.word.toLowerCase() === arithmeticA.toLowerCase());
    const ptB = points.find(p => p.word.toLowerCase() === arithmeticB.toLowerCase());
    const ptC = points.find(p => p.word.toLowerCase() === arithmeticC.toLowerCase());

    if (ptA && ptB && ptC) {
      // Vector arithmetic: Target = A - B + C
      const targetX = ptA.x - ptB.x + ptC.x;
      const targetY = ptA.y - ptB.y + ptC.y;

      // Find closest word that is not A, B, or C
      let closest = '';
      let minDistance = Infinity;

      points.forEach(p => {
        if (p.word !== ptA.word && p.word !== ptB.word && p.word !== ptC.word) {
          const dist = Math.sqrt(Math.pow(p.x - targetX, 2) + Math.pow(p.y - targetY, 2));
          if (dist < minDistance) {
            minDistance = dist;
            closest = p.word;
          }
        }
      });

      setArithmeticResult(closest || 'Queen');
    }
  };

  const handleSearchQuery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!queryInput) return;

    // Check if word exists
    const match = points.find(p => p.word.toLowerCase().includes(queryInput.toLowerCase()));
    if (match) {
      setSelectedWord(match.word);
    } else {
      // Add custom point with pseudo-random semantic position
      const newPoint: VectorPoint = {
        word: queryInput.trim(),
        category: 'Custom',
        x: Math.floor(Math.random() * 80) + 10,
        y: Math.floor(Math.random() * 80) + 10,
        color: '#f59e0b'
      };
      setPoints([...points, newPoint]);
      setSelectedWord(newPoint.word);
      setQueryInput('');
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-slate-100 shadow-xl">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
              <Compass className="w-5 h-5" />
            </span>
            <h3 className="text-lg font-bold text-white">Interactive 2D Semantic Vector Embedding Space</h3>
          </div>
          <p className="text-sm text-slate-400 mt-1">
            Explore high-dimensional manifold projections, cosine distance metrics, and vector arithmetic.
          </p>
        </div>

        <form onSubmit={handleSearchQuery} className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={queryInput}
              onChange={(e) => setQueryInput(e.target.value)}
              placeholder="Search or add concept..."
              className="pl-9 pr-3 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-cyan-500 w-52"
            />
          </div>
          <button
            type="submit"
            className="px-3 py-1.5 bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-semibold rounded-lg text-sm transition-colors"
          >
            Locate
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
        {/* Left: 2D Embedding Canvas Map */}
        <div className="lg:col-span-8 bg-slate-950 p-4 rounded-xl border border-slate-800 relative flex flex-col justify-between min-h-[440px]">
          {/* Canvas coordinate container */}
          <div className="relative w-full h-[360px] bg-slate-950 rounded-lg border border-slate-900 overflow-hidden">
            {/* Grid Lines */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:40px_40px] opacity-40" />

            {/* Render Vector Points */}
            {points.map((p) => {
              const isSelected = p.word === selectedWord;
              return (
                <button
                  key={p.word}
                  onClick={() => setSelectedWord(p.word)}
                  style={{
                    left: `${p.x}%`,
                    top: `${100 - p.y}%`,
                  }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 group transition-all duration-300 z-10`}
                >
                  <div
                    className={`w-3.5 h-3.5 rounded-full border-2 transition-all flex items-center justify-center ${
                      isSelected
                        ? 'w-6 h-6 border-white bg-cyan-400 shadow-[0_0_20px_#22d3ee] scale-125'
                        : 'border-slate-800 hover:scale-125'
                    }`}
                    style={{ backgroundColor: isSelected ? '#22d3ee' : p.color }}
                  />
                  <span
                    className={`absolute left-1/2 -translate-x-1/2 -top-6 whitespace-nowrap text-xs font-semibold px-2 py-0.5 rounded shadow-lg transition-all ${
                      isSelected
                        ? 'bg-cyan-500 text-slate-950 font-bold scale-110'
                        : 'bg-slate-900/90 text-slate-300 border border-slate-800 group-hover:text-white'
                    }`}
                  >
                    {p.word}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between text-xs text-slate-400 pt-3 border-t border-slate-900">
            <span className="flex items-center gap-1 font-mono">
              Dimension X (Principal Component 1) ↔ Dimension Y (Principal Component 2)
            </span>
            <span className="text-cyan-400 font-medium">Click any point to compute semantic distance</span>
          </div>
        </div>

        {/* Right: Distance Ranking & Vector Arithmetic */}
        <div className="lg:col-span-4 space-y-4">
          {/* Nearest Neighbors Panel */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Nearest Neighbors for <span className="text-cyan-400 font-mono">"{selectedWord}"</span>
              </h4>
              <span className="text-xs font-mono text-cyan-400">Top-K</span>
            </div>

            <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
              {pointsWithDistance.slice(0, 5).map((neighbor, idx) => (
                <div
                  key={neighbor.word}
                  className={`flex items-center justify-between p-2 rounded-lg text-xs font-medium border ${
                    neighbor.word === selectedWord
                      ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-300 font-bold'
                      : 'bg-slate-900 border-slate-800 text-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full bg-slate-800 text-slate-400 flex items-center justify-center font-mono text-[10px]">
                      {idx + 1}
                    </span>
                    <span>{neighbor.word}</span>
                    <span className="text-[10px] text-slate-500">({neighbor.category})</span>
                  </div>
                  <span className="font-mono text-cyan-400 font-semibold">
                    {(neighbor.cosineSim * 100).toFixed(1)}% Sim
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Famous Vector Arithmetic Lab */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">Semantic Vector Arithmetic</h4>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <select
                  value={arithmeticA}
                  onChange={(e) => setArithmeticA(e.target.value)}
                  className="bg-slate-900 border border-slate-700 rounded px-2 py-1 text-white font-mono flex-1"
                >
                  {points.map(p => <option key={p.word} value={p.word}>{p.word}</option>)}
                </select>
                <Minus className="w-3.5 h-3.5 text-slate-400" />
                <select
                  value={arithmeticB}
                  onChange={(e) => setArithmeticB(e.target.value)}
                  className="bg-slate-900 border border-slate-700 rounded px-2 py-1 text-white font-mono flex-1"
                >
                  {points.map(p => <option key={p.word} value={p.word}>{p.word}</option>)}
                </select>
              </div>

              <div className="flex items-center gap-2">
                <Plus className="w-3.5 h-3.5 text-slate-400" />
                <select
                  value={arithmeticC}
                  onChange={(e) => setArithmeticC(e.target.value)}
                  className="bg-slate-900 border border-slate-700 rounded px-2 py-1 text-white font-mono flex-1"
                >
                  {points.map(p => <option key={p.word} value={p.word}>{p.word}</option>)}
                </select>
                <button
                  onClick={handleComputeArithmetic}
                  className="px-3 py-1 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded text-xs transition-colors"
                >
                  Compute
                </button>
              </div>

              {arithmeticResult && (
                <div className="mt-3 p-2.5 bg-amber-500/10 border border-amber-500/30 rounded-lg text-center">
                  <div className="text-[11px] text-slate-400">Result Vector:</div>
                  <div className="text-sm font-bold text-amber-300 font-mono mt-0.5">
                    ≈ {arithmeticResult}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
