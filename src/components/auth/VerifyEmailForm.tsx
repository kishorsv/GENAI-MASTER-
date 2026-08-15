import React, { useState, useRef, useEffect } from 'react';
import { ShieldCheck, ArrowLeft, ArrowRight, RefreshCw, AlertCircle, CheckCircle2 } from 'lucide-react';

interface VerifyEmailFormProps {
  email: string;
  onSuccess: () => void;
  onSwitchMode: (mode: 'login' | 'reset_password') => void;
}

export const VerifyEmailForm: React.FC<VerifyEmailFormProps> = ({
  email,
  onSuccess,
  onSwitchMode
}) => {
  const [otp, setOtp] = useState<string[]>(['', '', '', '', '', '']);
  const [countdown, setCountdown] = useState(45);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isResending, setIsResending] = useState(false);

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    // Focus first input on mount
    inputRefs.current[0]?.focus();

    // Timer countdown
    const timer = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleChange = (index: number, value: string) => {
    // Only accept numeric or clean character
    const char = value.slice(-1);
    const newOtp = [...otp];
    newOtp[index] = char;
    setOtp(newOtp);
    setErrorMessage('');

    // Advance to next input
    if (char && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto submit if all 6 filled
    if (index === 5 && char) {
      const fullCode = newOtp.join('');
      if (fullCode.length === 6) {
        verifyCode(fullCode);
      }
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData('text').trim().slice(0, 6);
    if (pasteData) {
      const newOtp = [...otp];
      pasteData.split('').forEach((char, i) => {
        if (i < 6) newOtp[i] = char;
      });
      setOtp(newOtp);
      if (pasteData.length === 6) {
        verifyCode(pasteData);
      }
    }
  };

  const verifyCode = (code: string) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      // Code validation simulated
      if (code.length === 6) {
        onSuccess();
      } else {
        setErrorMessage('Invalid verification code. Please check the digits.');
      }
    }, 800);
  };

  const handleResend = () => {
    if (countdown > 0) return;
    setIsResending(true);
    setTimeout(() => {
      setIsResending(false);
      setCountdown(45);
      setOtp(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
    }, 800);
  };

  const fullCodeFilled = otp.every((digit) => digit.length > 0);

  return (
    <div className="space-y-6">
      {/* Back button */}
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
          Verify Fellowship Token
        </h3>
        <p className="text-xs sm:text-sm text-[#5C5953] font-sans">
          We sent a 6-digit verification code to{' '}
          <span className="font-mono font-bold text-[#111111]">{email || 'your email'}</span>.
        </p>
      </div>

      {/* Error alert */}
      {errorMessage && (
        <div className="p-3 bg-red-50 border border-red-300 rounded-xl flex items-start gap-2 text-xs text-red-800 animate-fadeIn">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-600 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* 6 Digit Input Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2 sm:gap-3">
          {otp.map((digit, idx) => (
            <input
              key={idx}
              ref={(el) => (inputRefs.current[idx] = el)}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              onPaste={idx === 0 ? handlePaste : undefined}
              className={`w-11 h-13 sm:w-14 sm:h-16 text-center text-xl sm:text-2xl font-mono font-bold rounded-xl border-2 transition-all focus:outline-none ${
                digit
                  ? 'bg-[#FFFFFF] border-[#111111] text-[#111111] shadow-sm'
                  : 'bg-[#FAF8F2] border-[#111111]/25 text-[#111111] focus:border-[#111111] focus:bg-[#FFFFFF]'
              }`}
            />
          ))}
        </div>

        {/* Resend status & countdown */}
        <div className="flex items-center justify-between text-xs font-mono pt-1">
          <span className="text-[#77736C]">Didn't receive code?</span>
          <button
            type="button"
            onClick={handleResend}
            disabled={countdown > 0 || isResending}
            className={`font-bold transition cursor-pointer flex items-center gap-1 ${
              countdown > 0
                ? 'text-[#77736C] cursor-not-allowed'
                : 'text-[#111111] hover:text-[#B8860B] underline'
            }`}
          >
            {isResending && <RefreshCw className="w-3 h-3 animate-spin" />}
            <span>{countdown > 0 ? `Resend in 00:${countdown < 10 ? '0' : ''}${countdown}` : 'Resend Code Now'}</span>
          </button>
        </div>

        {/* Verify CTA */}
        <button
          type="button"
          onClick={() => verifyCode(otp.join(''))}
          disabled={!fullCodeFilled || isLoading}
          className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#111111] hover:bg-[#242220] text-[#FAF8F2] text-xs sm:text-sm font-mono font-bold uppercase tracking-wider transition-all duration-200 shadow-md hover:scale-[1.01] active:scale-[0.99] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed group mt-4"
        >
          {isLoading ? (
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-[#FAF8F2]/30 border-t-[#FAF8F2] rounded-full animate-spin" />
              <span>Validating Key...</span>
            </div>
          ) : (
            <>
              <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
              <span>VERIFY KEYPHRASE TOKEN</span>
              <ArrowRight className="w-4 h-4 text-[#C5A059] group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};
