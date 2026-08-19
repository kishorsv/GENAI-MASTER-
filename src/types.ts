export type DifficultyLevel = 
  | 'Beginner' 
  | 'Intermediate' 
  | 'Advanced' 
  | 'Master'
  | string;

export type GenAiLevelCategory =
  | 'Fundamentals'
  | 'Core GenAI'
  | 'Embeddings'
  | 'Transformers'
  | 'LLMs'
  | 'Prompt Engineering'
  | 'Post-Training'
  | 'RAG'
  | 'Vector Databases'
  | 'AI Agents'
  | 'Multimodal GenAI'
  | 'Diffusion Models'
  | 'Fine-Tuning'
  | 'GenAI Memory'
  | 'Tools & Function Calling'
  | 'GenAI Evaluation'
  | 'GenAI Safety'
  | 'Advanced GenAI'
  | 'GenAI Research'
  | string;

export interface GenAiVideoResource {
  id: string;
  videoId?: string;
  title: string;
  creator: string;
  channel?: string;
  category: 'Beginner' | 'Visual' | 'Practical' | 'Technical' | 'Advanced' | 'Research' | string;
  language: string;
  languageLabel: string;
  duration: string;
  difficulty: DifficultyLevel;
  youtubeUrl: string;
  thumbnail?: string;
  verifiedOfficial?: boolean;
  verified?: boolean;
  description?: string;
  topicsCovered?: string[];
  relevanceScore?: number; // e.g. 98 -> 98% Match
  relevanceStars?: number; // e.g. 5
  alsoCovers?: string[];
  source?: string;
  searchQueryFallback?: string;
  conceptId?: string;
  moduleId?: string;
}

export interface GenAiDocResource {
  title: string;
  source: string;
  url: string;
  summary: string;
  official?: boolean;
}

export interface GenAiResearchBreakdown {
  id: string;
  title: string;
  authors: string;
  year: number;
  problemSolved: string;
  coreIdea: string;
  howItWorks: string;
  whyImportant: string;
  whatChanged: string;
  arxivUrl: string;
  category: string;
}

export interface GenAiQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  conceptKey?: string;
  topic?: string;
}

export interface GenAiConcept {
  id: string;
  levelNumber: number;
  levelTitle: string;
  name: string;
  tagline: string;
  difficulty: DifficultyLevel;
  estimatedMinutes: number;
  prerequisites: string[];
  category: GenAiLevelCategory;
  
  whatIsIt: string;
  whyDoesItMatter: string;
  howDoesItWork: string;
  
  interactiveVisualType: 
    | 'token-sampling'
    | 'embeddings-3d'
    | 'attention-flow'
    | 'rag-pipeline'
    | 'agent-loop'
    | 'diffusion-denoise'
    | 'prompt-playground'
    | 'memory-graph'
    | 'lora-weights'
    | 'reasoning-trace'
    | 'vector-db-ann'
    | 'safety-guardrails'
    | 'generic-visualizer'
    | string;
  
  videos: GenAiVideoResource[];
  docs: GenAiDocResource[];
  researchPapers: GenAiResearchBreakdown[];
  
  realWorldExample: {
    companyOrProduct: string;
    title: string;
    description: string;
    impact: string;
  };
  
  practice: {
    title: string;
    instructions: string;
    starterContent?: string;
    solutionContent?: string;
    promptExercise?: {
      systemPrompt: string;
      userPrompt: string;
      expectedTechnique: string;
      hint: string;
    };
  };
  
  quiz: {
    id: string;
    title: string;
    questions: GenAiQuizQuestion[];
  };
  
  miniProject: {
    title: string;
    objective: string;
    deliverables: string[];
    tips: string;
  };
  
  masterTestCriteria: string;
  nextRecommendedConceptId: string;
  afterThatConceptId?: string;
}

export interface GenAiLevel {
  levelNumber: number;
  id: string;
  title: string;
  category: GenAiLevelCategory;
  tagline: string;
  description: string;
  iconName: string;
  color: string;
  difficulty: DifficultyLevel;
  estimatedHours: number;
  concepts: GenAiConcept[];
}

export interface Certificate {
  id: string;
  title: string;
  courseName: string;
  recipientName: string;
  issueDate: string;
  verificationCode: string;
  skills: string[];
  track: string;
}

export type VideoWatchStatus = 'not_watched' | 'in_progress' | 'watched';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: string;
  country?: string;
  language?: string;
  selectedLanguage?: string;
  goal?: string;
  xp: number;
  level: number;
  streakDays: number;
  lastActiveDate: string;
  completedConceptIds?: string[];
  completedLessonIds?: string[];
  completedProjectIds?: string[];
  projectTasksStatus?: Record<string, boolean>;
  quizScores: Record<string, number>;
  masteredTestIds?: string[];
  bookmarks: string[];
  bookmarkedVideoIds?: string[];
  watchedVideos?: Record<string, VideoWatchStatus>;
  videoWatchHistory?: Record<string, { status: VideoWatchStatus; conceptId?: string; updatedAt: string }>;
  currentConceptId?: string;
  certificates?: Certificate[];
  unlockedBadges?: string[];
  learningSequenceMode?: 'standard' | 'adaptive' | 'fast-track' | 'research-heavy' | 'production-heavy';
}

export interface ChatMessage {
  id?: string;
  sender?: 'user' | 'assistant';
  role?: 'user' | 'assistant' | 'system';
  content?: string;
  text?: string;
  timestamp: string;
  relatedConceptId?: string;
}

export type AiTutorPersona = string | {
  id: string;
  name: string;
  title: string;
  specialty?: string;
  avatar?: string;
  systemPrompt?: string;
  expertise?: string[];
  description?: string;
  systemRole?: string;
};

export interface InterviewQuestion {
  id: string;
  category?: string;
  topic?: string;
  role?: string;
  difficulty: DifficultyLevel;
  question: string;
  hints?: string[];
  keyConceptsExpected?: string[];
  idealAnswerKeyPoints?: string[];
  codeSnippet?: string;
  commonPitfalls?: string[];
}

export interface ResearchPaper {
  id: string;
  title: string;
  authors: string;
  year: number;
  topic?: string;
  category?: string;
  difficulty?: DifficultyLevel;
  abstract?: string;
  arxivId?: string;
  pdfUrl?: string;
  arxivUrl?: string;
  githubUrl?: string;
  summary?: string;
  keyContributions?: string[];
  technicalBreakthrough?: string;
  whyItMatters?: string;
  keyTakeaway?: string;
  codeSnippet?: string;
}

export interface ProjectTask {
  id: string;
  title: string;
  description?: string;
  detail?: string;
  acceptanceCriteria?: string;
}

export interface Project {
  id: string;
  title: string;
  tagline?: string;
  category: string;
  difficulty: DifficultyLevel;
  estimatedHours: number;
  description: string;
  architecture?: string;
  solutionOverview?: string;
  starterRepositoryUrl?: string;
  githubUrl?: string;
  githubRepoUrl?: string;
  techStack?: string[];
  starterCode?: string;
  tasks: ProjectTask[];
}

export type ModuleCategory = GenAiLevelCategory;

export interface Lesson {
  id: string;
  moduleId?: string;
  order?: number;
  title: string;
  summary?: string;
  difficulty?: DifficultyLevel;
  videoUrl?: string;
  videoTitle?: string;
  videoAuthor?: string;
  learningObjectives?: string[];
  interactiveToolId?: string;
  starterCode?: string;
  solutionCode?: string;
  resources?: any[];
  practiceChallenge?: any;
  durationMinutes?: number;
  xp?: number;
  content: string;
  codeSnippets?: { title: string; code: string; language: string }[];
  takeaways?: string[];
}

export interface Module {
  id: string;
  number?: number;
  levelNumber?: number;
  title: string;
  category: string;
  difficulty: DifficultyLevel;
  estimatedHours: number;
  description: string;
  tagline: string;
  iconName?: string;
  color?: string;
  lessonsCount?: number;
  projectsCount?: number;
  lessons: Lesson[];
  quiz?: {
    id: string;
    moduleId?: string;
    title: string;
    questions: GenAiQuizQuestion[];
  };
}

export interface AdaptiveLearningPath {
  id?: string;
  name?: string;
  roleTitle?: string;
  targetRole?: string;
  mode?: string;
  readinessScore?: number;
  rationale?: string;
  strengths?: string[];
  knowledgeGaps?: string[];
  nextRecommendedModuleId?: string;
  nextMilestoneGoal?: string;
  weeklyTargetXp?: number;
  recommendedSequence?: any[];
  categoryMasteries?: any;
  description?: string;
  conceptIds?: string[];
  generatedAt?: string;
  estimatedWeeks?: number;
  keyFocusAreas?: string[];
  milestones?: any[];
  recommendations?: any[];
}

export interface AiExplanationPayload {
  language: string;
  languageName: string;
  conceptName: string;
  simpleExplanation: string;
  analogyOrExample: string;
  keyTechnicalTerms: { term: string; explanation: string }[];
  summary: string;
  quickCheckQuestion: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export interface AiExplanationPayload {
  language: string;
  languageName: string;
  conceptName: string;
  simpleExplanation: string;
  analogyOrExample: string;
  keyTechnicalTerms: { term: string; explanation: string }[];
  summary: string;
  quickCheckQuestion: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}
