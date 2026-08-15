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
  Code2
} from 'lucide-react';

interface FooterProps {
  onSelectTab: (tab: string) => void;
  onOpenAiTutor: () => void;
  onOpenStudyMode?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectTab,
  onOpenAiTutor,
  onOpenStudyMode
}) => {
  return (
    <footer className="w-full bg-[#070B14] border-t border-[#1E293B] mt-16 text-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-10 border-b border-[#1E293B]">
          {/* Col 1 & 2: Platform Identity */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#06B6D4] to-[#2563EB] text-[#0B1220] flex items-center justify-center font-heading font-extrabold text-lg shadow-md shadow-[#06B6D4]/20">
                GM
              </div>
              <div>
                <span className="font-heading font-extrabold text-xl tracking-tight text-white">
                  GENAI MASTER
                </span>
                <p className="text-[11px] font-mono text-[#06B6D4] tracking-wider">
                  AI ENGINEERING LEARNING PLATFORM
                </p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed max-w-sm">
              The premier interactive curriculum, laboratory workbench, and research compendium for artificial intelligence engineers, research scientists, and foundation model architects.
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1 font-mono text-[10px] bg-[#111827] border border-[#1E293B] px-2.5 py-1 rounded-lg text-emerald-400">
                <ShieldCheck className="w-3 h-3 text-emerald-400" /> Verified Curriculum
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] bg-[#111827] border border-[#1E293B] px-2.5 py-1 rounded-lg text-[#06B6D4]">
                <Sparkles className="w-3 h-3 text-[#06B6D4]" /> Gemini 3.5 AI Powered
              </span>
            </div>
          </div>

          {/* Col 3: Curriculum */}
          <div className="space-y-3 text-xs">
            <div className="font-mono text-[11px] uppercase tracking-wider font-bold text-[#06B6D4]">
              Curriculum Tracks
            </div>
            <ul className="space-y-2 text-[#94A3B8]">
              <li>
                <button
                  onClick={() => onSelectTab('curriculum')}
                  className="hover:text-white hover:underline cursor-pointer"
                >
                  Neural Networks &amp; Mathematics
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('curriculum')}
                  className="hover:text-white hover:underline cursor-pointer"
                >
                  Scaled Dot-Product Attention
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('curriculum')}
                  className="hover:text-white hover:underline cursor-pointer"
                >
                  Enterprise RAG &amp; Vector Databases
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('curriculum')}
                  className="hover:text-white hover:underline cursor-pointer"
                >
                  Autonomous Multi-Agent Systems
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('curriculum')}
                  className="hover:text-white hover:underline cursor-pointer"
                >
                  LoRA &amp; Quantization (PEFT)
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Interactive Simulators */}
          <div className="space-y-3 text-xs">
            <div className="font-mono text-[11px] uppercase tracking-wider font-bold text-[#06B6D4]">
              Interactive Sandbox
            </div>
            <ul className="space-y-2 text-[#94A3B8]">
              <li>
                <button
                  onClick={() => onSelectTab('sandbox')}
                  className="hover:text-white hover:underline cursor-pointer"
                >
                  Attention Matrix Visualizer
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('sandbox')}
                  className="hover:text-white hover:underline cursor-pointer"
                >
                  RAG Retrieval Pipeline Lab
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('sandbox')}
                  className="hover:text-white hover:underline cursor-pointer"
                >
                  ReAct Agent Trajectory Engine
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('sandbox')}
                  className="hover:text-white hover:underline cursor-pointer"
                >
                  LoRA VRAM Calculator
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('sandbox')}
                  className="hover:text-white hover:underline cursor-pointer"
                >
                  Prompt Engineering Studio
                </button>
              </li>
            </ul>
          </div>

          {/* Col 5: Research & Credentials */}
          <div className="space-y-3 text-xs">
            <div className="font-mono text-[11px] uppercase tracking-wider font-bold text-[#06B6D4]">
              Frontiers &amp; Evals
            </div>
            <ul className="space-y-2 text-[#94A3B8]">
              <li>
                <button
                  onClick={() => onSelectTab('research')}
                  className="hover:text-white hover:underline cursor-pointer"
                >
                  ArXiv Landmark Paper Hub
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('projects')}
                  className="hover:text-white hover:underline cursor-pointer"
                >
                  Engineering Portfolio Lab
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('interview')}
                  className="hover:text-white hover:underline cursor-pointer"
                >
                  Staff Interview Simulation
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('certificate')}
                  className="hover:text-white hover:underline cursor-pointer"
                >
                  Verified Credentials &amp; Badges
                </button>
              </li>
              {onOpenStudyMode && (
                <li>
                  <button
                    onClick={onOpenStudyMode}
                    className="text-[#06B6D4] hover:text-white font-semibold hover:underline cursor-pointer flex items-center gap-1"
                  >
                    <Code2 className="w-3.5 h-3.5" /> AI Study Mode &amp; Formulae
                  </button>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Status Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B] font-mono">
          <div>
            © 2026 GENAI MASTER. Built for modern Generative AI engineers &amp; researchers.
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <span>19 Levels</span>
            <span>•</span>
            <span>80+ Concepts</span>
            <span>•</span>
            <span>Continuous Learning Engine</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
