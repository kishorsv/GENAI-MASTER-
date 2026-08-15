import React from 'react';
import { BookOpen, Terminal, FileText, FolderGit2, Award, Sparkles, Flame, ShieldCheck, Heart } from 'lucide-react';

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
    <footer className="bg-[#FAF8F5] border-t-2 border-black mt-16 font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Broadsheet Colophon & Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-10 border-b border-black/15">
          {/* Col 1 & 2: Publication Masthead summary */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-[#1A1A1A] text-[#F9F7F2] flex items-center justify-center font-masthead font-black text-lg border border-black shadow-xs">
                GM
              </div>
              <div>
                <span className="font-masthead font-bold text-xl tracking-[0.06em] text-[#1A1A1A]">
                  GENAI MASTER
                </span>
                <p className="text-[10px] font-mono uppercase tracking-[0.15em] text-[#8B4513]">
                  Journal of AI Engineering MMXXVI
                </p>
              </div>
            </div>
            <p className="font-serif italic text-xs sm:text-sm text-[#555] leading-relaxed max-w-sm">
              The premier interactive curriculum, laboratory workbench, and research compendium for artificial intelligence engineers, research scientists, and machine learning architects.
            </p>
            <div className="pt-2 flex items-center gap-3 text-xs text-[#666]">
              <span className="inline-flex items-center gap-1 font-mono text-[10px] bg-[#F3EFE6] border border-black/10 px-2 py-0.5 text-[#1A1A1A]">
                <ShieldCheck className="w-3 h-3 text-[#2E7D32]" /> Cryptographically Verified
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] bg-[#F3EFE6] border border-black/10 px-2 py-0.5 text-[#8B4513]">
                <Sparkles className="w-3 h-3" /> Gemini AI Powered
              </span>
            </div>
          </div>

          {/* Col 3: Curriculum Tracks */}
          <div className="space-y-3 text-xs">
            <div className="font-mono text-[10px] uppercase tracking-[0.15em] font-bold text-[#8B4513]">
              Section I // Curriculum
            </div>
            <ul className="space-y-2 text-[#4A4A4A]">
              <li>
                <button onClick={() => onSelectTab('curriculum')} className="hover:text-[#1A1A1A] hover:underline cursor-pointer">
                  Python &amp; Linear Algebra
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('curriculum')} className="hover:text-[#1A1A1A] hover:underline cursor-pointer">
                  PyTorch Neural Networks
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('curriculum')} className="hover:text-[#1A1A1A] hover:underline cursor-pointer">
                  Transformer Attention Matrix
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('curriculum')} className="hover:text-[#1A1A1A] hover:underline cursor-pointer">
                  Enterprise RAG Pipelines
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('curriculum')} className="hover:text-[#1A1A1A] hover:underline cursor-pointer">
                  Autonomous Agent Loops
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('curriculum')} className="hover:text-[#1A1A1A] hover:underline cursor-pointer">
                  LoRA &amp; Quantization
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Interactive Workbench */}
          <div className="space-y-3 text-xs">
            <div className="font-mono text-[10px] uppercase tracking-[0.15em] font-bold text-[#8B4513]">
              Section II // Sandbox
            </div>
            <ul className="space-y-2 text-[#4A4A4A]">
              <li>
                <button onClick={() => onSelectTab('sandbox')} className="hover:text-[#1A1A1A] hover:underline cursor-pointer">
                  Attention Matrix Visualizer
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('sandbox')} className="hover:text-[#1A1A1A] hover:underline cursor-pointer">
                  RAG Pipeline Simulator
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('sandbox')} className="hover:text-[#1A1A1A] hover:underline cursor-pointer">
                  ReAct Agent Trajectory Lab
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('sandbox')} className="hover:text-[#1A1A1A] hover:underline cursor-pointer">
                  LoRA VRAM Calculator
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('sandbox')} className="hover:text-[#1A1A1A] hover:underline cursor-pointer">
                  Prompt Engineering Studio
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('sandbox')} className="hover:text-[#1A1A1A] hover:underline cursor-pointer">
                  PyTorch Sandbox Runner
                </button>
              </li>
            </ul>
          </div>

          {/* Col 5: Research & Credentials */}
          <div className="space-y-3 text-xs">
            <div className="font-mono text-[10px] uppercase tracking-[0.15em] font-bold text-[#8B4513]">
              Sections III–VI
            </div>
            <ul className="space-y-2 text-[#4A4A4A]">
              <li>
                <button onClick={() => onSelectTab('research')} className="hover:text-[#1A1A1A] hover:underline cursor-pointer">
                  ArXiv Landmark Papers
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('projects')} className="hover:text-[#1A1A1A] hover:underline cursor-pointer">
                  Engineering Portfolio Lab
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('interview')} className="hover:text-[#1A1A1A] hover:underline cursor-pointer">
                  Staff Interview Simulation
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('certificate')} className="hover:text-[#1A1A1A] hover:underline cursor-pointer">
                  Verified Diplomas &amp; Badges
                </button>
              </li>
              {onOpenStudyMode && (
                <li>
                  <button onClick={onOpenStudyMode} className="hover:text-[#1A1A1A] hover:underline cursor-pointer font-bold text-[#8B4513]">
                    AI Study Mode &amp; Formulae
                  </button>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Colophon Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#777] font-mono">
          <div>
            © MMXXVI GENAI MASTER JOURNAL. Published for modern AI practitioners.
          </div>
          <div className="flex items-center gap-4">
            <span>Broadsheet Dispatch MMXXVI</span>
            <span>•</span>
            <span>All Mathematical Rights Reserved</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
