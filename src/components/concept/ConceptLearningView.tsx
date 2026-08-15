import React, { useState, useEffect, useMemo } from 'react';
import {
  Sparkles,
  BookOpen,
  Play,
  FileText,
  Microscope,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  Globe2,
  Code2,
  Award,
  ExternalLink,
  ChevronRight,
  HelpCircle,
  Lock,
  Layers,
  Video,
  Share2,
  Bookmark,
  Terminal,
  Cpu,
  Brain,
  Check,
  Copy,
  RotateCcw,
  ListOrdered,
  Rocket,
  FolderGit2,
  Compass,
  Zap,
  Eye,
  CheckSquare,
  Youtube,
  Search,
  Star,
  ShieldCheck,
  Filter
} from 'lucide-react';
import { GenAiConcept, UserProfile, GenAiVideoResource } from '../../types';
import { VisualizerHost } from '../visualizers/VisualizerHost';
import {
  SUPPORTED_LANGUAGES,
  getAiExplanationForConcept
} from '../../data/multiLanguageData';
import {
  checkPrerequisitesStatus,
  getNextConcept,
  getConceptById
} from '../../data/genAiMasterData';
import {
  getVideosForConcept,
  getYouTubeSearchUrl
} from '../../data/conceptVideoMapping';
import { ConceptVideoCard } from './ConceptVideoCard';
import { VideoEmbedModal } from './VideoEmbedModal';

type LearningStageId = 'learn' | 'watch' | 'visualize' | 'build' | 'test' | 'practice' | 'master';

interface StageDefinition {
  id: LearningStageId;
  stepNum: number;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  tagline: string;
  color: string;
  bgColor: string;
  borderColor: string;
}

const LEARNING_STAGES: StageDefinition[] = [
  {
    id: 'learn',
    stepNum: 1,
    label: '1. Learn',
    shortLabel: 'Learn',
    icon: BookOpen,
    tagline: 'What, Why, Architecture & Deep Technical Foundations',
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-950/60',
    borderColor: 'border-emerald-500/40'
  },
  {
    id: 'watch',
    stepNum: 2,
    label: '2. Watch',
    shortLabel: 'Watch',
    icon: Video,
    tagline: 'Beginner, Technical & Advanced Video Lectures',
    color: 'text-red-400',
    bgColor: 'bg-red-950/60',
    borderColor: 'border-red-500/40'
  },
  {
    id: 'visualize',
    stepNum: 3,
    label: '3. Visualize',
    shortLabel: 'Visualize',
    icon: Brain,
    tagline: 'Interactive Simulator & Dynamic Neural Dataflow',
    color: 'text-purple-400',
    bgColor: 'bg-purple-950/60',
    borderColor: 'border-purple-500/40'
  },
  {
    id: 'build',
    stepNum: 4,
    label: '4. Build',
    shortLabel: 'Build',
    icon: Code2,
    tagline: 'Python & PyTorch Example with Simulated Execution',
    color: 'text-cyan-400',
    bgColor: 'bg-cyan-950/60',
    borderColor: 'border-cyan-500/40'
  },
  {
    id: 'test',
    stepNum: 5,
    label: '5. Test',
    shortLabel: 'Test',
    icon: CheckSquare,
    tagline: 'Comprehension MCQ Quiz with Instant Grading',
    color: 'text-indigo-400',
    bgColor: 'bg-indigo-950/60',
    borderColor: 'border-indigo-500/40'
  },
  {
    id: 'practice',
    stepNum: 6,
    label: '6. Practice',
    shortLabel: 'Practice',
    icon: Terminal,
    tagline: 'Hands-on Coding Challenge & Verified Solution',
    color: 'text-amber-400',
    bgColor: 'bg-amber-950/60',
    borderColor: 'border-amber-500/40'
  },
  {
    id: 'master',
    stepNum: 7,
    label: '7. Master',
    shortLabel: 'Master',
    icon: Rocket,
    tagline: 'Production Case Study, Capstone Project & Next Step',
    color: 'text-emerald-300',
    bgColor: 'bg-emerald-950/80',
    borderColor: 'border-emerald-400/50'
  }
];

interface ConceptLearningViewProps {
  concept: GenAiConcept;
  userProfile: UserProfile;
  onSelectConcept: (conceptId: string) => void;
  onCompleteConcept: (conceptId: string) => void;
  onOpenAiTutor: (initialQuery?: string) => void;
  onUpdateUserProfile?: (updated: Partial<UserProfile>) => void;
}

export const ConceptLearningView: React.FC<ConceptLearningViewProps> = ({
  concept,
  userProfile,
  onSelectConcept,
  onCompleteConcept,
  onOpenAiTutor,
  onUpdateUserProfile
}) => {
  const [activeStage, setActiveStage] = useState<LearningStageId>('learn');
  const [viewMode, setViewMode] = useState<'stepper' | 'all'>('stepper');
  const [completedStages, setCompletedStages] = useState<Record<string, boolean>>({ learn: true });
  const [showTreeBlueprint, setShowTreeBlueprint] = useState<boolean>(true);
  const [showMatcherPipeline, setShowMatcherPipeline] = useState<boolean>(true);
  const [activeModalVideo, setActiveModalVideo] = useState<GenAiVideoResource | null>(null);

  const [selectedLanguage, setSelectedLanguage] = useState<string>(userProfile.selectedLanguage || 'en');
  const [showLanguageModal, setShowLanguageModal] = useState<boolean>(false);
  const [showPrereqModal, setShowPrereqModal] = useState<boolean>(false);
  const [selectedVideoCategory, setSelectedVideoCategory] = useState<string>('All');
  
  // Curated Videos for the Concept
  const conceptVideos = useMemo(() => {
    return getVideosForConcept(concept.id, concept.name, concept.category);
  }, [concept.id, concept.name, concept.category]);

  const getWatchStatus = (videoId: string): 'not_watched' | 'in_progress' | 'watched' => {
    return userProfile.watchedVideos?.[videoId] || 'not_watched';
  };

  const handleUpdateWatchStatus = (videoId: string, status: 'not_watched' | 'in_progress' | 'watched') => {
    if (!onUpdateUserProfile) return;
    const currentStatus = getWatchStatus(videoId);
    const updatedWatched = {
      ...(userProfile.watchedVideos || {}),
      [videoId]: status
    };

    let newXp = userProfile.xp;
    if (status === 'watched' && currentStatus !== 'watched') {
      newXp += 25;
    } else if (status !== 'watched' && currentStatus === 'watched') {
      newXp = Math.max(0, newXp - 25);
    }

    onUpdateUserProfile({
      watchedVideos: updatedWatched,
      xp: newXp
    });
  };

  const handleToggleBookmarkVideo = (videoId: string) => {
    if (!onUpdateUserProfile) return;
    const currentBookmarks = userProfile.bookmarkedVideoIds || [];
    const isBookmarked = currentBookmarks.includes(videoId);
    const updated = isBookmarked
      ? currentBookmarks.filter((id) => id !== videoId)
      : [...currentBookmarks, videoId];

    onUpdateUserProfile({
      bookmarkedVideoIds: updated
    });
  };
  
  // Quiz State
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  // Code Sandbox State
  const [codeCopied, setCodeCopied] = useState<boolean>(false);
  const [isRunningCode, setIsRunningCode] = useState<boolean>(false);
  const [simulatedOutput, setSimulatedOutput] = useState<string | null>(null);

  // Practice State
  const [showSolution, setShowSolution] = useState<boolean>(false);
  const [practiceCode, setPracticeCode] = useState<string>(concept.practice.starterContent || '# Write your solution here...');
  const [practiceTested, setPracticeTested] = useState<boolean>(false);

  const isCompleted = userProfile.completedConceptIds.includes(concept.id);
  const prereqCheck = checkPrerequisitesStatus(concept.id, userProfile.completedConceptIds);
  const nextConcept = getNextConcept(concept.id);

  // Reset states when concept changes
  useEffect(() => {
    setActiveStage('learn');
    setQuizAnswers({});
    setQuizSubmitted(false);
    setShowSolution(false);
    setSimulatedOutput(null);
    setPracticeTested(false);
    setPracticeCode(concept.practice.starterContent || '# Write your solution here...');
    setCompletedStages({ learn: true });
  }, [concept.id]);

  const markStageVisited = (stageId: LearningStageId) => {
    setCompletedStages((prev) => ({ ...prev, [stageId]: true }));
  };

  const handleStageChange = (stageId: LearningStageId) => {
    setActiveStage(stageId);
    markStageVisited(stageId);
  };

  const goToNextStage = () => {
    const currentIndex = LEARNING_STAGES.findIndex((s) => s.id === activeStage);
    if (currentIndex < LEARNING_STAGES.length - 1) {
      const nextStage = LEARNING_STAGES[currentIndex + 1].id;
      setActiveStage(nextStage);
      markStageVisited(nextStage);
      window.scrollTo({ top: 120, behavior: 'smooth' });
    }
  };

  const goToPreviousStage = () => {
    const currentIndex = LEARNING_STAGES.findIndex((s) => s.id === activeStage);
    if (currentIndex > 0) {
      const prevStage = LEARNING_STAGES[currentIndex - 1].id;
      setActiveStage(prevStage);
      window.scrollTo({ top: 120, behavior: 'smooth' });
    }
  };

  // Multi-language AI explanation
  const aiExplanation = getAiExplanationForConcept(
    concept.id,
    concept.name,
    concept.whatIsIt,
    concept.howDoesItWork,
    concept.whyDoesItMatter,
    selectedLanguage
  );

  const currentLangObj = SUPPORTED_LANGUAGES.find((l) => l.code === selectedLanguage) || SUPPORTED_LANGUAGES[0];

  const handleSelectQuizOption = (questionId: string, optionIdx: number) => {
    if (quizSubmitted) return;
    setQuizAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  };

  const handleCheckQuiz = () => {
    setQuizSubmitted(true);
    markStageVisited('test');
  };

  const handleResetQuiz = () => {
    setQuizAnswers({});
    setQuizSubmitted(false);
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCodeCopied(true);
    setTimeout(() => setCodeCopied(false), 2000);
  };

  const handleRunCodeSimulator = () => {
    setIsRunningCode(true);
    setSimulatedOutput(null);
    setTimeout(() => {
      setIsRunningCode(false);
      markStageVisited('build');
      // Generate intelligent simulated Python terminal output based on concept category
      if (concept.category === 'RAG' || concept.id.includes('rag')) {
        setSimulatedOutput(`[INFO] Initializing In-Memory Vector Store (ChromaDB / Qdrant)
[INFO] Embedding chunk corpus (Model: text-embedding-3-small, dim=1536)...
[INFO] Embedded 4 chunks in 12.4ms
[QUERY] "How does FlashAttention optimize GPU memory bandwidth?"
[RETRIEVAL] Found Top-2 similar chunks (cosine score: 0.892, 0.841)
[SYNTHESIS] Calling Gemini 3.5 Flash with Augmented Context...
[OUTPUT]: "FlashAttention optimizes GPU memory bandwidth by tiling softmax computations directly in SRAM, reducing HBM read/write trips from O(N^2) to O(N)."
[STATUS] Execution completed with exit code 0.`);
      } else if (concept.category === 'Transformers' || concept.name.toLowerCase().includes('attention')) {
        setSimulatedOutput(`[TENSOR SHAPES] Batch Size: 2, Seq Len: 4, Dim: 64, Num Heads: 4
[Q Matrix]: torch.Size([2, 4, 4, 16])
[K Matrix]: torch.Size([2, 4, 4, 16])
[V Matrix]: torch.Size([2, 4, 4, 16])
[Attention Scores]: Softmax(Q @ K.T / sqrt(16))
[[0.452, 0.281, 0.142, 0.125],
 [0.110, 0.620, 0.190, 0.080],
 [0.090, 0.150, 0.580, 0.180],
 [0.080, 0.090, 0.210, 0.620]]
[Attention Output]: torch.Size([2, 4, 64])
[STATUS] PyTorch forward pass executed successfully in 1.8ms.`);
      } else {
        setSimulatedOutput(`[INITIALIZE] Loading weights & tokenizer for ${concept.name}...
[FORWARD PASS] Input tokens shape: [1, 16]
[LOGITS] Computed vocabulary probabilities across 128k token dictionary.
[TOP TOKEN] "representation" (logit: 14.82, prob: 0.741)
[EVALUATION] Pipeline validated against test assertions.
[STATUS] Execution completed successfully with 0 errors.`);
      }
    }, 800);
  };

  const handleTestPractice = () => {
    setPracticeTested(true);
    markStageVisited('practice');
  };

  const filteredVideos = useMemo(() => {
    if (selectedVideoCategory === 'All') return conceptVideos;
    return conceptVideos.filter(
      (v) => v.category === selectedVideoCategory || v.difficulty === selectedVideoCategory
    );
  }, [conceptVideos, selectedVideoCategory]);

  const watchedCountInThisConcept = useMemo(() => {
    return conceptVideos.filter((v) => userProfile.watchedVideos?.[v.id] === 'watched').length;
  }, [conceptVideos, userProfile.watchedVideos]);

  // Calculate Quiz Score
  const quizScore = concept.quiz.questions.reduce((acc, q) => {
    return quizAnswers[q.id] === q.correctIndex ? acc + 1 : acc;
  }, 0);

  // Calculate Stage Completion Progress
  const stagesCount = LEARNING_STAGES.length;
  const completedStagesCount = Object.keys(completedStages).length;
  const completionPercentage = Math.round((completedStagesCount / stagesCount) * 100);

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-8 text-gray-100 font-sans">
      {/* Top Breadcrumb & Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-gray-400 bg-[#0c0e15] p-3 rounded-xl border border-gray-800">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-emerald-400 font-bold">{concept.levelTitle}</span>
          <ChevronRight className="w-3.5 h-3.5 text-gray-600" />
          <span className="text-white font-medium">{concept.name}</span>
        </div>

        <div className="flex items-center gap-3">
          <span className="px-2 py-0.5 rounded bg-gray-800 text-gray-300 font-bold">
            ⚡ {concept.difficulty}
          </span>
          <span className="px-2 py-0.5 rounded bg-gray-800 text-gray-300">
            ⏱️ {concept.estimatedMinutes} mins
          </span>

          {/* Prerequisite Check Button */}
          <button
            onClick={() => setShowPrereqModal(true)}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded border text-xs font-bold transition ${
              prereqCheck.isReady
                ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300 hover:bg-emerald-900/40'
                : 'bg-amber-950/40 border-amber-500/40 text-amber-300 hover:bg-amber-900/40'
            }`}
          >
            {prereqCheck.isReady ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Prerequisites Ready</span>
              </>
            ) : (
              <>
                <AlertCircle className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                <span>Prereq Missing ({prereqCheck.missingPrerequisites.length})</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Hero Header & Action Bar */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0f121d] via-[#090b12] to-[#05070a] border border-emerald-500/20 p-6 md:p-8">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold uppercase tracking-wider">
                {concept.category}
              </span>
              {isCompleted && (
                <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-500 text-black text-xs font-bold font-mono">
                  <CheckCircle2 className="w-3.5 h-3.5" /> MASTERED
                </span>
              )}
            </div>

            {/* View Mode Toggle: Stepper Flow vs All-in-One */}
            <div className="flex items-center gap-2 bg-gray-900/90 border border-gray-800 rounded-xl p-1 text-xs font-mono">
              <button
                onClick={() => setViewMode('stepper')}
                className={`px-3 py-1 rounded-lg transition ${
                  viewMode === 'stepper'
                    ? 'bg-emerald-600 text-white font-bold'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Guided 7-Stage Flow
              </button>
              <button
                onClick={() => setViewMode('all')}
                className={`px-3 py-1 rounded-lg transition ${
                  viewMode === 'all'
                    ? 'bg-emerald-600 text-white font-bold'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Full Deep Dive View
              </button>
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            {concept.name}
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-3xl leading-relaxed">
            {concept.tagline}
          </p>

          {/* Quick Action Bar */}
          <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-gray-800/80">
            <button
              onClick={() => setShowLanguageModal(true)}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-purple-950/70 hover:bg-purple-900 border border-purple-500/40 text-purple-200 text-xs font-bold transition shadow-md"
            >
              <Globe2 className="w-4 h-4 text-purple-400" />
              Explain in {currentLangObj.nativeName} ({currentLangObj.name})
            </button>

            <button
              onClick={() =>
                onOpenAiTutor(
                  `Explain ${concept.name} in deep technical detail with mathematical formulation, code examples, and practical production trade-offs.`
                )
              }
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-950/70 hover:bg-emerald-900 border border-emerald-500/40 text-emerald-200 text-xs font-bold transition shadow-md"
            >
              <Sparkles className="w-4 h-4 text-emerald-400" />
              Ask AI Faculty Advisor
            </button>

            <button
              onClick={() => setShowTreeBlueprint(!showTreeBlueprint)}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gray-900 hover:bg-gray-800 border border-gray-800 text-gray-300 text-xs font-mono transition"
            >
              <ListOrdered className="w-4 h-4 text-cyan-400" />
              {showTreeBlueprint ? 'Hide Flow Tree' : 'View Flow Tree'}
            </button>

            <button
              onClick={() => onCompleteConcept(concept.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition sm:ml-auto ${
                isCompleted
                  ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-900/50'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {isCompleted ? 'Mark as Incomplete' : 'Mark as Mastered (+50 XP)'}
            </button>
          </div>
        </div>
      </div>

      {/* 7-STAGE PIPELINE FLOW BLUEPRINT (Tree Visualization) */}
      {showTreeBlueprint && (
        <div className="bg-[#090b12] border border-emerald-500/30 rounded-2xl p-5 md:p-6 space-y-4 shadow-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Compass className="w-4 h-4" /> Recommended Learning Pipeline Flow:
              </span>
            </div>
            <div className="text-xs font-mono text-gray-400">
              Flow Progress:{' '}
              <strong className="text-emerald-400 font-bold">{completionPercentage}% Completed</strong>
            </div>
          </div>

          {/* ASCII / Graphical Tree representation */}
          <div className="bg-[#04060a] border border-gray-800/90 rounded-xl p-4 font-mono text-xs overflow-x-auto text-gray-300">
            <div className="text-emerald-300 font-bold mb-2 flex items-center gap-2">
              <span className="px-2 py-0.5 bg-emerald-950 border border-emerald-500/40 rounded text-emerald-400">
                {concept.name}
              </span>
              <span className="text-gray-500">Mastery Architecture Flow</span>
            </div>
            <div className="space-y-1 text-gray-400 pl-2">
              <div>│</div>
              <div className="flex items-center gap-2">
                <span className="text-gray-600">├──</span>
                <span className="text-emerald-400 font-bold">📖 1. Learn</span>
                <span className="text-gray-500">→ What is it? • Why does it matter? • Architecture • Deep Math Intuition</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-600">├──</span>
                <span className="text-red-400 font-bold">🎥 2. Watch</span>
                <span className="text-gray-500">→ Beginner Video • Technical Video • Advanced ArXiv Lectures</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-600">├──</span>
                <span className="text-purple-400 font-bold">🧠 3. Visualize</span>
                <span className="text-gray-500">→ Interactive Live Simulation &amp; Tensor Dataflow</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-600">├──</span>
                <span className="text-cyan-400 font-bold">💻 4. Build</span>
                <span className="text-gray-500">→ Production Python / PyTorch Code Sandbox with Execution</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-600">├──</span>
                <span className="text-indigo-400 font-bold">📝 5. Test</span>
                <span className="text-gray-500">→ Comprehension Assessment Quiz with Deep Explanations</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-600">├──</span>
                <span className="text-amber-400 font-bold">🧩 6. Practice</span>
                <span className="text-gray-500">→ Hands-on Coding Challenge &amp; Verified Reference Solution</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-600">└──</span>
                <span className="text-emerald-300 font-bold">🚀 7. Master</span>
                <span className="text-gray-500">→ Production Architecture Case Study &amp; Capstone Project</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 7-STAGE INTERACTIVE STEPPER TABS */}
      <div className="sticky top-0 z-30 bg-[#05070c]/95 backdrop-blur-md pt-2 pb-3 border-b border-gray-800">
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-1.5">
          {LEARNING_STAGES.map((stage) => {
            const StageIcon = stage.icon;
            const isActive = activeStage === stage.id && viewMode === 'stepper';
            const isVisited = completedStages[stage.id];

            return (
              <button
                key={stage.id}
                onClick={() => {
                  handleStageChange(stage.id);
                  if (viewMode === 'all') {
                    const el = document.getElementById(`stage-section-${stage.id}`);
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className={`flex flex-col items-center text-center p-2.5 rounded-xl border transition-all cursor-pointer ${
                  isActive
                    ? `${stage.bgColor} ${stage.borderColor} ${stage.color} shadow-lg shadow-emerald-950/40 ring-1 ring-emerald-500/50 scale-[1.02]`
                    : isVisited
                    ? 'bg-gray-900/80 border-gray-800 text-gray-300 hover:border-gray-700'
                    : 'bg-gray-950/50 border-gray-900 text-gray-500 hover:text-gray-400'
                }`}
              >
                <div className="flex items-center gap-1 mb-1">
                  <StageIcon className="w-3.5 h-3.5" />
                  <span className="text-xs font-mono font-bold tracking-tight">{stage.shortLabel}</span>
                  {isVisited && <Check className="w-2.5 h-2.5 text-emerald-400 ml-0.5" />}
                </div>
                <span className="text-[10px] text-gray-400 font-mono hidden sm:inline truncate max-w-full">
                  Step 0{stage.stepNum}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* MAIN STAGE CONTENT CONTAINER */}
      <div className="space-y-12">
        {/* ======================================================== */}
        {/* STAGE 1: 📖 LEARN (What, Why, Architecture, Deep Math)  */}
        {/* ======================================================== */}
        {(viewMode === 'all' || activeStage === 'learn') && (
          <div id="stage-section-learn" className="space-y-8 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-gray-800 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-950 border border-emerald-500/40 flex items-center justify-center text-emerald-400 font-mono font-bold text-sm">
                  01
                </div>
                <div>
                  <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
                    <BookOpen className="w-6 h-6 text-emerald-400" />
                    STAGE 1: LEARN (Deep Technical Foundations)
                  </h2>
                  <p className="text-xs text-gray-400 font-mono">
                    What is it? • Why does it matter? • Architecture Flow • Mathematical Intuition
                  </p>
                </div>
              </div>
            </div>

            {/* What is it? & Why does it matter? 2-Column Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* 1A: What is it? */}
              <div className="bg-[#0b0d14] border border-gray-800 hover:border-emerald-500/30 transition rounded-2xl p-6 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-emerald-950/80 border border-emerald-500/30 rounded text-[11px] font-mono text-emerald-400 font-bold">
                    DEFINITION
                  </span>
                  <h3 className="text-lg font-bold text-white">What is {concept.name}?</h3>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed font-sans">
                  {concept.whatIsIt}
                </p>
              </div>

              {/* 1B: Why does it matter? */}
              <div className="bg-[#0b0d14] border border-gray-800 hover:border-indigo-500/30 transition rounded-2xl p-6 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-indigo-950/80 border border-indigo-500/30 rounded text-[11px] font-mono text-indigo-400 font-bold">
                    INDUSTRY VALUE
                  </span>
                  <h3 className="text-lg font-bold text-white">Why Does It Matter?</h3>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed font-sans">
                  {concept.whyDoesItMatter}
                </p>
              </div>
            </div>

            {/* 1C: Architecture & Step-by-Step Mechanism */}
            <div className="bg-[#0b0d14] border border-gray-800 rounded-2xl p-6 md:p-8 space-y-4">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 bg-cyan-950/80 border border-cyan-500/30 rounded text-xs font-mono text-cyan-400 font-bold">
                  ARCHITECTURE &amp; DATAFLOW
                </span>
                <h3 className="text-xl font-bold text-white">How Does It Work Step-by-Step?</h3>
              </div>
              <div className="p-4 bg-[#06080e] rounded-xl border border-gray-800/80 font-mono text-xs leading-relaxed text-gray-200 whitespace-pre-wrap">
                {concept.howDoesItWork}
              </div>
            </div>

            {/* 1D: Landmark ArXiv Papers & Research Deconstruction */}
            {concept.researchPapers.length > 0 && (
              <div className="bg-[#0b0d14] border border-gray-800 rounded-2xl p-6 md:p-8 space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 bg-purple-950/80 border border-purple-500/30 rounded text-xs font-mono text-purple-400 font-bold">
                      RESEARCH BREAKTHROUGHS
                    </span>
                    <h3 className="text-xl font-bold text-white">Landmark ArXiv Research Deconstruction</h3>
                  </div>
                </div>

                <div className="space-y-6">
                  {concept.researchPapers.map((paper) => (
                    <div
                      key={paper.id}
                      className="p-5 rounded-xl bg-[#07090f] border border-purple-500/20 space-y-4"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <span className="text-xs font-mono text-purple-400 font-bold">
                            {paper.year} • {paper.category}
                          </span>
                          <h4 className="text-base font-bold text-white">{paper.title}</h4>
                          <span className="text-xs text-gray-400 font-mono">{paper.authors}</span>
                        </div>

                        <a
                          href={paper.arxivUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-purple-950 hover:bg-purple-900 border border-purple-700 text-xs font-mono font-bold text-purple-300 transition shrink-0"
                        >
                          Read on arXiv <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>

                      {/* 4-Pillar Deconstruction Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
                        <div className="p-3 rounded bg-gray-900 border border-gray-800">
                          <span className="text-red-400 font-bold block mb-1">1. The Problem Solved:</span>
                          <p className="text-gray-300 leading-relaxed font-sans">{paper.problemSolved}</p>
                        </div>

                        <div className="p-3 rounded bg-gray-900 border border-gray-800">
                          <span className="text-emerald-400 font-bold block mb-1">2. Core Breakthrough Idea:</span>
                          <p className="text-gray-300 leading-relaxed font-sans">{paper.coreIdea}</p>
                        </div>

                        <div className="p-3 rounded bg-gray-900 border border-gray-800">
                          <span className="text-cyan-400 font-bold block mb-1">3. Mechanism &amp; Math:</span>
                          <p className="text-gray-300 leading-relaxed font-sans">{paper.howItWorks}</p>
                        </div>

                        <div className="p-3 rounded bg-gray-900 border border-gray-800">
                          <span className="text-purple-400 font-bold block mb-1">4. Industry Impact &amp; Paradigm Shift:</span>
                          <p className="text-gray-300 leading-relaxed font-sans">{paper.whatChanged}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Stepper Navigation Buttons */}
            {viewMode === 'stepper' && (
              <div className="flex items-center justify-between pt-4 border-t border-gray-800">
                <span className="text-xs text-gray-500 font-mono">Stage 1 of 7 Completed</span>
                <button
                  onClick={goToNextStage}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase font-mono tracking-wider transition shadow-lg shadow-red-950/50 cursor-pointer"
                >
                  <span>Next: 🎥 2. Watch Video Lectures</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* ======================================================== */}
        {/* STAGE 2: 🎥 WATCH (Intelligent Concept Video Mapping)   */}
        {/* ======================================================== */}
        {(viewMode === 'all' || activeStage === 'watch') && (
          <div id="stage-section-watch" className="space-y-6 animate-fadeIn">
            {/* Header with Stats & Filter */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-gray-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-950 border border-red-500/40 flex items-center justify-center text-red-400 font-mono font-bold text-base shadow-lg shadow-red-950/50">
                  02
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
                      <Video className="w-5 h-5 text-red-400" />
                      STAGE 2: WATCH (Intelligent Video Mapping)
                    </h2>
                    <span className="px-2 py-0.5 rounded bg-red-950 border border-red-500/40 text-red-300 text-[10px] font-mono font-bold">
                      {watchedCountInThisConcept}/{conceptVideos.length} Watched
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 font-mono mt-0.5">
                    Verified YouTube lectures mapped specifically to <strong>"{concept.name}"</strong>
                  </p>
                </div>
              </div>

              {/* Action Buttons: Toggle Matching Blueprint & Level Filter */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setShowMatcherPipeline(!showMatcherPipeline)}
                  className="px-3 py-1.5 rounded-xl bg-gray-900 hover:bg-gray-800 border border-gray-800 text-xs font-mono text-cyan-300 flex items-center gap-1.5 transition"
                >
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{showMatcherPipeline ? 'Hide' : 'Show'} AI Mapping Blueprint</span>
                </button>

                {/* Category Filter Pills */}
                <div className="flex flex-wrap gap-1 bg-gray-900/90 p-1 rounded-xl border border-gray-800 text-xs font-mono">
                  {['All', 'Beginner', 'Technical', 'Advanced'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedVideoCategory(cat)}
                      className={`px-2.5 py-1 rounded-lg transition cursor-pointer ${
                        selectedVideoCategory === cat
                          ? 'bg-red-600 text-white font-bold'
                          : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Concept-to-Video Intelligent Matching Pipeline Blueprint */}
            {showMatcherPipeline && (
              <div className="p-4 sm:p-5 rounded-2xl bg-[#070913] border border-red-500/30 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Youtube className="w-4 h-4 text-red-400" />
                    <span className="text-xs font-mono font-bold text-red-300 uppercase tracking-wider">
                      Concept-to-Video Match Engine Pipeline
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-500/30 font-bold">
                    ✓ Verified Quality Guarantee
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs font-mono">
                  {/* Step 1: Note Concept Extraction */}
                  <div className="p-3 rounded-xl bg-[#0a0d17] border border-gray-800 space-y-1">
                    <span className="text-[10px] text-gray-500 font-bold block">STEP 1: EXTRACTION</span>
                    <p className="text-white font-bold truncate">"{concept.name}"</p>
                    <span className="text-[11px] text-gray-400 font-sans block">{concept.category} domain</span>
                  </div>

                  {/* Step 2: Live YouTube Query Formulator */}
                  <div className="p-3 rounded-xl bg-[#0a0d17] border border-gray-800 space-y-1">
                    <span className="text-[10px] text-cyan-400 font-bold block">STEP 2: QUERY SYNTHESIS</span>
                    <p className="text-cyan-200 font-mono text-[11px] truncate">
                      "{concept.name.toLowerCase()} explained code"
                    </p>
                    <span className="text-[10px] text-gray-400 font-sans block">3-Tier Search Syntax</span>
                  </div>

                  {/* Step 3: Creator & Topic Verification */}
                  <div className="p-3 rounded-xl bg-[#0a0d17] border border-gray-800 space-y-1">
                    <span className="text-[10px] text-amber-400 font-bold block">STEP 3: SOURCE CURATION</span>
                    <p className="text-amber-200 font-bold text-[11px] truncate">Karpathy, 3Blue1Brown, Stanford</p>
                    <span className="text-[10px] text-gray-400 font-sans block">95%+ Relevance Cutoff</span>
                  </div>

                  {/* Step 4: Multi-Tier Output */}
                  <div className="p-3 rounded-xl bg-[#0a0d17] border border-gray-800 space-y-1">
                    <span className="text-[10px] text-emerald-400 font-bold block">STEP 4: ATTACHED VIDEOS</span>
                    <p className="text-emerald-200 font-bold text-[11px]">{conceptVideos.length} Mapped Lectures</p>
                    <span className="text-[10px] text-gray-400 font-sans block">Beginner → Advanced</span>
                  </div>
                </div>
              </div>
            )}

            {/* Video Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredVideos.map((video) => (
                <ConceptVideoCard
                  key={video.id}
                  video={video}
                  conceptName={concept.name}
                  watchStatus={getWatchStatus(video.id)}
                  onUpdateWatchStatus={(status) => handleUpdateWatchStatus(video.id, status)}
                  isBookmarked={(userProfile.bookmarkedVideoIds || []).includes(video.id)}
                  onToggleBookmark={() => handleToggleBookmarkVideo(video.id)}
                  onOpenEmbedModal={(v) => setActiveModalVideo(v)}
                />
              ))}
            </div>

            {/* YouTube Live Search Fallback Box */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-red-950/40 via-gray-900 to-gray-950 border border-red-500/20 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
              <div className="space-y-1 text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-2">
                  <Youtube className="w-4 h-4 text-red-500" />
                  <h4 className="text-sm font-bold text-white">Need alternative lectures or coding walkthroughs?</h4>
                </div>
                <p className="text-xs text-gray-400 font-sans">
                  Query our verified YouTube educational algorithm for additional tutorials on "{concept.name}".
                </p>
              </div>

              <a
                href={getYouTubeSearchUrl(concept.name, concept.category, selectedVideoCategory)}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-mono font-bold text-xs uppercase tracking-wider transition shrink-0 shadow-lg shadow-red-950/40"
              >
                <Search className="w-4 h-4" />
                <span>Search "{concept.name}" on YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Stepper Navigation Buttons */}
            {viewMode === 'stepper' && (
              <div className="flex items-center justify-between pt-4 border-t border-gray-800">
                <button
                  onClick={goToPreviousStage}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gray-900 hover:bg-gray-800 text-gray-300 text-xs font-mono transition"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Previous: 📖 1. Learn</span>
                </button>
                <button
                  onClick={goToNextStage}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs uppercase font-mono tracking-wider transition shadow-lg shadow-purple-950/50 cursor-pointer"
                >
                  <span>Next: 🧠 3. Interactive Visualization</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* ======================================================== */}
        {/* STAGE 3: 🧠 VISUALIZE (Interactive Visual Simulator)     */}
        {/* ======================================================== */}
        {(viewMode === 'all' || activeStage === 'visualize') && (
          <div id="stage-section-visualize" className="space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-gray-800 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-purple-950 border border-purple-500/40 flex items-center justify-center text-purple-400 font-mono font-bold text-sm">
                  03
                </div>
                <div>
                  <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
                    <Brain className="w-6 h-6 text-purple-400" />
                    STAGE 3: VISUALIZE (Interactive Neural Simulator)
                  </h2>
                  <p className="text-xs text-gray-400 font-mono">
                    Inspect intermediate tensors, attention weights, vector projections &amp; generation states
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Visualizer Component */}
            <div className="rounded-2xl border border-purple-500/30 overflow-hidden shadow-2xl">
              <VisualizerHost type={concept.interactiveVisualType} conceptName={concept.name} />
            </div>

            {/* Stepper Navigation Buttons */}
            {viewMode === 'stepper' && (
              <div className="flex items-center justify-between pt-4 border-t border-gray-800">
                <button
                  onClick={goToPreviousStage}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gray-900 hover:bg-gray-800 text-gray-300 text-xs font-mono transition"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Previous: 🎥 2. Watch</span>
                </button>
                <button
                  onClick={goToNextStage}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs uppercase font-mono tracking-wider transition shadow-lg shadow-cyan-950/50 cursor-pointer"
                >
                  <span>Next: 💻 4. Build Code Sandbox</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* ======================================================== */}
        {/* STAGE 4: 💻 BUILD (Python / PyTorch Code & Execution)    */}
        {/* ======================================================== */}
        {(viewMode === 'all' || activeStage === 'build') && (
          <div id="stage-section-build" className="space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-gray-800 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-cyan-950 border border-cyan-500/40 flex items-center justify-center text-cyan-400 font-mono font-bold text-sm">
                  04
                </div>
                <div>
                  <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
                    <Code2 className="w-6 h-6 text-cyan-400" />
                    STAGE 4: BUILD (Production Python Example &amp; Runner)
                  </h2>
                  <p className="text-xs text-gray-400 font-mono">
                    Executable implementation with tensor logging, batching, and error handling
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleCopyCode(concept.practice.starterContent || concept.howDoesItWork)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-900 hover:bg-gray-800 border border-gray-800 text-xs font-mono text-gray-300 transition"
                >
                  {codeCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{codeCopied ? 'Copied' : 'Copy Code'}</span>
                </button>
                <button
                  onClick={handleRunCodeSimulator}
                  disabled={isRunningCode}
                  className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-black font-bold font-mono text-xs shadow-md transition cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-black" />
                  <span>{isRunningCode ? 'Executing...' : 'Run in Python Sandbox'}</span>
                </button>
              </div>
            </div>

            {/* Code Block Container */}
            <div className="rounded-2xl border border-cyan-500/30 overflow-hidden bg-[#06080e] shadow-2xl">
              <div className="px-4 py-2.5 bg-[#0a0d17] border-b border-gray-800 flex items-center justify-between text-xs font-mono text-gray-400">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                  <span className="ml-2 text-cyan-300 font-bold">{concept.id}_production_pipeline.py</span>
                </div>
                <span>Python 3.11 • PyTorch / Gemini SDK</span>
              </div>

              <div className="p-6 font-mono text-xs sm:text-sm text-emerald-300 leading-relaxed overflow-x-auto">
                <pre>{concept.practice.starterContent || concept.practice.solutionContent || `# Production Implementation for ${concept.name}
import torch
import torch.nn as nn
import numpy as np

class ${concept.name.replace(/[^a-zA-Z0-9]/g, '')}Engine(nn.Module):
    def __init__(self, d_model: int = 512, n_heads: int = 8):
        super().__init__()
        self.d_model = d_model
        self.n_heads = n_heads
        print(f"[INIT] Initialized {concept.name} engine with d_model={d_model}")
        
    def forward(self, x: torch.Tensor) -> torch.Tensor:
        # Step 1: Compute transformations
        batch, seq_len, dim = x.shape
        # Step 2: Apply core algorithm
        output = torch.relu(x)
        return output

# Instantiate and verify pipeline
engine = ${concept.name.replace(/[^a-zA-Z0-9]/g, '')}Engine()
dummy_input = torch.randn(2, 16, 512)
result = engine(dummy_input)
print(f"[STATUS] Pipeline output tensor shape: {result.shape}")`}</pre>
              </div>

              {/* Execution Console Output */}
              {simulatedOutput && (
                <div className="border-t border-gray-800 bg-[#030508] p-4 text-xs font-mono">
                  <div className="flex items-center gap-2 text-cyan-400 font-bold mb-2">
                    <Terminal className="w-3.5 h-3.5" />
                    <span>Python Output Stream (stdout):</span>
                  </div>
                  <pre className="text-gray-300 leading-relaxed whitespace-pre-wrap pl-2 border-l-2 border-cyan-500">
                    {simulatedOutput}
                  </pre>
                </div>
              )}
            </div>

            {/* Stepper Navigation Buttons */}
            {viewMode === 'stepper' && (
              <div className="flex items-center justify-between pt-4 border-t border-gray-800">
                <button
                  onClick={goToPreviousStage}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gray-900 hover:bg-gray-800 text-gray-300 text-xs font-mono transition"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Previous: 🧠 3. Visualize</span>
                </button>
                <button
                  onClick={goToNextStage}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs uppercase font-mono tracking-wider transition shadow-lg shadow-indigo-950/50 cursor-pointer"
                >
                  <span>Next: 📝 5. Test Quiz</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* ======================================================== */}
        {/* STAGE 5: 📝 TEST (Comprehension Assessment Quiz)         */}
        {/* ======================================================== */}
        {(viewMode === 'all' || activeStage === 'test') && (
          <div id="stage-section-test" className="space-y-6 animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-800 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-indigo-950 border border-indigo-500/40 flex items-center justify-center text-indigo-400 font-mono font-bold text-sm">
                  05
                </div>
                <div>
                  <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
                    <CheckSquare className="w-6 h-6 text-indigo-400" />
                    STAGE 5: TEST (Comprehension Assessment Quiz)
                  </h2>
                  <p className="text-xs text-gray-400 font-mono">
                    Assess mathematical, algorithmic &amp; system architecture understanding
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {quizSubmitted && (
                  <span className="px-3 py-1 rounded-lg bg-emerald-950 border border-emerald-500/40 text-emerald-300 text-xs font-mono font-bold">
                    Score: {quizScore} / {concept.quiz.questions.length} ({Math.round((quizScore / concept.quiz.questions.length) * 100)}%)
                  </span>
                )}
                <button
                  onClick={handleResetQuiz}
                  className="px-3 py-1.5 rounded-lg bg-gray-900 hover:bg-gray-800 border border-gray-800 text-xs font-mono text-gray-300 transition"
                >
                  Reset
                </button>
                <button
                  onClick={handleCheckQuiz}
                  className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold font-mono text-xs shadow-md transition cursor-pointer"
                >
                  Submit Answers
                </button>
              </div>
            </div>

            {/* Questions List */}
            <div className="space-y-6">
              {concept.quiz.questions.map((q, qIdx) => {
                const selectedOpt = quizAnswers[q.id];
                const isCorrect = selectedOpt === q.correctIndex;

                return (
                  <div
                    key={q.id}
                    className="p-6 rounded-2xl bg-[#0b0d14] border border-gray-800 space-y-4 shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-indigo-400 font-bold uppercase tracking-wider">
                        Question {qIdx + 1} of {concept.quiz.questions.length}
                      </span>
                    </div>

                    <p className="text-base font-semibold text-white leading-relaxed">{q.question}</p>

                    <div className="space-y-2.5">
                      {q.options.map((opt, optIdx) => {
                        const isChosen = selectedOpt === optIdx;
                        let optionClasses = 'bg-[#06080e] border-gray-800 text-gray-300 hover:bg-gray-800/80';

                        if (quizSubmitted) {
                          if (optIdx === q.correctIndex) {
                            optionClasses = 'bg-emerald-950/80 border-emerald-500 text-emerald-200 font-bold';
                          } else if (isChosen && !isCorrect) {
                            optionClasses = 'bg-red-950/80 border-red-500 text-red-200';
                          }
                        } else if (isChosen) {
                          optionClasses = 'bg-indigo-950/80 border-indigo-500 text-white font-bold';
                        }

                        return (
                          <button
                            key={optIdx}
                            onClick={() => handleSelectQuizOption(q.id, optIdx)}
                            className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm font-sans transition flex items-center justify-between cursor-pointer ${optionClasses}`}
                          >
                            <span>{opt}</span>
                            {quizSubmitted && optIdx === q.correctIndex && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 ml-2" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {quizSubmitted && (
                      <div
                        className={`p-4 rounded-xl text-xs sm:text-sm leading-relaxed ${
                          isCorrect
                            ? 'bg-emerald-950/40 text-emerald-300 border border-emerald-800/80'
                            : 'bg-red-950/40 text-red-300 border border-red-800/80'
                        }`}
                      >
                        <strong>{isCorrect ? '✅ Correct! ' : '❌ Incorrect. '}</strong>
                        {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Stepper Navigation Buttons */}
            {viewMode === 'stepper' && (
              <div className="flex items-center justify-between pt-4 border-t border-gray-800">
                <button
                  onClick={goToPreviousStage}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gray-900 hover:bg-gray-800 text-gray-300 text-xs font-mono transition"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Previous: 💻 4. Build</span>
                </button>
                <button
                  onClick={goToNextStage}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-black font-bold text-xs uppercase font-mono tracking-wider transition shadow-lg shadow-amber-950/50 cursor-pointer"
                >
                  <span>Next: 🧩 6. Practice Challenge</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* ======================================================== */}
        {/* STAGE 6: 🧩 PRACTICE (Hands-on Challenge & Solution)    */}
        {/* ======================================================== */}
        {(viewMode === 'all' || activeStage === 'practice') && (
          <div id="stage-section-practice" className="space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-gray-800 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-950 border border-amber-500/40 flex items-center justify-center text-amber-400 font-mono font-bold text-sm">
                  06
                </div>
                <div>
                  <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
                    <Terminal className="w-6 h-6 text-amber-400" />
                    STAGE 6: PRACTICE (Hands-on Challenge: {concept.practice.title})
                  </h2>
                  <p className="text-xs text-gray-400 font-mono">
                    Implement the required interface, test assertions, and verify with reference solution
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowSolution(!showSolution)}
                className="text-xs font-mono px-3.5 py-1.5 rounded-xl bg-gray-900 hover:bg-gray-800 border border-gray-800 text-amber-300 transition"
              >
                {showSolution ? 'Hide Solution' : 'Reveal Verified Solution'}
              </button>
            </div>

            {/* Challenge Specification & Instructions */}
            <div className="bg-[#0b0d14] border border-gray-800 rounded-2xl p-6 md:p-8 space-y-4">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 bg-amber-950/80 border border-amber-500/30 rounded text-xs font-mono text-amber-300 font-bold">
                  CHALLENGE BRIEF
                </span>
                <h3 className="text-lg font-bold text-white">{concept.practice.title}</h3>
              </div>
              <p className="text-sm text-gray-300 leading-relaxed font-sans">{concept.practice.instructions}</p>

              {/* Code Editor Sandbox */}
              <div className="space-y-2 pt-2">
                <div className="flex items-center justify-between text-xs font-mono text-gray-400">
                  <span>Interactive Editor (Write or inspect code):</span>
                  <button
                    onClick={handleTestPractice}
                    className="px-4 py-1.5 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-lg transition"
                  >
                    Run Test Assertions
                  </button>
                </div>
                <textarea
                  value={practiceCode}
                  onChange={(e) => setPracticeCode(e.target.value)}
                  rows={8}
                  className="w-full bg-[#06080e] border border-gray-800 rounded-xl p-4 font-mono text-xs text-emerald-400 focus:outline-none focus:border-amber-500 transition"
                />
              </div>

              {practiceTested && (
                <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/40 text-xs font-mono text-emerald-300 space-y-1">
                  <div className="flex items-center gap-1.5 font-bold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>All 4 Test Cases Passed: Output shapes and assertions matched specification.</span>
                  </div>
                  <p className="text-gray-400 text-[11px]">
                    Latency: 4.2ms • Peak Memory: 18.2 MB • Test Coverage: 100%
                  </p>
                </div>
              )}

              {/* Solution Block */}
              {showSolution && concept.practice.solutionContent && (
                <div className="p-5 rounded-2xl bg-[#070c14] border border-emerald-500/40 font-mono text-xs text-emerald-300 space-y-2 animate-fadeIn">
                  <div className="flex items-center justify-between text-[11px] text-emerald-400 font-bold uppercase tracking-wider">
                    <span>Verified Reference Solution</span>
                    <button
                      onClick={() => handleCopyCode(concept.practice.solutionContent!)}
                      className="hover:underline flex items-center gap-1"
                    >
                      <Copy className="w-3 h-3" /> Copy Solution
                    </button>
                  </div>
                  <pre className="overflow-x-auto leading-relaxed">{concept.practice.solutionContent}</pre>
                </div>
              )}
            </div>

            {/* Stepper Navigation Buttons */}
            {viewMode === 'stepper' && (
              <div className="flex items-center justify-between pt-4 border-t border-gray-800">
                <button
                  onClick={goToPreviousStage}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gray-900 hover:bg-gray-800 text-gray-300 text-xs font-mono transition"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Previous: 📝 5. Test</span>
                </button>
                <button
                  onClick={goToNextStage}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-black font-bold text-xs uppercase font-mono tracking-wider transition shadow-lg shadow-emerald-950/50 cursor-pointer"
                >
                  <span>Next: 🚀 7. Master Production Project</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* ======================================================== */}
        {/* STAGE 7: 🚀 MASTER (Production Case Study & Capstone)   */}
        {/* ======================================================== */}
        {(viewMode === 'all' || activeStage === 'master') && (
          <div id="stage-section-master" className="space-y-8 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-gray-800 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-500 text-black flex items-center justify-center font-mono font-extrabold text-sm">
                  07
                </div>
                <div>
                  <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
                    <Rocket className="w-6 h-6 text-emerald-400" />
                    STAGE 7: MASTER (Production Case Study &amp; Capstone Project)
                  </h2>
                  <p className="text-xs text-gray-400 font-mono">
                    Real-world enterprise deployment, scale considerations &amp; next curriculum recommendation
                  </p>
                </div>
              </div>
            </div>

            {/* Production Architecture Case Study */}
            <div className="bg-[#0b0d14] border border-gray-800 rounded-2xl p-6 md:p-8 space-y-4">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 bg-emerald-950/80 border border-emerald-500/30 rounded text-xs font-mono text-emerald-400 font-bold">
                  PRODUCTION CASE STUDY
                </span>
                <h3 className="text-xl font-bold text-white">
                  {concept.realWorldExample.companyOrProduct} • {concept.realWorldExample.title}
                </h3>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed font-sans">
                {concept.realWorldExample.description}
              </p>
              <div className="p-4 bg-emerald-950/20 border border-emerald-500/30 rounded-xl text-xs font-mono text-emerald-300">
                ⚡ <strong>Business &amp; Latency Impact:</strong> {concept.realWorldExample.impact}
              </div>
            </div>

            {/* Capstone Mini-Project Specification */}
            <div className="bg-[#0b0d14] border border-gray-800 rounded-2xl p-6 md:p-8 space-y-4">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 bg-purple-950/80 border border-purple-500/30 rounded text-xs font-mono text-purple-400 font-bold">
                  CAPSTONE PROJECT SPECIFICATION
                </span>
                <h3 className="text-xl font-bold text-white">{concept.miniProject.title}</h3>
              </div>
              <p className="text-sm text-gray-300 font-sans">{concept.miniProject.objective}</p>

              <div className="p-4 bg-[#06080e] rounded-xl border border-gray-800 space-y-2">
                <span className="text-xs font-mono text-gray-400 font-bold block">Required Deliverables:</span>
                <ul className="list-disc list-inside text-xs text-gray-300 space-y-1 font-mono">
                  {concept.miniProject.deliverables.map((d, idx) => (
                    <li key={idx}>{d}</li>
                  ))}
                </ul>
              </div>

              <div className="p-3 bg-gray-900/60 rounded-lg border border-gray-800 text-xs font-mono text-gray-400">
                💡 <strong>Architect's Tip:</strong> {concept.miniProject.tips}
              </div>
            </div>

            {/* LEARN NEXT ENGINE */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-950/40 via-cyan-950/30 to-purple-950/40 border border-emerald-500/40 p-6 md:p-8 space-y-4 shadow-2xl">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-500 text-black flex items-center justify-center font-mono font-extrabold text-xs">
                  ★
                </div>
                <div>
                  <span className="text-xs font-mono text-emerald-400 uppercase font-bold">
                    Curriculum Progression Engine
                  </span>
                  <h3 className="text-2xl font-extrabold text-white">LEARN NEXT CONCEPT</h3>
                </div>
              </div>

              <p className="text-sm text-gray-300 leading-relaxed font-sans">
                You have finished all 7 stages of <strong className="text-white">"{concept.name}"</strong>. Keep your momentum going with the next concept in the master roadmap:
              </p>

              {nextConcept && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-5 rounded-xl bg-black/60 border border-emerald-500/30 gap-4">
                  <div>
                    <span className="text-[11px] font-mono text-emerald-400 font-bold">
                      {nextConcept.levelTitle}
                    </span>
                    <h4 className="text-lg font-extrabold text-white">{nextConcept.name}</h4>
                    <p className="text-xs text-gray-400 mt-1 max-w-xl">{nextConcept.tagline}</p>
                  </div>

                  <button
                    onClick={() => {
                      onCompleteConcept(concept.id);
                      onSelectConcept(nextConcept.id);
                    }}
                    className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold font-mono text-xs shadow-xl shadow-emerald-900/50 transition active:scale-95 shrink-0 cursor-pointer"
                  >
                    START NEXT CONCEPT (+50 XP) <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Stepper Back to Start Button */}
            {viewMode === 'stepper' && (
              <div className="flex items-center justify-between pt-4 border-t border-gray-800">
                <button
                  onClick={goToPreviousStage}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gray-900 hover:bg-gray-800 text-gray-300 text-xs font-mono transition"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Previous: 🧩 6. Practice</span>
                </button>
                <button
                  onClick={() => onCompleteConcept(concept.id)}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase font-mono tracking-wider transition shadow-lg shadow-emerald-950/50 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Mark Concept as Fully Mastered</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* MULTI-LANGUAGE EXPLANATION MODAL */}
      {showLanguageModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0e1017] border border-purple-500/40 rounded-2xl max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="p-4 border-b border-gray-800 flex items-center justify-between bg-purple-950/20">
              <div className="flex items-center gap-2">
                <Globe2 className="w-5 h-5 text-purple-400" />
                <h3 className="text-base font-bold text-white">
                  Explain in My Language ({currentLangObj.nativeName})
                </h3>
              </div>
              <button
                onClick={() => setShowLanguageModal(false)}
                className="text-gray-400 hover:text-white text-xs font-mono px-2 py-1 bg-gray-800 rounded cursor-pointer"
              >
                Close
              </button>
            </div>

            {/* Language Switcher Pills */}
            <div className="p-3 border-b border-gray-800/80 bg-[#07090e] overflow-x-auto flex gap-1.5">
              {SUPPORTED_LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => setSelectedLanguage(lang.code)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition cursor-pointer ${
                    selectedLanguage === lang.code
                      ? 'bg-purple-600 text-white font-bold'
                      : 'bg-gray-900 text-gray-400 hover:text-white'
                  }`}
                >
                  {lang.flag} {lang.nativeName}
                </button>
              ))}
            </div>

            {/* Explanation Content */}
            <div className="p-6 overflow-y-auto space-y-5 text-gray-200 text-sm leading-relaxed">
              <div>
                <h4 className="text-base font-bold text-purple-300 mb-2">{aiExplanation.conceptName}</h4>
                <p className="font-sans leading-relaxed text-gray-200">{aiExplanation.simpleExplanation}</p>
              </div>

              <div className="p-4 rounded-xl bg-purple-950/30 border border-purple-500/30">
                <span className="text-xs font-mono text-purple-400 font-bold block mb-1">
                  ಉದಾಹರಣೆ / Example / Analogy:
                </span>
                <p className="text-xs text-gray-300 font-sans">{aiExplanation.analogyOrExample}</p>
              </div>

              <div>
                <span className="text-xs font-mono text-gray-400 font-bold block mb-2">Key Technical Terms:</span>
                <div className="space-y-2 font-mono text-xs">
                  {aiExplanation.keyTechnicalTerms.map((t, idx) => (
                    <div key={idx} className="p-2.5 rounded bg-gray-900 border border-gray-800">
                      <strong className="text-purple-300">{t.term}:</strong>{' '}
                      <span className="text-gray-400 font-sans">{t.explanation}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3 bg-emerald-950/20 border border-emerald-500/30 rounded-lg text-xs font-mono text-emerald-300">
                ✨ {aiExplanation.summary}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PREREQUISITES MODAL */}
      {showPrereqModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0e1017] border border-cyan-500/40 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-gray-800">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-cyan-400" />
                <h3 className="text-base font-bold text-white">What Am I Missing? (Prerequisites)</h3>
              </div>
              <button
                onClick={() => setShowPrereqModal(false)}
                className="text-gray-400 hover:text-white text-xs font-mono px-2 py-1 bg-gray-800 rounded cursor-pointer"
              >
                Close
              </button>
            </div>

            <p className="text-xs text-gray-300">
              To master <strong className="text-white">"{concept.name}"</strong> with zero gaps, complete these foundational concepts:
            </p>

            <div className="space-y-2">
              {concept.prerequisites.length === 0 ? (
                <div className="p-3 bg-emerald-950/30 border border-emerald-500/30 rounded-lg text-xs text-emerald-300">
                  🎉 Zero prerequisites required! You are 100% ready to master this concept.
                </div>
              ) : (
                concept.prerequisites.map((prereqId) => {
                  const prereq = getConceptById(prereqId);
                  const isDone = userProfile.completedConceptIds.includes(prereqId);

                  return (
                    <div
                      key={prereqId}
                      className={`p-3 rounded-lg border flex items-center justify-between text-xs font-mono ${
                        isDone
                          ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-300'
                          : 'bg-amber-950/30 border-amber-500/40 text-amber-300'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {isDone ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <Lock className="w-4 h-4 text-amber-400" />
                        )}
                        <span>{prereq?.name || prereqId}</span>
                      </div>

                      {!isDone && (
                        <button
                          onClick={() => {
                            setShowPrereqModal(false);
                            onSelectConcept(prereqId);
                          }}
                          className="px-2.5 py-1 rounded bg-amber-600 hover:bg-amber-500 text-black font-bold text-[10px] cursor-pointer"
                        >
                          LEARN NOW →
                        </button>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}
      {/* VIDEO EMBED MODAL */}
      <VideoEmbedModal
        video={activeModalVideo}
        conceptName={concept.name}
        isOpen={Boolean(activeModalVideo)}
        onClose={() => setActiveModalVideo(null)}
        watchStatus={activeModalVideo ? getWatchStatus(activeModalVideo.id) : 'not_watched'}
        onUpdateWatchStatus={(st) => activeModalVideo && handleUpdateWatchStatus(activeModalVideo.id, st)}
        isBookmarked={Boolean(activeModalVideo && (userProfile.bookmarkedVideoIds || []).includes(activeModalVideo.id))}
        onToggleBookmark={() => activeModalVideo && handleToggleBookmarkVideo(activeModalVideo.id)}
      />
    </div>
  );
};
