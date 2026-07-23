import React, { useState } from 'react';
import { X, Mail, Lock, User, ShieldCheck, CheckCircle2, ArrowRight, Sparkles, KeyRound } from 'lucide-react';
import { UserProfile } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  onUpdateUser: (updated: Partial<UserProfile>) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  user,
  onUpdateUser,
}) => {
  const [mode, setMode] = useState<'signin' | 'signup' | 'verify'>('signin');
  const [email, setEmail] = useState(user.email);
  const [password, setPassword] = useState('');
  const [name, setName] = useState(user.name);
  const [verificationCode, setVerificationCode] = useState('');
  const [sentCode, setSentCode] = useState('842910');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSendCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@')) {
      setErrorMsg('Please enter a valid email address');
      return;
    }
    setErrorMsg('');
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setMode('verify');
      setSuccessMsg(`Verification code sent to ${email}`);
    }, 800);
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    
    if (verificationCode !== sentCode && verificationCode !== '123456') {
      setErrorMsg(`Invalid verification code. Try demo code: ${sentCode}`);
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onUpdateUser({
        name: name || 'Maya Lin',
        email,
        isVerified: true,
        authProvider: 'email',
      });
      setSuccessMsg('Email verified & account signed in securely!');
      setTimeout(() => {
        onClose();
      }, 1000);
    }, 800);
  };

  const handleSocialLogin = (provider: 'google' | 'apple' | 'ecoid') => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      const mockNames = {
        google: 'Maya Lin (Google)',
        apple: 'Maya Lin (Apple ID)',
        ecoid: 'Maya Lin (EcoID)',
      };
      onUpdateUser({
        name: mockNames[provider],
        isVerified: true,
        authProvider: provider,
      });
      setSuccessMsg(`Signed in with ${provider.toUpperCase()} securely!`);
      setTimeout(() => {
        onClose();
      }, 900);
    }, 700);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
      <div className="relative w-full max-w-md bg-white dark:bg-[#2D3A30] border border-[#E0E8E2] dark:border-[#3D4D41] rounded-3xl p-6 text-[#2D3A30] dark:text-[#F1F5F2] shadow-2xl overflow-hidden">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-[#F1F5F2] dark:hover:bg-[#1A2E1C] text-[#7A8C7F] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 mx-auto mb-3 rounded-2xl bg-[#E5EEE8] dark:bg-[#1A2E1C] border border-[#C7D5CC] dark:border-[#4A7C59] flex items-center justify-center text-[#4A7C59]">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <h2 className="text-xl font-bold tracking-tight text-[#1A2E1C] dark:text-white">
            {mode === 'verify' ? 'Email Verification' : mode === 'signin' ? 'Welcome Back to EcoTrack' : 'Create Eco Account'}
          </h2>
          <p className="text-xs text-[#7A8C7F] dark:text-[#8FB996] mt-1">
            {mode === 'verify'
              ? `Enter the 6-digit verification code sent to ${email}`
              : 'Secure encrypted profile sync for zero-waste lifestyle tracking'}
          </p>
        </div>

        {/* Status Alerts */}
        {errorMsg && (
          <div className="mb-4 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/80 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-200 text-xs flex items-center gap-2">
            <X className="w-4 h-4 shrink-0 text-rose-500" />
            <span>{errorMsg}</span>
          </div>
        )}
        {successMsg && (
          <div className="mb-4 p-3 rounded-xl bg-[#E5EEE8] dark:bg-[#1A2E1C] border border-[#4A7C59] text-[#4A7C59] dark:text-[#8FB996] text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-[#4A7C59]" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Verification Form */}
        {mode === 'verify' ? (
          <form onSubmit={handleVerify} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#7A8C7F] dark:text-[#8FB996] mb-1">
                6-Digit Verification Code
              </label>
              <div className="relative">
                <KeyRound className="absolute left-3 top-3 w-4 h-4 text-[#4A7C59]" />
                <input
                  type="text"
                  maxLength={6}
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value)}
                  placeholder={`Demo code: ${sentCode}`}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F8FAF9] dark:bg-[#1A2E1C] border border-[#E0E8E2] dark:border-[#3D4D41] text-[#1A2E1C] dark:text-white text-sm font-mono tracking-widest text-center focus:outline-none focus:border-[#4A7C59]"
                  required
                />
              </div>
              <p className="text-[11px] text-[#7A8C7F] mt-1.5 text-center">
                Demo code auto-generated: <span className="font-mono font-bold text-[#4A7C59]">{sentCode}</span> or <span className="font-mono font-bold text-[#4A7C59]">123456</span>
              </p>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-xl bg-[#4A7C59] hover:bg-[#3D6849] text-white font-bold text-sm shadow-xs flex items-center justify-center gap-2 transition-all active:scale-95"
            >
              {isLoading ? (
                <span>Verifying...</span>
              ) : (
                <>
                  <span>Complete Sign In</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMode('signin')}
              className="w-full text-center text-xs text-[#7A8C7F] hover:text-[#1A2E1C]"
            >
              ← Back to Sign In
            </button>
          </form>
        ) : (
          /* Sign In / Sign Up Form */
          <form onSubmit={handleSendCode} className="space-y-3.5">
            {mode === 'signup' && (
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#7A8C7F] dark:text-[#8FB996] mb-1">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-3 w-4 h-4 text-[#4A7C59]" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Maya Lin"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F8FAF9] dark:bg-[#1A2E1C] border border-[#E0E8E2] dark:border-[#3D4D41] text-[#1A2E1C] dark:text-white text-xs focus:outline-none focus:border-[#4A7C59]"
                    required
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#7A8C7F] dark:text-[#8FB996] mb-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-4 h-4 text-[#4A7C59]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="maya.eco@earth.org"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F8FAF9] dark:bg-[#1A2E1C] border border-[#E0E8E2] dark:border-[#3D4D41] text-[#1A2E1C] dark:text-white text-xs focus:outline-none focus:border-[#4A7C59]"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#7A8C7F] dark:text-[#8FB996] mb-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-4 h-4 text-[#4A7C59]" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F8FAF9] dark:bg-[#1A2E1C] border border-[#E0E8E2] dark:border-[#3D4D41] text-[#1A2E1C] dark:text-white text-xs focus:outline-none focus:border-[#4A7C59]"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-xl bg-[#4A7C59] hover:bg-[#3D6849] text-white font-bold text-xs sm:text-sm shadow-xs flex items-center justify-center gap-2 transition-all active:scale-95"
            >
              {isLoading ? (
                <span>Sending Verification...</span>
              ) : (
                <>
                  <span>{mode === 'signin' ? 'Sign In with Email' : 'Register Account'}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            {/* Social Authentication Options */}
            <div className="pt-2">
              <div className="relative flex py-2 items-center">
                <div className="flex-grow border-t border-[#F1F5F2] dark:border-[#3D4D41]" />
                <span className="flex-shrink mx-3 text-[10px] text-[#7A8C7F] uppercase font-bold">Or Social Auth</span>
                <div className="flex-grow border-t border-[#F1F5F2] dark:border-[#3D4D41]" />
              </div>

              <div className="grid grid-cols-3 gap-2 mt-2">
                <button
                  type="button"
                  onClick={() => handleSocialLogin('google')}
                  className="py-2 px-3 rounded-xl bg-[#F8FAF9] dark:bg-[#1A2E1C] hover:bg-[#E5EEE8] border border-[#E0E8E2] dark:border-[#3D4D41] text-xs font-bold text-[#1A2E1C] dark:text-white flex items-center justify-center gap-1.5 transition-all"
                >
                  <span className="font-bold text-[#7A4B2E]">G</span>
                  <span>Google</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSocialLogin('apple')}
                  className="py-2 px-3 rounded-xl bg-[#F8FAF9] dark:bg-[#1A2E1C] hover:bg-[#E5EEE8] border border-[#E0E8E2] dark:border-[#3D4D41] text-xs font-bold text-[#1A2E1C] dark:text-white flex items-center justify-center gap-1.5 transition-all"
                >
                  <span></span>
                  <span>Apple</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSocialLogin('ecoid')}
                  className="py-2 px-3 rounded-xl bg-[#F8FAF9] dark:bg-[#1A2E1C] hover:bg-[#E5EEE8] border border-[#E0E8E2] dark:border-[#3D4D41] text-xs font-bold text-[#1A2E1C] dark:text-white flex items-center justify-center gap-1.5 transition-all"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#4A7C59]" />
                  <span>EcoID</span>
                </button>
              </div>
            </div>

            {/* Mode Switcher */}
            <div className="text-center pt-2 text-xs">
              {mode === 'signin' ? (
                <p className="text-[#7A8C7F]">
                  Don't have an account?{' '}
                  <button
                    type="button"
                    onClick={() => setMode('signup')}
                    className="font-bold text-[#4A7C59] underline hover:text-[#1A2E1C]"
                  >
                    Create One
                  </button>
                </p>
              ) : (
                <p className="text-[#7A8C7F]">
                  Already registered?{' '}
                  <button
                    type="button"
                    onClick={() => setMode('signin')}
                    className="font-bold text-[#4A7C59] underline hover:text-[#1A2E1C]"
                  >
                    Sign In
                  </button>
                </p>
              )}
            </div>
          </form>
        )}

      </div>
    </div>
  );
};
