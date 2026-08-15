import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { X, Sparkles, CheckCircle2, Zap, ArrowRight, Shield, Award } from 'lucide-react';
import { AuthMode, DEMO_USERS } from './types';
import { AuthPipelineVisualizer } from './AuthPipelineVisualizer';
import { LoginForm } from './LoginForm';
import { SignupForm } from './SignupForm';
import { ForgotPasswordForm } from './ForgotPasswordForm';
import { VerifyEmailForm } from './VerifyEmailForm';
import { ResetPasswordForm } from './ResetPasswordForm';
import { UserProfile } from '../../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthSuccess: (profile: Partial<UserProfile>) => void;
  initialMode?: AuthMode;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onAuthSuccess,
  initialMode = 'login'
}) => {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [userEmail, setUserEmail] = useState('');
  const [successProfile, setSuccessProfile] = useState<Partial<UserProfile> | null>(null);
  const [isGooglePopupOpen, setIsGooglePopupOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setSuccessProfile(null);
    }
  }, [isOpen, initialMode]);

  if (!isOpen) return null;

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#B8860B', '#C5A059', '#111111', '#FAF8F2']
      });
    } catch (e) {
      // safe fallback
    }
  };

  const handleSuccess = (profile: Partial<UserProfile>) => {
    setSuccessProfile(profile);
    setMode('success');
    triggerConfetti();
  };

  const handleCompleteSuccess = () => {
    if (successProfile) {
      onAuthSuccess(successProfile);
    }
    onClose();
  };

  const handleGoogleSignIn = () => {
    setIsGooglePopupOpen(true);
  };

  const handleSelectGoogleAccount = (user: typeof DEMO_USERS[0]) => {
    setIsGooglePopupOpen(false);
    handleSuccess({
      id: `usr-google-${Date.now().toString().slice(-4)}`,
      name: user.name,
      email: user.email,
      role: user.role,
      level: user.level,
      xp: user.xp + 100, // Google OAuth bonus
      streakDays: user.streakDays,
      lastActiveDate: new Date().toISOString()
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 lg:p-8 bg-black/75 backdrop-blur-md overflow-y-auto">
      {/* Container Card */}
      <div className="w-full max-w-6xl bg-[#FAF8F2] border-2 border-[#111111] rounded-3xl shadow-2xl overflow-hidden relative my-auto animate-fadeIn max-h-[96vh] flex flex-col">
        {/* Top Floating Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-30 p-2 bg-[#FFFFFF] hover:bg-[#EEE9DF] text-[#111111] border border-[#111111]/30 hover:border-[#111111] rounded-full transition-all cursor-pointer shadow-sm hover:scale-105"
          title="Close authentication modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Body - Two Column Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 flex-1 overflow-y-auto">
          {/* LEFT COLUMN: Cinematic AI Engineering Pipeline & Architecture Visualizer */}
          <div className="lg:col-span-5 hidden lg:block p-4 bg-[#111111]">
            <AuthPipelineVisualizer />
          </div>

          {/* RIGHT COLUMN: Interactive High-End Form */}
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between relative bg-[#FAF8F2] overflow-y-auto">
            {/* Mode Switcher Tabs (Login / Sign Up) if not in nested step or success */}
            {mode !== 'success' && mode !== 'verify_email' && mode !== 'reset_password' && (
              <div className="mb-6 flex items-center justify-between border-b border-[#111111]/15 pb-4">
                <div className="flex items-center gap-1.5 p-1 bg-[#EEE9DF] rounded-xl border border-[#111111]/15">
                  <button
                    type="button"
                    onClick={() => setMode('login')}
                    className={`px-4 py-2 rounded-lg text-xs font-mono font-bold tracking-wider uppercase transition-all cursor-pointer ${
                      mode === 'login' || mode === 'forgot_password'
                        ? 'bg-[#111111] text-[#FAF8F2] shadow-sm'
                        : 'text-[#5C5953] hover:text-[#111111]'
                    }`}
                  >
                    SIGN IN
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('signup')}
                    className={`px-4 py-2 rounded-lg text-xs font-mono font-bold tracking-wider uppercase transition-all cursor-pointer ${
                      mode === 'signup'
                        ? 'bg-[#111111] text-[#FAF8F2] shadow-sm'
                        : 'text-[#5C5953] hover:text-[#111111]'
                    }`}
                  >
                    ENROLL FELLOW
                  </button>
                </div>

                <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-mono text-[#77736C]">
                  <Shield className="w-3.5 h-3.5 text-[#B8860B]" />
                  <span>TLS 1.3 ENCLAVE</span>
                </div>
              </div>
            )}

            {/* Render Active Form Component */}
            <div className="flex-1">
              {mode === 'login' && (
                <LoginForm
                  onSuccess={handleSuccess}
                  onSwitchMode={(m) => setMode(m)}
                  onGoogleSignIn={handleGoogleSignIn}
                />
              )}

              {mode === 'signup' && (
                <SignupForm
                  onSuccess={handleSuccess}
                  onSwitchMode={(m) => setMode(m)}
                  onGoogleSignIn={handleGoogleSignIn}
                />
              )}

              {mode === 'forgot_password' && (
                <ForgotPasswordForm
                  onSwitchMode={(m) => setMode(m)}
                  onCodeSent={(email) => {
                    setUserEmail(email);
                    setMode('verify_email');
                  }}
                />
              )}

              {mode === 'verify_email' && (
                <VerifyEmailForm
                  email={userEmail}
                  onSuccess={() => setMode('reset_password')}
                  onSwitchMode={(m) => setMode(m)}
                />
              )}

              {mode === 'reset_password' && (
                <ResetPasswordForm
                  onSuccess={() => {
                    handleSuccess({
                      name: 'Alex Thorne',
                      email: userEmail || 'alex.thorne@frontier.ai',
                      role: 'AI Systems Architect Fellow',
                      level: 4,
                      xp: 1450,
                      streakDays: 14
                    });
                  }}
                  onSwitchMode={(m) => setMode(m)}
                />
              )}

              {/* SUCCESS CELEBRATION VIEW */}
              {mode === 'success' && successProfile && (
                <div className="py-6 sm:py-10 text-center space-y-6 animate-fadeIn">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#111111] text-[#C5A059] rounded-2xl sm:rounded-3xl mx-auto flex items-center justify-center shadow-lg border-2 border-[#C5A059]">
                    <Sparkles className="w-8 h-8 sm:w-10 sm:h-10 animate-pulse" />
                  </div>

                  <div className="space-y-2">
                    <span className="px-3 py-1 bg-[#111111] text-[#C5A059] text-[10px] sm:text-xs font-mono font-bold rounded-full uppercase tracking-widest">
                      AUTHENTICATION GRANTED
                    </span>
                    <h3 className="font-editorial text-2xl sm:text-4xl font-bold tracking-tight text-[#111111]">
                      Welcome, Fellow {successProfile.name}!
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5C5953] max-w-md mx-auto font-sans">
                      Your frontier engineering credentials have been authenticated. All 19 curriculum levels and lab simulators are synchronized.
                    </p>
                  </div>

                  {/* Profile Summary Card */}
                  <div className="p-4 sm:p-5 bg-[#FFFFFF] border-2 border-[#111111] rounded-2xl max-w-md mx-auto text-left space-y-3 shadow-md">
                    <div className="flex items-center justify-between border-b border-[#111111]/10 pb-3">
                      <div>
                        <div className="font-bold text-sm text-[#111111]">{successProfile.name}</div>
                        <div className="text-xs text-[#77736C] font-mono">{successProfile.email}</div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-mono font-bold text-[#B8860B] bg-[#FAF8F2] px-2.5 py-1 rounded-lg border border-[#111111]/15">
                          LEVEL {String(successProfile.level || 1).padStart(2, '0')}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-[#5C5953]">{successProfile.role}</span>
                      <span className="font-bold text-[#111111] flex items-center gap-1">
                        <Zap className="w-3.5 h-3.5 text-[#B8860B]" />
                        <span>{(successProfile.xp || 100).toLocaleString()} XP</span>
                      </span>
                    </div>
                  </div>

                  {/* Continue Button */}
                  <button
                    type="button"
                    onClick={handleCompleteSuccess}
                    className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-[#111111] hover:bg-[#242220] text-[#FAF8F2] text-xs sm:text-sm font-mono font-bold uppercase tracking-wider transition-all duration-200 shadow-xl hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    <span>ENTER ENGINEERING CURRICULUM</span>
                    <ArrowRight className="w-4 h-4 text-[#C5A059]" />
                  </button>
                </div>
              )}
            </div>

            {/* Bottom Footer Note */}
            <div className="pt-6 mt-6 border-t border-[#111111]/10 text-center">
              <p className="text-[11px] text-[#77736C] font-mono">
                GENAI MASTER Access Protocol • Protected by Argon2id & TLS 1.3
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Simulated Google OAuth Select Account Dialog */}
      {isGooglePopupOpen && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-md bg-[#FFFFFF] border-2 border-[#111111] rounded-2xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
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
                <span className="font-bold text-sm text-[#111111]">Sign in with Google</span>
              </div>
              <button
                type="button"
                onClick={() => setIsGooglePopupOpen(false)}
                className="text-gray-400 hover:text-gray-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-gray-600">
              Choose a frontier researcher account to continue to <span className="font-bold text-black">GENAI MASTER</span>:
            </p>

            <div className="space-y-2">
              {DEMO_USERS.map((user) => (
                <button
                  key={user.id}
                  type="button"
                  onClick={() => handleSelectGoogleAccount(user)}
                  className="w-full p-3 rounded-xl border border-gray-200 hover:border-black hover:bg-[#FAF8F2] text-left transition flex items-center justify-between cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#111111] text-[#FAF8F2] flex items-center justify-center text-xs font-bold font-mono">
                      {user.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <div className="font-bold text-xs text-gray-900">{user.name}</div>
                      <div className="text-[11px] text-gray-500 font-mono">{user.email}</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-[#B8860B] font-bold">
                    LVL {user.level}
                  </span>
                </button>
              ))}
            </div>

            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={() => setIsGooglePopupOpen(false)}
                className="text-xs font-mono text-gray-500 hover:text-black cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
