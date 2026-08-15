import { InterviewQuestion } from '../types';

export const INTERVIEW_QUESTIONS_DATA: InterviewQuestion[] = [
  {
    id: 'int-01',
    topic: 'Transformer Architecture',
    role: 'LLM Systems Engineer',
    difficulty: 'Advanced',
    question: 'Explain the difference between Multi-Head Attention (MHA), Multi-Query Attention (MQA), and Grouped-Query Attention (GQA). Why are modern models (like LLaMA-3 and Mistral) using GQA instead of standard MHA?',
    hints: [
      'Think about memory bandwidth during autoregressive decoding',
      'How many Key and Value heads are loaded into SRAM per Query head?',
      'Consider the ratio between memory reads and compute operations (Arithmetic Intensity)'
    ],
    keyConceptsExpected: [
      'KV Cache memory bandwidth bottleneck during token generation',
      'MHA: 1 KV head per Query head (highest memory bandwidth)',
      'MQA: 1 single KV head shared across all Query heads (fastest, but slight quality degradation)',
      'GQA: Divides Query heads into G groups, each group sharing 1 KV head (optimal sweet spot)'
    ]
  },
  {
    id: 'int-02',
    topic: 'RAG & Vector Search',
    role: 'AI Application Engineer',
    difficulty: 'Intermediate',
    question: 'In a production RAG system, why is pure dense vector similarity search often insufficient on its own? What architectural techniques would you implement to solve its shortcomings?',
    hints: [
      'What happens when users search for specific model numbers, acronyms, or error codes?',
      'What is the role of BM25 and Cross-Encoder rerankers?'
    ],
    keyConceptsExpected: [
      'Dense embeddings struggle with out-of-vocabulary terms, specific IDs, and exact keyword matches',
      'Hybrid Search (BM25 sparse keyword + dense vector embeddings with Reciprocal Rank Fusion)',
      'Cross-Encoder Reranking (e.g. Cohere Rerank / BGE-Reranker) for token-level query-chunk joint attention',
      'Metadata filtering and contextual compression'
    ]
  },
  {
    id: 'int-03',
    topic: 'Fine-Tuning & Quantization',
    role: 'ML Engineer',
    difficulty: 'Advanced',
    question: 'Walk through how LoRA (Low-Rank Adaptation) works mathematically. If a Linear layer has dimensions $4096 \\times 4096$, how many trainable parameters are added with rank $r=8$?',
    hints: [
      'Recall $\\Delta W = B \\cdot A$',
      'Calculate dimensions of matrix A and matrix B'
    ],
    keyConceptsExpected: [
      'Freezing pre-trained weight $W_0 \\in \\mathbb{R}^{d \\times k}$',
      'Decomposing weight update into $B \\in \\mathbb{R}^{d \\times r}$ and $A \\in \\mathbb{R}^{r \\times k}$ with rank $r \\ll d$',
      'Calculations: $4096 \\times 8 + 8 \\times 4096 = 65,536$ parameters versus original $16,777,216$ parameters',
      'Zero additional inference latency when merging adapter weights $W = W_0 + \\frac{\\alpha}{r} BA$'
    ]
  },
  {
    id: 'int-04',
    topic: 'AI Agents & Reasoning',
    role: 'AI Agent Developer',
    difficulty: 'Advanced',
    question: 'How do you prevent infinite loops, tool hallucinations, and cascading errors in autonomous ReAct multi-step AI agents?',
    hints: [
      'Think about termination conditions, structured output validation, and reflection guardrails'
    ],
    keyConceptsExpected: [
      'Hard iteration limit (e.g. max 8 steps)',
      'Deterministic JSON Schema validation using Pydantic or Gemini toolConfig',
      'Error reflection loop (feeding tool execution stderr back to agent for self-correction)',
      'Human-in-the-loop escalation for high-risk actions (DB write, financial transfer)'
    ]
  },
  {
    id: 'int-05',
    topic: 'System Design for AI',
    role: 'Staff AI Architect',
    difficulty: 'Master',
    question: 'Design a high-throughput LLM inference gateway serving 100,000 requests per minute with low latency (TTFT < 300ms). Describe the serving stack, caching, and batching mechanisms.',
    hints: [
      'Consider vLLM / TensorRT-LLM, continuous batching, prefix caching, semantic prompt caching, and load balancing'
    ],
    keyConceptsExpected: [
      'Continuous (iteration-level) batching to eliminate idle GPU compute during varied sequence lengths',
      'PagedAttention to prevent KV-cache memory fragmentation and waste',
      'Semantic / Prefix Caching for shared system instructions and common prompt prefixes',
      'Speculative Decoding with a smaller draft model to accelerate token generation speed'
    ]
  }
];
