import React, { useState, useRef, useEffect } from 'react';
import { UserProfile } from '../../types';
import { SUPPORTED_LANGUAGES } from '../../data/i18n';
import {
  Sparkles,
  Flame,
  Globe,
  BookOpen,
  Compass,
  Terminal,
  FileText,
  FolderGit2,
  BarChart3,
  Users,
  Search,
  Bell,
  CheckCircle2,
  ChevronDown,
  Menu,
  X,
  Zap,
  Award,
  ExternalLink,
  Code2,
  ShieldCheck,
  GraduationCap
} from 'lucide-react';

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
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [unreadNotifications, setUnreadNotifications] = useState(2);

  const profileRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  // Close menus on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setIsProfileMenuOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setIsNotificationsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navItems = [
    {
      id: 'curriculum',
      label: 'CURRICULUM',
      sublabel: '19 Levels',
      icon: BookOpen,
      badge: '19 Levels'
    },
    {
      id: 'adaptive',
      label: 'ADAPTIVE PATH',
      sublabel: 'Career Engines',
      icon: Compass,
      badge: 'Career'
    },
    {
      id: 'sandbox',
      label: 'SANDBOX',
      sublabel: '9 Simulators',
      icon: Terminal,
      badge: '9 Simulators'
    },
    {
      id: 'research',
      label: 'RESEARCH',
      sublabel: 'Papers & Knowledge',
      icon: FileText,
      badge: 'arXiv'
    },
    {
      id: 'projects',
      label: 'PROJECTS',
      sublabel: 'Build & Deploy',
      icon: FolderGit2,
      badge: 'Build'
    },
    {
      id: 'interview',
      label: 'PROGRESS',
      sublabel: 'Analytics & Evals',
      icon: BarChart3,
      badge: 'Evals'
    },
    {
      id: 'certificate',
      label: 'COMMUNITY',
      sublabel: 'Credentials & Forum',
      icon: Users,
      badge: 'Diplomas'
    }
  ];

  const notifications = [
    {
      id: 1,
      title: '🔥 14-Day Streak Reached!',
      desc: '+120 XP awarded for continuous AI Engineering study.',
      time: '10m ago',
      unread: true
    },
    {
      id: 2,
      title: '🔬 New ArXiv Paper Deconstruction',
      desc: 'DeepSeek-R1 Architecture breakdown added to Level 08.',
      time: '2h ago',
      unread: true
    },
    {
      id: 3,
      title: '⚡ Level 4 Milestone Unlocked',
      desc: 'Retrieval-Augmented Generation track is now accessible.',
      time: '1d ago',
      unread: false
    }
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0B1220] border-b border-[#1E293B] shadow-lg text-[#F8FAFC]">
      {/* 1. TOP MINIMAL INFORMATION BAR */}
      <div className="w-full bg-[#070B14] border-b border-[#1E293B]/80 px-4 sm:px-6 lg:px-8 py-1.5 text-xs font-mono">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          {/* Left: Brand Identity */}
          <div className="flex items-center gap-2 text-[#94A3B8] tracking-wider text-[11px]">
            <span className="font-bold text-[#F8FAFC] tracking-widest uppercase">GENAI MASTER</span>
            <span className="hidden sm:inline text-[#334155]">•</span>
            <span className="hidden sm:inline text-[#64748B] text-[11px] font-sans">
              AI Engineering Learning Platform
            </span>
          </div>

          {/* Right: Status Pills */}
          <div className="flex items-center gap-2 sm:gap-3 text-xs">
            {/* Streak Pill */}
            <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#D4A72C]/10 border border-[#D4A72C]/30 text-[#D4A72C] font-semibold text-[11px]">
              <Flame className="w-3.5 h-3.5 fill-[#D4A72C]" />
              <span>{userProfile.streakDays} Day Streak</span>
            </div>

            {/* Level & XP Pill */}
            <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#06B6D4]/10 border border-[#06B6D4]/30 text-[#06B6D4] font-semibold text-[11px]">
              <Zap className="w-3 h-3 fill-[#06B6D4]" />
              <span>Level {userProfile.level}</span>
              <span className="hidden md:inline text-[#64748B]">|</span>
              <span className="hidden md:inline text-[#F8FAFC]">
                {userProfile.xp.toLocaleString()} XP
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. MAIN HEADER (Logo, Search, Actions, Profile) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
        {/* Left Side: Modern Logo */}
        <button
          onClick={() => onSelectTab('curriculum')}
          className="flex items-center gap-3 text-left group cursor-pointer shrink-0 focus:outline-none"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#06B6D4] to-[#2563EB] text-[#0B1220] flex items-center justify-center font-bold text-lg tracking-tight font-heading shadow-md shadow-[#06B6D4]/20 group-hover:scale-105 transition-transform">
            GM
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-heading font-extrabold text-xl sm:text-2xl tracking-tight text-[#F8FAFC] group-hover:text-[#06B6D4] transition-colors">
                GENAI MASTER
              </span>
              <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#1E293B] text-[#06B6D4] border border-[#334155]">
                v4.2
              </span>
            </div>
            <p className="text-[11px] text-[#94A3B8] font-sans -mt-0.5 hidden sm:block">
              Interactive Generative AI Engineering Curriculum
            </p>
          </div>
        </button>

        {/* Center: Search Box */}
        <div className="flex-1 max-w-md hidden md:block">
          <button
            onClick={onOpenSearch}
            className="w-full flex items-center justify-between px-3.5 py-2 rounded-xl bg-[#111827] border border-[#1E293B] text-xs text-[#94A3B8] hover:border-[#06B6D4]/50 hover:bg-[#151D30] transition-all shadow-inner cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <Search className="w-4 h-4 text-[#06B6D4]" />
              <span className="font-sans text-xs">Search courses, concepts, models...</span>
            </div>
            <kbd className="px-2 py-0.5 rounded bg-[#1E293B] border border-[#334155] text-[10px] font-mono text-[#94A3B8]">
              ⌘ K
            </kbd>
          </button>
        </div>

        {/* Right Side: Language, Notification, AI Mentor, Profile Menu */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Mobile Search Button */}
          <button
            onClick={onOpenSearch}
            className="md:hidden p-2 rounded-xl bg-[#111827] border border-[#1E293B] text-[#94A3B8] hover:text-white cursor-pointer"
            title="Search (⌘K)"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Language Selector */}
          <div className="relative hidden sm:flex items-center bg-[#111827] border border-[#1E293B] rounded-xl px-2.5 py-1.5 text-xs text-[#F8FAFC] hover:border-[#334155] transition-colors">
            <Globe className="w-3.5 h-3.5 text-[#06B6D4] mr-1.5 shrink-0" />
            <select
              value={currentLang}
              onChange={(e) => onLanguageChange(e.target.value)}
              className="bg-transparent text-xs text-[#F8FAFC] font-sans font-medium focus:outline-none cursor-pointer pr-1"
            >
              {SUPPORTED_LANGUAGES.map((l) => (
                <option key={l.code} value={l.code} className="bg-[#111827] text-white">
                  {l.flag} {l.name}
                </option>
              ))}
            </select>
          </div>

          {/* Notification Button & Popover */}
          <div className="relative" ref={notifRef}>
            <button
              onClick={() => {
                setIsNotificationsOpen(!isNotificationsOpen);
                setUnreadNotifications(0);
              }}
              className="relative p-2 rounded-xl bg-[#111827] border border-[#1E293B] text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#334155] transition-colors cursor-pointer"
              title="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadNotifications > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#06B6D4] text-[#0B1220] font-mono font-bold text-[9px] flex items-center justify-center">
                  {unreadNotifications}
                </span>
              )}
            </button>

            {isNotificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-[#111827] border border-[#1E293B] shadow-2xl p-4 space-y-3 z-50 animate-fadeIn">
                <div className="flex items-center justify-between border-b border-[#1E293B] pb-2">
                  <span className="font-heading font-bold text-sm text-white">Notifications</span>
                  <span className="text-[10px] font-mono text-[#06B6D4]">3 Recent Updates</span>
                </div>
                <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`p-3 rounded-xl border text-xs space-y-1 ${
                        n.unread
                          ? 'bg-[#1E293B]/60 border-[#06B6D4]/30'
                          : 'bg-[#0B1220]/60 border-[#1E293B]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-white">{n.title}</span>
                        <span className="text-[10px] font-mono text-[#64748B]">{n.time}</span>
                      </div>
                      <p className="text-[#94A3B8] text-[11px] leading-relaxed">{n.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* AI Mentor Button */}
          <button
            onClick={onOpenAiTutor}
            className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#06B6D4] to-[#2563EB] hover:opacity-95 text-[#0B1220] font-heading font-bold text-xs flex items-center gap-1.5 shadow-md shadow-[#06B6D4]/20 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 fill-[#0B1220]" />
            <span className="hidden sm:inline">Ask AI Mentor</span>
            <span className="sm:hidden">Mentor</span>
          </button>

          {/* Profile Menu Trigger & Popover */}
          <div className="relative" ref={profileRef}>
            <button
              onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
              className="flex items-center gap-2 p-1.5 sm:px-3 sm:py-1.5 rounded-xl bg-[#111827] border border-[#1E293B] hover:border-[#334155] transition-colors cursor-pointer"
            >
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#1E293B] to-[#334155] border border-[#475569] flex items-center justify-center font-bold text-xs text-[#06B6D4]">
                {userProfile.name ? userProfile.name.slice(0, 2).toUpperCase() : 'DK'}
              </div>
              <span className="hidden md:inline text-xs font-semibold text-[#F8FAFC] max-w-[100px] truncate">
                {userProfile.name ? userProfile.name.split(' ')[0] : 'Engineer'}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-[#64748B] hidden sm:inline" />
            </button>

            {isProfileMenuOpen && (
              <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-[#111827] border border-[#1E293B] shadow-2xl p-4 space-y-4 z-50 animate-fadeIn">
                <div className="flex items-center gap-3 border-b border-[#1E293B] pb-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#06B6D4] to-[#2563EB] text-[#0B1220] font-bold text-sm flex items-center justify-center">
                    {userProfile.name ? userProfile.name.slice(0, 2).toUpperCase() : 'DK'}
                  </div>
                  <div className="overflow-hidden">
                    <h4 className="text-sm font-bold text-white truncate">{userProfile.name}</h4>
                    <p className="text-[11px] text-[#94A3B8] truncate">{userProfile.role}</p>
                    <span className="text-[10px] font-mono text-[#D4A72C]">
                      Level {userProfile.level} • {userProfile.xp.toLocaleString()} XP
                    </span>
                  </div>
                </div>

                <div className="space-y-1 text-xs">
                  <button
                    onClick={() => {
                      onSelectTab('certificate');
                      setIsProfileMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#1E293B] text-[#94A3B8] hover:text-white transition cursor-pointer"
                  >
                    <Award className="w-4 h-4 text-[#D4A72C]" />
                    <span>My Verified Diplomas</span>
                  </button>
                  <button
                    onClick={() => {
                      onSelectTab('interview');
                      setIsProfileMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#1E293B] text-[#94A3B8] hover:text-white transition cursor-pointer"
                  >
                    <BarChart3 className="w-4 h-4 text-[#06B6D4]" />
                    <span>Learning Analytics & Evals</span>
                  </button>
                  {onOpenStudyMode && (
                    <button
                      onClick={() => {
                        onOpenStudyMode();
                        setIsProfileMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#1E293B] text-[#94A3B8] hover:text-white transition cursor-pointer"
                    >
                      <Code2 className="w-4 h-4 text-[#2563EB]" />
                      <span>AI Study Mode & Formulae</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl bg-[#111827] border border-[#1E293B] text-[#94A3B8] hover:text-white cursor-pointer"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* 3. MAIN HORIZONTAL NAVIGATION BAR (Desktop) */}
      <nav
        aria-label="Main Navigation"
        className="hidden lg:block w-full bg-[#0B1220] border-t border-[#1E293B]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-1 py-1">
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
                  className={`group relative flex items-center gap-2 px-3.5 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#111827] text-white font-bold shadow-xs'
                      : 'text-[#94A3B8] hover:text-white hover:bg-[#111827]/50'
                  }`}
                >
                  <Icon
                    className={`w-3.5 h-3.5 ${
                      isActive ? 'text-[#06B6D4]' : 'text-[#64748B] group-hover:text-[#94A3B8]'
                    }`}
                  />
                  <span>{item.label}</span>

                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded font-mono font-normal ${
                      isActive
                        ? 'bg-[#1E293B] text-[#06B6D4] border border-[#06B6D4]/30'
                        : 'bg-[#1E293B]/60 text-[#64748B]'
                    }`}
                  >
                    {item.sublabel}
                  </span>

                  {/* Active bottom cyan accent line */}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#06B6D4] rounded-t" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Action: AI Study Mode */}
          {onOpenStudyMode && (
            <button
              onClick={onOpenStudyMode}
              className="flex items-center gap-1.5 text-xs text-[#06B6D4] hover:text-white font-mono transition-colors cursor-pointer px-3 py-1.5 rounded-lg hover:bg-[#111827]"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Study Mode & Formulae</span>
            </button>
          )}
        </div>
      </nav>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-[#1E293B] bg-[#0B1220] px-4 py-4 space-y-2 animate-fadeIn">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              currentTab === item.id ||
              (item.id === 'sandbox' && currentTab === 'labs') ||
              (item.id === 'research' && currentTab === 'papers');

            return (
              <button
                key={item.id}
                onClick={() => {
                  onSelectTab(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`w-full flex items-center justify-between p-3 rounded-xl text-xs font-semibold transition ${
                  isActive
                    ? 'bg-[#111827] text-[#06B6D4] border border-[#06B6D4]/30 font-bold'
                    : 'text-[#94A3B8] hover:bg-[#111827]/50 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </div>
                <span className="text-[10px] font-mono text-[#64748B]">{item.sublabel}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
