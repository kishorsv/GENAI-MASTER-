import React, { useState, useMemo } from 'react';
import { Module, UserProfile, ModuleCategory, DifficultyLevel } from '../../types';
import { MODULES_DATA } from '../../data/modulesData';
import { 
  Search, 
  BookOpen, 
  CheckCircle2, 
  Award, 
  Clock, 
  ArrowRight, 
  Sparkles, 
  Filter, 
  ChevronRight, 
  Layers, 
  Flame, 
  FileText,
  Compass,
  Sliders,
  AlertCircle,
  TrendingUp,
  BrainCircuit,
  RotateCcw
} from 'lucide-react';
import { AdaptivePathGenerator } from './AdaptivePathGenerator';

interface CurriculumDirectoryProps {
  userProfile: UserProfile;
  onUpdateProfile: (updated: Partial<UserProfile>) => void;
  onSelectModule: (module: Module) => void;
  onOpenAiTutor: (context?: string) => void;
  onOpenStudyMode: () => void;
}

export const CurriculumDirectory: React.FC<CurriculumDirectoryProps> = ({
  userProfile,
  onUpdateProfile,
  onSelectModule,
  onOpenAiTutor,
  onOpenStudyMode
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortOrder, setSortOrder] = useState<'adaptive' | 'track-number' | 'mastery-level'>('adaptive');
  const [isAdaptiveModalOpen, setIsAdaptiveModalOpen] = useState<boolean>(false);

  const categories = [
    'All',
    'Foundations',
    'Core ML & DL',
    'Transformers & LLMs',
    'Modern GenAI',
    'Applied Engineering',
    'Advanced & Research'
  ];

  const currentPath = userProfile.adaptivePath;

  // Build recommendation lookup
  const recMap = useMemo(() => {
    const map = new Map<string, { order: number; priority: string; reason: string }>();
    if (currentPath?.recommendedSequence) {
      currentPath.recommendedSequence.forEach((item) => {
        map.set(item.moduleId, {
          order: item.recommendedOrder,
          priority: item.priority,
          reason: item.reason
        });
      });
    }
    return map;
  }, [currentPath]);

  const filteredAndSortedModules = useMemo(() => {
    const filtered = MODULES_DATA.filter((m) => {
      const matchCat = selectedCategory === 'All' || m.category === selectedCategory;
      const matchDiff = selectedDifficulty === 'All' || m.difficulty === selectedDifficulty;
      const matchSearch =
        searchQuery.trim() === '' ||
        m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchDiff && matchSearch;
    });

    return filtered.sort((a, b) => {
      if (sortOrder === 'adaptive') {
        const orderA = recMap.get(a.id)?.order ?? a.levelNumber;
        const orderB = recMap.get(b.id)?.order ?? b.levelNumber;
        return orderA - orderB;
      }
      if (sortOrder === 'mastery-level') {
        const aScore = userProfile.quizScores[`q-${a.id}`] ?? userProfile.quizScores[a.id] ?? -1;
        const bScore = userProfile.quizScores[`q-${b.id}`] ?? userProfile.quizScores[b.id] ?? -1;
        return bScore - aScore;
      }
      return a.levelNumber - b.levelNumber;
    });
  }, [selectedCategory, selectedDifficulty, searchQuery, sortOrder, recMap, userProfile]);

  const totalLessons = MODULES_DATA.reduce((sum, m) => sum + (m.lessons?.length || m.lessonsCount || 0), 0);
  const completedLessonsCount = userProfile.completedLessonIds.length;
  const overallProgress = Math.round((completedLessonsCount / Math.max(1, totalLessons)) * 100);

  // Suggested next module based on adaptive engine or fallback
  const nextRecommendedModule = useMemo(() => {
    if (currentPath?.nextRecommendedModuleId) {
      const match = MODULES_DATA.find((m) => m.id === currentPath.nextRecommendedModuleId);
      if (match) return match;
    }
    // Fallback: find first uncompleted module
    const uncompleted = MODULES_DATA.find((m) => {
      const completedInMod = (m.lessons || []).filter((l) => userProfile.completedLessonIds.includes(l.id)).length;
      return completedInMod < (m.lessons || []).length;
    });
    return uncompleted || MODULES_DATA[0];
  }, [currentPath, userProfile]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8 font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Editorial Lead Section: Broadsheet Split */}
      <section className="border-b border-black/15 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Hero Dispatch (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between pr-0 lg:pr-6 lg:border-r border-black/10">
            <div>
              <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-mono text-[#8B4513] font-bold mb-2">
                <span>The Master Curriculum</span>
                <span className="text-black/30">•</span>
                <span>Adaptive 19-Track Syllabus</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A] leading-[1.1] tracking-tight">
                From Mathematical First Principles to Frontier AI Systems
              </h1>
              <p className="font-serif italic text-base sm:text-lg text-[#4A4A4A] mt-4 leading-relaxed">
                A rigorous, multi-track curriculum engineered for modern AI practitioners. Master tensor linear algebra, PyTorch neural optimization, Self-Attention dynamics, enterprise RAG, and autonomous agent swarms.
              </p>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 mt-6 pt-6 border-t border-black/10">
              <button
                onClick={() => onSelectModule(nextRecommendedModule)}
                className="px-5 py-2.5 bg-[#1A1A1A] hover:bg-[#8B4513] text-[#F9F7F2] text-xs uppercase tracking-[0.15em] font-bold flex items-center gap-2 transition-colors shadow-xs cursor-pointer"
              >
                <span>Launch Recommended: {nextRecommendedModule.title.split(':')[0]}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setIsAdaptiveModalOpen(true)}
                className="px-4 py-2.5 bg-[#FFFFFF] hover:bg-[#F3EFE6] border border-black/20 text-[#8B4513] text-xs uppercase tracking-[0.1em] font-bold flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Compass className="w-3.5 h-3.5 text-[#8B4513]" />
                <span>Recalibrate Adaptive Path</span>
              </button>
              <button
                onClick={onOpenStudyMode}
                className="px-4 py-2.5 bg-[#FAF8F5] hover:bg-[#F3EFE6] border border-black/15 text-[#1A1A1A] text-xs uppercase tracking-[0.1em] font-medium flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#8B4513]" />
                <span>AI Study Mode</span>
              </button>
            </div>
          </div>

          {/* Right Editorial Dossier (5 cols) */}
          <div className="lg:col-span-5 bg-[#F3EFE6] p-6 border border-black/15 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-black/10 pb-3 mb-4">
                <span className="text-[10px] uppercase tracking-[0.2em] font-mono font-bold text-[#1A1A1A]">
                  CANDIDATE DOSSIER // MMXXVI
                </span>
                <span className="text-[10px] font-mono text-[#8B4513] font-bold">
                  {userProfile.role}
                </span>
              </div>

              {/* Progress Gauges */}
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-serif mb-1">
                    <span className="font-bold text-[#1A1A1A]">Curriculum Completion</span>
                    <span className="font-mono text-[#8B4513] font-bold">{overallProgress}% ({completedLessonsCount}/{totalLessons} Lessons)</span>
                  </div>
                  <div className="w-full h-2 bg-white border border-black/10 overflow-hidden">
                    <div
                      className="h-full bg-[#1A1A1A]"
                      style={{ width: `${overallProgress}%` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="bg-white p-3 border border-black/10">
                    <div className="text-[9px] uppercase tracking-[0.15em] font-sans text-[#777] font-semibold">Active Streak</div>
                    <div className="text-xl font-serif font-bold text-[#8B4513] flex items-center gap-1 mt-0.5">
                      <Flame className="w-4 h-4 fill-[#8B4513]" />
                      {userProfile.streakDays} Days
                    </div>
                  </div>
                  <div className="bg-white p-3 border border-black/10">
                    <div className="text-[9px] uppercase tracking-[0.15em] font-sans text-[#777] font-semibold">Total Experience</div>
                    <div className="text-xl font-mono font-bold text-[#1A1A1A] mt-0.5">
                      {userProfile.xp.toLocaleString()} <span className="text-xs font-sans text-[#8B4513]">XP</span>
                    </div>
                  </div>
                </div>

                {/* Adaptive Strategy Card */}
                <div className="bg-white p-3.5 border border-black/10 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] uppercase tracking-[0.15em] font-mono text-[#8B4513] font-bold flex items-center gap-1">
                      <Compass className="w-3 h-3" /> Adaptive Sequence Mode
                    </span>
                    <span className="text-[10px] font-mono font-bold uppercase bg-[#FAF8F5] border border-black/10 px-1.5 py-0.2">
                      {userProfile.learningSequenceMode || 'Dynamic Adaptive'}
                    </span>
                  </div>
                  <p className="text-[11px] font-serif italic text-[#555] line-clamp-2">
                    {currentPath?.rationale || 'Curriculum order is dynamically calibrated based on your quiz retention and concept prerequisites.'}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-black/10 flex items-center justify-between text-[11px] font-serif italic text-[#666]">
              <span>"Mastery requires confronting theoretical edge cases."</span>
              <button
                onClick={() => setIsAdaptiveModalOpen(true)}
                className="text-[#8B4513] hover:underline font-mono text-[10px] uppercase font-bold cursor-pointer"
              >
                View Full Path Map →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Adaptive Learning Path Quick Control Banner */}
      <section className="p-4 sm:p-5 bg-[#FAF8F5] border-2 border-black space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#8B4513] text-[#F9F7F2] flex items-center justify-center font-bold text-xs">
              <BrainCircuit className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif font-bold text-sm sm:text-base text-[#1A1A1A]">
                  Active Dynamic Sequence: {userProfile.learningSequenceMode ? userProfile.learningSequenceMode.toUpperCase() : 'ADAPTIVE AI'}
                </span>
                <span className="text-[9px] font-mono uppercase px-2 py-0.5 bg-[#2E7D32] text-white font-bold">
                  Telemetry Active
                </span>
              </div>
              <p className="text-xs font-serif italic text-[#555]">
                Next priority target: <strong>{nextRecommendedModule.title}</strong>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsAdaptiveModalOpen(true)}
              className="px-3.5 py-1.5 bg-[#1A1A1A] hover:bg-[#8B4513] text-[#F9F7F2] text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5 text-[#E6C280]" />
              <span>Configure Adaptive Path</span>
            </button>
          </div>
        </div>
      </section>

      {/* Filter and Search Controls Bar */}
      <section className="bg-[#FFFFFF] border border-black/15 p-4 shadow-2xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 text-xs tracking-wider uppercase font-medium whitespace-nowrap transition-colors cursor-pointer border ${
                    isSelected
                      ? 'bg-[#1A1A1A] text-[#F9F7F2] border-black font-bold'
                      : 'bg-transparent text-[#5A5A5A] border-transparent hover:text-[#1A1A1A] hover:bg-[#F3EFE6]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Search Field & Sort Selectors */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="relative flex-1 sm:w-56">
              <Search className="w-3.5 h-3.5 text-[#8B4513] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search tracks, topics, math..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#FAF8F5] border border-black/15 pl-8 pr-3 py-1.5 text-xs text-[#1A1A1A] placeholder-[#888] focus:outline-none focus:border-black font-sans"
              />
            </div>

            {/* Sequence Ordering Dropdown */}
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as any)}
              className="bg-[#FAF8F5] border border-black/15 px-2.5 py-1.5 text-xs text-[#1A1A1A] focus:outline-none cursor-pointer font-sans"
            >
              <option value="adaptive">Order: Adaptive AI Path (Smart)</option>
              <option value="track-number">Order: Syllabus Track # (1-19)</option>
              <option value="mastery-level">Order: Mastery Score</option>
            </select>

            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="bg-[#FAF8F5] border border-black/15 px-2.5 py-1.5 text-xs text-[#1A1A1A] focus:outline-none cursor-pointer font-sans"
            >
              <option value="All">All Difficulties</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
              <option value="Master">Master</option>
            </select>
          </div>
        </div>
      </section>

      {/* Track Modules Grid (Broadsheet Style) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between text-xs font-sans text-[#5A5A5A] border-b border-black/10 pb-2">
          <span className="uppercase tracking-[0.15em] font-semibold">
            Showing {filteredAndSortedModules.length} Tracks • Sorted by {sortOrder === 'adaptive' ? 'Adaptive AI Sequence' : sortOrder}
          </span>
          <span className="font-serif italic">Curated for 2026 AI Engineering Standards</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAndSortedModules.map((module) => {
            const completedInModule = (module.lessons || []).filter((l) =>
              userProfile.completedLessonIds.includes(l.id)
            ).length;
            const totalInModule = module.lessons?.length || module.lessonsCount || 1;
            const progress = Math.round((completedInModule / totalInModule) * 100);
            const quizScore = userProfile.quizScores[`q-${module.id}`] ?? userProfile.quizScores[module.id];
            const isQuizPassed = quizScore !== undefined && quizScore >= 80;
            const isNext = module.id === nextRecommendedModule.id;
            const recInfo = recMap.get(module.id);

            return (
              <div
                key={module.id}
                className={`bg-[#FFFFFF] border p-5 flex flex-col justify-between transition-all group ${
                  isNext
                    ? 'border-2 border-black shadow-md ring-2 ring-[#8B4513]/20'
                    : 'border-black/15 hover:border-black/50 shadow-2xs hover:shadow-xs'
                }`}
              >
                <div>
                  {/* Top Eyebrow & Level Marker */}
                  <div className="flex items-center justify-between border-b border-black/10 pb-2 mb-3">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-mono uppercase tracking-[0.15em] font-bold text-[#8B4513]">
                        {sortOrder === 'adaptive' && recInfo ? `SEQ #${recInfo.order} (TRK ${String(module.levelNumber).padStart(2, '0')})` : `TRACK ${String(module.levelNumber).padStart(2, '0')}`}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {isNext && (
                        <span className="text-[9px] uppercase tracking-wider font-mono font-bold px-1.5 py-0.5 bg-[#8B4513] text-[#F9F7F2]">
                          ★ NEXT
                        </span>
                      )}
                      <span className={`text-[9px] uppercase tracking-wider font-sans font-bold px-1.5 py-0.5 border ${
                        module.difficulty === 'Beginner' ? 'bg-emerald-50 text-emerald-800 border-emerald-300' :
                        module.difficulty === 'Intermediate' ? 'bg-blue-50 text-blue-800 border-blue-300' :
                        module.difficulty === 'Advanced' ? 'bg-amber-50 text-amber-900 border-amber-300' :
                        'bg-purple-50 text-purple-900 border-purple-300'
                      }`}>
                        {module.difficulty}
                      </span>
                    </div>
                  </div>

                  {/* Title and Tagline */}
                  <h2 className="font-serif font-bold text-lg sm:text-xl text-[#1A1A1A] group-hover:text-[#8B4513] transition-colors leading-tight">
                    {module.title}
                  </h2>
                  <p className="font-serif italic text-xs text-[#5A5A5A] mt-2 leading-relaxed line-clamp-2">
                    {module.tagline}
                  </p>

                  {/* AI Recommendation Context */}
                  {recInfo?.reason && sortOrder === 'adaptive' && (
                    <div className="mt-2.5 p-2 bg-[#FAF8F5] border border-black/10 text-[10px] text-[#666] font-serif italic line-clamp-2">
                      💡 {recInfo.reason}
                    </div>
                  )}

                  {/* Stats Bar */}
                  <div className="flex items-center gap-4 text-[11px] font-sans text-[#666] mt-4 pt-3 border-t border-black/5">
                    <span className="flex items-center gap-1">
                      <BookOpen className="w-3 h-3 text-[#8B4513]" />
                      {totalInModule} Lessons
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#8B4513]" />
                      {module.estimatedHours}h
                    </span>
                    {quizScore !== undefined && (
                      <span className={`flex items-center gap-1 font-mono font-bold ${isQuizPassed ? 'text-[#2E7D32]' : 'text-[#B71C1C]'}`}>
                        <Award className="w-3 h-3" />
                        Quiz: {quizScore}%
                      </span>
                    )}
                  </div>
                </div>

                {/* Progress Bar & Launch Button */}
                <div className="mt-5 pt-3 border-t border-black/10 space-y-3">
                  <div>
                    <div className="flex justify-between text-[10px] font-mono text-[#666] mb-1">
                      <span>Progress</span>
                      <span>{progress}%</span>
                    </div>
                    <div className="w-full h-1 bg-[#F3EFE6] overflow-hidden">
                      <div
                        className="h-full bg-[#1A1A1A]"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>

                  <button
                    onClick={() => onSelectModule(module)}
                    className={`w-full py-2 text-xs uppercase tracking-[0.1em] font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer border ${
                      isNext
                        ? 'bg-[#1A1A1A] hover:bg-[#8B4513] text-[#F9F7F2] border-black shadow-xs'
                        : 'bg-[#F9F7F2] hover:bg-[#1A1A1A] hover:text-[#F9F7F2] text-[#1A1A1A] border-black/20'
                    }`}
                  >
                    <span>{isNext ? 'Continue Priority Track' : 'Open Syllabus'}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Adaptive Path Calibration Modal */}
      {isAdaptiveModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs overflow-y-auto">
          <div className="w-full max-w-5xl max-h-[90vh] overflow-y-auto">
            <AdaptivePathGenerator
              userProfile={userProfile}
              onUpdateProfile={onUpdateProfile}
              onSelectModule={(mod) => {
                setIsAdaptiveModalOpen(false);
                onSelectModule(mod);
              }}
              onClose={() => setIsAdaptiveModalOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
};
