import React, { useState } from 'react';
import { Mail, ArrowLeft, ArrowRight, CheckCircle2, AlertCircle, ShieldCheck, Key } from 'lucide-react';

interface ForgotPasswordFormProps {
  onSwitchMode: (mode: 'login' | 'verify_email' | 'reset_password') => void;
  onCodeSent: (email: string) => void;
}

export const ForgotPasswordForm: React.FC<ForgotPasswordFormProps> = ({
  onSwitchMode,
  onCodeSent
}) => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!email.trim() || !email.includes('@')) {
      setErrorMessage('Please provide your valid registered email address.');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setIsSent(true);
      onCodeSent(email);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      {/* Back to Login */}
      <button
        type="button"
        onClick={() => onSwitchMode('login')}
        className="inline-flex items-center gap-1.5 text-xs font-mono text-[#5C5953] hover:text-[#111111] transition cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Sign In</span>
      </button>

      {/* Header */}
      <div className="space-y-1">
        <h3 className="font-editorial text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
          Recover Access Keyphrase
        </h3>
        <p className="text-xs sm:text-sm text-[#5C5953] font-sans">
          Enter your registered fellowship email to receive a secure 6-digit cryptographic recovery token.
        </p>
      </div>

      {isSent ? (
        <div className="p-5 bg-[#FAF8F2] border-2 border-[#111111] rounded-2xl space-y-4 animate-fadeIn">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#111111] text-[#C5A059] flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="font-bold text-sm text-[#111111]">
                Recovery Token Dispatched
              </div>
              <div className="text-xs text-[#5C5953] font-mono">{email}</div>
            </div>
          </div>

          <p className="text-xs text-[#5C5953] leading-relaxed">
            A single-use 6-digit verification code has been dispatched. Enter the code to proceed to keyphrase reconfiguration.
          </p>

          <div className="flex flex-col sm:flex-row gap-2 pt-2">
            <button
              type="button"
              onClick={() => onSwitchMode('verify_email')}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-[#111111] hover:bg-[#242220] text-[#FAF8F2] text-xs font-mono font-bold uppercase rounded-xl transition shadow-sm cursor-pointer"
            >
              <span>ENTER 6-DIGIT CODE</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#C5A059]" />
            </button>
            <button
              type="button"
              onClick={() => setIsSent(false)}
              className="px-4 py-2.5 bg-[#FFFFFF] hover:bg-[#EEE9DF] border border-[#111111]/20 text-[#111111] text-xs font-mono rounded-xl transition cursor-pointer"
            >
              Resend Token
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {errorMessage && (
            <div className="p-3 bg-red-50 border border-red-300 rounded-xl flex items-start gap-2 text-xs text-red-800 animate-fadeIn">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-600 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div className="space-y-1.5">
            <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#111111]">
              Registered Fellowship Email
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

          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#111111] hover:bg-[#242220] text-[#FAF8F2] text-xs sm:text-sm font-mono font-bold uppercase tracking-wider transition-all duration-200 shadow-md hover:scale-[1.01] active:scale-[0.99] cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed group mt-2"
          >
            {isLoading ? (
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-[#FAF8F2]/30 border-t-[#FAF8F2] rounded-full animate-spin" />
                <span>Generating Cryptographic Token...</span>
              </div>
            ) : (
              <>
                <Key className="w-4 h-4 text-[#C5A059]" />
                <span>SEND 6-DIGIT RECOVERY CODE</span>
                <ArrowRight className="w-4 h-4 text-[#C5A059] group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
};
