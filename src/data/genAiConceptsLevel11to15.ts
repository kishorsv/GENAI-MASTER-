import { GenAiLevel } from '../types';

export const GENAI_LEVELS_11_TO_15: GenAiLevel[] = [
  {
    levelNumber: 11,
    id: 'level-11-multimodal',
    title: 'LEVEL 11 — MULTIMODAL GENERATIVE AI',
    category: 'Multimodal GenAI',
    tagline: 'Text-to-Image, Speech Generation, Audio Synthesis, Video Generation, and Vision-Language Models (VLMs).',
    description: 'Break free from text-only limits: cross-modal tokenization, CLIP visual alignment, Vision-Language Models (GPT-4o, Gemini 1.5/2.0 Pro), text-to-speech, voice cloning, and text-to-video architectures (Sora, Runway Gen-3).',
    iconName: 'Sparkles',
    color: 'purple',
    difficulty: 'Advanced',
    estimatedHours: 6,
    concepts: [
      {
        id: 'c11-multimodal-generative-ai',
        levelNumber: 11,
        levelTitle: 'LEVEL 11 — Multimodal GenAI',
        name: 'Multimodal Generative AI & Vision-Language Models',
        tagline: 'Unified multi-sensory token architectures processing and generating text, audio, images, and video natively.',
        difficulty: 'Advanced',
        estimatedMinutes: 40,
        prerequisites: ['c04-transformers-self-attention', 'c05-llm-foundation-models'],
        category: 'Multimodal GenAI',
        whatIsIt: 'Multimodal Generative AI refers to foundation models capable of natively understanding and generating across multiple distinct data modalities (text, pixels, audio waveforms, video frames, and sensor streams) in a single unified representation space.',
        whyDoesItMatter: 'Real-world human interaction and enterprise data are inherently multimodal (documents with charts, diagnostic scans, video recordings, phone calls). Native multimodal architectures understand diagrams, synthesize real-time voice, and generate cinematic video.',
        howDoesItWork: 'Images are split into spatial patches (e.g. 16x16 pixels) and projected via Vision Transformers (ViT) into visual token embeddings. Audio spectrograms are tokenized via continuous autoencoders. The unified autoregressive decoder processes interleaved multimodal token sequences $[\\text{text}, \\text{visual}, \\text{audio}]$ seamlessly.',
        interactiveVisualType: 'generic-visualizer',
        videos: [
          {
            id: 'v-clip-multimodal',
            title: 'How Multimodal Vision-Language Models Actually Work',
            creator: 'Yannic Kilcher',
            category: 'Advanced',
            language: 'en',
            languageLabel: 'English',
            duration: '35:40',
            difficulty: 'Advanced',
            youtubeUrl: 'https://www.youtube.com/watch?v=G2fqAlgmoPo',
            verifiedOfficial: true
          }
        ],
        docs: [
          {
            title: 'Gemini Multimodal Modeling & Vision Guide',
            source: 'Google DeepMind Documentation',
            url: 'https://ai.google.dev/gemini-api/docs/vision',
            summary: 'Official guide to interleaved text, high-resolution image, video, and audio prompting.'
          }
        ],
        researchPapers: [
          {
            id: 'paper-clip-radford',
            title: 'Learning Transferable Visual Models From Natural Language Supervision (CLIP)',
            authors: 'Alec Radford, Jong Wook Kim, Chris Hallacy, Aditya Ramesh, Gabriel Goh, et al. (OpenAI)',
            year: 2021,
            problemSolved: 'Vision models locked to narrow fixed-category classifiers (e.g. 1000 ImageNet labels).',
            coreIdea: 'Trained text and image encoders jointly using contrastive learning over 400 million (image, caption) web pairs to map both modalities into a shared vector space.',
            howItWorks: 'Maximizes cosine similarity between matching image and text embeddings while minimizing non-matching pairs in batch.',
            whyImportant: 'The cornerstone of DALL-E, Stable Diffusion, and all modern multimodal alignment.',
            whatChanged: 'Enabled zero-shot image classification and cross-modal text-guided visual generation.',
            arxivUrl: 'https://arxiv.org/abs/2103.00020',
            category: 'Multimodal'
          }
        ],
        realWorldExample: {
          companyOrProduct: 'Gemini 2.0 Live / GPT-4o Voice Mode',
          title: 'Direct Native Audio-to-Audio Conversational Stream',
          description: 'Eliminates Speech-to-Text and Text-to-Speech intermediate latency by processing and streaming raw audio tokens with sub-300ms latency, capturing emotional tone, laughter, and interruptions.',
          impact: 'Enables natural, human-speed real-time multimodal dialogue.'
        },
        practice: {
          title: 'Construct an Interleaved Multimodal Payload',
          instructions: 'Format an API payload containing a system prompt, base64 encoded image, and user query asking for chart analysis.',
          starterContent: 'const payload = {\n  contents: [\n    { role: "user", parts: [\n      { text: "Analyze the revenue bar chart in this image and calculate YoY growth:" },\n      { inlineData: { mimeType: "image/png", data: "<base64_data>" } }\n    ]}\n  ]\n};'
        },
        quiz: {
          id: 'q-multi',
          title: 'Multimodal Architecture Quiz',
          questions: [
            {
              id: 'q-m-1',
              question: 'How do Vision Transformers (ViT) represent a 2D continuous image as discrete tokens for an LLM?',
              options: [
                'They convert the image into a PDF file first',
                'They slice the image into non-overlapping grid patches (e.g. 16x16 pixels), flatten them, and linearly project them into the model embedding dimension',
                'They use standard ASCII characters',
                'They resize every image to 1x1 pixel'
              ],
              correctIndex: 1,
              explanation: 'Vision Transformers divide an image into patches (e.g. 16x16), linearly project patch pixels into continuous embedding vectors, add positional embeddings, and treat them as visual tokens.',
              conceptKey: 'Vision Patch Projection'
            }
          ]
        },
        miniProject: {
          title: 'Multimodal Visual Inspector Dashboard',
          objective: 'Build an app where users upload receipt/invoice images and extract validated JSON tables using a Vision-Language Model.',
          deliverables: ['Image upload dropzone', 'VLM parsing handler', 'Tabular comparison UI'],
          tips: 'Prompt the model with explicit bounding box requests if coordinate verification is required.'
        },
        masterTestCriteria: 'Explain CLIP contrastive alignment, Vision Transformer patch embedding, and audio tokenization.',
        nextRecommendedConceptId: 'c12-diffusion-generative-images',
        afterThatConceptId: 'c13-finetuning-peft-lora'
      }
    ]
  },
  {
    levelNumber: 12,
    id: 'level-12-diffusion',
    title: 'LEVEL 12 — DIFFUSION & GENERATIVE IMAGE MODELS',
    category: 'Diffusion Models',
    tagline: 'Forward Diffusion, Reverse Denoising, Score Matching, Latent Diffusion, and Classifier-Free Guidance (CFG).',
    description: 'Master continuous generative models: thermodynamics of diffusion, noise scheduling, U-Net & Diffusion Transformers (DiT), Latent Space compression (VAE), Inpainting, Outpainting, and ControlNet.',
    iconName: 'Image',
    color: 'cyan',
    difficulty: 'Advanced',
    estimatedHours: 7,
    concepts: [
      {
        id: 'c12-diffusion-generative-images',
        levelNumber: 12,
        levelTitle: 'LEVEL 12 — Diffusion Models',
        name: 'Diffusion Models: Noise, Denoising & Latent Diffusion',
        tagline: 'Transforming random Gaussian noise into photorealistic images via iterative reverse denoising steps.',
        difficulty: 'Advanced',
        estimatedMinutes: 45,
        prerequisites: ['c03-embeddings-vector-space', 'c11-multimodal-generative-ai'],
        category: 'Diffusion Models',
        whatIsIt: 'Diffusion Models are generative neural networks that learn to generate data by gradually destroying training images with scheduled Gaussian noise (Forward Process) and learning a neural network to step-by-step subtract the predicted noise (Reverse Denoising Process) guided by text embeddings.',
        whyDoesItMatter: 'Diffusion powers the modern image, video, and 3D generation revolution: Midjourney, Stable Diffusion, FLUX, DALL-E 3, and Sora, providing superior sample quality, diversity, and training stability over older GANs.',
        howDoesItWork: '1. Latent Space: A VAE encodes 512x512 pixels into a 64x64 latent tensor. 2. Forward Process: $q(x_t | x_0)$ adds noise according to schedule $\\beta_t$. 3. Neural Denoiser: A U-Net or DiT predicts noise $\\epsilon_\\theta(x_t, t, c)$ conditioned on text embedding $c$. 4. Classifier-Free Guidance (CFG): Amplifies text alignment by extrapolating between conditioned and unconditioned noise predictions: $\\tilde{\\epsilon} = \\epsilon_{uncond} + s \\cdot (\\epsilon_{cond} - \\epsilon_{uncond})$.',
        interactiveVisualType: 'diffusion-denoise',
        videos: [
          {
            id: 'v-diffusion-assemblyai',
            title: 'How Diffusion Models Work from First Principles',
            creator: 'AssemblyAI / DeepLearning.AI',
            category: 'Visual',
            language: 'en',
            languageLabel: 'English',
            duration: '21:10',
            difficulty: 'Advanced',
            youtubeUrl: 'https://www.youtube.com/watch?v=1CIpzeNxIhU',
            verifiedOfficial: true
          }
        ],
        docs: [
          {
            title: 'Hugging Face Diffusers Library Documentation',
            source: 'Hugging Face Diffusers',
            url: 'https://huggingface.co/docs/diffusers',
            summary: 'Comprehensive developer guide to Stable Diffusion, Flux, ControlNet, and LoRA pipelines.'
          }
        ],
        researchPapers: [
          {
            id: 'paper-ddpm',
            title: 'Denoising Diffusion Probabilistic Models (DDPM)',
            authors: 'Jonathan Ho, Ajay Jain, Pieter Abbeel (UC Berkeley)',
            year: 2020,
            problemSolved: 'Training instability, mode collapse, and hyperparameter sensitivity in Generative Adversarial Networks (GANs).',
            coreIdea: 'Showed that diffusion probabilistic models trained with a simple mean-squared error noise prediction objective generate extremely high-quality image samples.',
            howItWorks: 'Trains neural network to predict the added Gaussian noise $\\epsilon$ at arbitrary timestep $t$.',
            whyImportant: 'The seminal paper that established diffusion as the dominant paradigm in visual generative AI.',
            whatChanged: 'Replaced GAN adversarial min-max games with stable regression objectives.',
            arxivUrl: 'https://arxiv.org/abs/2006.11239',
            category: 'Diffusion'
          },
          {
            id: 'paper-latent-diffusion',
            title: 'High-Resolution Image Synthesis with Latent Diffusion Models (Stable Diffusion)',
            authors: 'Robin Rombach, Andreas Blattmann, Dominik Lorenz, Patrick Esser, Björn Ommer',
            year: 2022,
            problemSolved: 'Prohibitive computational cost of running diffusion directly on high-resolution raw pixel space.',
            coreIdea: 'Applied diffusion in the compressed latent space of a pre-trained autoencoder (VAE), reducing spatial dimensions by 8x while preserving perceptual detail.',
            howItWorks: 'Cross-attention layers inside the U-Net inject text embeddings from CLIP to guide the latent denoising trajectory.',
            whyImportant: 'Created Stable Diffusion, democratizing high-res image generation on consumer GPUs.',
            whatChanged: 'Shifted generative visual compute from datacenters to local consumer desktop GPUs.',
            arxivUrl: 'https://arxiv.org/abs/2112.10752',
            category: 'Diffusion'
          }
        ],
        realWorldExample: {
          companyOrProduct: 'Midjourney v6 & Adobe Firefly',
          title: 'Commercial Generative Inpainting & Canvas Expansion',
          description: 'Artists select an object in a photo and type "vintage sunglasses"; the diffusion model preserves unmasked latents while generating coherent reflections and lighting on the replacement item.',
          impact: 'Reduces visual asset creation timelines from hours to seconds.'
        },
        practice: {
          title: 'Calculate Classifier-Free Guidance (CFG) Vector',
          instructions: 'Compute final noise vector given uncond = 0.2, cond = 0.8, and guidance scale s = 7.5.',
          starterContent: 'const uncond = 0.2;\nconst cond = 0.8;\nconst s = 7.5;\nconst guided = uncond + s * (cond - uncond);\nconsole.log({ guided }); // 0.2 + 7.5 * 0.6 = 4.7'
        },
        quiz: {
          id: 'q-diff',
          title: 'Diffusion Mechanics Quiz',
          questions: [
            {
              id: 'q-d-1',
              question: 'Why did Latent Diffusion (Stable Diffusion) revolutionize generative image modeling over pixel-space DDPM?',
              options: [
                'It runs without any neural network',
                'By compressing images into low-dimensional latent space using a VAE before diffusing, it reduced GPU compute requirements by orders of magnitude while preserving photorealistic fidelity',
                'It only generates black and white images',
                'It replaced text prompts with Python code'
              ],
              correctIndex: 1,
              explanation: 'Operating in 64x64 latent space rather than 512x512 pixel space saves immense GPU memory and FLOPS, allowing real-time inference on consumer GPUs.',
              conceptKey: 'Latent Space Efficiency'
            }
          ]
        },
        miniProject: {
          title: 'Interactive Diffusion Step-by-Step Denoising Visualizer',
          objective: 'Build an interactive timeline where users drag a slider from step T=50 down to T=0 to watch Gaussian noise resolve into a crystal-clear generative rendering.',
          deliverables: ['Step slider UI', 'Interpolated canvas renderer', 'CFG scale controller'],
          tips: 'Demonstrate how high CFG adheres to prompt while low CFG introduces abstract hallucination.'
        },
        masterTestCriteria: 'Derive the reverse diffusion step, explain VAE latent compression, and articulate Classifier-Free Guidance.',
        nextRecommendedConceptId: 'c13-finetuning-peft-lora',
        afterThatConceptId: 'c14-genai-memory-systems'
      }
    ]
  },
  {
    levelNumber: 13,
    id: 'level-13-finetuning',
    title: 'LEVEL 13 — GENERATIVE AI FINE-TUNING & PEFT',
    category: 'Fine-Tuning',
    tagline: 'Parameter-Efficient Fine-Tuning (PEFT), LoRA, QLoRA, Quantization, and Adapter Tuning.',
    description: 'Customize foundation models for specialized enterprise domains without paying millions for full-parameter retraining: Low-Rank Adaptation (LoRA), 4-bit Quantized QLoRA, rank sizing, and merge arithmetic.',
    iconName: 'Cpu',
    color: 'emerald',
    difficulty: 'Advanced',
    estimatedHours: 6,
    concepts: [
      {
        id: 'c13-finetuning-peft-lora',
        levelNumber: 13,
        levelTitle: 'LEVEL 13 — Fine-Tuning',
        name: 'Fine-Tuning & Parameter-Efficient LoRA / QLoRA',
        tagline: 'Freeze base model weights and train low-rank matrix pairs $W = W_0 + B \\cdot A$ with 99% less GPU memory.',
        difficulty: 'Advanced',
        estimatedMinutes: 40,
        prerequisites: ['c05-llm-foundation-models', 'c07-post-training-sft-rlhf'],
        category: 'Fine-Tuning',
        whatIsIt: 'LoRA (Low-Rank Adaptation) is a Parameter-Efficient Fine-Tuning (PEFT) technique that freezes pre-trained foundation model weights $W_0 \\in \\mathbb{R}^{d \\times k}$ and injects two small trainable low-rank decomposition matrices $A \\in \\mathbb{R}^{r \\times k}$ and $B \\in \\mathbb{R}^{d \\times r}$ (where rank $r \\ll d$).',
        whyDoesItMatter: 'Full fine-tuning a 70B parameter model requires 800+ GB of GPU VRAM across multiple expensive A100/H100 clusters. QLoRA (4-bit base + LoRA adapters) fine-tunes the same 70B model on a single consumer GPU while matching 99% of full fine-tuning performance.',
        howDoesItWork: 'Forward pass: $h = W_0 x + \\frac{\\alpha}{r} (B A) x$. During training, gradients are computed only for $A$ and $B$, reducing trainable parameters from billions to mere megabytes. For inference, $W = W_0 + \\frac{\\alpha}{r} (B A)$ can be mathematically merged back into the base weights with zero additional latency overhead.',
        interactiveVisualType: 'lora-weights',
        videos: [
          {
            id: 'v-lora-visual',
            title: 'LoRA & QLoRA: Low-Rank Adaptation from Mathematical First Principles',
            creator: 'Umar Jamil',
            category: 'Advanced',
            language: 'en',
            languageLabel: 'English',
            duration: '29:45',
            difficulty: 'Advanced',
            youtubeUrl: 'https://www.youtube.com/watch?v=PXWYUTMt-AU',
            verifiedOfficial: true
          }
        ],
        docs: [
          {
            title: 'Hugging Face PEFT Library Documentation',
            source: 'Hugging Face PEFT',
            url: 'https://huggingface.co/docs/peft/index',
            summary: 'Official guide to integrating LoRA, QLoRA, Prefix Tuning, and AdaLoRA with PyTorch and Transformers.'
          }
        ],
        researchPapers: [
          {
            id: 'paper-lora-hu',
            title: 'LoRA: Low-Rank Adaptation of Large Language Models',
            authors: 'Edward J. Hu, Yelong Shen, Phillip Wallis, Zeyuan Allen-Zhu, Yuanzhi Li, Shean Wang, Lu Wang, Weizhu Chen',
            year: 2021,
            problemSolved: 'Exorbitant memory and storage costs of maintaining full copies of fine-tuned weights per task.',
            coreIdea: 'Hypothesized that weight updates during adaptation have a low "intrinsic dimension", allowing weight delta $\\Delta W$ to be factorized into product of two low-rank matrices $B \\cdot A$.',
            howItWorks: 'Initializes $A$ with Gaussian random noise and $B$ with zeros so $BA = 0$ at start of training.',
            whyImportant: 'The gold standard fine-tuning method across all LLMs, Vision models, and Diffusion architectures.',
            whatChanged: 'Reduced trainable parameters by 10,000x and GPU memory by 3x with zero added inference latency.',
            arxivUrl: 'https://arxiv.org/abs/2106.09685',
            category: 'Fine-Tuning'
          },
          {
            id: 'paper-qlora',
            title: 'QLoRA: Efficient Finetuning of Quantized LLMs',
            authors: 'Tim Dettmers, Artidoro Pagnoni, Ari Holtzman, Luke Zettlemoyer',
            year: 2023,
            problemSolved: 'Inability to fine-tune 33B-65B parameter models on a single standard 24GB or 48GB GPU.',
            coreIdea: 'Backpropagates gradients through a frozen 4-bit NormalFloat (NF4) quantized base model into 16-bit LoRA adapter parameters.',
            howItWorks: 'Introduced NF4 data type, Double Quantization (DQ), and Paged Optimizers to manage memory spikes.',
            whyImportant: 'Allowed individual developers to fine-tune state-of-the-art open models on consumer desktop hardware.',
            whatChanged: 'Lowered the barrier to fine-tuning large models from $100k GPU clusters to a single gaming workstation.',
            arxivUrl: 'https://arxiv.org/abs/2305.14314',
            category: 'Fine-Tuning'
          }
        ],
        realWorldExample: {
          companyOrProduct: 'Legal & Medical Domain Specialists',
          title: 'Domain Adaptation via LoRA Adapters',
          description: 'Deploying a single shared base LLaMA-70B model in memory and dynamically swapping 50MB LoRA adapter files per tenant (e.g. Legal Adapter vs Radiology Adapter).',
          impact: 'Reduces multi-tenant infrastructure hosting costs by 95%.'
        },
        practice: {
          title: 'Calculate LoRA Trainable Parameter Reduction',
          instructions: 'Compute trainable parameters for a 4096 x 4096 weight matrix: Full tuning vs LoRA with rank r = 16.',
          starterContent: 'const d = 4096;\nconst k = 4096;\nconst r = 16;\nconst fullParams = d * k;\nconst loraParams = (d * r) + (r * k);\nconst reductionFactor = (fullParams / loraParams).toFixed(1);\nconsole.log({ fullParams, loraParams, reduction: `${reductionFactor}x fewer parameters` });'
        },
        quiz: {
          id: 'q-lora',
          title: 'LoRA & PEFT Quiz',
          questions: [
            {
              id: 'q-lo-1',
              question: 'Why is Matrix B initialized to all zeros and Matrix A initialized with Gaussian distribution at the start of LoRA training?',
              options: [
                'To make training run faster on GPUs',
                'So that the adapter product delta W = B * A equals zero at step 0, preserving the exact original pre-trained model behavior before gradient updates begin',
                'Because zeros consume less RAM on NVLink',
                'To disable attention heads'
              ],
              correctIndex: 1,
              explanation: 'Initializing B with zeros ensures B*A = 0 at initialization, ensuring the model output starts identical to the base pre-trained model and transitions smoothly during training.',
              conceptKey: 'LoRA Zero Initialization'
            }
          ]
        },
        miniProject: {
          title: 'LoRA Adapter Memory & VRAM Calculator',
          objective: 'Build an interactive tool where engineers select Base Model size (8B, 70B), precision (FP16, INT4), and LoRA Rank (r=8, 16, 64) to display exact VRAM footprint.',
          deliverables: ['VRAM calculation formula', 'Rank parameter chart', 'GPU compatibility indicator'],
          tips: 'Account for optimizer states (AdamW requires 8 bytes per trainable parameter in FP32).'
        },
        masterTestCriteria: 'Master the mathematical formula $h = W_0 x + \\frac{\\alpha}{r} B A x$ and explain NF4 quantization in QLoRA.',
        nextRecommendedConceptId: 'c14-genai-memory-systems',
        afterThatConceptId: 'c15-genai-tools-function-calling'
      }
    ]
  },
  {
    levelNumber: 14,
    id: 'level-14-memory',
    title: 'LEVEL 14 — GENAI MEMORY SYSTEMS',
    category: 'GenAI Memory',
    tagline: 'Conversation Buffer, Summarization Memory, Semantic User Memory, and Long-Term Episodic Recall.',
    description: 'Overcome stateless LLM context limitations: Conversation buffer windows, Recursive summary memory, MemGPT hierarchical OS memory architectures, and vector-backed episodic user profiling.',
    iconName: 'Layers',
    color: 'purple',
    difficulty: 'Intermediate',
    estimatedHours: 5,
    concepts: [
      {
        id: 'c14-genai-memory-systems',
        levelNumber: 14,
        levelTitle: 'LEVEL 14 — Memory',
        name: 'GenAI Memory: Short-Term, Long-Term & Episodic Storage',
        tagline: 'Bridging stateless context windows with persistent, personalized long-term knowledge graphs.',
        difficulty: 'Intermediate',
        estimatedMinutes: 35,
        prerequisites: ['c05-llm-foundation-models', 'c08-rag-knowledge-retrieval'],
        category: 'GenAI Memory',
        whatIsIt: 'LLMs are inherently stateless: every API call starts from zero. GenAI Memory refers to the systems architectures that persist, summarize, retrieve, and inject relevant prior conversational history, user preferences, and episodic facts into future prompt contexts.',
        whyDoesItMatter: 'Without persistent memory, an AI assistant forgets user preferences, previous debugging steps, and past instructions across conversations, breaking continuity and user trust.',
        howDoesItWork: 'Hierarchical Memory Architecture: 1. Working Memory (Active context window: recent messages). 2. Archival Memory (Vector-indexed past dialogues retrieved via similarity). 3. Recall Memory (Key-value facts: `user.preferences.python_version = "3.12"`). Models use MemGPT-style self-editing tool calls (`update_user_memory(key, val)`) to manage their own memory storage.',
        interactiveVisualType: 'memory-graph',
        videos: [
          {
            id: 'v-memgpt-video',
            title: 'MemGPT: Towards LLMs as Operating Systems with Infinite Memory',
            creator: 'UC Berkeley AI Research (Letta)',
            category: 'Advanced',
            language: 'en',
            languageLabel: 'English',
            duration: '24:10',
            difficulty: 'Intermediate',
            youtubeUrl: 'https://www.youtube.com/watch?v=G2fqAlgmoPo',
            verifiedOfficial: true
          }
        ],
        docs: [
          {
            title: 'LangGraph & Letta Memory Systems Architecture',
            source: 'Letta (formerly MemGPT) Documentation',
            url: 'https://docs.letta.com/',
            summary: 'Deep dive into OS-style virtual context management, archival memory, and core memory.'
          }
        ],
        researchPapers: [
          {
            id: 'paper-memgpt',
            title: 'MemGPT: Towards LLMs as Operating Systems',
            authors: 'Charles Packer, Sarah Wooders, Kevin Lin, Vivian Fang, Shishir G. Patil, Joseph E. Gonzalez',
            year: 2023,
            problemSolved: 'Bounded context windows preventing long-term conversational continuity and perpetual agents.',
            coreIdea: 'Treated LLMs like CPUs managing virtual memory: paging information in and out of the active context window via autonomous function calls.',
            howItWorks: 'Provides the model with tool functions to edit its core memory block and query its deep vector archival database.',
            whyImportant: 'Established the OS memory abstraction for long-running autonomous AI agents.',
            whatChanged: 'Enabled perpetual, lifelong conversational agents that maintain continuous personas.',
            arxivUrl: 'https://arxiv.org/abs/2310.08560',
            category: 'Memory'
          }
        ],
        realWorldExample: {
          companyOrProduct: 'ChatGPT Custom Instructions & Memory Feature',
          title: 'Continuous Background User Preference Retention',
          description: 'When you casually mention "I prefer TypeScript over JavaScript and have a dog named Luna", the model runs a background extraction pass and persists structured facts to your permanent profile.',
          impact: 'Personalizes all future conversations across devices automatically.'
        },
        practice: {
          title: 'Implement a Sliding Window Memory Buffer with Summary',
          instructions: 'Write a TypeScript function that keeps the last 4 messages verbatim and triggers an LLM summary pass when history exceeds 10 messages.',
          starterContent: 'interface Message { role: string; content: string; }\nfunction manageMemory(history: Message[], summary: string) {\n  if (history.length > 10) {\n    const toSummarize = history.slice(0, -4);\n    const recent = history.slice(-4);\n    // Summarize older messages into summary string\n    return { recent, updatedSummary: "User asked about TypeScript and cloud deployment." };\n  }\n  return { recent: history, updatedSummary: summary };\n}'
        },
        quiz: {
          id: 'q-memory',
          title: 'Memory Architecture Quiz',
          questions: [
            {
              id: 'q-mem-1',
              question: 'In a MemGPT-style hierarchical memory architecture, what is the role of Core Memory?',
              options: [
                'It is stored on magnetic tapes',
                'It is an always-present scratchpad within the active context window containing essential user facts and persona rules that the agent can read and self-update via function calls',
                'It replaces the GPU VRAM',
                'It only saves credit card details'
              ],
              correctIndex: 1,
              explanation: 'Core memory resides directly inside the active prompt context, allowing the agent to immediately review and update critical persona and user constraints.',
              conceptKey: 'Core Memory in Context'
            }
          ]
        },
        miniProject: {
          title: 'Build an Autonomous User Fact Extraction Memory Engine',
          objective: 'Build a secondary background worker that analyzes user messages, extracts persistent profile facts, and stores them in a local JSON database.',
          deliverables: ['Fact extractor prompt', 'JSON storage manager', 'Context injection middleware'],
          tips: 'Filter out transient conversation noise (e.g. "I am eating lunch right now") from permanent preferences.'
        },
        masterTestCriteria: 'Explain Sliding Window vs Summary vs Archival Vector memory, and implement autonomous memory editing tool schemas.',
        nextRecommendedConceptId: 'c15-genai-tools-function-calling',
        afterThatConceptId: 'c16-genai-evaluation-metrics'
      }
    ]
  },
  {
    levelNumber: 15,
    id: 'level-15-tools',
    title: 'LEVEL 15 — GENAI TOOLS & FUNCTION CALLING',
    category: 'Tools & Function Calling',
    tagline: 'JSON Schema Validation, Deterministic Function Calling, Tool Selection, and Human-in-the-Loop Approval.',
    description: 'Transform language models into active computational actors: JSON Schema tool definitions, constrained decoding, multi-tool orchestration, error recovery, and permission boundaries.',
    iconName: 'Wrench',
    color: 'emerald',
    difficulty: 'Intermediate',
    estimatedHours: 5,
    concepts: [
      {
        id: 'c15-genai-tools-function-calling',
        levelNumber: 15,
        levelTitle: 'LEVEL 15 — Tools',
        name: 'Tools & Structured Function Calling',
        tagline: 'Empowering LLMs to invoke external APIs with guaranteed JSON schema compliance.',
        difficulty: 'Intermediate',
        estimatedMinutes: 35,
        prerequisites: ['c05-llm-foundation-models', 'c06-prompt-engineering-zero-few'],
        category: 'Tools & Function Calling',
        whatIsIt: 'Function Calling is a model capability where developers define external tools using JSON Schemas. When given a user request that requires external computation, the LLM stops text generation and returns a structured JSON payload specifying the exact function name and arguments to invoke.',
        whyDoesItMatter: 'Function calling bridges the gap between probabilistic natural language and deterministic software: querying SQL databases, executing Python calculations, booking flights, modifying cloud resources, and triggering physical hardware actions.',
        howDoesItWork: '1. Tool Declaration: Developer passes tools array with name, description, and JSON schema properties. 2. Model Decision: The LLM analyzes the user prompt and decides whether to output normal text or a tool call: `{"name": "get_weather", "arguments": {"city": "Seattle"}}`. 3. Client Execution: Application calls the actual API and returns the result back to the model as a `tool` role message.',
        interactiveVisualType: 'generic-visualizer',
        videos: [
          {
            id: 'v-function-calling-deeplearning',
            title: 'Functions, Tools and Agents with OpenAI & LangChain',
            creator: 'DeepLearning.AI',
            category: 'Practical',
            language: 'en',
            languageLabel: 'English',
            duration: '58:30',
            difficulty: 'Intermediate',
            youtubeUrl: 'https://www.youtube.com/watch?v=G2fqAlgmoPo',
            verifiedOfficial: true
          }
        ],
        docs: [
          {
            title: 'OpenAI Function Calling Guide & JSON Mode',
            source: 'OpenAI Documentation',
            url: 'https://platform.openai.com/docs/guides/function-calling',
            summary: 'Comprehensive developer guide to structured tool definitions, parallel tool calling, and strict mode.'
          }
        ],
        researchPapers: [
          {
            id: 'paper-toolformer',
            title: 'Toolformer: Language Models Can Teach Themselves to Use Tools',
            authors: 'Timo Schick, Jane Dwivedi-Yu, Roberto Dessì, Roberta Raileanu, Maria Lomeli, Luke Zettlemoyer, et al. (Meta AI)',
            year: 2023,
            problemSolved: 'LLMs failing on basic arithmetic, date checking, and real-time facts.',
            coreIdea: 'Trained a language model to decide which APIs to call, when to call them, what arguments to pass, and how to incorporate the results into future token predictions.',
            howItWorks: 'Self-supervised bootstrapping: generates candidate tool calls, executes them, and retains calls that reduce loss on future tokens.',
            whyImportant: 'Pioneered native tool use in foundation language models.',
            whatChanged: 'Shifted tool integration from brittle regex parsing to native model tokens.',
            arxivUrl: 'https://arxiv.org/abs/2302.04761',
            category: 'Tools'
          }
        ],
        realWorldExample: {
          companyOrProduct: 'Uber / Klarna AI Shopping Assistant',
          title: 'Transactional Checkout via Strict Function Calling',
          description: 'User says "Book an Uber to SFO at 4 PM"; the model parses time, destination, and calls `book_ride(destination="SFO", pickup_time="16:00")` with user confirmation.',
          impact: 'Converts conversational dialogue into secure transactional enterprise execution.'
        },
        practice: {
          title: 'Define a Strict JSON Schema Tool Definition',
          instructions: 'Write a JSON schema for a tool named `search_database` accepting `query` (string) and `limit` (integer 1-50).',
          starterContent: 'const searchTool = {\n  type: "function",\n  function: {\n    name: "search_database",\n    description: "Search corporate knowledge repository for customer documents",\n    parameters: {\n      type: "object",\n      properties: {\n        query: { type: "string", description: "Search query keywords" },\n        limit: { type: "integer", minimum: 1, maximum: 50 }\n      },\n      required: ["query"]\n    }\n  }\n};'
        },
        quiz: {
          id: 'q-tools',
          title: 'Function Calling Mechanics Quiz',
          questions: [
            {
              id: 'q-tl-1',
              question: 'Does the LLM itself execute the external API code when it generates a function call?',
              options: [
                'Yes, the LLM runs the Python script inside its neural weights',
                'No, the LLM generates a structured JSON payload containing the function name and parameters; the developer application client executes the code and returns the result to the model',
                'Yes, via WebAssembly compiled into the attention layers',
                'Only when temperature is 0'
              ],
              correctIndex: 1,
              explanation: 'The LLM is purely a reasoning generator: it outputs the structured JSON arguments. The host application executes the real-world network or database call and feeds the output back.',
              conceptKey: 'Tool Execution Boundaries'
            }
          ]
        },
        miniProject: {
          title: 'Build a Multi-Tool Financial Calculator Agent',
          objective: 'Provide an LLM with 3 tools (`calculate_mortgage`, `fetch_stock_price`, `convert_currency`) and handle end-to-end tool execution.',
          deliverables: ['Tool schemas', 'API execution dispatcher', 'Conversational summary handler'],
          tips: 'Implement a human approval prompt before executing any simulated money transfer tool.'
        },
        masterTestCriteria: 'Write valid JSON Schema tool specifications, handle parallel tool calling, and manage execution errors gracefully.',
        nextRecommendedConceptId: 'c16-genai-evaluation-metrics',
        afterThatConceptId: 'c17-genai-safety-guardrails'
      }
    ]
  }
];
