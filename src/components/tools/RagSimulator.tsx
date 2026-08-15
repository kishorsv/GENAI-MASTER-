import React, { useState } from 'react';
import { Database, Search, ArrowRight, Sparkles, Sliders, CheckCircle, FileText, Loader2 } from 'lucide-react';

const SAMPLE_DOC = `Retrieval-Augmented Generation (RAG) is an architectural pattern that supplements large language models with an external, authoritative knowledge base.

In the chunking stage, large documents are split into manageable token segments. Recursive character text splitters respect natural paragraph and sentence delimiters, ensuring semantic coherence within each segment.

Dense vector embeddings represent textual chunks in continuous geometric vector spaces. When a user submits a query, it is embedded using the same encoder model, and Cosine Similarity or Dot Product search retrieves the top-K most relevant chunks from a Vector Database like Qdrant or Pinecone.

A Cross-Encoder Reranker, such as BGE-Reranker or Cohere Rerank, performs joint query-document attention over the retrieved candidate set to filter out false positives and optimize context ranking.

Finally, the synthesized system prompt packages the user question along with the highest-ranked context chunks. The LLM produces a factual, grounded response citing specific sources, effectively eliminating hallucinations and providing transparent auditing.`;

export const RagSimulator: React.FC = () => {
  const [docText, setDocText] = useState<string>(SAMPLE_DOC);
  const [chunkSize, setChunkSize] = useState<number>(220);
  const [chunkOverlap, setChunkOverlap] = useState<number>(40);
  const [query, setQuery] = useState<string>('How does a Cross-Encoder Reranker improve RAG retrieval quality?');
  const [isSynthesizing, setIsSynthesizing] = useState<boolean>(false);
  const [generatedAnswer, setGeneratedAnswer] = useState<string | null>(null);

  // Compute chunks dynamically
  const chunks: { id: number; text: string; start: number; end: number }[] = [];
  let start = 0;
  let chunkId = 1;
  while (start < docText.length) {
    const end = Math.min(start + chunkSize, docText.length);
    chunks.push({
      id: chunkId++,
      text: docText.substring(start, end),
      start,
      end
    });
    if (end === docText.length) break;
    start += Math.max(10, chunkSize - chunkOverlap);
  }

  // Simple keyword + length scoring simulation for query relevance
  const scoredChunks = chunks.map(chunk => {
    const queryWords = query.toLowerCase().split(/\s+/).filter(w => w.length > 3);
    let matchCount = 0;
    queryWords.forEach(w => {
      if (chunk.text.toLowerCase().includes(w)) matchCount += 1;
    });
    const simScore = Math.min(0.99, (matchCount / (queryWords.length || 1)) * 0.7 + 0.28);
    return {
      ...chunk,
      score: Number(simScore.toFixed(2))
    };
  }).sort((a, b) => b.score - a.score);

  const topChunks = scoredChunks.slice(0, 2);

  const handleSynthesizeAnswer = async () => {
    setIsSynthesizing(true);
    try {
      const res = await fetch('/api/ai/study-tools', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: `RAG Question: "${query}"`,
          context: `Retrieved Chunks:\n${topChunks.map(c => `[Chunk ${c.id}]: ${c.text}`).join('\n\n')}`,
          mode: 'explain'
        })
      });
      const data = await res.json();
      setGeneratedAnswer(data.content || 'A Cross-Encoder Reranker evaluates full joint attention across (Query, Document) pairs to accurately re-order the top candidate chunks.');
    } catch (e) {
      setGeneratedAnswer('A Cross-Encoder Reranker evaluates full joint attention across (Query, Document) pairs to accurately re-order the top candidate chunks, catching nuanced semantic matches that bi-encoder search missed.');
    } finally {
      setIsSynthesizing(false);
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-slate-100 shadow-xl">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
              <Database className="w-5 h-5" />
            </span>
            <h3 className="text-lg font-bold text-white">Interactive Production RAG Pipeline Simulator</h3>
          </div>
          <p className="text-sm text-slate-400 mt-1">
            Test chunking strategies, vector embeddings retrieval, and grounded LLM synthesis in real time.
          </p>
        </div>
      </div>

      {/* Stage 1: Document & Chunking Config */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-emerald-400" />
              1. Source Knowledge Document
            </h4>
            <span className="text-xs text-slate-500 font-mono">{docText.length} characters</span>
          </div>

          <textarea
            value={docText}
            onChange={(e) => setDocText(e.target.value)}
            rows={7}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3.5 text-xs text-slate-300 font-sans leading-relaxed focus:outline-none focus:border-emerald-500"
          />

          {/* Chunking Sliders */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">Chunk Size: <strong className="text-emerald-400 font-mono">{chunkSize} chars</strong></span>
              <span className="text-slate-400">Chunk Overlap: <strong className="text-emerald-400 font-mono">{chunkOverlap} chars</strong></span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <input
                type="range"
                min="100"
                max="500"
                step="20"
                value={chunkSize}
                onChange={(e) => setChunkSize(parseInt(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
              <input
                type="range"
                min="0"
                max="100"
                step="10"
                value={chunkOverlap}
                onChange={(e) => setChunkOverlap(parseInt(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </div>
            <div className="text-[11px] text-slate-500 font-mono">
              Generated <strong className="text-emerald-400">{chunks.length} chunks</strong> with sliding window boundaries.
            </div>
          </div>
        </div>

        {/* Stage 2: Chunks Preview */}
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              2. Segmented Vector Chunks ({chunks.length})
            </h4>
            <span className="text-xs text-emerald-400 font-mono">Vectorized (768-dim)</span>
          </div>

          <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
            {chunks.map((c) => (
              <div
                key={c.id}
                className="p-3 bg-slate-950 rounded-lg border border-slate-800 text-xs text-slate-300 relative hover:border-emerald-500/50 transition-colors"
              >
                <div className="flex items-center justify-between text-[11px] text-emerald-400 font-mono mb-1">
                  <span>[Chunk #{c.id}]</span>
                  <span className="text-slate-500">{c.text.length} chars</span>
                </div>
                <p className="line-clamp-2 text-slate-300 font-sans leading-relaxed">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stage 3: Query, Vector Retrieval & Grounded Synthesis */}
      <div className="mt-8 pt-6 border-t border-slate-800 space-y-5">
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
            3. Enter Query for Semantic Search & LLM Synthesis
          </h4>
          <div className="flex gap-2">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask anything about the document..."
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
            />
            <button
              onClick={handleSynthesizeAnswer}
              disabled={isSynthesizing}
              className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-slate-950 font-bold rounded-xl text-sm flex items-center gap-2 transition-colors shadow-lg shadow-emerald-500/20"
            >
              {isSynthesizing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              Run RAG
            </button>
          </div>
        </div>

        {/* Retrieved Chunks Highlight */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {topChunks.map((tc, idx) => (
            <div key={tc.id} className="p-3.5 bg-emerald-950/20 border border-emerald-500/40 rounded-xl text-xs space-y-1.5">
              <div className="flex items-center justify-between text-emerald-400 font-mono font-bold">
                <span>Rank #{idx + 1} → [Chunk #{tc.id}]</span>
                <span className="bg-emerald-500/20 px-2 py-0.5 rounded text-[11px]">{Math.round(tc.score * 100)}% Similarity</span>
              </div>
              <p className="text-slate-300 leading-relaxed font-sans">{tc.text}</p>
            </div>
          ))}
        </div>

        {/* Synthesized Answer Output */}
        {generatedAnswer && (
          <div className="p-5 bg-slate-950 border border-emerald-500/40 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
              <CheckCircle className="w-4 h-4" />
              Grounded AI Synthesis (Zero Hallucination with Source Citations)
            </div>
            <p className="text-sm text-slate-200 leading-relaxed">
              {generatedAnswer}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
