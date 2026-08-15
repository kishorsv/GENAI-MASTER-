import { Project } from '../types';

export const PROJECTS_DATA: Project[] = [
  {
    id: 'proj-01-chatbot',
    title: 'Multi-Turn Contextual AI Chatbot with Memory',
    category: 'Beginner',
    difficulty: 'Beginner (4-6 Hours)',
    estimatedHours: 5,
    description: 'Build a production-ready conversational chatbot interface with sliding window memory, token trimming, custom system persona instructions, and markdown rendering with code blocks.',
    architecture: 'Frontend (React + Tailwind) ↔ Express Backend Proxy ↔ Google Gemini 3.7 Flash API ↔ Token Rolling Buffer',
    techStack: ['TypeScript', 'React', 'Express', 'Gemini API', 'Tailwind CSS'],
    tasks: [
      { id: 't1', title: 'Set up Express API route', detail: 'Implement a secure server-side endpoint `/api/chat` with validation and error handling.' },
      { id: 't2', title: 'Implement Sliding Window Token Buffer', detail: 'Ensure conversation history stays within context limits by calculating token lengths.' },
      { id: 't3', title: 'Add Markdown & Code Highlighting UI', detail: 'Render formatted responses with copy-to-clipboard buttons and clean typography.' },
      { id: 't4', title: 'Add Persona Selector', detail: 'Allow switching between Technical Tutor, Senior Architect, and ELI5 Explainer.' }
    ],
    starterCode: `// Client-side API caller
async function sendMessage(messages, systemPrompt) {
  const response = await fetch('/api/ai/tutor', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages, currentModule: 'General AI', skillLevel: 'Beginner' })
  });
  return await response.json();
}`,
    solutionOverview: 'Combines full-stack API separation, state management with React hooks, streaming or instant responses, and robust token usage limits.',
    githubRepoUrl: 'https://github.com/google-gemini/cookbook'
  },
  {
    id: 'proj-02-pdf-rag',
    title: 'Enterprise PDF Research & Document Assistant (RAG)',
    category: 'Intermediate',
    difficulty: 'Intermediate (8-10 Hours)',
    estimatedHours: 8,
    description: 'Build a complete Retrieval-Augmented Generation application that allows users to upload technical PDFs, chunks documents recursively, computes embeddings, performs vector search, and generates grounded answers with exact page citations.',
    architecture: 'PDF Ingestion ↔ Recursive Chunker ↔ Embeddings Manifold ↔ Vector Index ↔ Hybrid Similarity Search ↔ Grounded LLM Synthesizer',
    techStack: ['Python / TypeScript', 'Vector Search', 'Gemini API', 'PyPDF / PDF.js', 'React'],
    tasks: [
      { id: 't1', title: 'Document Parsing & Text Extraction', detail: 'Extract text blocks and header structure while maintaining page number metadata.' },
      { id: 't2', title: 'Chunking & Overlap Implementation', detail: 'Split text into 500-token chunks with 50-token sliding overlap.' },
      { id: 't3', title: 'Vector Embedding & Cosine Similarity', detail: 'Embed chunks and compute dot-product relevance scores against user questions.' },
      { id: 't4', title: 'Grounded Answer Generation with Citations', detail: 'Synthesize answer citing [Page X, Paragraph Y] with verification highlights.' }
    ],
    starterCode: `// RAG Retrieval Function
function retrieveTopChunks(queryVector, documentChunks, topK = 3) {
  const scored = documentChunks.map(chunk => ({
    ...chunk,
    score: cosineSimilarity(queryVector, chunk.embedding)
  }));
  return scored.sort((a, b) => b.score - a.score).slice(0, topK);
}`,
    solutionOverview: 'A complete end-to-end RAG system reducing hallucinations to near zero by injecting retrieved authoritative context into prompt templates.',
    githubRepoUrl: 'https://github.com/google-gemini/cookbook'
  },
  {
    id: 'proj-03-code-reviewer',
    title: 'Autonomous AI Code Reviewer & Security Auditor',
    category: 'Intermediate',
    difficulty: 'Intermediate (6-8 Hours)',
    estimatedHours: 6,
    description: 'An AI-powered developer tool that analyzes GitHub pull requests or code snippets, checks for memory leaks, algorithmic complexity ($O(N^2) \\rightarrow O(N)$), and OWASP security vulnerabilities, outputting annotated diffs.',
    architecture: 'Git Diff Parser ↔ Static Analysis AST ↔ Gemini 3.1 Pro / 3.7 Flash ↔ JSON Security Schema ↔ Interactive Diff Viewer',
    techStack: ['TypeScript', 'Express', 'Gemini API', 'Prism/Monaco', 'Tailwind CSS'],
    tasks: [
      { id: 't1', title: 'Code Diff Ingestion', detail: 'Parse multi-file code diffs and extract changed functions.' },
      { id: 't2', title: 'Structured Security Schema Evaluation', detail: 'Enforce JSON schema outputs with severity (Critical/High/Low), CWE id, and patch.' },
      { id: 't3', title: 'Interactive Code Fix Suggestions', detail: 'Provide 1-click apply patch buttons in the UI.' }
    ],
    starterCode: `// Server-side code auditor call
async function reviewCode(codeSnippet, language = 'typescript') {
  const res = await fetch('/api/ai/code-assist', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ code: codeSnippet, action: 'debug', language })
  });
  return await res.json();
}`,
    solutionOverview: 'Leverages structured reasoning and high-precision code prompts to detect edge cases and performance antipatterns.',
    githubRepoUrl: 'https://github.com/google-gemini/cookbook'
  },
  {
    id: 'proj-04-research-agent',
    title: 'Autonomous Multi-Step AI Research Agent (ReAct)',
    category: 'Advanced',
    difficulty: 'Advanced (12-16 Hours)',
    estimatedHours: 14,
    description: 'Build a fully autonomous AI agent that accepts high-level research questions (e.g. "Compare FlashAttention-3 vs PagedAttention benchmarks"), plans search queries, invokes tools, takes notes, verifies sources, and synthesizes a 5-page report.',
    architecture: 'User Goal ↔ Planner ↔ ReAct Loop ↔ Tool Registry (Search, Math, Scraper) ↔ Working Memory Buffer ↔ Executive Report Writer',
    techStack: ['Python / TS', 'Function Calling', 'Gemini 3.7 Flash', 'Express', 'React'],
    tasks: [
      { id: 't1', title: 'Agent Planning Engine', detail: 'Deconstruct ambiguous user goals into 4-6 sequential sub-tasks.' },
      { id: 't2', title: 'Tool Calling Execution Engine', detail: 'Register WebSearch, Python REPL, and Summarizer tools with strict schema validation.' },
      { id: 't3', title: 'Observation & Reflection Loop', detail: 'Feed tool outputs back to the agent with loop termination conditions.' },
      { id: 't4', title: 'Final Report Compilation', detail: 'Format findings into an executive briefing document with citations.' }
    ],
    starterCode: `// Agent Tool Dispatcher
async function runAgentStep(goal, history, availableTools) {
  // 1. Ask model for next Thought and Action
  // 2. Execute selected tool
  // 3. Append observation
  // 4. Return whether goal is complete
}`,
    solutionOverview: 'Demonstrates deep tool integration, autonomous error recovery, and structured reasoning loops.',
    githubRepoUrl: 'https://github.com/google-gemini/cookbook'
  },
  {
    id: 'proj-05-vision-assistant',
    title: 'Multimodal Vision Analytics & Chart Reasoning Studio',
    category: 'Advanced',
    difficulty: 'Advanced (8-12 Hours)',
    estimatedHours: 10,
    description: 'Upload architectural diagrams, financial charts, or MRI scans, and ask the model to identify anomalies, calculate ROI trends, generate bounding boxes, and translate visual data into interactive data tables.',
    architecture: 'Image Upload & Base64 Ingestion ↔ Gemini Multimodal Vision API ↔ Structured Table Extractor ↔ Dynamic Chart Renderer',
    techStack: ['React', 'Express', 'Gemini Vision', 'Recharts / D3', 'Canvas API'],
    tasks: [
      { id: 't1', title: 'Image Upload & Optimization Pipeline', detail: 'Support drag-and-drop file upload with client-side canvas downsampling.' },
      { id: 't2', title: 'Multimodal Prompting with JSON Schemas', detail: 'Prompt the model with image parts to extract numeric data points into JSON.' },
      { id: 't3', title: 'Interactive Bounding Box Overlays', detail: 'Draw coordinate boxes directly over identified visual elements on a canvas.' }
    ],
    starterCode: `// Multimodal payload preparation
const payload = {
  parts: [
    { inlineData: { mimeType: 'image/png', data: base64Data } },
    { text: 'Extract all data series from this chart into JSON format with keys: label, value, trend.' }
  ]
};`,
    solutionOverview: 'Combines computer vision tokenization with structured reasoning to bridge the gap between pixels and database records.',
    githubRepoUrl: 'https://github.com/google-gemini/cookbook'
  },
  {
    id: 'proj-06-capstone-master',
    title: 'GENAI MASTER Platform — Complete Full-Stack AI Ecosystem',
    category: 'Master',
    difficulty: 'Master Capstone (25+ Hours)',
    estimatedHours: 25,
    description: 'The ultimate graduation capstone project! Build a production-grade multi-tenant AI operating platform featuring an AI Tutor, interactive Transformer visualizers, live coding sandbox, autonomous agents, RAG pipeline, analytics dashboard, and verified certification engine.',
    architecture: 'Full-Stack Express Server ↔ Gemini SDK ↔ Interactive Visualizer Engine ↔ Vector Search ↔ Multi-Language i18n ↔ Real-Time Evaluator',
    techStack: ['TypeScript', 'React 19', 'Express', 'Gemini 3.7 Flash', 'Tailwind CSS', 'Motion', 'Canvas'],
    tasks: [
      { id: 't1', title: '19-Level Curriculum Architecture', detail: 'Implement modules from Python to Transformers, RAG, and AI Research.' },
      { id: 't2', title: 'Interactive Mathematical Visualizers', detail: 'Build interactive Self-Attention matrix heatmaps, 3D vector manifolds, and RAG chunk simulators.' },
      { id: 't3', title: 'Full AI Suite Integration', detail: 'Integrate AI Tutor, Study Mode, Code Explainer/Debugger, Interview Practice, and Research Paper Simplifier.' },
      { id: 't4', title: 'Verified Certificate & Gamification Engine', detail: 'Implement XP calculation, level progression, streaks, badges, and verified PDF certificates.' }
    ],
    starterCode: `// Master Platform Entry Point
export function GenAIMasterApp() {
  // Full-stack unified learning ecosystem
}`,
    solutionOverview: 'An industry-defining comprehensive platform unifying education, interactive sandboxes, and production GenAI engineering.',
    githubRepoUrl: 'https://github.com/google-gemini/cookbook'
  }
];
