import React from 'react';
import { UserProfile } from '../../types';
import { SUPPORTED_LANGUAGES, t } from '../../data/i18n';
import { Sparkles, Flame, Award, Globe, BookOpen, Layers, FileText, FolderGit2, Search, Compass, Terminal, Sigma, CheckCircle2 } from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  userProfile: UserProfile;
  onLanguageChange: (lang: string) => void;
  onOpenAiTutor: () => void;
  onOpenSearch?: () => void;
  onOpenStudyMode?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onSelectTab,
  userProfile,
  onLanguageChange,
  onOpenAiTutor,
  onOpenSearch,
  onOpenStudyMode
}) => {
  const currentLang = userProfile.language || 'en';

  const navItems = [
    {
      id: 'curriculum',
      label: 'Curriculum',
      sublabel: '19 Levels',
      dispatch: 'SEC I',
      icon: BookOpen,
      badge: 'Roadmap'
    },
    {
      id: 'adaptive',
      label: 'Adaptive Path',
      sublabel: 'Career Engines',
      dispatch: 'SEC II',
      icon: Compass,
      badge: 'Adaptive'
    },
    {
      id: 'sandbox',
      label: 'Sandbox',
      sublabel: '9 Simulators',
      dispatch: 'SEC III',
      icon: Terminal,
      badge: 'Interactive'
    },
    {
      id: 'research',
      label: 'Research',
      sublabel: '12 Landmark Papers',
      dispatch: 'SEC IV',
      icon: FileText,
      badge: 'arXiv'
    },
    {
      id: 'projects',
      label: 'Projects',
      sublabel: 'Portfolio Lab',
      dispatch: 'SEC V',
      icon: FolderGit2,
      badge: 'Build'
    },
    {
      id: 'interview',
      label: 'Interview',
      sublabel: 'Exam Board',
      dispatch: 'SEC VI',
      icon: Award,
      badge: 'Evals'
    },
    {
      id: 'certificate',
      label: 'Credentials',
      sublabel: 'Diplomas',
      dispatch: 'SEC VII',
      icon: CheckCircle2,
      badge: 'Verified'
    }
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#F9F7F2]/95 backdrop-blur-md border-b border-black/15 shadow-xs font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Top Editorial Dateline Bar */}
      <div className="border-b border-black/10 bg-[#F3EFE6] px-4 sm:px-8 py-1.5 text-[11px] text-[#5A5A5A] flex items-center justify-between">
        <div className="flex items-center gap-3 tracking-[0.15em] uppercase font-['Plus_Jakarta_Sans',sans-serif] font-semibold">
          <span className="text-[#1A1A1A] font-bold">THE AI ENGINEERING DISPATCH</span>
          <span className="hidden md:inline text-black/20">•</span>
          <span className="hidden md:inline font-mono">VOL. IV, ISSUE MMXXVI</span>
          <span className="hidden lg:inline text-black/20">•</span>
          <span className="hidden lg:inline text-[#8B4513]">FROM MATHEMATICAL FOUNDATIONS TO AUTONOMOUS AGENTS</span>
        </div>
        <div className="flex items-center gap-4 text-xs font-['Plus_Jakarta_Sans',sans-serif]">
          <div className="flex items-center gap-1.5 text-[#8B4513] font-semibold">
            <Flame className="w-3.5 h-3.5 fill-[#8B4513]" />
            <span>{userProfile.streakDays} Day Streak</span>
          </div>
          <span className="text-black/20">•</span>
          <div className="font-mono text-[#1A1A1A] font-bold">
            Level {userProfile.level} <span className="text-[#8B4513] font-sans font-bold">({userProfile.xp.toLocaleString()} XP)</span>
          </div>
        </div>
      </div>

      {/* Main Masthead Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
        {/* Left: Publication Masthead */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => onSelectTab('curriculum')}
            className="flex items-center gap-3.5 text-left group cursor-pointer"
          >
            <div className="w-11 h-11 bg-[#1A1A1A] text-[#F9F7F2] flex items-center justify-center font-masthead font-black text-xl border border-black shadow-xs group-hover:bg-[#8B4513] transition-colors">
              GM
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <span className="font-masthead font-bold text-2xl sm:text-3xl tracking-[0.06em] text-[#1A1A1A] group-hover:text-[#8B4513] transition-colors">
                  GENAI MASTER
                </span>
                <span className="text-[9px] uppercase tracking-[0.2em] font-['Plus_Jakarta_Sans',sans-serif] px-2 py-0.5 bg-[#1A1A1A] text-[#F9F7F2] font-bold">
                  MASTER EDITION
                </span>
              </div>
              <p className="text-[11px] font-serif italic text-[#5A5A5A] -mt-0.5 hidden sm:block">
                The Comprehensive Interactive Curriculum &amp; Workbench for Generative AI Engineering
              </p>
            </div>
          </button>
        </div>

        {/* Right Controls: Search, Language, Mentor */}
        <div className="flex items-center gap-2.5">
          {/* Quick Search trigger */}
          {onOpenSearch && (
            <button
              onClick={onOpenSearch}
              title="Search curriculum & tools (Ctrl+K)"
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-[#FFFFFF] border border-black/15 text-xs text-[#5A5A5A] hover:border-black/40 hover:text-[#1A1A1A] transition-colors shadow-2xs cursor-pointer font-['Plus_Jakarta_Sans',sans-serif]"
            >
              <Search className="w-3.5 h-3.5 text-[#8B4513]" />
              <span className="font-serif italic text-xs">Search Index...</span>
              <kbd className="font-mono text-[10px] bg-[#F3EFE6] px-1.5 py-0.5 border border-black/10 text-[#777]">⌘K</kbd>
            </button>
          )}

          {/* Language Edition Selector */}
          <div className="relative flex items-center bg-[#FFFFFF] border border-black/15 px-2.5 py-1.5 text-xs text-[#1A1A1A] shadow-2xs hover:border-black/30 transition-colors">
            <Globe className="w-3.5 h-3.5 text-[#8B4513] mr-1.5 shrink-0" />
            <select
              value={currentLang}
              onChange={(e) => onLanguageChange(e.target.value)}
              className="bg-transparent text-xs text-[#1A1A1A] font-['Plus_Jakarta_Sans',sans-serif] font-medium focus:outline-none cursor-pointer pr-1"
            >
              {SUPPORTED_LANGUAGES.map((l) => (
                <option key={l.code} value={l.code} className="bg-white text-[#1A1A1A]">
                  {l.flag} {l.nativeName} ({l.name})
                </option>
              ))}
            </select>
          </div>

          {/* AI Mentor Trigger */}
          <button
            onClick={onOpenAiTutor}
            className="px-3.5 py-1.5 bg-[#1A1A1A] hover:bg-[#8B4513] text-[#F9F7F2] font-['Plus_Jakarta_Sans',sans-serif] font-bold text-xs uppercase tracking-[0.1em] flex items-center gap-2 transition-all shadow-xs cursor-pointer border border-black"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#E6C280]" />
            <span className="hidden sm:inline">Ask AI Mentor</span>
            <span className="sm:hidden">Mentor</span>
          </button>
        </div>
      </div>

      {/* Clean Horizontal Navigation Bar Beneath the Masthead */}
      <nav
        aria-label="Main Navigation"
        className="w-full bg-[#FAF8F5] border-t border-b border-black/15 font-['Plus_Jakarta_Sans',sans-serif]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 overflow-x-auto py-1 scrollbar-none">
          {/* Main Navigation Links */}
          <div className="flex items-center gap-1 sm:gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                currentTab === item.id ||
                (item.id === 'sandbox' && currentTab === 'labs') ||
                (item.id === 'research' && currentTab === 'papers');

              return (
                <button
                  key={item.id}
                  onClick={() => onSelectTab(item.id)}
                  className={`group relative flex items-center gap-2 px-3 sm:px-4 py-2 text-xs font-['Plus_Jakarta_Sans',sans-serif] uppercase tracking-[0.08em] whitespace-nowrap transition-all cursor-pointer border ${
                    isActive
                      ? 'bg-[#1A1A1A] text-[#F9F7F2] border-black font-bold shadow-xs'
                      : 'bg-transparent text-[#4A4A4A] border-transparent hover:text-[#1A1A1A] hover:bg-[#FFFFFF] hover:border-black/15 font-medium'
                  }`}
                >
                  <span
                    className={`text-[9px] font-mono font-bold ${
                      isActive ? 'text-[#D5A021]' : 'text-[#8B4513] group-hover:text-[#8B4513]'
                    }`}
                  >
                    {item.dispatch}
                  </span>
                  <Icon
                    className={`w-3.5 h-3.5 ${
                      isActive ? 'text-[#E6C280]' : 'text-[#777] group-hover:text-[#1A1A1A]'
                    }`}
                  />
                  <span>{item.label}</span>
                  <span
                    className={`hidden md:inline text-[9px] px-1.5 py-0.2 font-mono font-normal border ${
                      isActive
                        ? 'bg-white/10 text-white/90 border-white/20'
                        : 'bg-[#F3EFE6] text-[#666] border-black/10 group-hover:bg-[#FAF8F5]'
                    }`}
                  >
                    {item.sublabel}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Side Quick Action: Study Mode / Formula Derivations */}
          {onOpenStudyMode && (
            <div className="hidden lg:flex items-center gap-2 pl-4 border-l border-black/10 shrink-0">
              <button
                onClick={onOpenStudyMode}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-[#8B4513] hover:text-[#1A1A1A] hover:bg-[#FFFFFF] border border-[#8B4513]/20 hover:border-black/20 font-['Plus_Jakarta_Sans',sans-serif] font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer"
              >
                <Sigma className="w-3.5 h-3.5 text-[#8B4513]" />
                <span>AI Study Mode &amp; Formulae</span>
              </button>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
};

