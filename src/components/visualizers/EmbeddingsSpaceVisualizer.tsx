import React, { useState } from 'react';
import { Boxes, Compass, Search, Sparkles } from 'lucide-react';

interface VectorPoint {
  id: string;
  label: string;
  category: 'royal' | 'tech' | 'animal' | 'science';
  x: number;
  y: number;
  color: string;
}

const SAMPLE_POINTS: VectorPoint[] = [
  // Royalty / Gender cluster
  { id: 'p1', label: 'King', category: 'royal', x: 25, y: 30, color: '#818cf8' },
  { id: 'p2', label: 'Queen', category: 'royal', x: 30, y: 75, color: '#a78bfa' },
  { id: 'p3', label: 'Man', category: 'royal', x: 70, y: 25, color: '#60a5fa' },
  { id: 'p4', label: 'Woman', category: 'royal', x: 75, y: 70, color: '#f472b6' },
  { id: 'p5', label: 'Prince', category: 'royal', x: 35, y: 35, color: '#818cf8' },
  { id: 'p6', label: 'Princess', category: 'royal', x: 40, y: 80, color: '#c084fc' },

  // AI & Tech cluster
  { id: 'p7', label: 'Transformer', category: 'tech', x: 180, y: 150, color: '#34d399' },
  { id: 'p8', label: 'Attention', category: 'tech', x: 190, y: 165, color: '#10b981' },
  { id: 'p9', label: 'Embeddings', category: 'tech', x: 170, y: 140, color: '#059669' },
  { id: 'p10', label: 'LLM', category: 'tech', x: 210, y: 155, color: '#34d399' },

  // Animals cluster
  { id: 'p11', label: 'Puppy', category: 'animal', x: 260, y: 40, color: '#fbbf24' },
  { id: 'p12', label: 'Dog', category: 'animal', x: 275, y: 55, color: '#f59e0b' },
  { id: 'p13', label: 'Cat', category: 'animal', x: 290, y: 45, color: '#d97706' },
  { id: 'p14', label: 'Kitten', category: 'animal', x: 280, y: 30, color: '#fbbf24' }
];

export const EmbeddingsSpaceVisualizer: React.FC = () => {
  const [selectedPoint, setSelectedPoint] = useState<VectorPoint>(SAMPLE_POINTS[0]);
  const [queryX, setQueryX] = useState<number>(50);
  const [queryY, setQueryY] = useState<number>(50);
  const [arithmeticFormula, setArithmeticFormula] = useState<string>('King - Man + Woman ≈ Queen');

  // Compute distance from query or selected point to all points
  const pointsWithDistance = SAMPLE_POINTS.map(pt => {
    const dx = pt.x - selectedPoint.x;
    const dy = pt.y - selectedPoint.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    // Approximate cosine similarity (inverted normalized distance)
    const sim = Math.max(0, 1 - distance / 250);
    return { ...pt, distance, similarity: sim };
  }).sort((a, b) => b.similarity - a.similarity);

  return (
    <div className="bg-[#0e1017] border border-purple-500/20 rounded-xl p-5 text-gray-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-gray-800 gap-3">
        <div>
          <span className="text-xs font-mono text-purple-400 uppercase tracking-widest">Semantic Space Visualizer</span>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Boxes className="w-5 h-5 text-purple-400" />
            2D Semantic Vector Embedding Projection & Cosine Distance
          </h3>
        </div>

        <div className="p-2 bg-purple-950/40 border border-purple-500/30 rounded-lg text-xs font-mono text-purple-300">
          ✨ {arithmeticFormula}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-5">
        {/* 2D Vector Space Canvas */}
        <div className="lg:col-span-2 relative bg-[#06080d] border border-gray-800 rounded-xl p-4 h-80 overflow-hidden flex items-center justify-center">
          {/* Background Coordinate Grid */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293715_1px,transparent_1px),linear-gradient(to_bottom,#1f293715_1px,transparent_1px)] bg-[size:24px_24px]" />

          {/* Coordinate Axes */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gray-800/80" />
          <div className="absolute top-1/2 left-0 right-0 h-px bg-gray-800/80" />

          {/* Render Vector Nodes */}
          {SAMPLE_POINTS.map(pt => {
            const isSelected = pt.id === selectedPoint.id;
            return (
              <button
                key={pt.id}
                onClick={() => setSelectedPoint(pt)}
                className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono font-bold shadow-md cursor-pointer ${
                  isSelected
                    ? 'ring-4 ring-purple-400 bg-white text-black scale-125 z-20'
                    : 'hover:scale-110 opacity-90'
                }`}
                style={{
                  left: `${(pt.x / 320) * 100}%`,
                  top: `${(pt.y / 200) * 100}%`,
                  backgroundColor: isSelected ? '#ffffff' : pt.color,
                  color: isSelected ? '#000000' : '#ffffff'
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-black/40" />
                {pt.label}
              </button>
            );
          })}
        </div>

        {/* Nearest Neighbor Similarity Ranking */}
        <div className="p-4 rounded-lg bg-[#141724]/70 border border-gray-800">
          <div className="flex items-center justify-between text-xs font-mono text-gray-400 mb-3">
            <span>Nearest Neighbors to "{selectedPoint.label}":</span>
            <span className="text-purple-400 font-bold">Cosine Sim</span>
          </div>

          <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
            {pointsWithDistance.map((pt, idx) => {
              const isSelected = pt.id === selectedPoint.id;
              const simPercent = (pt.similarity * 100).toFixed(1);
              return (
                <div
                  key={pt.id}
                  onClick={() => setSelectedPoint(pt)}
                  className={`p-2 rounded border transition cursor-pointer flex items-center justify-between text-xs font-mono ${
                    isSelected
                      ? 'bg-purple-950/60 border-purple-500 text-white font-bold'
                      : 'bg-gray-900/50 border-gray-800/60 hover:bg-gray-800 text-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-gray-500 font-bold">#{idx + 1}</span>
                    <span style={{ color: pt.color }}>{pt.label}</span>
                  </div>
                  <span className={`font-bold ${isSelected ? 'text-purple-300' : 'text-emerald-400'}`}>
                    {simPercent}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
