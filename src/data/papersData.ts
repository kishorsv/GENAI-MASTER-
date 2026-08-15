import { ResearchPaper } from '../types';

export const RESEARCH_PAPERS_DATA: ResearchPaper[] = [
  {
    id: 'paper-01-attention',
    title: 'Attention Is All You Need',
    authors: 'Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, Łukasz Kaiser, Illia Polosukhin',
    year: 2017,
    topic: 'Transformer Architecture',
    difficulty: 'Beginner-Friendly',
    abstract: 'The dominant sequence transduction models are based on complex recurrent or convolutional neural networks. We propose the Transformer, a model architecture eschewing recurrence and relying entirely on an attention mechanism to draw global dependencies between input and output. The Transformer allows for significantly more parallelization and establishes a new state of the art in translation quality.',
    arxivUrl: 'https://arxiv.org/abs/1706.03762',
    keyTakeaway: 'Eliminated recurrent sequential bottlenecks (RNNs/LSTMs) and replaced them with parallelizable Multi-Head Self-Attention, unlocking modern scale.',
    category: 'Architecture'
  },
  {
    id: 'paper-02-gpt3',
    title: 'Language Models are Few-Shot Learners (GPT-3)',
    authors: 'Tom B. Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared Kaplan, Prafulla Dhariwal, et al.',
    year: 2020,
    topic: 'Emergent Abilities & Scaling Laws',
    difficulty: 'Intermediate',
    abstract: 'We demonstrate that scaling up language models greatly improves task-agnostic, few-shot performance, sometimes even reaching competitiveness with prior state-of-the-art fine-tuning approaches. We train GPT-3, an autoregressive language model with 175 billion parameters, and evaluate its capabilities under few-shot, one-shot, and zero-shot settings without any gradient updates.',
    arxivUrl: 'https://arxiv.org/abs/2005.14165',
    keyTakeaway: 'Showed that in-context learning emerges naturally from scale (175B params) without changing model weights.',
    category: 'Scaling & Emergence'
  },
  {
    id: 'paper-03-lora',
    title: 'LoRA: Low-Rank Adaptation of Large Language Models',
    authors: 'Edward J. Hu, Yelong Shen, Phillip Wallis, Zeyuan Allen-Zhu, Yuanzhi Li, Shean Wang, Lu Wang, Weizhu Chen',
    year: 2021,
    topic: 'Parameter-Efficient Fine-Tuning',
    difficulty: 'Intermediate',
    abstract: 'An important paradigm consists of large-scale pre-training on general domain data and adaptation to specific tasks. Full fine-tuning becomes prohibitive. We propose Low-Rank Adaptation (LoRA), which freezes the pre-trained model weights and injects trainable rank decomposition matrices into each layer of the Transformer architecture, greatly reducing the number of trainable parameters for downstream tasks.',
    arxivUrl: 'https://arxiv.org/abs/2106.09685',
    keyTakeaway: 'Reduced trainable parameters by 10,000x and GPU memory by 3x by decomposing weight updates into low-rank matrices $B \\cdot A$.',
    category: 'Fine-Tuning'
  },
  {
    id: 'paper-04-flashattention',
    title: 'FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness',
    authors: 'Tri Dao, Daniel Y. Fu, Stefano Ermon, Atri Rudra, Christopher Ré',
    year: 2022,
    topic: 'GPU Kernel Optimization & Hardware Efficiency',
    difficulty: 'Hardcore Theory',
    abstract: 'Transformers are slow and memory-hungry on long sequences because the time and memory complexity of self-attention are quadratic in sequence length. We propose FlashAttention, an IO-aware exact attention algorithm that uses tiling to reduce the number of memory reads/writes between GPU High Bandwidth Memory (HBM) and on-chip SRAM, speeding up Transformer execution by 2-4x and reducing memory footprint.',
    arxivUrl: 'https://arxiv.org/abs/2205.14135',
    keyTakeaway: 'Exploited GPU memory hierarchy (SRAM vs HBM) through tiling and online softmax, enabling exact attention calculation without storing the $N \\times N$ attention matrix.',
    category: 'Optimization'
  },
  {
    id: 'paper-05-deepseek-r1',
    title: 'DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning',
    authors: 'DeepSeek-AI Team',
    year: 2025,
    topic: 'Reasoning Models & Test-Time Compute',
    difficulty: 'Advanced',
    abstract: 'We introduce DeepSeek-R1-Zero and DeepSeek-R1. DeepSeek-R1-Zero is trained via large-scale reinforcement learning without supervised fine-tuning as a preliminary step, naturally developing self-verification, reflection, and long chain-of-thought behaviors. We then distill these reasoning capabilities into dense models, demonstrating state-of-the-art performance on AIME, MATH-500, and Codeforces.',
    arxivUrl: 'https://arxiv.org/abs/2501.12948',
    keyTakeaway: 'Proved that pure Reinforcement Learning (Rule-Based GRPO) can unlock sophisticated self-reflection and multi-thousand-token reasoning chains without human demonstration data.',
    category: 'Reasoning & RL'
  },
  {
    id: 'paper-06-react',
    title: 'ReAct: Synergizing Reasoning and Acting in Language Models',
    authors: 'Shunyu Yao, Jeffrey Zhao, Dian Yu, Nan Du, Izhak Shafran, Karthik Narasimhan, Yuan Cao',
    year: 2022,
    topic: 'Autonomous AI Agents',
    difficulty: 'Intermediate',
    abstract: 'While large language models have demonstrated impressive capabilities across reasoning and acting tasks, their reasoning and acting capabilities have primarily been studied in isolation. In this work, we explore the use of LLMs to generate both reasoning traces and task-specific actions in an interleaved manner, creating the ReAct framework.',
    arxivUrl: 'https://arxiv.org/abs/2210.03629',
    keyTakeaway: 'Established the foundation for modern agent loops: Thought $\\rightarrow$ Action $\\rightarrow$ Observation $\\rightarrow$ Next Thought.',
    category: 'Agents'
  },
  {
    id: 'paper-07-diffusion',
    title: 'High-Resolution Image Synthesis with Latent Diffusion Models',
    authors: 'Robin Rombach, Andreas Blattmann, Dominik Lorenz, Patrick Esser, Björn Ommer',
    year: 2022,
    topic: 'Multimodal & Image Generation',
    difficulty: 'Advanced',
    abstract: 'By decomposing the image formation process into a sequential application of denoising autoencoders, diffusion models achieve state-of-the-art synthesis results on image data. To enable training on limited computational resources without compromising quality, we apply them in the latent space of powerful pretrained autoencoders, introducing cross-attention layers for flexible conditioning (Stable Diffusion).',
    arxivUrl: 'https://arxiv.org/abs/2112.10752',
    keyTakeaway: 'Moved diffusion from high-dimensional pixel space to lower-dimensional latent space via VAEs, making high-resolution generation computationally practical.',
    category: 'Multimodal'
  },
  {
    id: 'paper-08-dpo',
    title: 'Direct Preference Optimization: Your Language Model is Secretly a Reward Model',
    authors: 'Rafael Rafailov, Archit Sharma, Eric Mitchell, Stefano Ermon, Christopher D. Manning, Chelsea Finn',
    year: 2023,
    topic: 'Post-Training Alignment',
    difficulty: 'Advanced',
    abstract: 'While Reinforcement Learning from Human Feedback (RLHF) is powerful, it is complex and often unstable, requiring fitting a reward model and training a policy via PPO. We introduce Direct Preference Optimization (DPO), a method that optimizes the policy directly on preference data using an exact closed-form implicit reward derivation, eliminating the need for a separate reward model.',
    arxivUrl: 'https://arxiv.org/abs/2305.18290',
    keyTakeaway: 'Replaced complex PPO actor-critic loops with a simple binary cross-entropy loss over chosen vs rejected responses.',
    category: 'Alignment'
  }
];
