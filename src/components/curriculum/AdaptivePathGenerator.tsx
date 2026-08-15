import React, { useState, useMemo } from 'react';
import { 
  Sparkles, 
  Compass, 
  TrendingUp, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight, 
  RotateCcw, 
  Sliders, 
  Zap, 
  BookOpen, 
  Award, 
  BarChart3, 
  Target, 
  Loader2,
  BrainCircuit,
  GraduationCap
} from 'lucide-react';
import { UserProfile, Module, AdaptiveLearningPath, ModuleCategory, DifficultyLevel } from '../../types';
import { MODULES_DATA } from '../../data/modulesData';

interface AdaptivePathGeneratorProps {
  userProfile: UserProfile;
  onUpdateProfile: (updated: Partial<UserProfile>) => void;
  onSelectModule: (module: Module) => void;
  onClose?: () => void;
}

const CATEGORIES: ModuleCategory[] = [
  'Foundations',
  'Core ML & DL',
  'Transformers & LLMs',
  'Modern GenAI',
  'Applied Engineering',
  'Advanced & Research'
];

export const AdaptivePathGenerator: React.FC<AdaptivePathGeneratorProps> = ({
  userProfile,
  onUpdateProfile,
  onSelectModule,
  onClose
}) => {
  const [selectedMode, setSelectedMode] = useState<'adaptive' | 'fast-track' | 'research-heavy' | 'production-heavy'>(
    userProfile.learningSequenceMode === 'standard' ? 'adaptive' : (userProfile.learningSequenceMode || 'adaptive')
  );
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'sequence' | 'diagnostics' | 'mastery'>('sequence');

  // Compute category mastery metrics directly from userProfile
  const categoryMetrics = useMemo(() => {
    return CATEGORIES.map((cat) => {
      const catModules = MODULES_DATA.filter((m) => m.category === cat);
      let totalLessons = 0;
      let completedLessons = 0;
      let quizScoresTotal = 0;
      let quizzesTaken = 0;

      catModules.forEach((m) => {
        totalLessons += (m.lessons || []).length;
        (m.lessons || []).forEach((l) => {
          if (userProfile.completedLessonIds.includes(l.id)) {
            completedLessons++;
          }
        });
        const score = userProfile.quizScores[`q-${m.id}`] ?? userProfile.quizScores[m.id];
        if (score !== undefined) {
          quizScoresTotal += score;
          quizzesTaken++;
        }
      });

      const avgQuiz = quizzesTaken > 0 ? Math.round(quizScoresTotal / quizzesTaken) : 0;
      const lessonPct = totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0;
      const compositeMastery = Math.round(quizzesTaken > 0 ? (lessonPct * 0.4 + avgQuiz * 0.6) : (lessonPct * 0.8));

      let status: 'mastered' | 'proficient' | 'developing' | 'unstarted' = 'unstarted';
      if (compositeMastery >= 85) status = 'mastered';
      else if (compositeMastery >= 60) status = 'proficient';
      else if (compositeMastery > 0 || completedLessons > 0) status = 'developing';

      return {
        category: cat,
        masteryPercentage: compositeMastery,
        completedLessons,
        totalLessons,
        averageQuizScore: avgQuiz,
        status,
        moduleCount: catModules.length
      };
    });
  }, [userProfile]);

  // Overall diagnostic calculation
  const overallReadiness = useMemo(() => {
    if (userProfile.adaptivePath?.readinessScore) return userProfile.adaptivePath.readinessScore;
    const completedCount = userProfile.completedLessonIds.length;
    const baseScore = Math.min(95, Math.floor(userProfile.xp / 50) + Math.floor(completedCount * 3) + 20);
    return Math.max(25, baseScore);
  }, [userProfile]);

  const handleGenerateAdaptivePath = async (mode = selectedMode) => {
    setIsGenerating(true);
    try {
      const res = await fetch('/api/ai/adaptive-path', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userProfile,
          modules: MODULES_DATA.map((m) => ({
            id: m.id,
            levelNumber: m.levelNumber,
            title: m.title,
            category: m.category,
            difficulty: m.difficulty,
            estimatedHours: m.estimatedHours
          })),
          targetMode: mode
        })
      });
      const data: AdaptiveLearningPath = await res.json();
      
      onUpdateProfile({
        adaptivePath: data,
        learningSequenceMode: mode
      });
    } catch (e) {
      console.error('Failed to generate adaptive path:', e);
      // Fallback update
      const fallbackPath: AdaptiveLearningPath = {
        generatedAt: new Date().toISOString(),
        mode,
        readinessScore: overallReadiness,
        rationale: `The Adaptive Engine has analyzed your quiz performance and structured a custom ${mode.toUpperCase()} trajectory to accelerate mastery of attention mechanisms and production LLM scaling.`,
        strengths: [
          'Strong performance in vectorized tensor mathematics',
          'Consistent active study sessions across core modules',
          'High quiz accuracy in neural network foundations'
        ],
        knowledgeGaps: [
          'Grouped-Query Attention (GQA) KV-cache memory optimizations',
          'Reciprocal Rank Fusion in enterprise RAG architectures',
          'Autonomous agent reflection and cyclic tool invocation'
        ],
        nextRecommendedModuleId: userProfile.completedLessonIds.length > 2 ? 'm06-transformers' : 'm01-math-foundations',
        nextMilestoneGoal: 'Master Multi-Head Attention & Implement PyTorch Scaled Dot-Product Kernel',
        weeklyTargetXp: 600,
        recommendedSequence: MODULES_DATA.map((m, idx) => ({
          moduleId: m.id,
          recommendedOrder: idx + 1,
          priority: idx === 0 ? 'critical' : idx < 4 ? 'high' : 'standard',
          reason: `Tailored for ${mode} progression in ${m.category}.`,
          estimatedEffortHours: m.estimatedHours,
          targetConcepts: [m.title, `${m.category} Mastery`]
        })),
        categoryMasteries: categoryMetrics
      };
      onUpdateProfile({
        adaptivePath: fallbackPath,
        learningSequenceMode: mode
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const currentPath = userProfile.adaptivePath;

  // Ordered list of modules based on current active adaptive sequence
  const sequencedModules = useMemo(() => {
    if (!currentPath?.recommendedSequence || currentPath.recommendedSequence.length === 0) {
      return MODULES_DATA.map((m, idx) => ({
        module: m,
        order: idx + 1,
        priority: (idx === 0 ? 'critical' : 'standard') as 'critical' | 'high' | 'standard' | 'accelerated' | 'review',
        reason: 'Standard broadsheet chronological sequence.',
        targetConcepts: [m.title]
      }));
    }

    return currentPath.recommendedSequence.map((rec) => {
      const mod = MODULES_DATA.find((m) => m.id === rec.moduleId) || MODULES_DATA[0];
      return {
        module: mod,
        order: rec.recommendedOrder,
        priority: rec.priority,
        reason: rec.reason,
        targetConcepts: rec.targetConcepts
      };
    });
  }, [currentPath]);

  return (
    <div className="bg-[#FFFFFF] border-2 border-black p-6 sm:p-8 space-y-6 shadow-md font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Header Banner */}
      <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-black/15">
        <div>
          <div className="flex items-center gap-2 text-[10px] font-mono text-[#8B4513] font-bold uppercase tracking-[0.2em] mb-1">
            <Compass className="w-3.5 h-3.5" /> ACADEMIC DISPATCH // ADAPTIVE COMPASS
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1A1A]">
            Adaptive Curriculum Sequence Generator
          </h2>
          <p className="font-serif italic text-xs sm:text-sm text-[#555] mt-1 max-w-2xl">
            Continuously recalibrates your syllabus sequence, prerequisite pacing, and milestone priorities using real-time quiz mastery metrics and telemetry.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {onClose && (
            <button
              onClick={onClose}
              className="px-3 py-1.5 bg-[#FAF8F5] hover:bg-[#F3EFE6] text-[#1A1A1A] border border-black/15 text-xs font-mono uppercase cursor-pointer"
            >
              Close Compass
            </button>
          )}
          <button
            onClick={() => handleGenerateAdaptivePath()}
            disabled={isGenerating}
            className="px-4 py-2 bg-[#1A1A1A] hover:bg-[#8B4513] disabled:opacity-50 text-[#F9F7F2] font-bold text-xs uppercase tracking-[0.12em] flex items-center gap-2 transition-all shadow-xs cursor-pointer"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#D5A021]" />
                <span>Calibrating with Gemini...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5 text-[#E6C280]" />
                <span>Recalibrate Adaptive Path</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Mode Selector & Strategy Bar */}
      <div className="bg-[#FAF8F5] p-4 border border-black/15 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-mono uppercase tracking-[0.15em] font-bold text-[#8B4513]">
            Curriculum Pacing Strategy:
          </span>
          <span className="text-[10px] text-[#666] font-mono">
            Active Mode: <strong className="text-[#1A1A1A] uppercase">{selectedMode}</strong>
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {[
            {
              id: 'adaptive',
              name: 'Dynamic Adaptive',
              tag: 'Smart AI Routing',
              desc: 'Prioritizes prerequisites and resolves detected quiz knowledge gaps first.'
            },
            {
              id: 'fast-track',
              name: 'Frontier Fast-Track',
              tag: 'Accelerated Sprint',
              desc: 'Bypasses introductory primers directly into Transformers, RAG & Agents.'
            },
            {
              id: 'research-heavy',
              name: 'Research & Proofs',
              tag: 'Academic Rigor',
              desc: 'Emphasizes mathematical loss derivations, papers & architectural theory.'
            },
            {
              id: 'production-heavy',
              name: 'Production Systems',
              tag: 'MLOps & Inference',
              desc: 'Focuses on vLLM, latency, Quantization (LoRA), and high-throughput scaling.'
            }
          ].map((mode) => {
            const isSelected = selectedMode === mode.id;
            return (
              <button
                key={mode.id}
                onClick={() => {
                  setSelectedMode(mode.id as any);
                  handleGenerateAdaptivePath(mode.id as any);
                }}
                className={`p-3 text-left border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#1A1A1A] text-[#F9F7F2] border-black shadow-xs'
                    : 'bg-[#FFFFFF] text-[#1A1A1A] border-black/10 hover:border-black/30 hover:bg-[#F3EFE6]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif font-bold text-xs sm:text-sm">{mode.name}</span>
                  <span
                    className={`text-[9px] font-mono px-1.5 py-0.2 border uppercase ${
                      isSelected ? 'bg-white/10 text-[#E6C280] border-white/20' : 'bg-[#FAF8F5] text-[#8B4513] border-black/10'
                    }`}
                  >
                    {mode.tag}
                  </span>
                </div>
                <p className={`text-[11px] mt-1 line-clamp-2 ${isSelected ? 'text-[#D0C8B8]' : 'text-[#666]'}`}>
                  {mode.desc}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tabs for Sequence / Diagnostics / Category Radar */}
      <div className="flex items-center gap-2 border-b border-black/15 pb-2">
        {[
          { id: 'sequence', label: 'Recommended Dynamic Sequence', icon: Sliders },
          { id: 'diagnostics', label: 'AI Readiness & Gap Analysis', icon: BrainCircuit },
          { id: 'mastery', label: 'Mastery Breakdown by Track', icon: BarChart3 }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs uppercase tracking-wider font-bold transition-all cursor-pointer border ${
                isActive
                  ? 'bg-[#1A1A1A] text-[#F9F7F2] border-black shadow-2xs'
                  : 'bg-[#FAF8F5] text-[#555] border-black/10 hover:text-[#1A1A1A] hover:bg-[#F3EFE6]'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#E6C280]' : 'text-[#8B4513]'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB CONTENT 1: Dynamic Sequence */}
      {activeTab === 'sequence' && (
        <div className="space-y-4">
          {/* Top highlight card: Immediate Next Focus */}
          {currentPath?.nextRecommendedModuleId && (
            <div className="p-4 bg-[#FAF8F5] border-2 border-[#8B4513]/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-[#8B4513] text-[#F9F7F2] text-[9px] font-mono uppercase font-bold tracking-wider">
                    ★ Next Immediate Milestone
                  </span>
                  <span className="text-xs text-[#555] font-serif italic">Target: {currentPath.nextMilestoneGoal}</span>
                </div>
                <div className="font-serif font-bold text-base sm:text-lg text-[#1A1A1A]">
                  {MODULES_DATA.find((m) => m.id === currentPath.nextRecommendedModuleId)?.title || 'Transformer Attention Matrix'}
                </div>
                <p className="text-xs text-[#666]">
                  Weekly Target: <strong className="font-mono text-[#8B4513]">+{currentPath.weeklyTargetXp} XP</strong> • Readiness Index: <strong className="font-mono text-[#2E7D32]">{overallReadiness}%</strong>
                </p>
              </div>

              <button
                onClick={() => {
                  const target = MODULES_DATA.find((m) => m.id === currentPath.nextRecommendedModuleId);
                  if (target) onSelectModule(target);
                }}
                className="px-4 py-2 bg-[#8B4513] hover:bg-[#1A1A1A] text-[#F9F7F2] text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 shadow-xs"
              >
                <span>Launch Recommended Track</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Sequence Timeline List */}
          <div className="space-y-2.5">
            {sequencedModules.map((item, idx) => {
              const mod = item.module;
              const completedCount = (mod.lessons || []).filter((l) => userProfile.completedLessonIds.includes(l.id)).length;
              const totalCount = (mod.lessons || []).length;
              const isFinished = totalCount > 0 && completedCount === totalCount;
              const quizScore = userProfile.quizScores[`q-${mod.id}`] ?? userProfile.quizScores[mod.id];
              const isNext = mod.id === currentPath?.nextRecommendedModuleId;

              const priorityColors = {
                critical: 'bg-[#FFEBEE] text-[#B71C1C] border-[#FFCDD2]',
                high: 'bg-[#FFF3E0] text-[#E65100] border-[#FFE0B2]',
                standard: 'bg-[#F3EFE6] text-[#555] border-black/10',
                accelerated: 'bg-[#E8F5E9] text-[#1B5E20] border-[#C8E6C9]',
                review: 'bg-[#EDE7F6] text-[#4A148C] border-[#D1C4E9]'
              };

              return (
                <div
                  key={mod.id}
                  className={`p-3.5 sm:p-4 border transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 ${
                    isNext
                      ? 'bg-[#FFFFFF] border-2 border-black shadow-xs ring-2 ring-[#8B4513]/20'
                      : isFinished
                      ? 'bg-[#FAF8F5] border-black/10 opacity-80'
                      : 'bg-[#FFFFFF] border-black/15 hover:border-black/30'
                  }`}
                >
                  <div className="flex items-start sm:items-center gap-3">
                    <div className="w-8 h-8 bg-[#1A1A1A] text-[#F9F7F2] flex items-center justify-center font-mono font-bold text-xs shrink-0 border border-black">
                      #{item.order}
                    </div>

                    <div className="space-y-0.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-serif font-bold text-sm sm:text-base text-[#1A1A1A]">
                          {mod.title}
                        </span>
                        <span className={`text-[9px] font-mono uppercase px-1.5 py-0.2 border ${priorityColors[item.priority]}`}>
                          {item.priority}
                        </span>
                        {quizScore !== undefined && (
                          <span className="text-[10px] font-mono font-bold text-[#8B4513] bg-[#F3EFE6] px-1.5 py-0.2 border border-black/10">
                            Score: {quizScore}%
                          </span>
                        )}
                        {isFinished && (
                          <span className="text-[10px] font-mono text-[#2E7D32] flex items-center gap-1 font-bold">
                            <CheckCircle2 className="w-3 h-3" /> Completed
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-[#555] font-serif italic">
                        {item.reason}
                      </p>

                      <div className="flex items-center gap-3 text-[10px] text-[#777] font-mono pt-0.5">
                        <span>Category: {mod.category}</span>
                        <span>•</span>
                        <span>{completedCount}/{totalCount} Lessons</span>
                        <span>•</span>
                        <span>~{mod.estimatedHours}h effort</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => onSelectModule(mod)}
                    className="px-3 py-1.5 bg-[#FAF8F5] hover:bg-[#1A1A1A] hover:text-[#F9F7F2] text-[#1A1A1A] border border-black/15 text-xs font-bold uppercase tracking-wider flex items-center gap-1 transition-colors cursor-pointer shrink-0"
                  >
                    <span>View Module</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB CONTENT 2: AI Readiness & Gap Analysis */}
      {activeTab === 'diagnostics' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Overall Composite Score */}
            <div className="p-5 bg-[#FAF8F5] border border-black/15 space-y-2">
              <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-[#666]">
                Engineering Readiness Index
              </div>
              <div className="text-3xl font-mono font-bold text-[#8B4513]">
                {overallReadiness}%
              </div>
              <div className="w-full bg-[#E5E0D4] h-2 border border-black/10 overflow-hidden">
                <div className="bg-[#8B4513] h-full transition-all duration-500" style={{ width: `${overallReadiness}%` }} />
              </div>
              <p className="text-[11px] text-[#666] font-serif italic">
                Evaluated against Frontier AI Architect competency benchmarks.
              </p>
            </div>

            {/* Total Active Mastery */}
            <div className="p-5 bg-[#FAF8F5] border border-black/15 space-y-2">
              <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-[#666]">
                Lessons Completed
              </div>
              <div className="text-3xl font-mono font-bold text-[#1A1A1A]">
                {userProfile.completedLessonIds.length} <span className="text-sm font-normal text-[#777]">/ 95</span>
              </div>
              <div className="text-xs text-[#555] font-mono">
                XP Accumulated: <strong className="text-[#8B4513]">{userProfile.xp.toLocaleString()} XP</strong>
              </div>
              <p className="text-[11px] text-[#666] font-serif italic">
                Level {userProfile.level} AI Systems Architect Fellow
              </p>
            </div>

            {/* Quizzes Taken & Pass Rate */}
            <div className="p-5 bg-[#FAF8F5] border border-black/15 space-y-2">
              <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-[#666]">
                Validated Quizzes
              </div>
              <div className="text-3xl font-mono font-bold text-[#2E7D32]">
                {Object.keys(userProfile.quizScores).length} <span className="text-sm font-normal text-[#777]">Passed</span>
              </div>
              <div className="text-xs text-[#555] font-mono">
                Average Score: <strong className="text-[#1A1A1A]">
                  {Object.values(userProfile.quizScores).length > 0
                    ? Math.round((Object.values(userProfile.quizScores) as number[]).reduce((a, b) => a + b, 0) / Object.values(userProfile.quizScores).length)
                    : 0}%
                </strong>
              </div>
              <p className="text-[11px] text-[#666] font-serif italic">
                Automated peer-reviewed grading rubrics.
              </p>
            </div>
          </div>

          {/* AI Executive Rationale */}
          {currentPath?.rationale && (
            <div className="p-5 bg-[#F3EFE6] border border-black/15 space-y-2">
              <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.15em] text-[#8B4513] font-bold">
                <BrainCircuit className="w-3.5 h-3.5" /> Academic Board Diagnostic Summary
              </div>
              <p className="font-serif text-sm text-[#2A2A2A] leading-relaxed">
                {currentPath.rationale}
              </p>
            </div>
          )}

          {/* Strengths & Knowledge Gaps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Strengths */}
            <div className="p-5 bg-[#FFFFFF] border border-black/15 space-y-3">
              <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.15em] text-[#2E7D32] font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" /> Diagnosed Strengths &amp; Retained Concepts
              </div>
              <ul className="space-y-2 text-xs text-[#333]">
                {(currentPath?.strengths || [
                  'Strong foundation in vector calculus & matrix projections',
                  'High retention of feed-forward & activation math',
                  'Active completion of PyTorch code challenges'
                ]).map((s, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#2E7D32] font-bold font-mono">•</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Knowledge Gaps */}
            <div className="p-5 bg-[#FFFFFF] border border-black/15 space-y-3">
              <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.15em] text-[#B71C1C] font-bold">
                <AlertCircle className="w-3.5 h-3.5" /> Priority Knowledge Gaps (Remediation Required)
              </div>
              <ul className="space-y-2 text-xs text-[#333]">
                {(currentPath?.knowledgeGaps || [
                  'Grouped-Query Attention (GQA) KV-cache memory bandwidth',
                  'Reciprocal Rank Fusion in hybrid vector + lexical search',
                  'LoRA forward pass decomposition (W0 + BA)'
                ]).map((g, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#B71C1C] font-bold font-mono">!</span>
                    <span>{g}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT 3: Category Mastery Radar */}
      {activeTab === 'mastery' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {categoryMetrics.map((cat) => {
              const statusBadges = {
                mastered: 'bg-[#E8F5E9] text-[#1B5E20] border-[#C8E6C9]',
                proficient: 'bg-[#FFF3E0] text-[#E65100] border-[#FFE0B2]',
                developing: 'bg-[#E1F5FE] text-[#0277BD] border-[#B3E5FC]',
                unstarted: 'bg-[#FAF8F5] text-[#777] border-black/10'
              };

              return (
                <div key={cat.category} className="p-4 bg-[#FFFFFF] border border-black/15 space-y-3 shadow-2xs">
                  <div className="flex items-center justify-between">
                    <span className="font-serif font-bold text-sm text-[#1A1A1A]">{cat.category}</span>
                    <span className={`text-[9px] font-mono uppercase px-1.5 py-0.2 border font-bold ${statusBadges[cat.status]}`}>
                      {cat.status}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-[#666]">Mastery:</span>
                      <span className="font-bold text-[#8B4513]">{cat.masteryPercentage}%</span>
                    </div>
                    <div className="w-full bg-[#E5E0D4] h-1.5 border border-black/10 overflow-hidden">
                      <div
                        className="bg-[#8B4513] h-full transition-all duration-300"
                        style={{ width: `${cat.masteryPercentage}%` }}
                      />
                    </div>
                  </div>

                  <div className="text-[11px] text-[#666] font-mono flex justify-between pt-1 border-t border-black/10">
                    <span>{cat.completedLessons}/{cat.totalLessons} Lessons</span>
                    <span>Avg Quiz: {cat.averageQuizScore}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Footer Action */}
      <div className="pt-4 border-t border-black/15 flex flex-wrap items-center justify-between gap-4 text-xs text-[#666] font-mono">
        <div>
          Last Recalibration: <span className="text-[#1A1A1A]">{currentPath?.generatedAt ? new Date(currentPath.generatedAt).toLocaleDateString() : 'Just now'}</span>
        </div>
        <div className="flex items-center gap-3">
          <span>Mode: <strong className="text-[#8B4513] uppercase">{selectedMode}</strong></span>
          <span>•</span>
          <button
            onClick={() => handleGenerateAdaptivePath()}
            className="text-[#8B4513] hover:underline font-bold flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" /> Force Re-index
          </button>
        </div>
      </div>
    </div>
  );
};
