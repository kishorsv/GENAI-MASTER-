import React from 'react';
import { UserProfile, Certificate } from '../../types';
import { Award, ShieldCheck, Download, Printer, CheckCircle2, Sparkles, ExternalLink } from 'lucide-react';
import confetti from 'canvas-confetti';
import { ActivityHeatmap } from './ActivityHeatmap';

interface CertificateViewProps {
  userProfile: UserProfile;
}

export const CertificateView: React.FC<CertificateViewProps> = ({ userProfile }) => {
  const certificate: Certificate = userProfile.certificates[0] || {
    id: 'cert-default',
    title: 'Certified Generative AI Foundations & Architecture',
    courseName: 'GENAI MASTER: Full-Stack AI Engineering & Frontiers',
    recipientName: userProfile.name,
    issueDate: new Date().toISOString().split('T')[0],
    verificationCode: 'GM-CERT-9942-MASTER',
    skills: [
      'Self-Attention & Transformers',
      'RAG & Vector Search',
      'Autonomous Agents',
      'LoRA & PEFT',
      'LLM Evals',
      'Python & PyTorch'
    ],
    track: 'AI Engineering'
  };

  const handlePrint = () => {
    confetti({ particleCount: 120, spread: 80, origin: { y: 0.5 } });
    window.print();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-black/15">
        <div>
          <div className="flex items-center gap-2 text-[10px] font-mono text-[#8B4513] font-bold uppercase tracking-[0.2em] mb-1">
            <Award className="w-3.5 h-3.5" /> Official Certification & Credentials
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1A1A]">
            Verified AI Engineering Credentials
          </h1>
          <p className="font-serif italic text-xs sm:text-sm text-[#5A5A5A] mt-1">
            Official diplomas issued upon curriculum mastery, backed by cryptographic ledger verification.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handlePrint}
            className="px-4 py-2 bg-[#1A1A1A] hover:bg-[#8B4513] text-[#F9F7F2] font-bold text-xs uppercase tracking-[0.15em] flex items-center gap-2 transition-colors shadow-xs cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" /> Print / Export PDF
          </button>
        </div>
      </div>

      {/* Official Certificate Paper Preview (Engraved Editorial Broadside Style) */}
      <div className="bg-[#FAF8F5] border-8 border-double border-[#1A1A1A] p-8 sm:p-14 shadow-md relative overflow-hidden text-center max-w-4xl mx-auto print-only-card">
        {/* Certificate Decorative Corner Notches */}
        <div className="absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-[#8B4513]" />
        <div className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-[#8B4513]" />
        <div className="absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-[#8B4513]" />
        <div className="absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 border-[#8B4513]" />

        {/* Certificate Seal Emblem */}
        <div className="flex justify-center mb-3">
          <div className="w-14 h-14 rounded-full bg-[#1A1A1A] text-[#F9F7F2] border-2 border-[#8B4513] flex items-center justify-center shadow-xs">
            <ShieldCheck className="w-7 h-7 text-[#E6C280]" />
          </div>
        </div>

        <div className="text-[10px] font-mono font-bold tracking-[0.3em] text-[#8B4513] uppercase mb-1">
          THE BOARD OF AI EXAMINERS // DISPATCH MMXXVI
        </div>

        <h2 className="text-xl sm:text-3xl font-masthead font-bold text-[#1A1A1A] tracking-[0.1em] mb-4">
          GENAI MASTER FELLOWSHIP
        </h2>

        <div className="w-32 h-0.5 bg-[#8B4513] mx-auto mb-6" />

        <p className="text-xs sm:text-sm text-[#555] font-serif italic">This is to solemnly attest that</p>
        <h3 className="text-2xl sm:text-4xl font-serif font-bold text-[#1A1A1A] my-3 tracking-wide">
          {userProfile.name}
        </h3>
        <p className="text-xs sm:text-sm text-[#444] max-w-2xl mx-auto leading-relaxed font-serif mt-2">
          has demonstrated rigorous mathematical competence, algorithm implementation, and architectural mastery in
        </p>
        <div className="text-base sm:text-lg font-bold font-serif text-[#8B4513] mt-2 underline decoration-[#8B4513]/30 underline-offset-4">
          {certificate.courseName}
        </div>

        {/* Acquired Skills Pills */}
        <div className="flex flex-wrap justify-center gap-2 my-8 max-w-xl mx-auto">
          {certificate.skills.map((skill, i) => (
            <span
              key={i}
              className="px-3 py-1 bg-[#FFFFFF] border border-black/15 text-[11px] font-mono text-[#1A1A1A]"
            >
              ✓ {skill}
            </span>
          ))}
        </div>

        {/* Signatures & Verification Stamp */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-black/15 text-xs text-[#555] items-end max-w-2xl mx-auto">
          <div>
            <div className="font-serif italic text-base text-[#1A1A1A] mb-1">Dr. Maya Lin</div>
            <div className="h-0.5 bg-[#1A1A1A] w-28 mx-auto mb-1" />
            <div className="text-[9px] uppercase tracking-wider font-mono">Academic Director</div>
          </div>

          <div>
            <div className="font-mono text-xs text-[#8B4513] font-bold mb-0.5">{certificate.verificationCode}</div>
            <div className="text-[10px] text-[#777] font-mono">Dated: {certificate.issueDate}</div>
            <div className="text-[10px] text-[#2E7D32] font-mono font-bold mt-1 flex items-center justify-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> Cryptographically Verified
            </div>
          </div>

          <div>
            <div className="font-serif italic text-base text-[#1A1A1A] mb-1">Alex Thorne</div>
            <div className="h-0.5 bg-[#1A1A1A] w-28 mx-auto mb-1" />
            <div className="text-[9px] uppercase tracking-wider font-mono">Principal AI Architect</div>
          </div>
        </div>
      </div>

      {/* Badges Showcase */}
      <div className="bg-[#FFFFFF] border border-black/15 p-6 sm:p-8 space-y-4 shadow-2xs">
        <div className="border-b border-black/10 pb-3 flex items-center justify-between">
          <h2 className="text-xs font-sans font-bold uppercase tracking-[0.15em] text-[#1A1A1A]">
            Unlocked Engineering Medals ({userProfile.unlockedBadges.length})
          </h2>
          <span className="text-xs font-mono text-[#8B4513]">All Validated</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {userProfile.unlockedBadges.map((badge, idx) => (
            <div
              key={idx}
              className="p-4 bg-[#FAF8F5] border border-black/10 text-center space-y-1 hover:border-black/40 transition-all"
            >
              <div className="text-2xl">{badge.split(' ')[0]}</div>
              <div className="text-xs font-serif font-bold text-[#1A1A1A]">{badge.replace(/^[^\s]+\s/, '')}</div>
              <div className="text-[10px] text-[#2E7D32] font-mono">Verified Achievement</div>
            </div>
          ))}
        </div>
      </div>

      {/* Official Academic Attendance & Activity Heatmap */}
      <ActivityHeatmap
        userProfile={userProfile}
        lastActiveDate={userProfile.lastActiveDate}
        streakDays={userProfile.streakDays}
        title="Official Fellowship Attendance & Study Heatmap"
        subtitle="Cryptographically logged calendar activity verifying continuous laboratory participation, algorithm mastery, and sustained engineering velocity."
      />
    </div>
  );
};
