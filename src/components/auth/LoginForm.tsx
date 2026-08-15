import React, { useState } from 'react';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  Zap,
  Users,
  Shield
} from 'lucide-react';
import { DEMO_USERS, DemoUser } from './types';
import { UserProfile } from '../../types';

interface LoginFormProps {
  onSuccess: (profile: Partial<UserProfile>) => void;
  onSwitchMode: (mode: 'signup' | 'forgot_password') => void;
  onGoogleSignIn: () => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({
  onSuccess,
  onSwitchMode,
  onGoogleSignIn
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [showDemoProfiles, setShowDemoProfiles] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!email.trim()) {
      setErrorMessage('Please enter your engineering email address.');
      return;
    }
    if (!email.includes('@') || !email.includes('.')) {
      setErrorMessage('Please provide a valid email format (e.g. name@domain.com).');
      return;
    }
    if (!password) {
      setErrorMessage('Please provide your account password or keyphrase.');
      return;
    }
    if (password.length < 6) {
      setErrorMessage('Password must be at least 6 characters.');
      return;
    }

    setIsLoading(true);
    setLoadingStep('Authenticating credentials...');

    // Smooth simulated authentication with real feedback
    setTimeout(() => {
      setLoadingStep('Decrypting session token with Argon2id...');
      setTimeout(() => {
        setLoadingStep('Syncing 19-Level Curriculum state...');
        setTimeout(() => {
          setIsLoading(false);
          // Check if matches demo or create user profile
          const matchedDemo = DEMO_USERS.find((u) => u.email.toLowerCase() === email.toLowerCase());
          const userName = matchedDemo ? matchedDemo.name : email.split('@')[0].replace('.', ' ').replace(/\b\w/g, (c) => c.toUpperCase());
          
          onSuccess({
            id: matchedDemo ? matchedDemo.id : `usr-${Date.now()}`,
            name: userName,
            email: email,
            role: matchedDemo ? matchedDemo.role : 'AI Systems Engineer Fellow',
            level: matchedDemo ? matchedDemo.level : 3,
            xp: matchedDemo ? matchedDemo.xp : 850,
            streakDays: matchedDemo ? matchedDemo.streakDays : 7,
            lastActiveDate: new Date().toISOString()
          });
        }, 600);
      }, 500);
    }, 600);
  };

  const handleSelectDemo = (demo: DemoUser) => {
    setEmail(demo.email);
    setPassword('FrontierSecret2026!');
    setShowDemoProfiles(false);
    setErrorMessage('');
  };

  return (
    <div className="space-y-6">
      {/* Title & Subtitle */}
      <div className="space-y-1">
        <h3 className="font-editorial text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
          Sign In to Access Portal
        </h3>
        <p className="text-xs sm:text-sm text-[#5C5953] font-sans">
          Enter your fellow credentials to resume your frontier AI journey.
        </p>
      </div>

      {/* Google Sign-in Button */}
      <div>
        <button
          type="button"
          onClick={onGoogleSignIn}
          className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-[#FFFFFF] hover:bg-[#FAF8F2] border border-[#111111]/30 hover:border-[#111111] rounded-xl text-xs sm:text-sm font-sans font-bold text-[#111111] shadow-sm transition-all duration-200 cursor-pointer active:scale-[0.99] group"
        >
          {/* Official Google Vector Icon */}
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
          <span>Continue with Google Account</span>
        </button>
      </div>

      {/* Editorial Divider */}
      <div className="relative flex items-center justify-center">
        <div className="w-full border-t border-[#111111]/15" />
        <span className="bg-[#FAF8F2] px-3 text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-[#77736C] absolute">
          OR WITH SYSTEM CREDENTIALS
        </span>
      </div>

      {/* Demo Account Quick-Fill Toggle */}
      <div className="p-3 bg-[#FFFFFF] border border-[#111111]/20 rounded-xl space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#111111]">
            <Sparkles className="w-3.5 h-3.5 text-[#B8860B]" />
            <span>Instant Demo Fellow Passports</span>
          </div>
          <button
            type="button"
            onClick={() => setShowDemoProfiles(!showDemoProfiles)}
            className="text-[11px] font-mono text-[#B8860B] hover:text-[#111111] underline cursor-pointer font-bold"
          >
            {showDemoProfiles ? 'Hide Profiles ▲' : 'Choose Profile ▼'}
          </button>
        </div>

        {showDemoProfiles && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-[#111111]/10">
            {DEMO_USERS.map((demo) => (
              <button
                key={demo.id}
                type="button"
                onClick={() => handleSelectDemo(demo)}
                className="p-2.5 text-left rounded-lg bg-[#FAF8F2] hover:bg-[#EEE9DF] border border-[#111111]/15 hover:border-[#111111] transition cursor-pointer flex flex-col justify-between"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-[#111111]">{demo.name}</span>
                  <span className="text-[10px] font-mono bg-[#111111] text-[#C5A059] px-1.5 py-0.2 rounded font-bold">
                    LVL {demo.level}
                  </span>
                </div>
                <div className="text-[10px] text-[#5C5953] truncate mt-0.5">{demo.role}</div>
                <div className="text-[9px] font-mono text-[#B8860B] mt-1">{demo.badge}</div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Error Message */}
      {errorMessage && (
        <div className="p-3 bg-red-50 border border-red-300 rounded-xl flex items-start gap-2.5 text-xs text-red-800 animate-fadeIn">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-600 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Form Elements */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Email Field */}
        <div className="space-y-1.5">
          <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#111111]">
            Work / Research Email
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-[#77736C] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alex.thorne@frontier.ai"
              disabled={isLoading}
              className="w-full pl-10 pr-4 py-2.5 bg-[#FFFFFF] border border-[#111111]/30 focus:border-[#111111] rounded-xl text-xs sm:text-sm font-sans text-[#111111] placeholder:text-[#9E9B95] focus:outline-none focus:ring-1 focus:ring-[#111111] transition shadow-inner"
            />
          </div>
        </div>

        {/* Password Field */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#111111]">
              Access Keyphrase
            </label>
            <button
              type="button"
              onClick={() => onSwitchMode('forgot_password')}
              className="text-[11px] font-mono text-[#B8860B] hover:text-[#111111] underline cursor-pointer"
            >
              Forgot Keyphrase?
            </button>
          </div>
          <div className="relative">
            <Lock className="w-4 h-4 text-[#77736C] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              disabled={isLoading}
              className="w-full pl-10 pr-10 py-2.5 bg-[#FFFFFF] border border-[#111111]/30 focus:border-[#111111] rounded-xl text-xs sm:text-sm font-mono text-[#111111] placeholder:text-[#9E9B95] focus:outline-none focus:ring-1 focus:ring-[#111111] transition shadow-inner"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#77736C] hover:text-[#111111] cursor-pointer"
              title={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Remember Me Checkbox */}
        <div className="flex items-center justify-between pt-1">
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-4 h-4 rounded border-[#111111]/40 text-[#111111] focus:ring-0 cursor-pointer accent-[#111111]"
            />
            <span className="text-xs text-[#5C5953] font-sans">
              Remember credentials on this machine
            </span>
          </label>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#111111] hover:bg-[#242220] text-[#FAF8F2] text-xs sm:text-sm font-mono font-bold uppercase tracking-wider transition-all duration-200 shadow-md hover:scale-[1.01] active:scale-[0.99] cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed group mt-2"
        >
          {isLoading ? (
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-[#FAF8F2]/30 border-t-[#FAF8F2] rounded-full animate-spin" />
              <span>{loadingStep || 'Authenticating...'}</span>
            </div>
          ) : (
            <>
              <span>AUTHORIZE & ENTER PORTAL</span>
              <ArrowRight className="w-4 h-4 text-[#C5A059] group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </form>

      {/* Switch to Sign Up */}
      <div className="pt-2 text-center border-t border-[#111111]/10">
        <p className="text-xs text-[#5C5953]">
          New to GENAI MASTER?{' '}
          <button
            type="button"
            onClick={() => onSwitchMode('signup')}
            className="font-bold text-[#111111] hover:text-[#B8860B] underline cursor-pointer ml-1"
          >
            Enroll as a Frontier Fellow →
          </button>
        </p>
      </div>
    </div>
  );
};
