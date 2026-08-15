import { GenAiLevel } from '../types';

export const GENAI_LEVELS_1_TO_5: GenAiLevel[] = [
  {
    levelNumber: 1,
    id: 'level-01-fundamentals',
    title: 'LEVEL 01 — GENERATIVE AI FUNDAMENTALS',
    category: 'Fundamentals',
    tagline: 'Understand the generational shift from discriminative classification to generative creation.',
    description: 'Master the fundamental distinction between traditional discriminative AI and Generative AI, open vs. closed foundation models, and the core lifecycle of training vs inference.',
    iconName: 'Sparkles',
    color: 'emerald',
    difficulty: 'Beginner',
    estimatedHours: 4,
    concepts: [
      {
        id: 'c01-what-is-genai',
        levelNumber: 1,
        levelTitle: 'LEVEL 01 — Fundamentals',
        name: 'What is Generative AI?',
        tagline: 'Artificial Intelligence capable of generating novel text, images, audio, video, and synthetic artifacts from learned data distributions.',
        difficulty: 'Beginner',
        estimatedMinutes: 20,
        prerequisites: [],
        category: 'Fundamentals',
        whatIsIt: 'Generative AI refers to deep learning models trained on vast corpuses of data that learn the underlying joint probability distribution P(X) or conditional distribution P(X|Y) to create original, realistic content such as text, code, imagery, audio, and molecular structures rather than merely classifying or predicting labels.',
        whyDoesItMatter: 'Generative AI represents a fundamental paradigm shift in computing: from static software querying hardcoded databases to probabilistic reasoning engines that synthesize new knowledge, automate complex cognitive workflows, and unlock creative expression across every human domain.',
        howDoesItWork: 'During pre-training, a generative model ingests massive datasets and optimizes internal neural weights to capture intricate statistical patterns and relationships. When given an input prompt at inference time, it samples from its learned high-dimensional probability space to generate coherent, contextually aligned output tokens or continuous signals.',
        interactiveVisualType: 'token-sampling',
        videos: [
          {
            id: 'v-genai-01',
            title: 'What is Generative AI? - Visual Guide',
            creator: 'Google Cloud Tech',
            category: 'Beginner',
            language: 'en',
            languageLabel: 'English',
            duration: '22:15',
            difficulty: 'Beginner',
            youtubeUrl: 'https://www.youtube.com/watch?v=G2fqAlgmoPo',
            verifiedOfficial: true
          },
          {
            id: 'v-genai-01-kn',
            title: 'ಜನರೇಟಿವ್ AI ಎಂದರೇನು? (What is Generative AI in Kannada)',
            creator: 'Tech Kannada AI',
            category: 'Beginner',
            language: 'kn',
            languageLabel: 'ಕನ್ನಡ',
            duration: '14:30',
            difficulty: 'Beginner',
            youtubeUrl: 'https://www.youtube.com/watch?v=G2fqAlgmoPo'
          },
          {
            id: 'v-genai-01-hi',
            title: 'Generative AI Explained in Hindi (सरल हिंदी व्याख्या)',
            creator: 'WsCube Tech AI',
            category: 'Beginner',
            language: 'hi',
            languageLabel: 'हिन्दी',
            duration: '18:45',
            difficulty: 'Beginner',
            youtubeUrl: 'https://www.youtube.com/watch?v=G2fqAlgmoPo'
          }
        ],
        docs: [
          {
            title: 'Introduction to Foundation Models & Generative AI',
            source: 'Stanford CRFM (Center for Research on Foundation Models)',
            url: 'https://crfm.stanford.edu/report.html',
            summary: 'The landmark Stanford report defining foundation models and their transformative impact across technology.',
            official: true
          }
        ],
        researchPapers: [
          {
            id: 'paper-foundation-models',
            title: 'On the Opportunities and Risks of Foundation Models',
            authors: 'Rishi Bommasani, Drew A. Hudson, et al. (Stanford CRFM)',
            year: 2021,
            problemSolved: 'Lack of unified academic terminology and systemic risk framework for large pretrained generative systems.',
            coreIdea: 'Coined the term Foundation Model for models trained on broad data at scale that can be adapted to a wide range of downstream tasks.',
            howItWorks: 'Synthesizes emergence, homogenization, capabilities, and ethical risks across NLP, Vision, Robotics, and Law.',
            whyImportant: 'Standardized the entire AI industry around the concept of generalized foundational architectures.',
            whatChanged: 'Moved the field from task-specific trained models to centralized foundation models adapted via in-context prompting or fine-tuning.',
            arxivUrl: 'https://arxiv.org/abs/2108.07258',
            category: 'Foundation'
          }
        ],
        realWorldExample: {
          companyOrProduct: 'ChatGPT & Gemini',
          title: 'Direct Multi-Turn Conversational Reasoning',
          description: 'Generative AI models interact conversationally, debugging code, drafting legal briefs, and reasoning through multi-step logic by sampling from billions of trained neural connections.',
          impact: 'Adopted by hundreds of millions of users in record time, transforming workplace productivity and creative workflows worldwide.'
        },
        practice: {
          title: 'Distinguish Generative vs Discriminative Tasks',
          instructions: 'Identify whether the task is Generative (creating novel samples) or Discriminative (predicting class labels / boundary decision).',
          starterContent: '// Task A: Classifying email as Spam or Not Spam -> ?\n// Task B: Generating a personalized reply based on email thread -> ?',
          solutionContent: '// Task A: Discriminative (P(Y|X))\n// Task B: Generative (P(X|prompt))'
        },
        quiz: {
          id: 'q-c01',
          title: 'Generative AI Fundamentals Quiz',
          questions: [
            {
              id: 'q-c01-1',
              question: 'What fundamentally differentiates Generative AI from Discriminative AI?',
              options: [
                'Discriminative AI runs faster on CPUs, while Generative AI only works on Quantum computers',
                'Discriminative models learn decision boundaries to classify data P(Y|X), whereas Generative models learn the data distribution to generate novel artifacts P(X)',
                'Generative AI models require zero training data',
                'Discriminative AI is only used for audio'
              ],
              correctIndex: 1,
              explanation: 'Discriminative AI maps inputs to discrete category labels (P(Y|X)), while Generative AI models the probability distribution of the data itself (P(X) or P(X|Y)) to synthesize new content.',
              conceptKey: 'Generative vs Discriminative'
            }
          ]
        },
        miniProject: {
          title: 'Design a Generative AI System Architecture Diagram',
          objective: 'Map out the data flow from User Prompt -> Tokenization -> Foundation Model Inference -> Post-Processing Guardrails -> User Output.',
          deliverables: ['System Block Diagram', 'Latency budget per component', 'Safety check interception point'],
          tips: 'Ensure you clearly separate the pre-trained weights from runtime prompt context.'
        },
        masterTestCriteria: 'Explain P(X) vs P(Y|X), foundation models, and identify 3 key modalities of Generative AI.',
        nextRecommendedConceptId: 'c02-tokens-tokenization',
        afterThatConceptId: 'c03-embeddings-vector-space'
      },
      {
        id: 'c01-genai-vs-traditional',
        levelNumber: 1,
        levelTitle: 'LEVEL 01 — Fundamentals',
        name: 'Generative AI vs Traditional AI',
        tagline: 'Understanding rule-based systems and classifiers versus stochastic generative transformers.',
        difficulty: 'Beginner',
        estimatedMinutes: 25,
        prerequisites: ['c01-what-is-genai'],
        category: 'Fundamentals',
        whatIsIt: 'Traditional AI focuses on classification, regression, pattern recognition, and hardcoded expert rules (determining if an X is a Y). Generative AI models probability distributions to synthesize entirely new instances that look like authentic training data.',
        whyDoesItMatter: 'Engineers must know when to use deterministic traditional algorithms (for exact arithmetic or fast binary classification) vs probabilistic Generative models (for synthesis, extraction, synthesis, and creative ideation).',
        howDoesItWork: 'Traditional classifiers output a probability score across fixed categories ($y \\in \\{0, 1\\}$). Generative models predict high-dimensional sequences or continuous distributions across vocabulary sizes of 32,000 to 256,000 tokens.',
        interactiveVisualType: 'token-sampling',
        videos: [
          {
            id: 'v-genai-trad',
            title: 'Generative AI vs Predictive/Traditional AI',
            creator: 'IBM Technology',
            category: 'Visual',
            language: 'en',
            languageLabel: 'English',
            duration: '11:42',
            difficulty: 'Beginner',
            youtubeUrl: 'https://www.youtube.com/watch?v=G2fqAlgmoPo'
          }
        ],
        docs: [
          {
            title: 'Comparing Machine Learning Paradigms',
            source: 'Google Cloud AI Architecture Guide',
            url: 'https://cloud.google.com/ai/generative-ai',
            summary: 'Comprehensive comparison between predictive analytics and generative architectures.'
          }
        ],
        researchPapers: [],
        realWorldExample: {
          companyOrProduct: 'Financial Fraud vs Customer Support',
          title: 'Decision Tree vs Generative Agent',
          description: 'A traditional XGBoost classifier flags fraudulent transactions with microsecond latency; a GenAI agent reads incoming customer complaints and drafts contextual resolution letters.',
          impact: 'Clear separation of duties maximizes both safety and human productivity.'
        },
        practice: {
          title: 'Architectural Selection Matrix',
          instructions: 'Determine whether a Traditional Classifier or a Generative Model is best suited for 4 customer problem statements.',
          starterContent: '// 1. Predict whether loan defaults based on 10 numerical features -> ?\n// 2. Draft an executive summary of a 50-page financial report -> ?'
        },
        quiz: {
          id: 'q-trad-gen',
          title: 'Paradigm Comparison Quiz',
          questions: [
            {
              id: 'q-trad-1',
              question: 'Which problem is BEST solved by traditional predictive AI rather than an LLM?',
              options: [
                'Summarizing a medical case study',
                'Real-time credit card fraud classification on tabular millisecond transactions',
                'Translating a poem into Spanish',
                'Explaining Python traceback errors'
              ],
              correctIndex: 1,
              explanation: 'Tabular fraud detection with strict millisecond latency and numerical features is best served by optimized discriminative models like XGBoost or specialized neural networks.',
              conceptKey: 'Model Selection'
            }
          ]
        },
        miniProject: {
          title: 'Hybrid AI Pipeline Spec',
          objective: 'Design a pipeline where a traditional classifier filters incoming requests before routing to a generative synthesizer.',
          deliverables: ['Routing logic', 'Fallback strategy'],
          tips: 'Use traditional classifiers as high-speed guardrail triage filters.'
        },
        masterTestCriteria: 'Correctly identify optimal architectural choices across 5 real-world production scenarios.',
        nextRecommendedConceptId: 'c02-tokens-tokenization'
      }
    ]
  },
  {
    levelNumber: 2,
    id: 'level-02-core-concepts',
    title: 'LEVEL 02 — GENERATIVE AI CORE CONCEPTS',
    category: 'Core GenAI',
    tagline: 'Tokens, Tokenization, Logits, Temperature, Top-K, Top-P, and Sampling Mechanics.',
    description: 'Demystify the mathematical atoms of language models: how text converts to token IDs, logits, probability distributions, and the hyperparameters governing creativity versus determinism.',
    iconName: 'Binary',
    color: 'cyan',
    difficulty: 'Beginner',
    estimatedHours: 6,
    concepts: [
      {
        id: 'c02-tokens-tokenization',
        levelNumber: 2,
        levelTitle: 'LEVEL 02 — Core GenAI',
        name: 'Tokens & Tokenization',
        tagline: 'The discrete atomic units of language models: Byte-Pair Encoding (BPE), SentencePiece, and Tiktoken.',
        difficulty: 'Beginner',
        estimatedMinutes: 30,
        prerequisites: ['c01-what-is-genai'],
        category: 'Core GenAI',
        whatIsIt: 'Tokenization is the process of breaking raw textual strings into discrete sub-word integers (Token IDs) from a fixed vocabulary. An LLM does not read letters or words directly; it computes over numerical sequences of token IDs.',
        whyDoesItMatter: 'Tokens dictate context window limits, pricing (cost per 1k tokens), API rate limits, language representation efficiency, and strange model bugs (e.g. why LLMs struggle with character counting or reverse spelling).',
        howDoesItWork: 'Algorithms like Byte-Pair Encoding (BPE) start at the byte level and iteratively merge the most frequently occurring adjacent byte pairs into single vocabulary tokens. English text averages ~4 characters or ~0.75 words per token, whereas low-resource languages may require 3-5x more tokens per word.',
        interactiveVisualType: 'token-sampling',
        videos: [
          {
            id: 'v-karpathy-tokens',
            title: 'Let\'s build the GPT Tokenizer from Scratch',
            creator: 'Andrej Karpathy',
            category: 'Advanced',
            language: 'en',
            languageLabel: 'English',
            duration: '2:13:00',
            difficulty: 'Intermediate',
            youtubeUrl: 'https://www.youtube.com/watch?v=zduSFxRajkE',
            verifiedOfficial: true
          },
          {
            id: 'v-tokens-kn',
            title: 'ಟೋಕನೈಸೇಶನ್ ಎಂದರೇನು? (Tokenization in Kannada)',
            creator: 'Kannada AI Hub',
            category: 'Beginner',
            language: 'kn',
            languageLabel: 'ಕನ್ನಡ',
            duration: '16:10',
            difficulty: 'Beginner',
            youtubeUrl: 'https://www.youtube.com/watch?v=zduSFxRajkE'
          }
        ],
        docs: [
          {
            title: 'OpenAI Tiktoken & Tokenizer Guide',
            source: 'OpenAI Developer Platform',
            url: 'https://platform.openai.com/tokenizer',
            summary: 'Official interactive tool showing how GPT-4o, GPT-4, and cl100k_base tokenize text.',
            official: true
          }
        ],
        researchPapers: [
          {
            id: 'paper-bpe',
            title: 'Neural Machine Translation of Rare Words with Subword Units',
            authors: 'Rico Sennrich, Barry Haddow, Alexandra Birch',
            year: 2016,
            problemSolved: 'Out-Of-Vocabulary (OOV) words in fixed-vocabulary neural machine translation.',
            coreIdea: 'Adapted the Byte-Pair Encoding (BPE) compression algorithm to segment rare and compound words into meaningful subword units.',
            howItWorks: 'Iteratively counts frequency of adjacent character pairs and replaces frequent pairs with a new merged token.',
            whyImportant: 'Established the universal subword tokenization paradigm used by GPT, Claude, LLaMA, and Gemini.',
            whatChanged: 'Eliminated OOV unknown tokens (<UNK>) by enabling arbitrary strings to be broken down to atomic bytes.',
            arxivUrl: 'https://arxiv.org/abs/1508.07909',
            category: 'Tokenization'
          }
        ],
        realWorldExample: {
          companyOrProduct: 'OpenAI Tiktoken / LLaMA Tokenizer',
          title: 'Optimizing Context & Latency in Production',
          description: 'LLaMA 3 expanded vocabulary to 128,000 tokens (from LLaMA 2\'s 32,000), reducing token length by 15% across multilingual and code inputs.',
          impact: '15% reduction in latency and compute cost across all inference queries.'
        },
        practice: {
          title: 'Calculate Token Counts & Pricing',
          instructions: 'Given a 5,000-word prompt, estimate token count (~1.33 tokens/word) and compute cost at $2.50 per 1M input tokens.',
          starterContent: 'const words = 5000;\nconst tokens = Math.round(words * 1.333);\nconst costPerMillion = 2.50;\nconst totalCost = (tokens / 1_000_000) * costPerMillion;\nconsole.log({ tokens, totalCost });'
        },
        quiz: {
          id: 'q-tokens',
          title: 'Tokenization Mechanics Quiz',
          questions: [
            {
              id: 'q-tok-1',
              question: 'Why does an LLM sometimes fail at counting the exact number of letters in a word like "strawberry"?',
              options: [
                'Because the GPU math precision is only 16-bit',
                'Because the model sees token IDs (like "straw" and "berry"), not individual raw character sequences',
                'Because temperature was set to 0.0',
                'Because the context window is full'
              ],
              correctIndex: 1,
              explanation: 'LLMs operate over sub-word tokens. The word "strawberry" is parsed as subword tokens rather than individual letter tokens, so the model has no direct character-level counting mechanism unless it spells it out step by step.',
              conceptKey: 'Tokenization Blindspots'
            }
          ]
        },
        miniProject: {
          title: 'Build a Subword Tokenizer Simulator',
          objective: 'Implement a basic Byte-Pair Encoding merge step in JavaScript or Python given a sample text corpus.',
          deliverables: ['Frequency count function', 'Merge rule generator', 'Encode and Decode functions'],
          tips: 'Start with character-split strings like ["l o w </w>", "l o w e s t </w>"].'
        },
        masterTestCriteria: 'Explain BPE merge algorithm, calculate token-to-word ratios, and diagnose tokenizer edge cases.',
        nextRecommendedConceptId: 'c02-logits-sampling-temp',
        afterThatConceptId: 'c03-embeddings-vector-space'
      },
      {
        id: 'c02-logits-sampling-temp',
        levelNumber: 2,
        levelTitle: 'LEVEL 02 — Core GenAI',
        name: 'Logits, Temperature, Top-K & Top-P Sampling',
        tagline: 'Control the randomness, creativity, and determinism of next-token generation.',
        difficulty: 'Beginner',
        estimatedMinutes: 35,
        prerequisites: ['c02-tokens-tokenization'],
        category: 'Core GenAI',
        whatIsIt: 'At the final layer, an LLM outputs raw unnormalized scores called Logits for every token in its vocabulary. Softmax transforms logits into a probability distribution. Sampling hyperparameters—Temperature, Top-K, and Top-P (Nucleus Sampling)—control which token is selected next.',
        whyDoesItMatter: 'Setting Temperature = 0 yields deterministic, repeatable outputs (vital for code, math, and JSON extraction). Higher temperature (0.7-1.0) with Top-P = 0.9 unlocks diverse, creative writing and brainstorming.',
        howDoesItWork: 'Temperature divides logits by T before softmax: $P(w_i) = \\frac{\\exp(z_i / T)}{\\sum_j \\exp(z_j / T)}$. Lowering T sharpens probabilities toward the argmax token. Top-K restricts candidates to the K highest scoring tokens. Top-P restricts candidates to the smallest subset whose cumulative probability exceeds P.',
        interactiveVisualType: 'token-sampling',
        videos: [
          {
            id: 'v-sampling-01',
            title: 'LLM Temperature, Top-P, and Top-K Explained Visually',
            creator: 'StatQuest with Josh Starmer',
            category: 'Visual',
            language: 'en',
            languageLabel: 'English',
            duration: '14:20',
            difficulty: 'Beginner',
            youtubeUrl: 'https://www.youtube.com/watch?v=G2fqAlgmoPo',
            verifiedOfficial: true
          }
        ],
        docs: [
          {
            title: 'Controlling Hallucination & Randomness in Generation',
            source: 'Google DeepMind Gemini Documentation',
            url: 'https://ai.google.dev/gemini-api/docs/models/generative-models',
            summary: 'Official guide on Temperature, Top-P, Top-K, and repetition penalties.'
          }
        ],
        researchPapers: [
          {
            id: 'paper-nucleus-sampling',
            title: 'The Curious Case of Neural Text Degeneration (Nucleus Sampling)',
            authors: 'Ari Holtzman, Jan Buys, Li Du, Maxwell Forbes, Yejin Choi',
            year: 2019,
            problemSolved: 'Standard beam search and greedy decoding in open-ended generation causes repetitive, unnatural loops.',
            coreIdea: 'Introduced Top-P (Nucleus) sampling: dynamically truncating the unreliable tail of the probability distribution by keeping the top cumulative probability mass P.',
            howItWorks: 'Sorts vocabulary by probability descending, finds cut-off index where sum >= P, and resamples only within this nucleus.',
            whyImportant: 'Became the universal default sampling strategy for all modern generative LLMs.',
            whatChanged: 'Eliminated repetition loops and gibberish low-probability tail artifacts in generated text.',
            arxivUrl: 'https://arxiv.org/abs/1904.09751',
            category: 'Sampling'
          }
        ],
        realWorldExample: {
          companyOrProduct: 'Production JSON Extraction API',
          title: 'Deterministic JSON Output vs Creative Copywriting',
          description: 'Enterprise workflows enforce Temperature=0.0 and Top-P=1.0 for JSON schema adherence, preventing random syntax errors.',
          impact: 'Achieves 99.9% reliable programmatic JSON schema parsing.'
        },
        practice: {
          title: 'Interactive Logit Softmax Computation',
          instructions: 'Compute softmax probabilities with Temperature T=1.0 vs T=0.2 given raw logits [2.0, 1.0, 0.1].',
          starterContent: 'function softmax(logits, temp = 1.0) {\n  const scaled = logits.map(z => z / temp);\n  const maxVal = Math.max(...scaled);\n  const exp = scaled.map(z => Math.exp(z - maxVal));\n  const sumExp = exp.reduce((a, b) => a + b, 0);\n  return exp.map(v => v / sumExp);\n}\nconsole.log("T=1.0:", softmax([2.0, 1.0, 0.1], 1.0));\nconsole.log("T=0.2:", softmax([2.0, 1.0, 0.1], 0.2));'
        },
        quiz: {
          id: 'q-sampling',
          title: 'Sampling Mechanics Quiz',
          questions: [
            {
              id: 'q-samp-1',
              question: 'What happens to the next-token probability distribution when Temperature approaches 0 (e.g. 0.001)?',
              options: [
                'All tokens become equally likely (uniform distribution)',
                'The highest logit token gets ~100% probability, making output completely deterministic (greedy argmax)',
                'The model generates infinite length sequences',
                'All tokens are filtered out by Top-K'
              ],
              correctIndex: 1,
              explanation: 'As T approaches 0, the difference between the maximum logit and all other logits is magnified exponentially, concentrating all probability mass into the single top token (argmax/greedy).',
              conceptKey: 'Temperature Limits'
            }
          ]
        },
        miniProject: {
          title: 'Build a Next-Token Sampling Simulator',
          objective: 'Create a visual interface where users can drag Temperature, Top-K, and Top-P sliders to see live bar chart probability shifts.',
          deliverables: ['Dynamic probability bar chart', 'Top-P cutoff marker', 'Sampled token display'],
          tips: 'Ensure your softmax implementation subtracts max(logits) to prevent numerical overflow.'
        },
        masterTestCriteria: 'Master the mathematical formula for temperature-scaled softmax and explain the exact mechanics of Top-P truncation.',
        nextRecommendedConceptId: 'c03-embeddings-vector-space',
        afterThatConceptId: 'c04-transformers-self-attention'
      }
    ]
  },
  {
    levelNumber: 3,
    id: 'level-03-embeddings',
    title: 'LEVEL 03 — EMBEDDINGS & REPRESENTATIONS',
    category: 'Embeddings',
    tagline: 'Text Embeddings, Semantic Vector Space, Cosine Similarity, and High-Dimensional Representations.',
    description: 'Understand how text, code, and multimodal data are projected into continuous dense vector representations where geometric proximity directly mirrors semantic meaning.',
    iconName: 'Boxes',
    color: 'purple',
    difficulty: 'Beginner',
    estimatedHours: 5,
    concepts: [
      {
        id: 'c03-embeddings-vector-space',
        levelNumber: 3,
        levelTitle: 'LEVEL 03 — Embeddings',
        name: 'Embeddings & Semantic Vector Space',
        tagline: 'Dense numerical vector projections capturing deep contextual meaning, relationships, and similarity.',
        difficulty: 'Beginner',
        estimatedMinutes: 30,
        prerequisites: ['c02-tokens-tokenization'],
        category: 'Embeddings',
        whatIsIt: 'An embedding is a fixed-size dense vector of real numbers (e.g. 768, 1536, or 3072 dimensions) representing a piece of text or media. Words, sentences, or documents with similar conceptual meaning are positioned close together in this high-dimensional mathematical space.',
        whyDoesItMatter: 'Embeddings power the entire modern Generative AI ecosystem: Semantic Search, Retrieval-Augmented Generation (RAG), Vector Databases, Clustering, Recommendation, and Multimodal Alignment (CLIP).',
        howDoesItWork: 'An encoder model processes input tokens through transformer layers and pools the resulting contextual token representations into a single normalized vector $\\vec{v} \\in \\mathbb{R}^D$. Proximity is measured via Cosine Similarity: $\\cos(\\theta) = \\frac{\\vec{a} \\cdot \\vec{b}}{\\|\\vec{a}\\| \\|\\vec{b}\\|}$.',
        interactiveVisualType: 'embeddings-3d',
        videos: [
          {
            id: 'v-3b1b-embeddings',
            title: 'Visualizing Word Embeddings & Vector Arithmetic',
            creator: '3Blue1Brown',
            category: 'Visual',
            language: 'en',
            languageLabel: 'English',
            duration: '26:40',
            difficulty: 'Beginner',
            youtubeUrl: 'https://www.youtube.com/watch?v=wjZofJX0v4U',
            verifiedOfficial: true
          },
          {
            id: 'v-emb-kn',
            title: 'ವೆಕ್ಟರ್ ಎಂಬೆಡ್ಡಿಂಗ್ಸ್ ಎಂದರೇನು? (Vector Embeddings in Kannada)',
            creator: 'AI Kannada Vidyapeeta',
            category: 'Beginner',
            language: 'kn',
            languageLabel: 'ಕನ್ನಡ',
            duration: '19:15',
            difficulty: 'Beginner',
            youtubeUrl: 'https://www.youtube.com/watch?v=wjZofJX0v4U'
          }
        ],
        docs: [
          {
            title: 'OpenAI Embeddings Documentation & Best Practices',
            source: 'OpenAI Platform',
            url: 'https://platform.openai.com/docs/guides/embeddings',
            summary: 'Comprehensive guide to text-embedding-3-small, text-embedding-3-large, and cosine similarity.',
            official: true
          }
        ],
        researchPapers: [
          {
            id: 'paper-word2vec',
            title: 'Efficient Estimation of Word Representations in Vector Space',
            authors: 'Tomas Mikolov, Kai Chen, Greg Corrado, Jeffrey Dean',
            year: 2013,
            problemSolved: 'Sparse, high-dimensional one-hot word representations failing to capture semantic analogies.',
            coreIdea: 'Word2Vec (Skip-gram and CBOW) learning dense continuous vectors from word co-occurrence in continuous text.',
            howItWorks: 'Trained neural embeddings where linear vector arithmetic holds (e.g. vec("King") - vec("Man") + vec("Woman") ≈ vec("Queen")).',
            whyImportant: 'Pioneered distributed dense vector representations for language semantics.',
            whatChanged: 'Replaced rigid categorical keywords with continuous geometric vector spaces.',
            arxivUrl: 'https://arxiv.org/abs/1301.3781',
            category: 'Embeddings'
          }
        ],
        realWorldExample: {
          companyOrProduct: 'Notion AI & GitHub Search',
          title: 'Semantic Document Search vs Keyword Search',
          description: 'Searching for "how to setup payroll" retrieves documentation titled "Employee Compensation & Direct Deposit Guidelines" even though zero exact keywords overlap.',
          impact: 'Dramatically improves retrieval accuracy over legacy lexical BM25 keyword matching.'
        },
        practice: {
          title: 'Calculate Cosine Similarity between Two Vectors',
          instructions: 'Implement dot product and L2 normalization in JavaScript to compute similarity between query vector and document vector.',
          starterContent: 'function cosineSimilarity(vecA, vecB) {\n  let dot = 0;\n  let normA = 0;\n  let normB = 0;\n  for (let i = 0; i < vecA.length; i++) {\n    dot += vecA[i] * vecB[i];\n    normA += vecA[i] * vecA[i];\n    normB += vecB[i] * vecB[i];\n  }\n  return dot / (Math.sqrt(normA) * Math.sqrt(normB));\n}\nconst q = [0.8, 0.2, 0.5];\nconst doc1 = [0.78, 0.22, 0.49];\nconsole.log("Cosine Sim:", cosineSimilarity(q, doc1));'
        },
        quiz: {
          id: 'q-embeddings',
          title: 'Vector Embeddings Quiz',
          questions: [
            {
              id: 'q-emb-1',
              question: 'If two normalized embedding vectors have a Cosine Similarity of 1.0, what does it mean geometrically and semantically?',
              options: [
                'They are completely orthogonal and unrelated',
                'They point in the exact same direction in vector space, indicating identical semantic meaning',
                'They have opposite meanings (antonyms)',
                'The vectors are zero-length'
              ],
              correctIndex: 1,
              explanation: 'A cosine similarity of 1.0 (angle θ = 0°) means the vectors point in the identical direction in high-dimensional space, representing maximal semantic alignment.',
              conceptKey: 'Cosine Similarity'
            }
          ]
        },
        miniProject: {
          title: 'Build an In-Memory Semantic Search Engine',
          objective: 'Embed 10 customer FAQs and write a query matcher that returns top-3 nearest neighbors using cosine similarity.',
          deliverables: ['Vector store array', 'Cosine similarity search function', 'Top-K ranking result display'],
          tips: 'Pre-normalize all document vectors so you only need to compute dot products at search time.'
        },
        masterTestCriteria: 'Explain high-dimensional semantic spaces, cosine vs euclidean distance, and dense vector retrieval.',
        nextRecommendedConceptId: 'c04-transformers-self-attention',
        afterThatConceptId: 'c05-llm-foundation-models'
      }
    ]
  },
  {
    levelNumber: 4,
    id: 'level-04-transformers',
    title: 'LEVEL 04 — TRANSFORMER-BASED GENERATIVE AI',
    category: 'Transformers',
    tagline: 'Self-Attention, Q/K/V Projections, Multi-Head Attention, and Autoregressive Decoders.',
    description: 'Master the breakthrough architecture underlying modern Generative AI: Scaled Dot-Product Attention, Query-Key-Value routing, Positional Encodings, and Causal Masking.',
    iconName: 'Cpu',
    color: 'indigo',
    difficulty: 'Intermediate',
    estimatedHours: 8,
    concepts: [
      {
        id: 'c04-transformers-self-attention',
        levelNumber: 4,
        levelTitle: 'LEVEL 04 — Transformers',
        name: 'Self-Attention & Transformer Architecture',
        tagline: 'The mathematical engine of modern GenAI: Attention(Q, K, V) = softmax(QK^T / sqrt(d_k)) V.',
        difficulty: 'Intermediate',
        estimatedMinutes: 45,
        prerequisites: ['c02-tokens-tokenization', 'c03-embeddings-vector-space'],
        category: 'Transformers',
        whatIsIt: 'Self-Attention is a neural mechanism that allows every token in an input sequence to dynamically look at, weight, and aggregate contextual information from every other token in the sequence simultaneously, eliminating the sequential bottlenecks of older RNNs.',
        whyDoesItMatter: 'Self-Attention solved long-range dependencies in language and enabled massively parallelized GPU training across billions of parameters and trillions of tokens, powering GPT, Claude, Gemini, LLaMA, and modern diffusion models.',
        howDoesItWork: 'Each token embedding is multiplied by learned weight matrices to produce three vectors: Query ($Q$), Key ($K$), and Value ($V$). The dot product $Q \\cdot K^T$ measures contextual relevance, scaled by $\\sqrt{d_k}$ to prevent gradient vanishing, passed through softmax to generate an attention weight distribution, and multiplied by $V$: $\\text{Attention}(Q, K, V) = \\text{softmax}\\left(\\frac{QK^T}{\\sqrt{d_k}}\\right)V$.',
        interactiveVisualType: 'attention-flow',
        videos: [
          {
            id: 'v-3b1b-transformers',
            title: 'Transformers from First Principles: Attention Mechanics',
            creator: '3Blue1Brown',
            category: 'Visual',
            language: 'en',
            languageLabel: 'English',
            duration: '28:15',
            difficulty: 'Intermediate',
            youtubeUrl: 'https://www.youtube.com/watch?v=wjZofJX0v4U',
            verifiedOfficial: true
          },
          {
            id: 'v-attn-kn',
            title: 'ಸೆಲ್ಫ್ ಅಟೆನ್ಶನ್ ಮತ್ತು ಟ್ರಾನ್ಸ್‌ಫಾರ್ಮರ್ಸ್ (Self-Attention in Kannada)',
            creator: 'Kannada Tech Academy',
            category: 'Advanced',
            language: 'kn',
            languageLabel: 'ಕನ್ನಡ',
            duration: '31:20',
            difficulty: 'Intermediate',
            youtubeUrl: 'https://www.youtube.com/watch?v=wjZofJX0v4U'
          }
        ],
        docs: [
          {
            title: 'The Illustrated Transformer',
            source: 'Jay Alammar',
            url: 'https://jalammar.github.io/illustrated-transformer/',
            summary: 'The world-renowned visual breakdown of Self-Attention, Multi-Head Attention, and Transformer Blocks.',
            official: true
          }
        ],
        researchPapers: [
          {
            id: 'paper-attention-vaswani',
            title: 'Attention Is All You Need',
            authors: 'Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, Łukasz Kaiser, Illia Polosukhin',
            year: 2017,
            problemSolved: 'Sequential computational bottlenecks and vanishing gradients over long sequences in recurrent neural networks (RNNs/LSTMs).',
            coreIdea: 'Replaced recurrence completely with Multi-Head Self-Attention, enabling all tokens in a sequence to be processed concurrently in parallel on GPUs.',
            howItWorks: 'Computes scaled dot-product attention between queries and keys, weighting value vectors across multiple parallel projection heads followed by feed-forward layers with residual connections.',
            whyImportant: 'The foundational genesis paper of the entire modern Generative AI revolution.',
            whatChanged: 'Shifted all of AI from sequential recurrence (O(N) sequential steps) to parallelizable matrix operations (O(1) sequential steps).',
            arxivUrl: 'https://arxiv.org/abs/1706.03762',
            category: 'Architecture'
          }
        ],
        realWorldExample: {
          companyOrProduct: 'Every Modern Foundation Model (GPT-4, Gemini 2, LLaMA 3)',
          title: 'Contextual Word Disambiguation',
          description: 'In "The animal didn\'t cross the street because it was too tired", Self-Attention computes a high attention weight between the token "it" and "animal" (rather than "street").',
          impact: 'Enables genuine contextual comprehension and resolution of ambiguous pronouns and entities.'
        },
        practice: {
          title: 'Compute Scaled Dot-Product Attention Matrix',
          instructions: 'Implement QK^T scaling and softmax normalization for a 3-token sequence with embedding dimension d_k = 4.',
          starterContent: 'function scaledDotProductAttention(Q, K, V, dk) {\n  // Q: [N, dk], K: [N, dk], V: [N, dk]\n  // 1. Matmul Q * K^T\n  // 2. Scale by Math.sqrt(dk)\n  // 3. Softmax rows\n  // 4. Multiply by V\n}'
        },
        quiz: {
          id: 'q-transformers',
          title: 'Transformer Attention Mechanics Quiz',
          questions: [
            {
              id: 'q-trans-1',
              question: 'Why is the dot product QK^T scaled by 1 / sqrt(d_k) before applying the softmax function?',
              options: [
                'To convert negative numbers into positive numbers',
                'For large values of d_k, dot products grow large in magnitude, pushing softmax into regions with extremely small gradients (vanishing gradients)',
                'To reduce memory from FP32 to INT8',
                'To prevent tokens from attending to future tokens'
              ],
              correctIndex: 1,
              explanation: 'As dimension d_k increases, the variance of the dot product grows to d_k. Scaling by 1/sqrt(d_k) maintains unit variance, keeping softmax in a balanced gradient region.',
              conceptKey: 'Attention Scaling'
            }
          ]
        },
        miniProject: {
          title: 'Interactive Self-Attention Heatmap Generator',
          objective: 'Build an interactive attention matrix visualizer that renders token-to-token attention weights in a dynamic color heatmap.',
          deliverables: ['Interactive token matrix grid', 'Hover connection lines', 'Multi-head toggle'],
          tips: 'Use an upper-triangular causal mask for autoregressive decoder simulation.'
        },
        masterTestCriteria: 'Derive Attention(Q,K,V), explain Multi-Head projection benefits, and explain causal masking in decoders.',
        nextRecommendedConceptId: 'c05-llm-foundation-models',
        afterThatConceptId: 'c06-prompt-engineering-zero-few'
      }
    ]
  },
  {
    levelNumber: 5,
    id: 'level-05-llms',
    title: 'LEVEL 05 — LARGE LANGUAGE MODELS',
    category: 'LLMs',
    tagline: 'Pretraining, Scaling Laws, Next-Token Prediction, In-Context Learning, Hallucinations, and Open-Weights.',
    description: 'Understand Large Language Models from first principles: massive internet pre-training, emergent reasoning, compute scaling laws, context windows, hallucinations, and open-weight ecosystems (LLaMA, Mistral, Gemma).',
    iconName: 'Brain',
    color: 'emerald',
    difficulty: 'Intermediate',
    estimatedHours: 6,
    concepts: [
      {
        id: 'c05-llm-foundation-models',
        levelNumber: 5,
        levelTitle: 'LEVEL 05 — LLMs',
        name: 'What is an LLM & How Foundation Models Work',
        tagline: 'Autoregressive next-token prediction scaled across billions of parameters and trillions of tokens.',
        difficulty: 'Intermediate',
        estimatedMinutes: 35,
        prerequisites: ['c04-transformers-self-attention'],
        category: 'LLMs',
        whatIsIt: 'A Large Language Model (LLM) is an autoregressive decoder-only Transformer with billions of parameters (7B to 1T+) trained via self-supervised next-token prediction on multi-terabyte web corpuses, developing broad world knowledge, linguistic fluency, and in-context reasoning.',
        whyDoesItMatter: 'LLMs act as universal cognitive engines, performing code generation, translation, document analysis, multi-step problem solving, and tool execution without task-specific architectural changes.',
        howDoesItWork: 'During pre-training, the model minimizes cross-entropy loss across trillions of next-token predictions: $\\mathcal{L} = -\\sum_t \\log P(x_t \\mid x_1, \\dots, x_{t-1})$. Through this objective, the model internally learns grammar, facts, common sense, spatial logic, and reasoning structures.',
        interactiveVisualType: 'token-sampling',
        videos: [
          {
            id: 'v-karpathy-intro-llm',
            title: 'Intro to Large Language Models (1hr Masterclass)',
            creator: 'Andrej Karpathy',
            category: 'Beginner',
            language: 'en',
            languageLabel: 'English',
            duration: '1:00:00',
            difficulty: 'Beginner',
            youtubeUrl: 'https://www.youtube.com/watch?v=zjkBMFhNj_g',
            verifiedOfficial: true
          }
        ],
        docs: [
          {
            title: 'LLM Architecture Overview',
            source: 'Hugging Face NLP Course',
            url: 'https://huggingface.co/learn/nlp-course',
            summary: 'Complete guide to causal language modeling, decoder architectures, and generation.'
          }
        ],
        researchPapers: [
          {
            id: 'paper-chinchilla',
            title: 'Training Compute-Optimal Large Language Models (Chinchilla Scaling Laws)',
            authors: 'Jordan Hoffmann, Sebastian Borgeaud, Arthur Mensch, et al. (DeepMind)',
            year: 2022,
            problemSolved: 'Under-trained large models wasting compute by scaling model parameters faster than training data tokens.',
            coreIdea: 'Proved that for compute-optimal training, model size and number of training tokens should be scaled equally: for every doubling of model size, training tokens must also double.',
            howItWorks: 'Empirically trained over 400 models from 70M to 16B params to derive power-law scaling frontiers.',
            whyImportant: 'Completely altered industrial LLM training; led to smaller, denser, far more heavily trained models (e.g. LLaMA 70B trained on 15T tokens).',
            whatChanged: 'Shifted focus from parameter count to training token volume and inference efficiency.',
            arxivUrl: 'https://arxiv.org/abs/2203.15556',
            category: 'Scaling Laws'
          }
        ],
        realWorldExample: {
          companyOrProduct: 'Meta LLaMA 3 / Mistral Large',
          title: 'Open-Weight Foundation Model Revolution',
          description: 'Developers run 8B-70B open-weight LLMs locally on personal laptops and private clouds with zero third-party API dependencies.',
          impact: 'Democratized frontier AI research and enterprise data privacy worldwide.'
        },
        practice: {
          title: 'Analyze LLM Scaling Law Budget',
          instructions: 'Calculate Chinchilla-optimal training token count for a 10B parameter model (20 tokens per parameter = 200B tokens minimum).',
          starterContent: 'const modelParams = 10e9;\nconst optimalTokensPerParam = 20;\nconst requiredTokens = modelParams * optimalTokensPerParam;\nconsole.log(`Required training tokens: ${requiredTokens / 1e9} Billion tokens`);'
        },
        quiz: {
          id: 'q-llms',
          title: 'LLM Architecture & Scaling Quiz',
          questions: [
            {
              id: 'q-llm-1',
              question: 'What is the primary training objective of modern autoregressive foundation LLMs during pre-training?',
              options: [
                'Predicting whether text was written by a human or a robot',
                'Minimizing cross-entropy loss on predicting the next token in a sequence given preceding context',
                'Classifying documents into 50 predetermined categories',
                'Translating English sentences directly into SQL'
              ],
              correctIndex: 1,
              explanation: 'Autoregressive language models are pre-trained via self-supervised next-token prediction across trillions of tokens of text.',
              conceptKey: 'Next-Token Objective'
            }
          ]
        },
        miniProject: {
          title: 'Foundation Model Comparison Matrix',
          objective: 'Benchmark 3 open-weight LLMs (LLaMA 3 8B, Mistral 7B, Gemma 2 9B) on context length, license, and benchmark scores.',
          deliverables: ['Evaluation comparison spreadsheet', 'Cost-per-token projection'],
          tips: 'Review MMLU-Pro, GSM8K, and HumanEval benchmarks.'
        },
        masterTestCriteria: 'Explain next-token pretraining, Chinchilla scaling laws, and context window mechanics.',
        nextRecommendedConceptId: 'c06-prompt-engineering-zero-few',
        afterThatConceptId: 'c07-post-training-sft-rlhf'
      }
    ]
  }
];
