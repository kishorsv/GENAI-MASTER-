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
      secNumber: 'SEC I',
      label: 'CURRICULUM',
      sublabel: '19 LEVELS',
      icon: BookOpen
    },
    {
      id: 'adaptive',
      secNumber: 'SEC II',
      label: 'ADAPTIVE PATH',
      sublabel: 'CAREER ENGINES',
      icon: Compass
    },
    {
      id: 'sandbox',
      secNumber: 'SEC III',
      label: 'SANDBOX',
      sublabel: '9 SIMULATORS',
      icon: Terminal
    },
    {
      id: 'research',
      secNumber: 'SEC IV',
      label: 'RESEARCH',
      sublabel: 'ARXIV PAPERS',
      icon: FileText
    },
    {
      id: 'projects',
      secNumber: 'SEC V',
      label: 'PROJECTS',
      sublabel: 'PRODUCTION LABS',
      icon: FolderGit2
    },
    {
      id: 'interview',
      secNumber: 'SEC VI',
      label: 'PROGRESS',
      sublabel: 'EVALS & ANALYTICS',
      icon: BarChart3
    },
    {
      id: 'certificate',
      secNumber: 'SEC VII',
      label: 'COMMUNITY',
      sublabel: 'CREDENTIALS',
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
      {/* 1. TOP LIVE STATUS BAR WITH CONSISTENT DASH POINTS */}
      <div className="w-full bg-[#FAF8F2] text-[#111111] px-4 sm:px-8 lg:px-12 py-1.5 text-xs font-mono border-b border-[#111111]/20">
        <div className="w-full flex items-center justify-between flex-wrap gap-2">
          {/* Left Dispatch Metadata */}
          <div className="flex items-center gap-2 tracking-wider text-[11px] sm:text-xs uppercase font-semibold text-[#111111]/90">
            <span>THE AI ENGINEERING DISPATCH</span>
            <span className="text-[#111111]/40">•</span>
            <span className="text-[#111111]/70">VOL. IV, ISSUE MMXXVI</span>
            <span className="hidden md:inline text-[#111111]/40">•</span>
            <span className="hidden md:inline text-[#C5A059] font-bold">EST. 2026 ACADEMIC REPOSITORY</span>
          </div>

          {/* Right Live Streak & Level Metrics with Consistent Dash Points */}
          <div className="flex items-center gap-3 sm:gap-5 text-[11px] sm:text-xs font-bold">
            {/* Streak */}
            <div className="flex items-center gap-1.5 text-amber-700">
              <Flame className="w-3.5 h-3.5 fill-amber-500 text-amber-600" />
              <span>{userProfile.streakDays || 14} Day Streak</span>
            </div>

            <span className="text-[#111111]/30">•</span>

            {/* Level & XP */}
            <div className="flex items-center gap-1.5 text-[#111111]">
              <Zap className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Level {userProfile.level || 4}</span>
              <span className="text-amber-800 font-mono">({displayXp.toLocaleString()} XP)</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. MAIN EDITORIAL HEADER - SPACIOUS & UN-CONGESTED */}
      <div className="w-full px-4 sm:px-8 lg:px-12 py-4 border-b border-[#111111]/15 bg-[#FAF8F2]">
        <div className="flex items-center justify-between gap-6 flex-wrap lg:flex-nowrap">
          {/* Left: Brand Identity & Subtitle */}
          <div
            onClick={() => onSelectTab('curriculum')}
            className="flex items-center gap-4 cursor-pointer group select-none shrink-0"
          >
            {/* GM Logo Badge */}
            <div className="w-11 h-11 bg-[#111111] text-[#FAF8F2] rounded-md flex items-center justify-center font-serif font-black text-xl shadow-md border border-[#111111] transition-transform duration-300 group-hover:scale-105">
              <span>GM</span>
            </div>

            <div className="space-y-0.5">
              <div className="flex items-center gap-3">
                <h1 className="font-serif text-2xl sm:text-3xl font-black tracking-tight text-[#111111] uppercase">
                  GENAI MASTER
                </h1>
                <span className="px-2 py-0.5 bg-[#111111] text-[#FAF8F2] text-[10px] font-mono font-black uppercase tracking-widest rounded-sm">
                  MASTER EDITION
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#4A4742] font-serif italic tracking-normal">
                The Comprehensive Interactive Curriculum & Workbench for Generative AI Engineering
              </p>
            </div>
          </div>

          {/* Right: Uncongested Actions Toolbar */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0 ml-auto">
            {/* Search Trigger Button */}
            <button
              onClick={onOpenSearch}
              className="flex items-center gap-3 px-4 py-2.5 bg-[#FAF8F2] hover:bg-[#FFFFFF] border border-[#111111]/30 hover:border-[#111111] rounded-none text-xs font-serif italic text-[#4A4742] hover:text-[#111111] transition-all cursor-pointer shadow-sm min-w-[150px] sm:min-w-[180px] justify-between"
            >
              <div className="flex items-center gap-2">
                <Search className="w-3.5 h-3.5 text-[#111111]/60" />
                <span>Search Index...</span>
              </div>
              <kbd className="px-1.5 py-0.5 text-[10px] bg-[#EEE9DF] border border-[#111111]/20 text-[#111111] font-mono font-bold">
                ⌘K
              </kbd>
            </button>

            {/* Language Selector */}
            <div className="relative">
              <select
                value={currentLang}
                onChange={(e) => onLanguageChange(e.target.value)}
                className="appearance-none bg-[#FAF8F2] border border-[#111111]/30 hover:border-[#111111] text-[#111111] text-xs font-sans px-3.5 py-2.5 pr-8 rounded-none focus:outline-none cursor-pointer transition shadow-sm font-medium"
              >
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.nativeName}
                  </option>
                ))}
              </select>
              <Globe className="w-3.5 h-3.5 text-[#111111]/70 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none hidden" />
              <ChevronDown className="w-3.5 h-3.5 text-[#111111] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* Signature "✦ ASK AI MENTOR" Button */}
            <button
              onClick={onOpenAiTutor}
              className="flex items-center gap-2 px-5 py-2.5 bg-[#111111] hover:bg-[#242220] text-[#FAF8F2] text-xs font-mono font-bold uppercase tracking-wider transition-all duration-200 shadow-md hover:scale-[1.02] active:scale-[0.98] cursor-pointer group rounded-none"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C5A059] group-hover:rotate-12 transition-transform" />
              <span>✦ ASK AI MENTOR</span>
            </button>

            {/* Notifications Dropdown */}
            <div className="relative" ref={notifRef}>
              <button
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                className="p-2.5 bg-[#FAF8F2] hover:bg-[#FFFFFF] border border-[#111111]/30 hover:border-[#111111] text-[#111111] rounded-none transition cursor-pointer relative shadow-sm"
                title="Notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadNotifications > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-[#B8860B] rounded-full ring-2 ring-[#FAF8F2]" />
                )}
              </button>

              {isNotificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-[#FFFFFF] border-2 border-[#111111] rounded-none shadow-2xl z-50 p-4 space-y-3 font-sans animate-fadeIn">
                  <div className="flex items-center justify-between border-b border-[#111111]/15 pb-2">
                    <h4 className="font-serif font-bold text-sm text-[#111111]">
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
                        className={`p-2.5 rounded-none border text-xs transition ${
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

            {/* Profile Avatar Trigger */}
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                className="flex items-center gap-2 p-1.5 sm:px-2.5 sm:py-1.5 bg-[#FAF8F2] hover:bg-[#FFFFFF] border border-[#111111]/30 hover:border-[#111111] rounded-none transition cursor-pointer shadow-sm"
              >
                <div className="w-7 h-7 bg-[#111111] text-[#FAF8F2] rounded-none flex items-center justify-center text-xs font-bold font-mono">
                  {userProfile.name?.slice(0, 2).toUpperCase() || 'AT'}
                </div>
                <ChevronDown className="w-3 h-3 text-[#77736C] hidden sm:block" />
              </button>

              {isProfileMenuOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-[#FFFFFF] border-2 border-[#111111] rounded-none shadow-2xl z-50 p-4 space-y-3 font-sans animate-fadeIn">
                  <div className="border-b border-[#111111]/15 pb-3">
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
                      className="w-full text-left px-3 py-2 rounded-none hover:bg-[#FAF8F2] flex items-center gap-2 text-[#111111] font-medium transition cursor-pointer"
                    >
                      <Award className="w-4 h-4 text-[#B8860B]" />
                      <span>Certified Diplomas</span>
                    </button>
                    <button
                      onClick={() => {
                        onSelectTab('interview');
                        setIsProfileMenuOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-none hover:bg-[#FAF8F2] flex items-center gap-2 text-[#111111] font-medium transition cursor-pointer"
                    >
                      <BarChart3 className="w-4 h-4 text-[#111111]" />
                      <span>Evaluation Analytics</span>
                    </button>

                    <div className="pt-2 mt-2 border-t border-[#111111]/15 space-y-1">
                      <button
                        onClick={() => {
                          setIsProfileMenuOpen(false);
                          if (onOpenAuth) onOpenAuth('login');
                        }}
                        className="w-full text-left px-3 py-2 rounded-none bg-[#FAF8F2] hover:bg-[#EEE9DF] flex items-center justify-between text-[#111111] font-mono font-bold transition cursor-pointer"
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
                        className="w-full text-left px-3 py-2 rounded-none hover:bg-[#FAF8F2] flex items-center gap-2 text-[#111111] font-mono transition cursor-pointer"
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
              className="lg:hidden p-2 bg-[#FAF8F2] border border-[#111111]/30 rounded-none text-[#111111]"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* 3. FULL HORIZONTAL SECTION TAB NAVIGATION (DESKTOP) WITH CONSISTENT DASH POINTS */}
      <div className="hidden lg:block w-full bg-[#FAF8F2] border-b border-[#111111]/20 overflow-x-auto scrollbar-none">
        <div className="w-full px-4 sm:px-8 lg:px-12">
          <nav className="flex items-stretch min-w-max">
            {navItems.map((item, index) => {
              const isActive = currentTab === item.id;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectTab(item.id)}
                  className={`relative flex items-center gap-2.5 px-5 py-3 text-xs font-mono tracking-wider transition-all duration-150 cursor-pointer whitespace-nowrap border-r border-[#111111]/20 ${
                    index === 0 ? 'border-l border-[#111111]/20' : ''
                  } ${
                    isActive
                      ? 'bg-[#111111] text-[#FAF8F2] shadow-inner font-bold'
                      : 'bg-transparent text-[#111111] hover:bg-[#EEE9DF] hover:text-[#000000]'
                  }`}
                >
                  {/* Roman Numeral Section Identifier with Dash */}
                  <span
                    className={`text-[11px] font-bold tracking-widest ${
                      isActive ? 'text-[#C5A059]' : 'text-amber-800'
                    }`}
                  >
                    {item.secNumber}
                  </span>

                  <span className={`text-[10px] ${isActive ? 'text-[#C5A059]' : 'text-[#111111]/40'}`}>
                    —
                  </span>

                  {/* Icon */}
                  <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-[#FAF8F2]' : 'text-[#111111]'}`} />

                  {/* Section Label */}
                  <span className="font-bold uppercase tracking-wider">{item.label}</span>

                  {/* Badge with consistent dot / dash */}
                  <span
                    className={`text-[10px] px-1.5 py-0.5 font-mono tracking-widest uppercase rounded-none border ${
                      isActive
                        ? 'border-[#FAF8F2]/30 text-[#FAF8F2]/90 bg-white/10'
                        : 'border-[#111111]/30 text-[#4A4742] bg-[#FAF8F2]'
                    }`}
                  >
                    {item.sublabel}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* 4. MOBILE DRAWER NAVIGATION */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-[#111111]/20 bg-[#FAF8F2] p-4 space-y-2 font-mono text-xs animate-fadeIn">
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
                className={`w-full flex items-center justify-between p-3 border transition ${
                  isActive
                    ? 'bg-[#111111] text-[#FAF8F2] border-[#111111]'
                    : 'bg-[#FAF8F2] text-[#111111] border-[#111111]/20 hover:bg-[#EEE9DF]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className={`text-[10px] font-bold ${isActive ? 'text-[#C5A059]' : 'text-amber-800'}`}>
                    {item.secNumber} —
                  </span>
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#C5A059]' : 'text-[#111111]'}`} />
                  <span className="font-bold">{item.label}</span>
                </div>
                <span className="text-[10px] px-1.5 py-0.5 border border-current">{item.sublabel}</span>
              </button>
            );
          })}
          {/* Mobile Auth Portal Action */}
          <div className="pt-2 border-t border-[#111111]/20 space-y-2">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                if (onOpenAuth) onOpenAuth('login');
              }}
              className="w-full flex items-center justify-between p-3 bg-[#111111] text-[#FAF8F2] border border-[#111111] shadow-sm cursor-pointer"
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
