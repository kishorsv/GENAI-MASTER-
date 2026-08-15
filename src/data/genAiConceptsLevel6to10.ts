import { GenAiLevel } from '../types';

export const GENAI_LEVELS_6_TO_10: GenAiLevel[] = [
  {
    levelNumber: 6,
    id: 'level-06-prompt-engineering',
    title: 'LEVEL 06 — PROMPT ENGINEERING',
    category: 'Prompt Engineering',
    tagline: 'In-Context Learning, Zero-Shot, Few-Shot, Chain-of-Thought, System Instructions, and JSON Enforcement.',
    description: 'Master the art and science of steering foundation models without weight updates: system framing, few-shot demonstration exemplars, step-by-step reasoning triggers, and structured output constraints.',
    iconName: 'Terminal',
    color: 'emerald',
    difficulty: 'Beginner',
    estimatedHours: 5,
    concepts: [
      {
        id: 'c06-prompt-engineering-zero-few',
        levelNumber: 6,
        levelTitle: 'LEVEL 06 — Prompt Engineering',
        name: 'Prompt Engineering: Zero-Shot, Few-Shot & Chain-of-Thought',
        tagline: 'Harness in-context activation patterns to guide complex reasoning and deterministic outputs.',
        difficulty: 'Beginner',
        estimatedMinutes: 30,
        prerequisites: ['c05-llm-foundation-models'],
        category: 'Prompt Engineering',
        whatIsIt: 'Prompt Engineering is the practice of crafting structured textual inputs (system instructions, role contexts, demonstration examples, and reasoning triggers) to elicit precise, reliable, and high-quality outputs from pre-trained language models without retraining weights.',
        whyDoesItMatter: 'Effective prompting turns stochastic text generators into reliable business automation tools, reducing hallucination by up to 80%, enforcing strict JSON contracts, and boosting reasoning benchmark accuracy by 30-50%.',
        howDoesItWork: 'Zero-shot gives direct instructions; Few-shot provides (input -> output) exemplars that condition attention heads on the desired pattern; Chain-of-Thought (CoT) adds "Think step-by-step" prompting, giving the autoregressive model token scratchpad space to compute intermediate inferences before outputting the final answer.',
        interactiveVisualType: 'prompt-playground',
        videos: [
          {
            id: 'v-prompt-deeplearning',
            title: 'ChatGPT Prompt Engineering for Developers',
            creator: 'DeepLearning.AI & OpenAI (Isa Fulford, Andrew Ng)',
            category: 'Practical',
            language: 'en',
            languageLabel: 'English',
            duration: '1:05:00',
            difficulty: 'Beginner',
            youtubeUrl: 'https://www.youtube.com/watch?v=G2fqAlgmoPo',
            verifiedOfficial: true
          },
          {
            id: 'v-prompt-kn',
            title: 'ಪ್ರಾಂಪ್ಟ್ ಇಂಜಿನಿಯರಿಂಗ್ ಕಲಿಯಿರಿ (Prompt Engineering in Kannada)',
            creator: 'Kannada AI Devs',
            category: 'Beginner',
            language: 'kn',
            languageLabel: 'ಕನ್ನಡ',
            duration: '22:40',
            difficulty: 'Beginner',
            youtubeUrl: 'https://www.youtube.com/watch?v=G2fqAlgmoPo'
          }
        ],
        docs: [
          {
            title: 'Anthropic Prompt Engineering Interactive Guide',
            source: 'Anthropic Documentation',
            url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview',
            summary: 'Comprehensive best practices for XML tags, chain-of-thought, and system prompts.',
            official: true
          }
        ],
        researchPapers: [
          {
            id: 'paper-chain-of-thought',
            title: 'Chain-of-Thought Prompting Elicits Reasoning in Large Language Models',
            authors: 'Jason Wei, Xuezhi Wang, Dale Schuurmans, Maarten Bosma, Ed Chi, Quoc Le, Denny Zhou',
            year: 2022,
            problemSolved: 'LLMs failing on multi-step arithmetic, commonsense, and symbolic reasoning tasks when asked for direct answers.',
            coreIdea: 'By generating a sequence of intermediate reasoning steps before the final answer, LLMs allocate more computation (test-time tokens) to decompose hard problems.',
            howItWorks: 'Demonstrates few-shot or zero-shot ("Let\'s think step by step") examples containing reasoning traces.',
            whyImportant: 'Catalyzed modern reasoning models and agentic planning pipelines across the entire field.',
            whatChanged: 'Proved that language models can perform complex multi-step reasoning simply by generating verbalized reasoning tokens.',
            arxivUrl: 'https://arxiv.org/abs/2201.11903',
            category: 'Reasoning'
          }
        ],
        realWorldExample: {
          companyOrProduct: 'Stripe & Shopify',
          title: 'Automated Invoice Extraction via Few-Shot CoT',
          description: 'Extracting line items, tax IDs, and currency from unstructured PDF receipts into structured JSON by providing 2 golden examples and XML delimiters.',
          impact: 'Achieves 99.4% extraction accuracy across 40+ international currency formats.'
        },
        practice: {
          title: 'Design a Chain-of-Thought Prompt for Logic Puzzle',
          instructions: 'Convert a zero-shot prompt into a step-by-step Chain-of-Thought prompt with role definition and JSON schema formatting.',
          starterContent: '// Task: Determine total inventory after transfers\nconst prompt = `System: You are an inventory analyst.\nUser: We had 120 units, shipped 45, received 60, but 10 were damaged.\nThink step-by-step and output JSON: {"steps": [...], "final_count": number}`;',
          promptExercise: {
            systemPrompt: 'You are an expert AI extraction system. Output strictly valid JSON with no markdown formatting.',
            userPrompt: 'Extract customer name, order ID, and total amount from: "Order #99482 for Sarah Connor was charged $1,250.00 on March 12th."',
            expectedTechnique: 'Few-Shot JSON Schema Prompting',
            hint: 'Define {"name": "", "order_id": "", "total": 0.0} in your instructions.'
          }
        },
        quiz: {
          id: 'q-prompt-eng',
          title: 'Prompt Engineering Quiz',
          questions: [
            {
              id: 'q-p-1',
              question: 'Why does Chain-of-Thought (CoT) prompting significantly improve accuracy on mathematical and reasoning problems?',
              options: [
                'It downloads external Python libraries automatically',
                'It forces the model to generate intermediate tokens, effectively increasing test-time computation and conditioning future token probabilities on verified sub-steps',
                'It bypasses the token vocabulary limit',
                'It sets temperature to 2.0'
              ],
              correctIndex: 1,
              explanation: 'Because LLMs are autoregressive, each token generated becomes context for the next token. CoT creates a scratchpad of intermediate reasoning tokens that ground the final answer.',
              conceptKey: 'CoT Token Scratchpad'
            }
          ]
        },
        miniProject: {
          title: 'Build a Self-Correcting Prompt Pipeline',
          objective: 'Create a two-stage prompt system where Stage 1 drafts code/analysis and Stage 2 acts as a Critic reviewing edge cases before final output.',
          deliverables: ['Stage 1 Generator Prompt', 'Stage 2 Critic/Evaluator Prompt', 'Combined orchestration script'],
          tips: 'Ask the Critic prompt to rate compliance from 1-10 and output corrections if < 9.'
        },
        masterTestCriteria: 'Demonstrate zero-shot, few-shot, system prompts, CoT, and structured JSON extraction under test conditions.',
        nextRecommendedConceptId: 'c07-post-training-sft-rlhf',
        afterThatConceptId: 'c08-rag-knowledge-retrieval'
      }
    ]
  },
  {
    levelNumber: 7,
    id: 'level-07-post-training',
    title: 'LEVEL 07 — LLM POST-TRAINING',
    category: 'Post-Training',
    tagline: 'Supervised Fine-Tuning (SFT), Reinforcement Learning from Human Feedback (RLHF), DPO, and Alignment.',
    description: 'Transform raw base document completers into helpful, harmless, and honest conversational assistants via Instruction Tuning, Preference Optimization (RLHF, DPO, KTO), and Safety Alignment.',
    iconName: 'Sliders',
    color: 'purple',
    difficulty: 'Intermediate',
    estimatedHours: 6,
    concepts: [
      {
        id: 'c07-post-training-sft-rlhf',
        levelNumber: 7,
        levelTitle: 'LEVEL 07 — Post-Training',
        name: 'Instruction Tuning, SFT & Preference Optimization (RLHF / DPO)',
        tagline: 'Aligning foundation base models to follow user intent and conversational norms.',
        difficulty: 'Intermediate',
        estimatedMinutes: 35,
        prerequisites: ['c05-llm-foundation-models'],
        category: 'Post-Training',
        whatIsIt: 'Base LLMs are trained to complete arbitrary internet text; if you give them a question, they might generate more questions. Post-training is the stage that converts a base model into an Instruction-Following Assistant via Supervised Fine-Tuning (SFT) on conversational pairs followed by Preference Optimization (RLHF, DPO, KTO) on human pairwise comparisons.',
        whyDoesItMatter: 'Post-training is what made ChatGPT a global sensation. It teaches models to be helpful, concise, steerable, follow complex formatting instructions, and refuse dangerous or unethical prompts.',
        howDoesItWork: '1. SFT trains the model on curated high-quality (instruction, response) dialogues. 2. RLHF trains a Reward Model $R(x, y)$ on human preferences and optimizes policy via PPO. 3. Direct Preference Optimization (DPO) algebraically bypasses the reward model to directly optimize the policy loss: $\\mathcal{L}_{DPO} = -\\mathbb{E}\\left[\\log \\sigma\\left(\\beta \\log \\frac{\\pi_\\theta(y_w|x)}{\\pi_{ref}(y_w|x)} - \\beta \\log \\frac{\\pi_\\theta(y_l|x)}{\\pi_{ref}(y_l|x)}\\right)\\right]$.',
        interactiveVisualType: 'generic-visualizer',
        videos: [
          {
            id: 'v-rlhf-state-of-gpt',
            title: 'State of GPT: Pretraining, SFT, RLHF by Andrej Karpathy',
            creator: 'Microsoft Build / Andrej Karpathy',
            category: 'Advanced',
            language: 'en',
            languageLabel: 'English',
            duration: '42:15',
            difficulty: 'Intermediate',
            youtubeUrl: 'https://www.youtube.com/watch?v=bZQun8Y4L2A',
            verifiedOfficial: true
          }
        ],
        docs: [
          {
            title: 'Hugging Face Alignment Handbook (SFT, DPO, PPO)',
            source: 'Hugging Face TRL Library',
            url: 'https://github.com/huggingface/alignment-handbook',
            summary: 'Industry standard codebase and recipes for post-training open models like LLaMA and Zephyr.'
          }
        ],
        researchPapers: [
          {
            id: 'paper-instruct-gpt',
            title: 'Training language models to follow instructions with human feedback (InstructGPT)',
            authors: 'Long Ouyang, Jeffrey Wu, Xu Jiang, Diogo Almeida, Carroll Wainwright, Pamela Mishkin, et al. (OpenAI)',
            year: 2022,
            problemSolved: 'Pre-trained base models producing toxic, unhelpful, or off-topic completions to user queries.',
            coreIdea: 'Showed that a 1.3B parameter model aligned with RLHF was preferred by human evaluators over a 175B raw unaligned GPT-3 base model.',
            howItWorks: 'Three-step alignment pipeline: Supervised Fine-Tuning (SFT) -> Reward Model training -> Proximal Policy Optimization (PPO).',
            whyImportant: 'The direct technical blueprint behind ChatGPT and the modern conversational AI era.',
            whatChanged: 'Proved that alignment data quality and human feedback dramatically outweigh raw parameter scale for user satisfaction.',
            arxivUrl: 'https://arxiv.org/abs/2203.02155',
            category: 'Post-Training'
          },
          {
            id: 'paper-dpo',
            title: 'Direct Preference Optimization: Your Language Model is Secretly a Reward Model (DPO)',
            authors: 'Rafael Rafailov, Archit Sharma, Eric Mitchell, Stefano Ermon, Christopher D. Manning, Chelsea Finn',
            year: 2023,
            problemSolved: 'Instability, high memory overhead, and complexity of RLHF PPO training.',
            coreIdea: 'Mathematically derived an exact closed-form mapping between the reward function and optimal policy, eliminating the separate reward model.',
            howItWorks: 'Directly optimizes the language model weights on chosen ($y_w$) and rejected ($y_l$) response pairs using a simple binary cross-entropy objective.',
            whyImportant: 'Made preference optimization accessible to every developer and researcher on modest GPU setups.',
            whatChanged: 'Replaced multi-step PPO with single-stage direct gradient updates.',
            arxivUrl: 'https://arxiv.org/abs/2305.18290',
            category: 'Post-Training'
          }
        ],
        realWorldExample: {
          companyOrProduct: 'Claude 3.5 Sonnet / LLaMA 3.3 Instruct',
          title: 'Constitutional AI & DPO Alignment',
          description: 'Anthropic aligns Claude using Constitutional AI (RLAIF) and DPO to ensure responses remain harmless, accurate, and refusal-appropriate.',
          impact: 'Drastically reduces jailbreak vulnerabilities while maintaining world-class coding and reasoning capabilities.'
        },
        practice: {
          title: 'Format a Pairwise DPO Training Dataset Sample',
          instructions: 'Construct a valid JSON sample containing prompt, chosen response (concise, factual), and rejected response (rambling, unhelpful).',
          starterContent: 'const dpoSample = {\n  prompt: "What is the capital of Australia and why is it not Sydney?",\n  chosen: "The capital of Australia is Canberra. It was selected as a compromise between Sydney and Melbourne in 1908.",\n  rejected: "Australia has many big cities like Sydney and Melbourne. You might think Sydney is the capital but it isn\'t."\n};'
        },
        quiz: {
          id: 'q-post-training',
          title: 'Post-Training & Alignment Quiz',
          questions: [
            {
              id: 'q-pt-1',
              question: 'What is the key advantage of Direct Preference Optimization (DPO) over traditional PPO-based RLHF?',
              options: [
                'DPO requires 100x more GPUs',
                'DPO directly optimizes policy weights from preference pairs without needing to train a separate reward model or run complex reinforcement learning loops',
                'DPO only works on image generation models',
                'DPO eliminates the need for tokenization'
              ],
              correctIndex: 1,
              explanation: 'DPO uses a mathematical change of variables that optimizes the policy directly on (chosen, rejected) response pairs, eliminating the instability and memory overhead of PPO reward models.',
              conceptKey: 'DPO Advantages'
            }
          ]
        },
        miniProject: {
          title: 'Curate a Multi-Turn Instruction Tuning Dataset',
          objective: 'Write 10 high-quality SFT conversation trees in ShareGPT/OpenAI ChatML JSON format covering code, roleplay, and reasoning.',
          deliverables: ['dataset.jsonl file', 'Validation schema script'],
          tips: 'Include diverse system instructions and clear negative edge-case examples.'
        },
        masterTestCriteria: 'Explain the 3-stage RLHF pipeline, formulate the DPO objective, and distinguish base vs instruct models.',
        nextRecommendedConceptId: 'c08-rag-knowledge-retrieval',
        afterThatConceptId: 'c09-vector-databases-genai'
      }
    ]
  },
  {
    levelNumber: 8,
    id: 'level-08-rag',
    title: 'LEVEL 08 — RETRIEVAL-AUGMENTED GENERATION (RAG)',
    category: 'RAG',
    tagline: 'Grounding LLMs with External Private Knowledge: Chunking, Dense Vector Search, Reranking, and Advanced Agentic RAG.',
    description: 'Master the industry-standard architecture for eliminating hallucinations and connecting foundation models to private proprietary knowledge: Document Ingestion, Chunking Strategies, Hybrid Retrieval, Reciprocal Rank Fusion, Cross-Encoder Reranking, and Agentic RAG.',
    iconName: 'Layers',
    color: 'cyan',
    difficulty: 'Intermediate',
    estimatedHours: 8,
    concepts: [
      {
        id: 'c08-rag-knowledge-retrieval',
        levelNumber: 8,
        levelTitle: 'LEVEL 08 — RAG',
        name: 'RAG Architecture: Retrieval-Augmented Generation',
        tagline: 'Ground LLM responses in real-time verified documents to eliminate hallucination and access private enterprise data.',
        difficulty: 'Intermediate',
        estimatedMinutes: 45,
        prerequisites: ['c03-embeddings-vector-space', 'c05-llm-foundation-models'],
        category: 'RAG',
        whatIsIt: 'Retrieval-Augmented Generation (RAG) is a systems architecture that intercepts a user query, retrieves the most semantically relevant text chunks from an external knowledge base or vector database, and injects those chunks into the LLM\'s prompt context as authoritative ground-truth context before generating an answer.',
        whyDoesItMatter: 'RAG is the single most widely deployed enterprise Generative AI pattern. It connects LLMs to real-time live company databases, eliminates expensive model retraining, respects data access permissions, and prevents hallucinations by enforcing citations.',
        howDoesItWork: '1. Ingestion: Documents -> Text Chunks (300-500 tokens) -> Vector Embeddings -> Stored in Vector DB. 2. Query Time: User Query -> Query Embedding -> Top-K Nearest Neighbor Vector Search -> Context Injected into Prompt: `System: Answer based strictly on the provided Context. Context: {chunks} Question: {query}` -> LLM generates grounded answer.',
        interactiveVisualType: 'rag-pipeline',
        videos: [
          {
            id: 'v-rag-langchain',
            title: 'RAG from Scratch (Full Architectural Course)',
            creator: 'LangChain / Lance Martin',
            category: 'Practical',
            language: 'en',
            languageLabel: 'English',
            duration: '2:15:00',
            difficulty: 'Intermediate',
            youtubeUrl: 'https://www.youtube.com/watch?v=wd7TZ4w1mSw',
            verifiedOfficial: true
          },
          {
            id: 'v-rag-kn',
            title: 'RAG ಎಂದರೇನು? (Retrieval-Augmented Generation in Kannada)',
            creator: 'Kannada Tech Innovators',
            category: 'Beginner',
            language: 'kn',
            languageLabel: 'ಕನ್ನಡ',
            duration: '24:50',
            difficulty: 'Beginner',
            youtubeUrl: 'https://www.youtube.com/watch?v=wd7TZ4w1mSw'
          }
        ],
        docs: [
          {
            title: 'RAG Architecture & Best Practices Guide',
            source: 'LlamaIndex Documentation',
            url: 'https://docs.llamaindex.ai/en/stable/',
            summary: 'Industry-standard framework for building production RAG pipelines, chunking, and evaluation.'
          }
        ],
        researchPapers: [
          {
            id: 'paper-rag-lewis',
            title: 'Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks (RAG)',
            authors: 'Patrick Lewis, Ethan Perez, Aleksandara Piktus, Fabio Petroni, Vladimir Karpukhin, et al. (Meta AI)',
            year: 2020,
            problemSolved: 'Parametric memory in language models becoming outdated, inflexible, and hallucination-prone on factual queries.',
            coreIdea: 'Combined pre-trained parametric memory (generator seq2seq model) with non-parametric memory (dense vector index of Wikipedia) accessed via DPR.',
            howItWorks: 'Conditioned generation on retrieved documents by marginalizing over retrieved chunks per-token or per-sequence.',
            whyImportant: 'Coined the term RAG and laid the mathematical and systems foundation for all retrieval-augmented AI.',
            whatChanged: 'Proved external retrieval outperforms pure parameter scaling for open-domain question answering.',
            arxivUrl: 'https://arxiv.org/abs/2005.11401',
            category: 'RAG'
          }
        ],
        realWorldExample: {
          companyOrProduct: 'Perplexity AI & Microsoft Copilot',
          title: 'Real-Time Web-Grounded Search Engine',
          description: 'When a user asks a breaking news question, the system queries live search indices, embeds webpage summaries, and feeds top-10 chunks to Claude/GPT-4 to write an article with clickable inline citations [1], [2].',
          impact: 'Processes tens of millions of grounded factual queries daily with verified sources.'
        },
        practice: {
          title: 'Construct a Production RAG Prompt Template',
          instructions: 'Write a TypeScript function that formats retrieved document chunks with metadata and source citations into an LLM context prompt.',
          starterContent: 'interface Chunk {\n  id: string;\n  source: string;\n  text: string;\n}\nfunction buildRagPrompt(query: string, chunks: Chunk[]) {\n  const contextStr = chunks.map((c, i) => `[Source ${i+1}: ${c.source}]\\n${c.text}`).join("\\n\\n");\n  return `You are a factual assistant. Answer strictly using provided context. If unsure, say you do not know.\\n\\nCONTEXT:\\n${contextStr}\\n\\nQUESTION: ${query}\\n\\nANSWER:`;\n}'
        },
        quiz: {
          id: 'q-rag',
          title: 'RAG Architecture Quiz',
          questions: [
            {
              id: 'q-rag-1',
              question: 'What is the primary difference between standard keyword search (BM25) and Dense Vector Retrieval in a RAG pipeline?',
              options: [
                'BM25 requires a GPU, while vector search runs only in RAM',
                'BM25 matches exact lexical keyword tokens, whereas Dense Vector Retrieval matches conceptual semantic meaning across different vocabulary words',
                'Vector retrieval can only handle 1-word queries',
                'BM25 is an autoregressive decoder'
              ],
              correctIndex: 1,
              explanation: 'Dense vector retrieval projects queries and chunks into embedding space, finding semantically related passages even when no exact words are shared (e.g. "cardiac arrest" matching "heart attack").',
              conceptKey: 'Dense vs Lexical Search'
            }
          ]
        },
        miniProject: {
          title: 'Build an End-to-End RAG Knowledge Assistant',
          objective: 'Ingest a 5-page PDF/Markdown policy document, chunk it with 10% overlap, generate embeddings, perform cosine search, and pass top chunks to an LLM.',
          deliverables: ['Chunker script', 'In-memory vector store', 'Context prompt builder', 'Citation display UI'],
          tips: 'Use chunk size of ~400 tokens with 50-token overlap to avoid cutting sentences in half.'
        },
        masterTestCriteria: 'Explain the full end-to-end RAG lifecycle, compare chunking strategies, and explain reranking mechanisms.',
        nextRecommendedConceptId: 'c09-vector-databases-genai',
        afterThatConceptId: 'c10-ai-agents-planning-tools'
      }
    ]
  },
  {
    levelNumber: 9,
    id: 'level-09-vector-databases',
    title: 'LEVEL 09 — VECTOR DATABASES FOR GENAI',
    category: 'Vector Databases',
    tagline: 'Approximate Nearest Neighbor (ANN), HNSW Indexes, Metadata Filtering, and Vector Storage.',
    description: 'Master specialized vector storage systems engineered for high-throughput sub-millisecond similarity search across millions of embeddings: HNSW, IVF, Pinecone, Qdrant, Chroma, Weaviate, and pgvector.',
    iconName: 'Database',
    color: 'blue',
    difficulty: 'Intermediate',
    estimatedHours: 5,
    concepts: [
      {
        id: 'c09-vector-databases-genai',
        levelNumber: 9,
        levelTitle: 'LEVEL 09 — Vector Databases',
        name: 'Vector Databases & ANN Indexing for GenAI',
        tagline: 'Sub-millisecond high-dimensional similarity search at billion-vector scale via HNSW graphs.',
        difficulty: 'Intermediate',
        estimatedMinutes: 35,
        prerequisites: ['c03-embeddings-vector-space', 'c08-rag-knowledge-retrieval'],
        category: 'Vector Databases',
        whatIsIt: 'A Vector Database is a purpose-built database engine designed to store, manage, and execute ultra-fast similarity searches over high-dimensional dense vectors alongside rich structured metadata, utilizing Approximate Nearest Neighbor (ANN) indexing algorithms like HNSW (Hierarchical Navigable Small World).',
        whyDoesItMatter: 'Brute-force calculating cosine distance across 10 million 1536-dimensional vectors takes seconds and freezes servers. Vector databases return top-K nearest neighbors in under 10 milliseconds with combined SQL-style metadata filters (e.g. `tenant_id = "acme" AND date >= "2026-01-01"`).',
        howDoesItWork: 'Algorithms like HNSW construct multi-layered geometric proximity graphs where upper layers skip across long distances and lower layers refine local neighborhoods (analogous to skip-lists in memory), achieving $O(\\log N)$ search complexity instead of $O(N)$ brute-force.',
        interactiveVisualType: 'vector-db-ann',
        videos: [
          {
            id: 'v-vectordb-pinecone',
            title: 'Vector Databases Explained Visually (HNSW, Pinecone, Qdrant)',
            creator: 'Fireship',
            category: 'Visual',
            language: 'en',
            languageLabel: 'English',
            duration: '10:30',
            difficulty: 'Intermediate',
            youtubeUrl: 'https://www.youtube.com/watch?v=klTvEwg3oJ4',
            verifiedOfficial: true
          }
        ],
        docs: [
          {
            title: 'Vector Indexing & Filtering Architecture',
            source: 'Qdrant & Pinecone Architecture Docs',
            url: 'https://qdrant.tech/documentation/concepts/indexing/',
            summary: 'Deep dive into HNSW graphs, scalar quantization, and payload filtering.'
          }
        ],
        researchPapers: [
          {
            id: 'paper-hnsw',
            title: 'Efficient and robust approximate nearest neighbor search using Hierarchical Navigable Small World graphs (HNSW)',
            authors: 'Yu. A. Malkov, D. A. Yashunin',
            year: 2018,
            problemSolved: 'High latency and poor scalability of exact nearest neighbor search in high-dimensional vector spaces.',
            coreIdea: 'Constructed hierarchical multi-layer graph structures for logarithmic search scaling over millions of high-dimensional vectors.',
            howItWorks: 'Greedily navigates closest graph nodes on upper layers before descending to denser base layers.',
            whyImportant: 'The core indexing algorithm powering nearly every modern production vector database.',
            whatChanged: 'Reduced similarity search time from linear $O(N)$ to logarithmic $O(\\log N)$.',
            arxivUrl: 'https://arxiv.org/abs/1603.09320',
            category: 'Vector Search'
          }
        ],
        realWorldExample: {
          companyOrProduct: 'Enterprise Multi-Tenant AI Assistant',
          title: 'Filtered Vector Search Across 50,000 Companies',
          description: 'Qdrant/Pinecone executes vector searches scoped strictly to the authenticated user\'s `org_id` and role permissions, ensuring Zero Cross-Tenant Data Leaks.',
          impact: 'Guarantees enterprise security compliance and SOC-2 privacy.'
        },
        practice: {
          title: 'Simulate Metadata-Filtered Vector Search',
          instructions: 'Filter an array of document records by department before calculating cosine similarity on query embedding.',
          starterContent: 'const docs = [\n  { id: 1, text: "HR Policy 2026", dept: "HR", vector: [0.9, 0.1, 0.2] },\n  { id: 2, text: "AWS Terraform Setup", dept: "Engineering", vector: [0.1, 0.8, 0.7] }\n];\nconst query = [0.12, 0.82, 0.68];\nconst userDept = "Engineering";\nconst matched = docs.filter(d => d.dept === userDept);'
        },
        quiz: {
          id: 'q-vdb',
          title: 'Vector Database Mechanics Quiz',
          questions: [
            {
              id: 'q-vdb-1',
              question: 'Why does HNSW graph search scale logarithmically O(log N) rather than linearly O(N)?',
              options: [
                'It compresses all vectors into single integers',
                'It utilizes multi-layered graphs with long-range highway links on top layers and dense local connections on bottom layers to rapidly home in on neighbors',
                'It only checks the first 10 rows in PostgreSQL',
                'It runs on Quantum annealing hardware'
              ],
              correctIndex: 1,
              explanation: 'Like a skip-list, HNSW upper layers allow search traversal to jump vast distances across vector space before dropping into fine-grained local neighborhood clusters.',
              conceptKey: 'HNSW Graph Navigation'
            }
          ]
        },
        miniProject: {
          title: 'Deploy a Local Vector Store with Chroma / pgvector',
          objective: 'Set up an embedded Chroma or pgvector database, insert 100 document vectors with tags, and benchmark query latencies under 5ms.',
          deliverables: ['Database setup script', 'Batch insertion benchmark', 'Filtered query test suite'],
          tips: 'Benchmark speed with and without HNSW indexing enabled.'
        },
        masterTestCriteria: 'Explain HNSW graph traversal, compare Qdrant vs Pinecone vs pgvector, and implement pre-filtering vs post-filtering.',
        nextRecommendedConceptId: 'c10-ai-agents-planning-tools',
        afterThatConceptId: 'c11-multimodal-generative-ai'
      }
    ]
  },
  {
    levelNumber: 10,
    id: 'level-10-ai-agents',
    title: 'LEVEL 10 — AI AGENTS & WORKFLOWS',
    category: 'AI Agents',
    tagline: 'Autonomous Goal-Driven Systems: ReAct Loops, Planning, Tool Calling, Agent Memory, and Multi-Agent Swarms.',
    description: 'Advance from passive prompt-and-response chatbots to autonomous agency: ReAct reasoning loops, dynamic tool calling, short/long-term memory, self-reflection, and multi-agent coordination frameworks.',
    iconName: 'Bot',
    color: 'emerald',
    difficulty: 'Advanced',
    estimatedHours: 8,
    concepts: [
      {
        id: 'c10-ai-agents-planning-tools',
        levelNumber: 10,
        levelTitle: 'LEVEL 10 — AI Agents',
        name: 'AI Agents: ReAct, Planning, Tool Use & Multi-Agent Swarms',
        tagline: 'Autonomous execution loops combining reasoning (Thought), action (Tool Calling), and environment feedback (Observation).',
        difficulty: 'Advanced',
        estimatedMinutes: 50,
        prerequisites: ['c05-llm-foundation-models', 'c08-rag-knowledge-retrieval'],
        category: 'AI Agents',
        whatIsIt: 'An AI Agent is an autonomous software entity that uses an LLM as its central reasoning brain to perceive user goals, break them into executable plans, interact with external environments via tools (APIs, code interpreters, web search, databases), observe execution outputs, reflect on errors, and iterate until the objective is achieved.',
        whyDoesItMatter: 'Agents represent the ultimate evolution of Generative AI: moving from static text generation to real-world task execution (e.g. autonomous coding agents, financial research analysts, automated DevOps remediation, and multi-agent software development teams).',
        howDoesItWork: 'The canonical ReAct (Reason + Act) loop operates cyclically: 1. User Goal -> 2. Thought (LLM plans next step) -> 3. Action (LLM outputs tool invocation: `call_api(search, query="...")`) -> 4. Observation (Environment executes tool and returns raw result) -> 5. Thought (LLM digests observation and decides if goal is met or next tool needed) -> 6. Final Result.',
        interactiveVisualType: 'agent-loop',
        videos: [
          {
            id: 'v-agents-langchain',
            title: 'Building Autonomous AI Agents & Multi-Agent Workflows',
            creator: 'Harrison Chase & Andrew Ng (DeepLearning.AI)',
            category: 'Advanced',
            language: 'en',
            languageLabel: 'English',
            duration: '1:12:00',
            difficulty: 'Advanced',
            youtubeUrl: 'https://www.youtube.com/watch?v=sal78ACtGTc',
            verifiedOfficial: true
          },
          {
            id: 'v-agents-kn',
            title: 'AI ಏಜೆಂಟ್‌ಗಳು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತವೆ? (AI Agents in Kannada)',
            creator: 'Tech Kannada Future',
            category: 'Advanced',
            language: 'kn',
            languageLabel: 'ಕನ್ನಡ',
            duration: '28:10',
            difficulty: 'Advanced',
            youtubeUrl: 'https://www.youtube.com/watch?v=sal78ACtGTc'
          }
        ],
        docs: [
          {
            title: 'LLM Powered Autonomous Agents Guide',
            source: 'Lilian Weng (OpenAI Head of Safety Systems)',
            url: 'https://lilianweng.github.io/posts/2023-06-23-agent/',
            summary: 'The seminal authoritative overview of planning, memory, and tool use in autonomous LLM agents.',
            official: true
          }
        ],
        researchPapers: [
          {
            id: 'paper-react',
            title: 'ReAct: Synergizing Reasoning and Acting in Language Models',
            authors: 'Shunyu Yao, Jeffrey Zhao, Dian Yu, Nan Du, Izhak Shafran, Karthik Narasimhan, Yuan Cao',
            year: 2022,
            problemSolved: 'Pure reasoning models hallucinating facts, and pure action models failing on synthesis and planning.',
            coreIdea: 'Interleaving verbal reasoning traces ("thoughts") with domain-specific actions ("tools") and observations.',
            howItWorks: 'Prompting the model to generate Thought -> Action -> Action Input, waiting for Observation from external environment before next Thought.',
            whyImportant: 'Became the universal foundational standard for LangChain, AutoGen, CrewAI, and OpenAI Assistants.',
            whatChanged: 'Enabled models to correct mistakes in real time through external environment feedback loops.',
            arxivUrl: 'https://arxiv.org/abs/2210.03629',
            category: 'Agents'
          }
        ],
        realWorldExample: {
          companyOrProduct: 'Cursor / Devin / Claude Code',
          title: 'Autonomous Code Editing & Debugging Agent',
          description: 'Reads user bug report, lists directory files, uses grep to locate error, edits code file, runs terminal compiler, inspects failure logs, modifies fix, and submits clean git commit.',
          impact: 'Automates complex multi-file software engineering tasks in minutes.'
        },
        practice: {
          title: 'Implement an Agent ReAct Loop State Machine',
          instructions: 'Write a TypeScript agent execution loop that parses tool calls, executes a mock weather/stock API, and returns final answer.',
          starterContent: 'async function runAgentLoop(goal: string, tools: Record<string, Function>) {\n  let messages = [{ role: "user", content: goal }];\n  let isDone = false;\n  let iterations = 0;\n  while (!isDone && iterations < 5) {\n    iterations++;\n    // 1. Call LLM with tool definitions\n    // 2. If tool_calls, execute tool and append observation\n    // 3. If text response with answer, set isDone = true\n  }\n}'
        },
        quiz: {
          id: 'q-agents',
          title: 'AI Agent Architecture Quiz',
          questions: [
            {
              id: 'q-ag-1',
              question: 'What happens when an AI Agent receives an unexpected error observation from a tool call in a ReAct loop?',
              options: [
                'The agent crashes permanently and wipes its memory',
                'The error string is fed into the prompt context as an Observation, allowing the LLM to reason about the failure (Thought) and attempt an alternative action or fix',
                'The model automatically retrains its weights on the fly',
                'The temperature increases to 10.0'
              ],
              correctIndex: 1,
              explanation: 'Because observations become context for subsequent generation steps, the LLM reads the error message, plans a recovery step (e.g. fixing a SQL syntax typo), and issues a corrected tool call.',
              conceptKey: 'Agent Self-Correction'
            }
          ]
        },
        miniProject: {
          title: 'Build a Multi-Agent Market Research Swarm',
          objective: 'Create 3 specialized agent roles (Researcher, Data Extractor, and Executive Synthesizer) that pass structured messages to produce a market briefing.',
          deliverables: ['Agent role prompts', 'Message router orchestration', 'Completed executive PDF output'],
          tips: 'Enforce strict Pydantic/JSON schemas for inter-agent communication.'
        },
        masterTestCriteria: 'Explain the ReAct cycle, implement tool calling parsing, and design multi-agent state machines.',
        nextRecommendedConceptId: 'c11-multimodal-generative-ai',
        afterThatConceptId: 'c12-diffusion-generative-images'
      }
    ]
  }
];
