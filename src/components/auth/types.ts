import { UserProfile } from '../../types';

export type AuthMode = 'login' | 'signup' | 'forgot_password' | 'verify_email' | 'reset_password' | 'success';

export interface AuthState {
  mode: AuthMode;
  email: string;
  name?: string;
  role?: string;
  specialization?: string;
  verificationCode?: string;
  rememberMe: boolean;
}

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  role: string;
  level: number;
  xp: number;
  streakDays: number;
  specialization: string;
  badge: string;
  description: string;
}

export const DEMO_USERS: DemoUser[] = [
  {
    id: 'usr-alex-architect',
    name: 'Alex Thorne',
    email: 'alex.thorne@frontier.ai',
    role: 'AI Systems Architect Fellow',
    level: 4,
    xp: 1450,
    streakDays: 14,
    specialization: 'Large-Scale Transformers & High-Throughput Inference',
    badge: '⚡ Attention Architect',
    description: 'Level 04 Fellow with completed Attention, Embeddings, and RAG tracks.'
  },
  {
    id: 'usr-elena-research',
    name: 'Dr. Elena Rostova',
    email: 'elena.rostova@frontier.ai',
    role: 'Principal Research Scientist',
    level: 8,
    xp: 3200,
    streakDays: 28,
    specialization: 'Post-Training, DPO & Reasoning Distillation',
    badge: '🔬 Research Pioneer',
    description: 'Frontier AI researcher mastering test-time compute & latent attention.'
  },
  {
    id: 'usr-marcus-agents',
    name: 'Marcus Chen',
    email: 'marcus.chen@frontier.ai',
    role: 'Autonomous Agent Engineer',
    level: 6,
    xp: 2400,
    streakDays: 21,
    specialization: 'ReAct Trajectories, Multi-Agent Swarms & Tool Calling',
    badge: '🤖 Agent Sovereign',
    description: 'Specialist in dynamic plan execution, vector memory, and function routing.'
  },
  {
    id: 'usr-fresh-learner',
    name: 'Sophia Vance',
    email: 'sophia.vance@frontier.ai',
    role: 'AI Systems Engineer in Training',
    level: 1,
    xp: 100,
    streakDays: 1,
    specialization: 'Foundations & Mathematical Principles of GenAI',
    badge: '🌱 Fresh Fellow',
    description: 'Enrolled explorer starting Level 01 Tokenization & Probability fundamentals.'
  }
];

export const SPECIALIZATIONS = [
  {
    id: 'ai-systems',
    title: 'AI Systems Architect',
    desc: 'Transformers, distributed inference, custom KV caches, and latency optimization.'
  },
  {
    id: 'research-scientist',
    title: 'Foundations & Research Scientist',
    desc: 'Mathematical derivations, architectural breakthroughs, and arXiv landmark implementations.'
  },
  {
    id: 'agent-engineer',
    title: 'Autonomous Agent Engineer',
    desc: 'ReAct loops, tree-of-thought, memory graphs, and multi-agent coordination.'
  },
  {
    id: 'fullstack-genai',
    title: 'Production RAG & Full-Stack GenAI',
    desc: 'Hybrid vector search, Reciprocal Rank Fusion, evaluations, and enterprise deployments.'
  }
];
