import React, { useState, useMemo } from 'react';
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  Compass,
  Check
} from 'lucide-react';
import { SPECIALIZATIONS } from './types';
import { UserProfile } from '../../types';

interface SignupFormProps {
  onSuccess: (profile: Partial<UserProfile>) => void;
  onSwitchMode: (mode: 'login') => void;
  onGoogleSignIn: () => void;
}

export const SignupForm: React.FC<SignupFormProps> = ({
  onSuccess,
  onSwitchMode,
  onGoogleSignIn
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [specialization, setSpecialization] = useState(SPECIALIZATIONS[0].id);
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Password strength calculation
  const passwordStrength = useMemo(() => {
    if (!password) return { score: 0, label: 'None', color: 'bg-stone-300' };
    let score = 0;
    if (password.length >= 8) score += 1;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^a-zA-Z0-9]/.test(password)) score += 1;

    if (score <= 1) return { score: 1, label: 'Weak', color: 'bg-red-500' };
    if (score === 2) return { score: 2, label: 'Fair', color: 'bg-amber-500' };
    if (score === 3) return { score: 3, label: 'Strong', color: 'bg-emerald-500' };
    return { score: 4, label: 'Frontier Grade', color: 'bg-[#B8860B]' };
  }, [password]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!name.trim()) {
      setErrorMessage('Please provide your full name or callsign.');
      return;
    }
    if (!email.trim() || !email.includes('@') || !email.includes('.')) {
      setErrorMessage('Please provide a valid research/work email.');
      return;
    }
    if (password.length < 8) {
      setErrorMessage('Access keyphrase must be at least 8 characters long.');
      return;
    }
    if (!agreeTerms) {
      setErrorMessage('Please accept the Frontier AI Fellowship Code of Conduct.');
      return;
    }

    setIsLoading(true);
    setLoadingStep('Provisioning personalized AI Engineering workspace...');

    const chosenSpec = SPECIALIZATIONS.find((s) => s.id === specialization);

    setTimeout(() => {
      setLoadingStep('Initializing 19-Level Roadmap trajectory...');
      setTimeout(() => {
        setLoadingStep('Generating Argon2id encrypted keys...');
        setTimeout(() => {
          setIsLoading(false);
          onSuccess({
            id: `usr-fellow-${Date.now().toString().slice(-4)}`,
            name: name.trim(),
            email: email.trim(),
            role: chosenSpec ? `${chosenSpec.title} Fellow` : 'AI Systems Architect Fellow',
            goal: chosenSpec?.desc || 'Master Foundation Models & Autonomous Agents',
            xp: 250, // Welcome enrollment bonus XP!
            level: 1,
            streakDays: 1,
            lastActiveDate: new Date().toISOString(),
            completedConceptIds: [],
            bookmarks: ['c-tokens-logits'],
            currentConceptId: 'c-tokens-logits'
          });
        }, 600);
      }, 500);
    }, 600);
  };

  return (
    <div className="space-y-5">
      {/* Title & Subtitle */}
      <div className="space-y-1">
        <h3 className="font-editorial text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
          Enroll as a Frontier Fellow
        </h3>
        <p className="text-xs sm:text-sm text-[#5C5953] font-sans">
          Initialize your engineering profile to access 19 levels, real-time labs, and arXiv papers.
        </p>
      </div>

      {/* Google Sign-in */}
      <div>
        <button
          type="button"
          onClick={onGoogleSignIn}
          className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-[#FFFFFF] hover:bg-[#FAF8F2] border border-[#111111]/30 hover:border-[#111111] rounded-xl text-xs sm:text-sm font-sans font-bold text-[#111111] shadow-sm transition-all duration-200 cursor-pointer active:scale-[0.99]"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
            />
          </svg>
          <span>Sign Up with Google Workspace</span>
        </button>
      </div>

      {/* Editorial Divider */}
      <div className="relative flex items-center justify-center">
        <div className="w-full border-t border-[#111111]/15" />
        <span className="bg-[#FAF8F2] px-3 text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-[#77736C] absolute">
          OR REGISTER FELLOWSHIP KEY
        </span>
      </div>

      {/* Error Banner */}
      {errorMessage && (
        <div className="p-3 bg-red-50 border border-red-300 rounded-xl flex items-start gap-2.5 text-xs text-red-800 animate-fadeIn">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-600 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Sign Up Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Full Name */}
        <div className="space-y-1.5">
          <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#111111]">
            Fellow Full Name / Callsign
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-[#77736C] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Alex Thorne"
              disabled={isLoading}
              className="w-full pl-10 pr-4 py-2.5 bg-[#FFFFFF] border border-[#111111]/30 focus:border-[#111111] rounded-xl text-xs sm:text-sm font-sans text-[#111111] placeholder:text-[#9E9B95] focus:outline-none focus:ring-1 focus:ring-[#111111] transition shadow-inner"
            />
          </div>
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#111111]">
            Fellowship Email
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-[#77736C] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alex@frontier.ai"
              disabled={isLoading}
              className="w-full pl-10 pr-4 py-2.5 bg-[#FFFFFF] border border-[#111111]/30 focus:border-[#111111] rounded-xl text-xs sm:text-sm font-sans text-[#111111] placeholder:text-[#9E9B95] focus:outline-none focus:ring-1 focus:ring-[#111111] transition shadow-inner"
            />
          </div>
        </div>

        {/* Specialization Track Selector */}
        <div className="space-y-1.5">
          <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#111111]">
            Primary Engineering Specialization
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {SPECIALIZATIONS.map((spec) => {
              const isSelected = specialization === spec.id;
              return (
                <button
                  key={spec.id}
                  type="button"
                  onClick={() => setSpecialization(spec.id)}
                  className={`p-2.5 rounded-xl border text-left transition cursor-pointer flex items-start gap-2 ${
                    isSelected
                      ? 'bg-[#111111] text-[#FAF8F2] border-[#111111] shadow-sm'
                      : 'bg-[#FFFFFF] text-[#111111] border-[#111111]/20 hover:border-[#111111]'
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${
                      isSelected
                        ? 'border-[#C5A059] bg-[#C5A059] text-[#111111]'
                        : 'border-[#111111]/40'
                    }`}
                  >
                    {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                  </div>
                  <div>
                    <div className="text-xs font-bold leading-tight">{spec.title}</div>
                    <div
                      className={`text-[10px] line-clamp-1 mt-0.5 ${
                        isSelected ? 'text-[#C5A059]' : 'text-[#77736C]'
                      }`}
                    >
                      {spec.desc}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Password */}
        <div className="space-y-1.5">
          <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#111111]">
            Master Keyphrase (Password)
          </label>
          <div className="relative">
            <Lock className="w-4 h-4 text-[#77736C] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Min. 8 characters with letters, numbers"
              disabled={isLoading}
              className="w-full pl-10 pr-10 py-2.5 bg-[#FFFFFF] border border-[#111111]/30 focus:border-[#111111] rounded-xl text-xs sm:text-sm font-mono text-[#111111] placeholder:text-[#9E9B95] focus:outline-none focus:ring-1 focus:ring-[#111111] transition shadow-inner"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#77736C] hover:text-[#111111] cursor-pointer"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          {/* Password Strength Indicator */}
          {password && (
            <div className="pt-1.5 space-y-1">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-[#77736C]">Entropy Strength:</span>
                <span className="font-bold text-[#111111]">{passwordStrength.label}</span>
              </div>
              <div className="grid grid-cols-4 gap-1 h-1.5">
                {[1, 2, 3, 4].map((bar) => (
                  <div
                    key={bar}
                    className={`rounded-full transition-all duration-300 ${
                      bar <= passwordStrength.score ? passwordStrength.color : 'bg-stone-200'
                    }`}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Code of Conduct Checkbox */}
        <div className="pt-1">
          <label className="flex items-start gap-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={agreeTerms}
              onChange={(e) => setAgreeTerms(e.target.checked)}
              className="w-4 h-4 rounded border-[#111111]/40 text-[#111111] focus:ring-0 cursor-pointer accent-[#111111] mt-0.5"
            />
            <span className="text-xs text-[#5C5953] font-sans leading-relaxed">
              I agree to the <span className="font-bold text-[#111111]">Frontier AI Code of Ethics</span>, research attribution guidelines, and terms of study.
            </span>
          </label>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#111111] hover:bg-[#242220] text-[#FAF8F2] text-xs sm:text-sm font-mono font-bold uppercase tracking-wider transition-all duration-200 shadow-md hover:scale-[1.01] active:scale-[0.99] cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed group mt-2"
        >
          {isLoading ? (
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-[#FAF8F2]/30 border-t-[#FAF8F2] rounded-full animate-spin" />
              <span>{loadingStep || 'Enrolling...'}</span>
            </div>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-[#C5A059]" />
              <span>CLAIM FELLOWSHIP & +250 XP BONUS</span>
              <ArrowRight className="w-4 h-4 text-[#C5A059] group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </form>

      {/* Switch to Login */}
      <div className="pt-2 text-center border-t border-[#111111]/10">
        <p className="text-xs text-[#5C5953]">
          Already hold an access key?{' '}
          <button
            type="button"
            onClick={() => onSwitchMode('login')}
            className="font-bold text-[#111111] hover:text-[#B8860B] underline cursor-pointer ml-1"
          >
            Sign In to Existing Profile →
          </button>
        </p>
      </div>
    </div>
  );
};
