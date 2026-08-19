import React, { useState, useEffect } from 'react';
import { UserProfile, GenAiConcept } from './types';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { SearchModal } from './components/layout/SearchModal';
import { CustomCursor } from './components/layout/CustomCursor';
import { ScrollProgressBar } from './components/layout/ScrollProgressBar';
import { AmbientBackground } from './components/layout/AmbientBackground';
import { GenAiRoadmapView } from './components/roadmap/GenAiRoadmapView';
import { ConceptLearningView } from './components/concept/ConceptLearningView';
import { AdaptivePathView } from './components/adaptive/AdaptivePathView';
import { GenAiResearchView } from './components/research/GenAiResearchView';
import { LabsHub } from './components/labs/LabsHub';
import { ProjectsDirectory } from './components/projects/ProjectsDirectory';
import { InterviewSimulator } from './components/ai/InterviewSimulator';
import { CertificateView } from './components/profile/CertificateView';
import { AiTutorModal } from './components/ai/AiTutorModal';
import { StudyModePanel } from './components/ai/StudyModePanel';
import { AuthModal } from './components/auth/AuthModal';
import { AuthView } from './components/auth/AuthView';
import { AuthMode } from './components/auth/types';
import { getConceptById, ALL_GENAI_CONCEPTS } from './data/genAiMasterData';

const INITIAL_PROFILE: UserProfile = {
  id: 'usr-fellow-01',
  name: 'Alex Thorne',
  email: 'alex.thorne@frontier.ai',
  role: 'AI Systems Architect Fellow',
  country: 'United States',
  language: 'en',
  selectedLanguage: 'en',
  goal: 'Master Foundation Model Architectures & Autonomous Agents',
  xp: 1450,
  level: 4,
  streakDays: 14,
  lastActiveDate: new Date().toISOString(),
  completedConceptIds: ['c-tokens-logits', 'c-embeddings-vectors', 'c-self-attention'],
  completedLessonIds: ['c-tokens-logits', 'c-embeddings-vectors'],
  completedProjectIds: ['p01-rag-engine'],
  quizScores: {
    'q-tokens-logits': 100,
    'q-self-attention': 95
  },
  masteredTestIds: ['c-tokens-logits'],
  bookmarks: ['c-self-attention', 'c-rag-fundamentals'],
  bookmarkedVideoIds: ['v-attn-01', 'v-rag-01'],
  watchedVideos: {
    'v-tok-01': 'watched',
    'v-emb-01': 'watched',
    'v-attn-01': 'in_progress'
  },
  videoWatchHistory: {
    'v-tok-01': { status: 'watched', conceptId: 'c-tokens-logits', updatedAt: new Date().toISOString() },
    'v-emb-01': { status: 'watched', conceptId: 'c-embeddings-vectors', updatedAt: new Date().toISOString() },
    'v-attn-01': { status: 'in_progress', conceptId: 'c-self-attention', updatedAt: new Date().toISOString() }
  },
  currentConceptId: 'c-transformer-architecture',
  certificates: [
    {
      id: 'cert-gm-2026',
      title: 'Certified Generative AI Foundations & Architecture',
      courseName: 'GENAI MASTER: Full-Stack AI Engineering & Frontiers',
      recipientName: 'Alex Thorne',
      issueDate: '2026-03-15',
      verificationCode: 'GM-CERT-9942-MASTER',
      skills: [
        'Self-Attention & Multi-Head Projections',
        'Hybrid RAG & Reciprocal Rank Fusion',
        'Autonomous ReAct Agent Trajectories',
        'LoRA & PEFT Hardware Sizing',
        'PyTorch Custom Kernel Construction',
        'LLM As A Judge Rubrics'
      ],
      track: 'AI Systems Engineering'
    }
  ],
  unlockedBadges: [
    '⚡ Attention Engineer',
    '🔍 RAG Pioneer',
    '🤖 Agent Sovereign',
    '📐 Math Foundations'
  ],
  projectTasksStatus: {
    'p01-rag-engine-t1': true,
    'p01-rag-engine-t2': true,
    'p01-rag-engine-t3': true,
    'p01-rag-engine-t4': true
  }
};

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('curriculum');
  const [selectedConceptId, setSelectedConceptId] = useState<string | null>(null);
  const [isAiTutorOpen, setIsAiTutorOpen] = useState<boolean>(false);
  const [tutorContext, setTutorContext] = useState<string>('Scaled Dot-Product Attention & Foundation Architectures');
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isStudyModeOpen, setIsStudyModeOpen] = useState<boolean>(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [authInitialMode, setAuthInitialMode] = useState<AuthMode>('login');
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem('gm_user_profile_v3');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      // fallback
    }
    return INITIAL_PROFILE;
  });

  useEffect(() => {
    try {
      localStorage.setItem('gm_user_profile_v3', JSON.stringify(userProfile));
    } catch (e) {
      // fallback
    }
  }, [userProfile]);

  // Global keyboard shortcut for Access Portal (Cmd+L / Ctrl+L)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'l') {
        e.preventDefault();
        setIsAuthModalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleOpenAuth = (mode: AuthMode = 'login') => {
    setAuthInitialMode(mode);
    setIsAuthModalOpen(true);
  };

  const handleAuthSuccess = (updated: Partial<UserProfile>) => {
    setUserProfile((prev) => {
      const newXp = updated.xp !== undefined ? updated.xp : prev.xp;
      const newLevel = updated.level !== undefined ? updated.level : Math.max(1, Math.floor(newXp / 400) + 1);
      return {
        ...prev,
        ...updated,
        xp: newXp,
        level: newLevel,
        lastActiveDate: new Date().toISOString()
      };
    });
  };

  const handleSelectTab = (tab: string) => {
    setCurrentTab(tab);
    if (tab === 'curriculum') {
      setSelectedConceptId(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectConcept = (conceptId: string) => {
    setSelectedConceptId(conceptId);
    setCurrentTab('curriculum');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleCompleteConcept = (conceptId: string) => {
    setUserProfile((prev) => {
      const alreadyDone = prev.completedConceptIds.includes(conceptId);
      const newDone = alreadyDone
        ? prev.completedConceptIds.filter((id) => id !== conceptId)
        : [...prev.completedConceptIds, conceptId];
      const newXp = alreadyDone ? Math.max(0, prev.xp - 50) : prev.xp + 50;
      const newLevel = Math.max(1, Math.floor(newXp / 400) + 1);

      return {
        ...prev,
        completedConceptIds: newDone,
        xp: newXp,
        level: newLevel
      };
    });
  };

  const handleOpenAiTutor = (context?: string) => {
    if (context) setTutorContext(context);
    setIsAiTutorOpen(true);
  };

  const handleUpdateProfile = (updated: Partial<UserProfile>) => {
    setUserProfile((prev) => ({
      ...prev,
      ...updated,
      level: updated.xp !== undefined ? Math.max(prev.level, Math.floor(updated.xp / 400) + 1) : prev.level
    }));
  };

  const handleLanguageChange = (lang: string) => {
    setUserProfile((prev) => ({ ...prev, language: lang, selectedLanguage: lang }));
  };

  const currentConcept = selectedConceptId ? getConceptById(selectedConceptId) : null;

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F0E8] text-[#111111] selection:bg-[#111111] selection:text-[#F4F0E8] font-sans antialiased overflow-x-hidden relative">
      {/* Top 2.5px Precision Scroll Progress */}
      <ScrollProgressBar />

      {/* Subtle Animated Ambient Background (Grid & Floating Particles) */}
      <AmbientBackground />

      {/* Desktop Luxury Magnetic Cursor */}
      <CustomCursor />

      {/* Top Header & Futuristic Navigation Bar */}
      <Navbar
        currentTab={currentTab}
        onSelectTab={handleSelectTab}
        userProfile={userProfile}
        onLanguageChange={handleLanguageChange}
        onOpenAiTutor={() => handleOpenAiTutor(currentConcept?.name || 'Generative AI Engineering Foundations')}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenStudyMode={() => setIsStudyModeOpen(true)}
        onOpenAuth={handleOpenAuth}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full pb-12 relative z-10">
        {/* TAB 0: FULL-PAGE AUTH VIEW (Optional dedicated route) */}
        {currentTab === 'auth' && (
          <AuthView
            userProfile={userProfile}
            onAuthSuccess={handleAuthSuccess}
            onReturnToCurriculum={() => handleSelectTab('curriculum')}
            initialMode={authInitialMode}
          />
        )}

        {/* TAB 1: CURRICULUM / ROADMAP */}
        {(currentTab === 'curriculum' || currentTab === 'roadmap') && (
          <>
            {currentConcept ? (
              <div className="space-y-4">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4">
                  <button
                    onClick={() => setSelectedConceptId(null)}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FFFFFF] border border-[#111111]/30 hover:border-[#111111] text-xs font-mono text-[#111111] hover:bg-[#EEE9DF] transition cursor-pointer shadow-sm"
                  >
                    ← Back to 19-Level Roadmap
                  </button>
                </div>
                <ConceptLearningView
                  concept={currentConcept}
                  userProfile={userProfile}
                  onSelectConcept={handleSelectConcept}
                  onCompleteConcept={handleToggleCompleteConcept}
                  onOpenAiTutor={(ctx) => handleOpenAiTutor(ctx || currentConcept.name)}
                  onUpdateUserProfile={handleUpdateProfile}
                />
              </div>
            ) : (
              <GenAiRoadmapView
                userProfile={userProfile}
                onSelectConcept={handleSelectConcept}
                onSelectTab={handleSelectTab}
                onOpenAiTutor={(ctx) => handleOpenAiTutor(ctx || 'Generative AI Engineering Foundations')}
              />
            )}
          </>
        )}

        {/* TAB 2: ADAPTIVE CAREER PATH ENGINE */}
        {currentTab === 'adaptive' && (
          <AdaptivePathView
            userProfile={userProfile}
            onSelectConcept={handleSelectConcept}
          />
        )}

        {/* TAB 3: SANDBOX / INTERACTIVE LABS */}
        {(currentTab === 'sandbox' || currentTab === 'labs') && (
          <LabsHub onOpenAiTutor={() => handleOpenAiTutor('Interactive Laboratory Simulator')} />
        )}

        {/* TAB 4: RESEARCH PAPERS BREAKTHROUGH HUB */}
        {(currentTab === 'research' || currentTab === 'papers') && (
          <GenAiResearchView onSelectConcept={handleSelectConcept} />
        )}

        {/* TAB 5: PROJECTS */}
        {currentTab === 'projects' && (
          <ProjectsDirectory
            userProfile={userProfile}
            onUpdateProfile={handleUpdateProfile}
          />
        )}

        {/* TAB 6: INTERVIEW SIMULATOR */}
        {currentTab === 'interview' && (
          <InterviewSimulator />
        )}

        {/* TAB 7: CREDENTIALS */}
        {currentTab === 'certificate' && (
          <CertificateView userProfile={userProfile} />
        )}
      </main>

      {/* Futuristic Editorial Colophon Footer */}
      <Footer
        onSelectTab={handleSelectTab}
        onOpenAiTutor={() => handleOpenAiTutor()}
        onOpenStudyMode={() => setIsStudyModeOpen(true)}
        onOpenAuth={handleOpenAuth}
      />

      {/* High-End AI Engineering Authentication Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onAuthSuccess={handleAuthSuccess}
        initialMode={authInitialMode}
      />

      {/* AI Persona Tutor Modal */}
      <AiTutorModal
        isOpen={isAiTutorOpen}
        onClose={() => setIsAiTutorOpen(false)}
        initialContext={tutorContext}
      />

      {/* Quick Search Palette (Ctrl+K) */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectConcept={handleSelectConcept}
        onSelectTab={handleSelectTab}
      />

      {/* AI Study Mode Floating Overlay / Modal */}
      {isStudyModeOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto">
          <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <StudyModePanel
              defaultTopic={currentConcept?.name || 'Scaled Dot-Product Attention & Softmax Scaling'}
              onClose={() => setIsStudyModeOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
