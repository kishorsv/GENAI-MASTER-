import React, { useState, useMemo } from 'react';
import { Lock, Eye, EyeOff, ArrowRight, Check, AlertCircle, ShieldCheck } from 'lucide-react';

interface ResetPasswordFormProps {
  onSuccess: () => void;
  onSwitchMode: (mode: 'login') => void;
}

export const ResetPasswordForm: React.FC<ResetPasswordFormProps> = ({
  onSuccess,
  onSwitchMode
}) => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Password requirements
  const checks = useMemo(() => {
    return {
      length: password.length >= 8,
      case: /[a-z]/.test(password) && /[A-Z]/.test(password),
      number: /[0-9]/.test(password),
      match: password.length > 0 && password === confirmPassword
    };
  }, [password, confirmPassword]);

  const allValid = checks.length && checks.case && checks.number && checks.match;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!checks.length) {
      setErrorMessage('Keyphrase must be at least 8 characters long.');
      return;
    }
    if (!checks.case) {
      setErrorMessage('Keyphrase must include both uppercase and lowercase letters.');
      return;
    }
    if (!checks.number) {
      setErrorMessage('Keyphrase must include at least one number.');
      return;
    }
    if (!checks.match) {
      setErrorMessage('Keyphrases do not match.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onSuccess();
    }, 1000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <h3 className="font-editorial text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
          Reconfigure Keyphrase
        </h3>
        <p className="text-xs sm:text-sm text-[#5C5953] font-sans">
          Establish a new cryptographic password for your GENAI MASTER access portal.
        </p>
      </div>

      {errorMessage && (
        <div className="p-3 bg-red-50 border border-red-300 rounded-xl flex items-start gap-2 text-xs text-red-800 animate-fadeIn">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-600 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* New Password */}
        <div className="space-y-1.5">
          <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#111111]">
            New Master Keyphrase
          </label>
          <div className="relative">
            <Lock className="w-4 h-4 text-[#77736C] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter new strong keyphrase"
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
        </div>

        {/* Confirm Password */}
        <div className="space-y-1.5">
          <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#111111]">
            Confirm New Keyphrase
          </label>
          <div className="relative">
            <Lock className="w-4 h-4 text-[#77736C] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type={showPassword ? 'text' : 'password'}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter new keyphrase"
              disabled={isLoading}
              className="w-full pl-10 pr-4 py-2.5 bg-[#FFFFFF] border border-[#111111]/30 focus:border-[#111111] rounded-xl text-xs sm:text-sm font-mono text-[#111111] placeholder:text-[#9E9B95] focus:outline-none focus:ring-1 focus:ring-[#111111] transition shadow-inner"
            />
          </div>
        </div>

        {/* Checklist */}
        <div className="p-3 bg-[#FFFFFF] border border-[#111111]/15 rounded-xl space-y-1.5 text-xs font-sans">
          <div className="text-[11px] font-mono font-bold uppercase text-[#77736C]">
            Security Requirements:
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            <div className={`flex items-center gap-1.5 ${checks.length ? 'text-emerald-700 font-bold' : 'text-[#77736C]'}`}>
              <Check className={`w-3.5 h-3.5 ${checks.length ? 'text-emerald-600' : 'text-[#A8A49C]'}`} />
              <span>At least 8 characters</span>
            </div>
            <div className={`flex items-center gap-1.5 ${checks.case ? 'text-emerald-700 font-bold' : 'text-[#77736C]'}`}>
              <Check className={`w-3.5 h-3.5 ${checks.case ? 'text-emerald-600' : 'text-[#A8A49C]'}`} />
              <span>Upper & lower case</span>
            </div>
            <div className={`flex items-center gap-1.5 ${checks.number ? 'text-emerald-700 font-bold' : 'text-[#77736C]'}`}>
              <Check className={`w-3.5 h-3.5 ${checks.number ? 'text-emerald-600' : 'text-[#A8A49C]'}`} />
              <span>At least one number</span>
            </div>
            <div className={`flex items-center gap-1.5 ${checks.match ? 'text-emerald-700 font-bold' : 'text-[#77736C]'}`}>
              <Check className={`w-3.5 h-3.5 ${checks.match ? 'text-emerald-600' : 'text-[#A8A49C]'}`} />
              <span>Keyphrases match</span>
            </div>
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={!allValid || isLoading}
          className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#111111] hover:bg-[#242220] text-[#FAF8F2] text-xs sm:text-sm font-mono font-bold uppercase tracking-wider transition-all duration-200 shadow-md hover:scale-[1.01] active:scale-[0.99] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed group mt-2"
        >
          {isLoading ? (
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-[#FAF8F2]/30 border-t-[#FAF8F2] rounded-full animate-spin" />
              <span>Syncing New Security Keys...</span>
            </div>
          ) : (
            <>
              <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
              <span>UPDATE KEYPHRASE & ENTER</span>
              <ArrowRight className="w-4 h-4 text-[#C5A059] group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </form>
    </div>
  );
};
