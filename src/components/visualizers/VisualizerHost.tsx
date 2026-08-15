import React from 'react';
import { TokenSamplingVisualizer } from './TokenSamplingVisualizer';
import { AttentionFlowVisualizer } from './AttentionFlowVisualizer';
import { EmbeddingsSpaceVisualizer } from './EmbeddingsSpaceVisualizer';
import { RagPipelineVisualizer } from './RagPipelineVisualizer';
import { AgentLoopVisualizer } from './AgentLoopVisualizer';
import { DiffusionDenoiseVisualizer } from './DiffusionDenoiseVisualizer';
import { PromptPlaygroundVisualizer } from './PromptPlaygroundVisualizer';
import { LoraWeightsVisualizer } from './LoraWeightsVisualizer';
import { ReasoningTraceVisualizer } from './ReasoningTraceVisualizer';

interface VisualizerHostProps {
  type: string;
  conceptName: string;
}

export const VisualizerHost: React.FC<VisualizerHostProps> = ({ type, conceptName }) => {
  switch (type) {
    case 'token-sampling':
      return <TokenSamplingVisualizer />;
    case 'attention-flow':
      return <AttentionFlowVisualizer />;
    case 'embeddings-3d':
      return <EmbeddingsSpaceVisualizer />;
    case 'rag-pipeline':
      return <RagPipelineVisualizer />;
    case 'agent-loop':
      return <AgentLoopVisualizer />;
    case 'diffusion-denoise':
      return <DiffusionDenoiseVisualizer />;
    case 'prompt-playground':
      return <PromptPlaygroundVisualizer />;
    case 'lora-weights':
      return <LoraWeightsVisualizer />;
    case 'reasoning-trace':
      return <ReasoningTraceVisualizer />;
    case 'vector-db-ann':
      return <EmbeddingsSpaceVisualizer />;
    case 'safety-guardrails':
      return <PromptPlaygroundVisualizer />;
    default:
      return <TokenSamplingVisualizer />;
  }
};
