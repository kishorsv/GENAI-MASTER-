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
  GraduationCap,
  LogIn,
  LogOut,
  UserCheck
} from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  userProfile: UserProfile;
  onLanguageChange: (lang: string) => void;
  onOpenAiTutor: () => void;
  onOpenSearch?: () => void;
  onOpenStudyMode?: () => void;
  onOpenAuth?: (mode?: 'login' | 'signup') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onSelectTab,
  userProfile,
  onLanguageChange,
  onOpenAiTutor,
  onOpenSearch,
  onOpenStudyMode,
  onOpenAuth
}) => {
  const currentLang = userProfile.language || 'en';
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [unreadNotifications, setUnreadNotifications] = useState(2);
  const [displayXp, setDisplayXp] = useState(userProfile.xp);
  const [showXpGlow, setShowXpGlow] = useState(false);

  const profileRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  // Smooth XP count up effect
  useEffect(() => {
    if (userProfile.xp !== displayXp) {
      setShowXpGlow(true);
      const diff = userProfile.xp - displayXp;
      const step = Math.sign(diff) * Math.max(1, Math.abs(Math.floor(diff / 8)));
      const interval = setInterval(() => {
        setDisplayXp((prev) => {
          if (Math.abs(userProfile.xp - prev) <= Math.abs(step)) {
            clearInterval(interval);
            setTimeout(() => setShowXpGlow(false), 1200);
            return userProfile.xp;
          }
          return prev + step;
        });
      }, 30);
      return () => clearInterval(interval);
    }
  }, [userProfile.xp]);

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
      icon: BookOpen
    },
    {
      id: 'adaptive',
      label: 'ADAPTIVE PATH',
      sublabel: 'Career Engines',
      icon: Compass
    },
    {
      id: 'sandbox',
      label: 'SANDBOX',
      sublabel: '9 Simulators',
      icon: Terminal
    },
    {
      id: 'research',
      label: 'RESEARCH',
      sublabel: 'Papers & arXiv',
      icon: FileText
    },
    {
      id: 'projects',
      label: 'PROJECTS',
      sublabel: 'Build & Deploy',
      icon: FolderGit2
    },
    {
      id: 'interview',
      label: 'PROGRESS',
      sublabel: 'Analytics & Evals',
      icon: BarChart3
    },
    {
      id: 'certificate',
      label: 'COMMUNITY',
      sublabel: 'Credentials & Forum',
      icon: Users
    }
  ];

  const notifications = [
    {
      id: 1,
      title: '🔥 14-Day Streak Milestone Reached',
      desc: '+120 XP awarded for continuous AI Engineering study.',
      time: '10m ago',
      unread: true
    },
    {
      id: 2,
      title: '🔬 New arXiv Landmark Paper Breakdown',
      desc: 'DeepSeek-R1 Multi-Head Latent Attention analysis available.',
      time: '2h ago',
      unread: true
    },
    {
      id: 3,
      title: '⚡ Level 04 Track Unlocked',
      desc: 'Retrieval-Augmented Generation & Vector Indexing available.',
      time: '1d ago',
      unread: false
    }
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF8F2] border-b border-[#111111]/20 shadow-sm text-[#111111]">
      {/* 1. TOP LIVE STATUS BAR */}
      <div className="w-full bg-[#111111] text-[#F4F0E8] px-4 sm:px-6 lg:px-8 py-1.5 text-xs font-mono border-b border-[#242220]">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-[#C5A059] font-bold">
              <span className="w-2 h-2 rounded-full bg-[#C5A059] animate-pulse" />
              <span>GENAI MASTER</span>
            </span>
            <span className="hidden sm:inline text-[#77736C]">|</span>
            <span className="hidden sm:inline text-[#E5DED1]">
              The Interactive Generative AI Engineering Curriculum
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-6 text-[11px]">
            {/* Streak */}
            <div className="flex items-center gap-1.5 text-amber-300 font-bold">
              <Flame className="w-3.5 h-3.5 fill-amber-300" />
              <span>{userProfile.streakDays || 14} DAY STREAK</span>
            </div>

            {/* Level */}
            <div className="flex items-center gap-1.5 text-[#C5A059] font-bold">
              <Zap className="w-3.5 h-3.5" />
              <span>LEVEL {String(userProfile.level || 4).padStart(2, '0')}</span>
            </div>

            {/* XP with count up & glow */}
            <div
              className={`flex items-center gap-1.5 font-bold transition-all ${
                showXpGlow ? 'text-[#C5A059] scale-105' : 'text-[#F4F0E8]'
              }`}
            >
              <span>{displayXp.toLocaleString()} XP</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. MAIN EDITORIAL HEADER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex items-center justify-between gap-4">
          {/* Logo & Brand */}
          <div
            onClick={() => onSelectTab('curriculum')}
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            {/* GM Logo Badge with Hover Rotation & Reveal */}
            <div className="w-10 h-10 bg-[#111111] text-[#F4F0E8] rounded-xl flex items-center justify-center font-editorial font-bold text-lg shadow-sm border border-[#111111] transition-transform duration-300 group-hover:rotate-2 group-hover:scale-105">
              <span>GM</span>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="font-editorial text-xl sm:text-2xl font-bold tracking-tight text-[#111111]">
                  GENAI MASTER
                </span>
                <span className="hidden md:inline text-[10px] px-1.5 py-0.5 bg-[#111111] text-[#C5A059] font-mono uppercase tracking-widest font-bold rounded">
                  v2.6
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] text-[#77736C] font-mono tracking-wide uppercase hidden sm:block">
                The Interactive Generative AI Engineering Curriculum
              </p>
            </div>
          </div>

          {/* Search Trigger Bar (Center) */}
          <button
            onClick={onOpenSearch}
            className="hidden md:flex items-center gap-3 px-4 py-2 bg-[#FFFFFF] hover:bg-[#EEE9DF]/70 border border-[#111111]/25 hover:border-[#111111] rounded-xl text-xs font-mono text-[#77736C] hover:text-[#111111] transition-all cursor-pointer shadow-sm w-72 lg:w-80 justify-between"
          >
            <div className="flex items-center gap-2">
              <Search className="w-3.5 h-3.5 text-[#111111]" />
              <span className="text-[#4A4742]">Search concepts, RAG, LoRA...</span>
            </div>
            <kbd className="px-1.5 py-0.5 text-[10px] bg-[#EEE9DF] border border-[#111111]/20 rounded text-[#111111] font-bold">
              ⌘K
            </kbd>
          </button>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Language Selector */}
            <div className="relative hidden sm:block">
              <select
                value={currentLang}
                onChange={(e) => onLanguageChange(e.target.value)}
                className="appearance-none bg-[#FFFFFF] border border-[#111111]/20 hover:border-[#111111] text-[#111111] text-xs font-mono px-3 py-2 pr-7 rounded-xl focus:outline-none cursor-pointer transition shadow-sm"
              >
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.nativeName}
                  </option>
                ))}
              </select>
              <Globe className="w-3.5 h-3.5 text-[#77736C] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* Notifications Dropdown */}
            <div className="relative" ref={notifRef}>
              <button
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                className="p-2.5 bg-[#FFFFFF] hover:bg-[#EEE9DF] border border-[#111111]/20 hover:border-[#111111] text-[#111111] rounded-xl transition cursor-pointer relative shadow-sm"
                title="Notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadNotifications > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#B8860B] rounded-full ring-2 ring-[#FAF8F2]" />
                )}
              </button>

              {isNotificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-[#FFFFFF] border-2 border-[#111111] rounded-2xl shadow-xl z-50 p-4 space-y-3 font-sans animate-fadeIn">
                  <div className="flex items-center justify-between border-b border-[#111111]/10 pb-2">
                    <h4 className="font-editorial font-bold text-sm text-[#111111]">
                      System Notifications
                    </h4>
                    <span className="text-[10px] font-mono bg-[#111111] text-[#C5A059] px-2 py-0.5 rounded font-bold">
                      {unreadNotifications} NEW
                    </span>
                  </div>

                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {notifications.map((n) => (
                      <div
                        key={n.id}
                        className={`p-2.5 rounded-xl border text-xs transition ${
                          n.unread
                            ? 'bg-[#FAF8F2] border-[#111111]/30 font-medium'
                            : 'bg-white border-transparent text-[#77736C]'
                        }`}
                      >
                        <div className="font-bold text-[#111111]">{n.title}</div>
                        <div className="text-[11px] text-[#4A4742] mt-0.5">{n.desc}</div>
                        <div className="text-[10px] font-mono text-[#77736C] mt-1">{n.time}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Signature "✦ ASK AI MENTOR" Button */}
            <button
              onClick={onOpenAiTutor}
              className="flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl bg-[#111111] hover:bg-[#242220] text-[#F4F0E8] text-xs font-mono font-bold uppercase tracking-wider transition-all duration-200 shadow-md hover:scale-[1.02] active:scale-[0.98] cursor-pointer group"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C5A059] group-hover:rotate-12 transition-transform" />
              <span>✦ ASK AI MENTOR</span>
            </button>

            {/* Profile Avatar Trigger */}
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                className="flex items-center gap-2 p-1.5 sm:px-2.5 sm:py-1.5 bg-[#FFFFFF] hover:bg-[#EEE9DF] border border-[#111111]/20 hover:border-[#111111] rounded-xl transition cursor-pointer shadow-sm"
              >
                <div className="w-7 h-7 bg-[#111111] text-[#F4F0E8] rounded-lg flex items-center justify-center text-xs font-bold font-mono">
                  {userProfile.name?.slice(0, 2).toUpperCase() || 'AT'}
                </div>
                <ChevronDown className="w-3 h-3 text-[#77736C] hidden sm:block" />
              </button>

              {isProfileMenuOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-[#FFFFFF] border-2 border-[#111111] rounded-2xl shadow-xl z-50 p-4 space-y-3 font-sans animate-fadeIn">
                  <div className="border-b border-[#111111]/10 pb-3">
                    <div className="font-bold text-sm text-[#111111]">{userProfile.name}</div>
                    <div className="text-xs text-[#77736C] font-mono">{userProfile.email}</div>
                    <div className="text-[11px] text-[#C5A059] font-mono font-bold mt-1">
                      {userProfile.role}
                    </div>
                  </div>

                  <div className="space-y-1 text-xs">
                    <button
                      onClick={() => {
                        onSelectTab('certificate');
                        setIsProfileMenuOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#FAF8F2] flex items-center gap-2 text-[#111111] font-medium transition cursor-pointer"
                    >
                      <Award className="w-4 h-4 text-[#B8860B]" />
                      <span>Certified Diplomas</span>
                    </button>
                    <button
                      onClick={() => {
                        onSelectTab('interview');
                        setIsProfileMenuOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#FAF8F2] flex items-center gap-2 text-[#111111] font-medium transition cursor-pointer"
                    >
                      <BarChart3 className="w-4 h-4 text-[#111111]" />
                      <span>Evaluation Analytics</span>
                    </button>

                    <div className="pt-2 mt-2 border-t border-[#111111]/10 space-y-1">
                      <button
                        onClick={() => {
                          setIsProfileMenuOpen(false);
                          if (onOpenAuth) onOpenAuth('login');
                        }}
                        className="w-full text-left px-3 py-2 rounded-lg bg-[#FAF8F2] hover:bg-[#EEE9DF] flex items-center justify-between text-[#111111] font-mono font-bold transition cursor-pointer"
                      >
                        <span className="flex items-center gap-2">
                          <UserCheck className="w-4 h-4 text-[#B8860B]" />
                          <span>Switch Fellow Account</span>
                        </span>
                        <span className="text-[10px] text-[#77736C]">⌘L</span>
                      </button>
                      <button
                        onClick={() => {
                          setIsProfileMenuOpen(false);
                          if (onOpenAuth) onOpenAuth('signup');
                        }}
                        className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#FAF8F2] flex items-center gap-2 text-[#111111] font-mono transition cursor-pointer"
                      >
                        <LogIn className="w-4 h-4 text-[#111111]" />
                        <span>Enroll New Fellow</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 bg-[#FFFFFF] border border-[#111111]/20 rounded-xl text-[#111111]"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* 3. NAVIGATION TAB BAR (DESKTOP) */}
      <div className="hidden lg:block border-t border-[#111111]/10 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-1 overflow-x-auto scrollbar-none py-1.5">
            {navItems.map((item) => {
              const isActive = currentTab === item.id;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectTab(item.id)}
                  className={`relative flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#111111] text-[#F4F0E8] shadow-sm'
                      : 'text-[#4A4742] hover:text-[#111111] hover:bg-[#FAF8F2]'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#C5A059]' : 'text-[#77736C]'}`} />
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#C5A059]" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* 4. MOBILE DRAWER NAVIGATION */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-[#111111]/15 bg-[#FAF8F2] p-4 space-y-2 font-mono text-xs animate-fadeIn">
          {navItems.map((item) => {
            const isActive = currentTab === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onSelectTab(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`w-full flex items-center justify-between p-3 rounded-xl border transition ${
                  isActive
                    ? 'bg-[#111111] text-[#F4F0E8] border-[#111111]'
                    : 'bg-[#FFFFFF] text-[#111111] border-[#111111]/15 hover:bg-[#EEE9DF]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#C5A059]' : 'text-[#111111]'}`} />
                  <span className="font-bold">{item.label}</span>
                </div>
                <span className="text-[10px] text-[#77736C]">{item.sublabel}</span>
              </button>
            );
          })}
          {/* Mobile Auth Portal Action */}
          <div className="pt-2 border-t border-[#111111]/15 space-y-2">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                if (onOpenAuth) onOpenAuth('login');
              }}
              className="w-full flex items-center justify-between p-3 rounded-xl bg-[#111111] text-[#FAF8F2] border border-[#111111] shadow-sm cursor-pointer"
            >
              <div className="flex items-center gap-2.5 font-bold">
                <UserCheck className="w-4 h-4 text-[#C5A059]" />
                <span>AUTH / ACCESS PORTAL</span>
              </div>
              <span className="text-[10px] text-[#C5A059] font-mono">Sign In / Switch</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
