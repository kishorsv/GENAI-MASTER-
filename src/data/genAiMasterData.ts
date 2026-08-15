import { GenAiLevel, GenAiConcept } from '../types';
import { GENAI_LEVELS_1_TO_5 } from './genAiConceptsLevel1to5';
import { GENAI_LEVELS_6_TO_10 } from './genAiConceptsLevel6to10';
import { GENAI_LEVELS_11_TO_15 } from './genAiConceptsLevel11to15';
import { GENAI_LEVELS_16_TO_19 } from './genAiConceptsLevel16to19';

export const ALL_GENAI_LEVELS: GenAiLevel[] = [
  ...GENAI_LEVELS_1_TO_5,
  ...GENAI_LEVELS_6_TO_10,
  ...GENAI_LEVELS_11_TO_15,
  ...GENAI_LEVELS_16_TO_19
];

export const ALL_GENAI_CONCEPTS: GenAiConcept[] = ALL_GENAI_LEVELS.flatMap(l => l.concepts);

export const CONCEPTS_BY_ID: Record<string, GenAiConcept> = ALL_GENAI_CONCEPTS.reduce((acc, c) => {
  acc[c.id] = c;
  return acc;
}, {} as Record<string, GenAiConcept>);

export function getConceptById(id: string): GenAiConcept | undefined {
  return CONCEPTS_BY_ID[id] || ALL_GENAI_CONCEPTS[0];
}

export function getNextConcept(currentId: string): GenAiConcept | undefined {
  const current = getConceptById(currentId);
  if (!current) return ALL_GENAI_CONCEPTS[0];
  if (current.nextRecommendedConceptId && CONCEPTS_BY_ID[current.nextRecommendedConceptId]) {
    return CONCEPTS_BY_ID[current.nextRecommendedConceptId];
  }
  const currentIndex = ALL_GENAI_CONCEPTS.findIndex(c => c.id === currentId);
  if (currentIndex >= 0 && currentIndex < ALL_GENAI_CONCEPTS.length - 1) {
    return ALL_GENAI_CONCEPTS[currentIndex + 1];
  }
  return undefined;
}

export function checkPrerequisitesStatus(
  conceptId: string,
  completedConceptIds: string[]
): {
  isReady: boolean;
  missingPrerequisites: GenAiConcept[];
  satisfiedPrerequisites: GenAiConcept[];
} {
  const concept = getConceptById(conceptId);
  if (!concept || !concept.prerequisites || concept.prerequisites.length === 0) {
    return { isReady: true, missingPrerequisites: [], satisfiedPrerequisites: [] };
  }

  const missing: GenAiConcept[] = [];
  const satisfied: GenAiConcept[] = [];

  for (const prereqId of concept.prerequisites) {
    const prereqConcept = getConceptById(prereqId);
    if (prereqConcept) {
      if (completedConceptIds.includes(prereqId)) {
        satisfied.push(prereqConcept);
      } else {
        missing.push(prereqConcept);
      }
    }
  }

  return {
    isReady: missing.length === 0,
    missingPrerequisites: missing,
    satisfiedPrerequisites: satisfied
  };
}

export interface GenAiRoadmapStats {
  totalLevels: number;
  totalConcepts: number;
  totalEstimatedHours: number;
  totalVideos: number;
  totalPapers: number;
}

export function getPlatformStats(): GenAiRoadmapStats {
  const totalLevels = ALL_GENAI_LEVELS.length;
  const totalConcepts = ALL_GENAI_CONCEPTS.length;
  const totalEstimatedHours = ALL_GENAI_LEVELS.reduce((sum, l) => sum + l.estimatedHours, 0);
  const totalVideos = ALL_GENAI_CONCEPTS.reduce((sum, c) => sum + c.videos.length, 0);
  const totalPapers = ALL_GENAI_CONCEPTS.reduce((sum, c) => sum + c.researchPapers.length, 0);

  return {
    totalLevels,
    totalConcepts,
    totalEstimatedHours,
    totalVideos,
    totalPapers
  };
}
