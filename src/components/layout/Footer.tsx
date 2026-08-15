import React from 'react';
import {
  BookOpen,
  Terminal,
  FileText,
  FolderGit2,
  Award,
  Sparkles,
  Flame,
  ShieldCheck,
  Zap,
  Globe,
  Code2,
  Compass,
  BarChart3,
  Users
} from 'lucide-react';

interface FooterProps {
  onSelectTab: (tab: string) => void;
  onOpenAiTutor: () => void;
  onOpenStudyMode?: () => void;
  onOpenAuth?: (mode?: 'login' | 'signup') => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectTab,
  onOpenAiTutor,
  onOpenStudyMode,
  onOpenAuth
}) => {
  return (
    <footer className="w-full bg-[#111111] text-[#F4F0E8] border-t-2 border-[#111111] mt-16 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-[#242220]">
          {/* Col 1 & 2: Platform Identity */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#F4F0E8] text-[#111111] flex items-center justify-center font-editorial font-bold text-lg shadow-sm">
                GM
              </div>
              <div>
                <span className="font-editorial font-bold text-xl tracking-tight text-[#F4F0E8]">
                  GENAI MASTER
                </span>
                <p className="text-[10px] font-mono text-[#C5A059] tracking-wider uppercase">
                  Interactive AI Engineering Curriculum
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#E5DED1] leading-relaxed max-w-sm font-sans">
              The premier technical learning environment and workstation for foundation model engineering, attention mathematics, vector retrieval, and autonomous agents.
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-2 text-xs font-mono">
              <span className="inline-flex items-center gap-1 text-[10px] bg-[#181818] border border-[#2A2A2A] px-2.5 py-1 rounded-lg text-emerald-400">
                <ShieldCheck className="w-3 h-3 text-emerald-400" /> Verified Curriculum
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] bg-[#181818] border border-[#2A2A2A] px-2.5 py-1 rounded-lg text-[#C5A059]">
                <Sparkles className="w-3 h-3 text-[#C5A059]" /> Gemini 2.5 Multi-Tier
              </span>
            </div>
          </div>

          {/* Col 3: Curriculum Tracks */}
          <div className="space-y-3 text-xs">
            <div className="font-mono text-[11px] uppercase tracking-wider font-bold text-[#C5A059]">
              Curriculum Tracks
            </div>
            <ul className="space-y-2 text-[#E5DED1] font-sans">
              <li>
                <button
                  onClick={() => onSelectTab('curriculum')}
                  className="hover:text-[#F4F0E8] hover:underline cursor-pointer"
                >
                  Neural Networks &amp; Attention
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('curriculum')}
                  className="hover:text-[#F4F0E8] hover:underline cursor-pointer"
                >
                  Transformers &amp; Positional RoPE
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('curriculum')}
                  className="hover:text-[#F4F0E8] hover:underline cursor-pointer"
                >
                  Hybrid RAG &amp; Vector Indexing
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('curriculum')}
                  className="hover:text-[#F4F0E8] hover:underline cursor-pointer"
                >
                  Autonomous ReAct Agent Trajectories
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('curriculum')}
                  className="hover:text-[#F4F0E8] hover:underline cursor-pointer"
                >
                  PEFT, LoRA &amp; QLoRA Fine-Tuning
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Simulators & Workstation */}
          <div className="space-y-3 text-xs">
            <div className="font-mono text-[11px] uppercase tracking-wider font-bold text-[#C5A059]">
              Workstation &amp; Labs
            </div>
            <ul className="space-y-2 text-[#E5DED1] font-sans">
              <li>
                <button
                  onClick={() => onSelectTab('sandbox')}
                  className="hover:text-[#F4F0E8] hover:underline cursor-pointer"
                >
                  Prompt Engineering Sandbox
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('sandbox')}
                  className="hover:text-[#F4F0E8] hover:underline cursor-pointer"
                >
                  RAG Pipeline Simulator
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('sandbox')}
                  className="hover:text-[#F4F0E8] hover:underline cursor-pointer"
                >
                  Embedding Vector Explorer
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('research')}
                  className="hover:text-[#F4F0E8] hover:underline cursor-pointer"
                >
                  Landmark ArXiv Research Hub
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('projects')}
                  className="hover:text-[#F4F0E8] hover:underline cursor-pointer"
                >
                  Production Deployable Projects
                </button>
              </li>
            </ul>
          </div>

          {/* Col 5: Intelligence & Certs */}
          <div className="space-y-3 text-xs">
            <div className="font-mono text-[11px] uppercase tracking-wider font-bold text-[#C5A059]">
              AI Mentors &amp; Career
            </div>
            <ul className="space-y-2 text-[#E5DED1] font-sans">
              <li>
                <button
                  onClick={onOpenAiTutor}
                  className="hover:text-[#F4F0E8] hover:underline cursor-pointer"
                >
                  Ask AI Mentor
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('adaptive')}
                  className="hover:text-[#F4F0E8] hover:underline cursor-pointer"
                >
                  Adaptive Career Engine
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('interview')}
                  className="hover:text-[#F4F0E8] hover:underline cursor-pointer"
                >
                  LLM Systems Interview Simulator
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('certificate')}
                  className="hover:text-[#F4F0E8] hover:underline cursor-pointer"
                >
                  Industry Diplomas &amp; Badges
                </button>
              </li>
              {onOpenAuth && (
                <li>
                  <button
                    onClick={() => onOpenAuth('login')}
                    className="text-[#C5A059] font-mono hover:text-[#FAF8F2] hover:underline cursor-pointer font-bold"
                  >
                    ✦ Fellowship Access Portal
                  </button>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Colophon Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#77736C]">
          <div>
            &copy; {new Date().getFullYear()} GENAI MASTER • The Interactive AI Engineering Curriculum
          </div>
          <div className="flex items-center gap-4 text-[#E5DED1]">
            <span>CREAM + BLACK + GOLD PALETTE</span>
            <span>•</span>
            <span>PRODUCTION READY</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
