import React, { useState } from 'react';
import { Module, Lesson, UserProfile } from '../../types';
import { ArrowLeft, CheckCircle2, Play, BookOpen, Terminal, Sparkles, Award, ExternalLink, HelpCircle, ChevronRight, FileText } from 'lucide-react';
import { TransformerVisualizer } from '../tools/TransformerVisualizer';
import { VectorSpaceVisualizer } from '../tools/VectorSpaceVisualizer';
import { RagSimulator } from '../tools/RagSimulator';
import { AgentLoopVisualizer } from '../tools/AgentLoopVisualizer';
import { PromptStudio } from '../tools/PromptStudio';
import { LoraCalculator } from '../tools/LoraCalculator';
import { CodePlayground } from '../tools/CodePlayground';
import confetti from 'canvas-confetti';

interface ModuleDetailViewProps {
  module: Module;
  userProfile: UserProfile;
  onBack: () => void;
  onCompleteLesson: (lessonId: string, earnedXp: number) => void;
  onCompleteQuiz: (quizId: string, score: number, earnedXp: number) => void;
  onOpenAiTutor: (moduleTitle: string) => void;
}

export const ModuleDetailView: React.FC<ModuleDetailViewProps> = ({
  module,
  userProfile,
  onBack,
  onCompleteLesson,
  onCompleteQuiz,
  onOpenAiTutor
}) => {
  const [selectedLesson, setSelectedLesson] = useState<Lesson>(module.lessons[0] || ({} as Lesson));
  const [activeTab, setActiveTab] = useState<'theory' | 'interactive' | 'practice' | 'quiz'>('theory');

  // Quiz state
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [isQuizSubmitted, setIsQuizSubmitted] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number | null>(null);

  const isLessonCompleted = userProfile.completedLessonIds.includes(selectedLesson.id);

  const handleFinishLesson = () => {
    if (!isLessonCompleted) {
      onCompleteLesson(selectedLesson.id, 50);
      confetti({ particleCount: 60, spread: 60, origin: { y: 0.7 } });
    }
  };

  const handleQuizSubmit = () => {
    if (!module.quiz) return;
    let correct = 0;
    module.quiz.questions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctIndex) correct++;
    });
    const scorePercent = Math.round((correct / module.quiz.questions.length) * 100);
    setQuizScore(scorePercent);
    setIsQuizSubmitted(true);
    if (scorePercent >= 70) {
      onCompleteQuiz(module.quiz.id, scorePercent, 150);
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    }
  };

  const renderInteractiveTool = (toolId?: string) => {
    switch (toolId) {
      case 'transformer-visualizer':
        return <TransformerVisualizer />;
      case 'vector-space':
        return <VectorSpaceVisualizer />;
      case 'rag-simulator':
        return <RagSimulator />;
      case 'agent-loop':
        return <AgentLoopVisualizer />;
      case 'prompt-studio':
        return <PromptStudio />;
      case 'lora-calculator':
        return <LoraCalculator />;
      case 'code-runner':
      default:
        return <CodePlayground initialCode={selectedLesson.starterCode} />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Top Editorial Breadcrumb & Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-black/15">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-xs uppercase tracking-[0.1em] font-sans font-bold text-[#5A5A5A] hover:text-[#1A1A1A] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Curriculum Directory
        </button>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onOpenAiTutor(module.title)}
            className="px-3.5 py-1.5 bg-[#FFFFFF] hover:bg-[#F3EFE6] border border-black/20 text-[#1A1A1A] text-xs font-serif font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors shadow-2xs cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#8B4513]" />
            Ask Module Tutor
          </button>

          {!isLessonCompleted ? (
            <button
              onClick={handleFinishLesson}
              className="px-4 py-1.5 bg-[#1A1A1A] hover:bg-[#8B4513] text-[#F9F7F2] text-xs uppercase tracking-[0.1em] font-bold flex items-center gap-1.5 transition-colors shadow-xs cursor-pointer"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-[#D5A021]" />
              Mark Lesson Complete (+50 XP)
            </button>
          ) : (
            <span className="px-3.5 py-1.5 bg-[#E8F5E9] text-[#2E7D32] border border-[#A5D6A7] text-xs font-mono font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Completed
            </span>
          )}
        </div>
      </div>

      {/* Module Title Banner (Broadsheet Masthead Box) */}
      <div className="bg-[#F3EFE6] border border-black/15 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-4xl">
            <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] font-bold text-[#8B4513] mb-1">
              <span>TRACK {String(module.levelNumber).padStart(2, '0')}</span>
              <span className="text-black/30">•</span>
              <span>{module.category}</span>
              <span className="text-black/30">•</span>
              <span>{module.difficulty} LEVEL</span>
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1A1A1A]">
              {module.title}
            </h1>
            <p className="font-serif italic text-sm sm:text-base text-[#4A4A4A] mt-2 leading-relaxed">
              {module.tagline}
            </p>
          </div>

          <div className="bg-[#FFFFFF] px-4 py-3 border border-black/15 text-xs font-mono text-[#1A1A1A] shadow-2xs">
            <div className="text-[9px] uppercase tracking-wider text-[#777] font-sans">Track Sizing</div>
            <div className="font-bold font-serif text-sm mt-0.5">
              {module.lessons.length} Lessons • {module.estimatedHours}h Total
            </div>
          </div>
        </div>
      </div>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Lesson Directory Index (4 cols) */}
        <div className="lg:col-span-4 space-y-3">
          <div className="flex items-center justify-between px-1 border-b border-black/10 pb-2">
            <h2 className="text-[11px] font-sans font-bold uppercase tracking-[0.15em] text-[#5A5A5A]">
              Track Syllabus Index
            </h2>
            <span className="text-[10px] font-mono text-[#8B4513]">
              {module.lessons.length} Modules
            </span>
          </div>

          <div className="space-y-1.5">
            {module.lessons.map((lesson, idx) => {
              const isSelected = selectedLesson.id === lesson.id && activeTab !== 'quiz';
              const isCompleted = userProfile.completedLessonIds.includes(lesson.id);

              return (
                <button
                  key={lesson.id}
                  onClick={() => {
                    setSelectedLesson(lesson);
                    setActiveTab('theory');
                  }}
                  className={`w-full text-left p-3.5 border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#1A1A1A] text-[#F9F7F2] border-black shadow-xs'
                      : 'bg-[#FFFFFF] text-[#1A1A1A] border-black/10 hover:border-black/30 hover:bg-[#FAF8F5]'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] mb-1 font-mono">
                    <span className={isSelected ? 'text-[#D5A021]' : 'text-[#8B4513]'}>
                      LESSON {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className={isSelected ? 'text-white/60' : 'text-[#777]'}>
                      {lesson.durationMinutes} mins
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-serif font-bold text-xs sm:text-sm line-clamp-1">
                      {lesson.title}
                    </h3>
                    {isCompleted && (
                      <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${isSelected ? 'text-[#81C784]' : 'text-[#2E7D32]'}`} />
                    )}
                  </div>
                </button>
              );
            })}

            {/* Quiz Tab Trigger */}
            {module.quiz && (
              <button
                onClick={() => setActiveTab('quiz')}
                className={`w-full text-left p-3.5 border transition-all cursor-pointer mt-3 ${
                  activeTab === 'quiz'
                    ? 'bg-[#1A1A1A] text-[#F9F7F2] border-black shadow-xs'
                    : 'bg-[#F3EFE6] text-[#1A1A1A] border-black/15 hover:border-black/30'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] mb-1 font-mono">
                  <span className={activeTab === 'quiz' ? 'text-[#D5A021]' : 'text-[#8B4513]'}>
                    FINAL EXAMINATION
                  </span>
                  <span className="font-bold text-[#8B4513]">+150 XP</span>
                </div>
                <div className="flex items-center justify-between">
                  <h3 className="font-serif font-bold text-xs sm:text-sm flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-[#8B4513]" />
                    {module.quiz.title}
                  </h3>
                  {userProfile.quizScores[module.quiz.id] !== undefined && (
                    <span className="text-xs font-mono font-bold text-[#2E7D32]">
                      {userProfile.quizScores[module.quiz.id]}%
                    </span>
                  )}
                </div>
              </button>
            )}
          </div>
        </div>

        {/* Right Column: Content Body & Interactive Workbench (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          {activeTab !== 'quiz' && (
            <>
              {/* Section Mode Switcher Tabs */}
              <div className="flex items-center gap-1 pb-1 border-b border-black/15">
                {[
                  { id: 'theory', label: 'Theory & Derivations', icon: BookOpen },
                  { id: 'interactive', label: 'Interactive Sandbox', icon: Sparkles },
                  { id: 'practice', label: 'Coding Challenge', icon: Terminal }
                ].map((tabItem) => {
                  const Icon = tabItem.icon;
                  const isActive = activeTab === tabItem.id;
                  return (
                    <button
                      key={tabItem.id}
                      onClick={() => setActiveTab(tabItem.id as any)}
                      className={`flex items-center gap-1.5 px-3.5 py-2 text-xs uppercase tracking-[0.1em] font-sans font-medium transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#1A1A1A] text-[#F9F7F2] font-bold shadow-2xs'
                          : 'bg-[#FFFFFF] text-[#5A5A5A] hover:text-[#1A1A1A] hover:bg-[#F3EFE6] border border-black/10'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 text-[#8B4513]" />
                      {tabItem.label}
                    </button>
                  );
                })}
              </div>

              {/* Theory Tab */}
              {activeTab === 'theory' && (
                <article className="bg-[#FFFFFF] border border-black/15 p-6 sm:p-8 space-y-6 shadow-2xs">
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8B4513] font-bold mb-1">
                      READING DISPATCH
                    </div>
                    <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1A1A1A] leading-tight">
                      {selectedLesson.title}
                    </h2>
                    <p className="font-serif italic text-sm text-[#4A4A4A] mt-2 leading-relaxed border-l-2 border-[#8B4513] pl-3">
                      {selectedLesson.summary}
                    </p>
                  </div>

                  {/* Video Embed */}
                  {selectedLesson.videoUrl && (
                    <div className="overflow-hidden border border-black/15 bg-black aspect-video w-full">
                      <iframe
                        src={selectedLesson.videoUrl}
                        title={selectedLesson.videoTitle || 'Lesson Video Lecture'}
                        className="w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  )}

                  {/* Learning Objectives */}
                  {selectedLesson.learningObjectives && selectedLesson.learningObjectives.length > 0 && (
                    <div className="p-4 bg-[#F3EFE6] border border-black/10 space-y-2">
                      <h4 className="text-[10px] font-sans font-bold uppercase tracking-[0.15em] text-[#8B4513]">
                        Core Learning Objectives
                      </h4>
                      <ul className="space-y-1 text-xs text-[#2A2A2A] list-disc list-inside font-sans">
                        {selectedLesson.learningObjectives.map((obj, i) => (
                          <li key={i}>{obj}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Rich Educational Text / Content */}
                  <div className="text-xs sm:text-sm text-[#1A1A1A] leading-relaxed font-sans whitespace-pre-wrap space-y-4">
                    {selectedLesson.content}
                  </div>

                  {/* Resources Links */}
                  {selectedLesson.resources && selectedLesson.resources.length > 0 && (
                    <div className="pt-5 border-t border-black/10 space-y-2">
                      <span className="text-[10px] font-sans font-bold uppercase tracking-[0.15em] text-[#666]">
                        Official Literature & References
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {selectedLesson.resources.map((res, i) => (
                          <a
                            key={i}
                            href={res.url}
                            target="_blank"
                            rel="noreferrer"
                            className="px-3 py-1.5 bg-[#F9F7F2] hover:bg-[#1A1A1A] hover:text-[#F9F7F2] text-[#1A1A1A] text-xs font-sans font-medium border border-black/15 flex items-center gap-1.5 transition-colors cursor-pointer group"
                          >
                            <span>{res.title}</span>
                            <ExternalLink className="w-3 h-3 text-[#8B4513] group-hover:text-white" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              )}

              {/* Interactive Tool Tab */}
              {activeTab === 'interactive' && (
                <div className="bg-[#FFFFFF] border border-black/15 p-6 shadow-2xs">
                  {renderInteractiveTool(selectedLesson.interactiveToolId)}
                </div>
              )}

              {/* Practice Challenge Tab */}
              {activeTab === 'practice' && (
                <div className="space-y-4">
                  {selectedLesson.practiceChallenge && (
                    <div className="p-5 bg-[#F3EFE6] border border-black/15 text-xs text-[#1A1A1A] space-y-1">
                      <strong className="text-[#8B4513] block font-sans font-bold uppercase tracking-[0.15em]">
                        Applied Challenge
                      </strong>
                      <p className="font-serif text-sm text-[#2A2A2A] mt-1">{selectedLesson.practiceChallenge}</p>
                    </div>
                  )}
                  <CodePlayground initialCode={selectedLesson.starterCode} />
                </div>
              )}
            </>
          )}

          {/* Module Mastery Quiz Tab */}
          {activeTab === 'quiz' && module.quiz && (
            <div className="bg-[#FFFFFF] border border-black/15 p-6 sm:p-8 space-y-6 shadow-2xs">
              <div className="flex items-center justify-between pb-4 border-b border-black/15">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8B4513] font-bold">
                    EVALUATION DOSSIER
                  </div>
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1A1A1A] mt-0.5">
                    {module.quiz.title}
                  </h2>
                  <p className="font-serif italic text-xs text-[#5A5A5A] mt-1">
                    Complete this assessment with 70% or higher to unlock the certification milestone and earn 150 XP.
                  </p>
                </div>
                {isQuizSubmitted && quizScore !== null && (
                  <div className="space-y-2">
                    <div
                      className={`px-4 py-2 font-mono font-bold text-sm border ${
                        quizScore >= 70
                          ? 'bg-[#E8F5E9] text-[#2E7D32] border-[#A5D6A7]'
                          : 'bg-[#FFEBEE] text-[#C62828] border-[#EF9A9A]'
                      }`}
                    >
                      Score: {quizScore}% {quizScore >= 70 ? '✓ Mastery Achieved (Honors)' : 'Remediation Advised (<70%)'}
                    </div>
                    <div className="text-[11px] font-mono text-[#8B4513] flex items-center gap-1.5 bg-[#FAF8F5] p-2 border border-black/10">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Adaptive Learning Path updated! Curriculum sequence recalibrated with this score.</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Questions */}
              <div className="space-y-6">
                {module.quiz.questions.map((q, qIdx) => {
                  const chosenOpt = selectedAnswers[q.id];
                  const isCorrect = chosenOpt === q.correctIndex;

                  return (
                    <div key={q.id} className="p-5 bg-[#FAF8F5] border border-black/10 space-y-3">
                      <div className="flex items-center justify-between text-xs font-mono text-[#8B4513] font-bold">
                        <span>QUESTION {String(qIdx + 1).padStart(2, '0')}</span>
                        <span className="text-[#666] font-normal">{q.topic}</span>
                      </div>
                      <h3 className="font-serif font-bold text-base text-[#1A1A1A]">{q.question}</h3>

                      {/* Options */}
                      <div className="space-y-2 pt-1">
                        {q.options.map((opt, optIdx) => {
                          const isSelected = chosenOpt === optIdx;
                          let btnStyle = 'bg-[#FFFFFF] border-black/15 text-[#1A1A1A] hover:bg-[#F3EFE6]';

                          if (isQuizSubmitted) {
                            if (optIdx === q.correctIndex) {
                              btnStyle = 'bg-[#E8F5E9] border-[#2E7D32] text-[#1B5E20] font-bold';
                            } else if (isSelected && !isCorrect) {
                              btnStyle = 'bg-[#FFEBEE] border-[#C62828] text-[#B71C1C] line-through';
                            }
                          } else if (isSelected) {
                            btnStyle = 'bg-[#1A1A1A] text-[#F9F7F2] border-black font-semibold';
                          }

                          return (
                            <button
                              key={optIdx}
                              disabled={isQuizSubmitted}
                              onClick={() => setSelectedAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                              className={`w-full text-left p-3.5 border text-xs font-sans transition-all cursor-pointer ${btnStyle}`}
                            >
                              <span className="font-mono mr-2 font-bold">{String.fromCharCode(65 + optIdx)}.</span>
                              {opt}
                            </button>
                          );
                        })}
                      </div>

                      {/* Explanation Reveal */}
                      {isQuizSubmitted && (
                        <div className="p-3.5 bg-[#FFFFFF] border border-black/10 text-xs space-y-1 text-[#2A2A2A]">
                          <strong className="text-[#8B4513] block font-mono font-bold">Explanatory Note:</strong>
                          <p className="font-serif italic">{q.explanation}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-end pt-4 border-t border-black/15">
                {!isQuizSubmitted ? (
                  <button
                    onClick={handleQuizSubmit}
                    disabled={Object.keys(selectedAnswers).length < module.quiz.questions.length}
                    className="px-6 py-2.5 bg-[#1A1A1A] hover:bg-[#8B4513] disabled:opacity-40 text-[#F9F7F2] text-xs uppercase tracking-[0.15em] font-bold transition-colors cursor-pointer"
                  >
                    Submit Assessment
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setIsQuizSubmitted(false);
                      setSelectedAnswers({});
                      setQuizScore(null);
                    }}
                    className="px-5 py-2.5 bg-[#FFFFFF] hover:bg-[#F3EFE6] border border-black/20 text-[#1A1A1A] text-xs uppercase tracking-[0.1em] font-bold transition-colors cursor-pointer"
                  >
                    Retake Assessment
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
