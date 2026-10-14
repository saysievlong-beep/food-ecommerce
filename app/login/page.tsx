'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  Lock,
  Mail,
  User as UserIcon,
  Phone,
  ShieldCheck,
  ChevronRight,
  Globe,
  HelpCircle,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

// Google Official 4-color SVG Icon
function GoogleIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24">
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
  );
}

// Google Account selector mock data
const DEMO_GOOGLE_ACCOUNTS = [
  {
    name: 'Alex Vance',
    email: 'alex.vance@gmail.com',
    avatar: 'A',
    bgColor: 'bg-emerald-600',
    phone: '+855 12 345 678',
  },
  {
    name: 'Sophea Chan',
    email: 'sophea.chan@gmail.com',
    avatar: 'S',
    bgColor: 'bg-indigo-600',
    phone: '+855 89 221 445',
  },
];

type AuthViewMode = 'login' | 'signup' | 'forgot';

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get('redirect') || '/';

  const { isLoggedIn, login } = useAuth();

  const [mode, setMode] = useState<AuthViewMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successNotice, setSuccessNotice] = useState('');
  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<'en' | 'kh'>('en');

  // If already logged in, redirect away
  useEffect(() => {
    if (isLoggedIn) {
      router.push(redirectUrl);
    }
  }, [isLoggedIn, redirectUrl, router]);

  // Form submission handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessNotice('');

    if (mode === 'forgot') {
      if (!email || !email.includes('@')) {
        setErrorMessage(
          selectedLanguage === 'kh'
            ? 'សូមបញ្ចូលអាសយដ្ឋានអ៊ីមែលត្រឹមត្រូវ'
            : 'Please enter a valid email address.'
        );
        return;
      }
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        setSuccessNotice(
          selectedLanguage === 'kh'
            ? `តំណភ្ជាប់កំណត់ពាក្យសម្ងាត់ត្រូវបានផ្ញើទៅ ${email}`
            : `Password reset link sent to ${email}`
        );
      }, 700);
      return;
    }

    if (!email || !email.includes('@')) {
      setErrorMessage(
        selectedLanguage === 'kh'
          ? 'សូមបញ្ចូលអាសយដ្ឋានអ៊ីមែលត្រឹមត្រូវ'
          : 'Please enter a valid email address.'
      );
      return;
    }

    if (!password || password.length < 4) {
      setErrorMessage(
        selectedLanguage === 'kh'
          ? 'ពាក្យសម្ងាត់ត្រូវមានយ៉ាងហោចណាស់ ៤ តួអក្សរ'
          : 'Password must be at least 4 characters long.'
      );
      return;
    }

    if (mode === 'signup' && !name.trim()) {
      setErrorMessage(
        selectedLanguage === 'kh' ? 'សូមបញ្ចូលឈ្មោះពេញរបស់អ្នក' : 'Please enter your full name.'
      );
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      const isNew = mode === 'signup';
      const displayName = isNew && name.trim() ? name.trim() : email.split('@')[0];
      const userPhone = phone.trim() || '+855 12 345 678';

      login(email, displayName, userPhone, undefined, isNew);
      router.push(redirectUrl);
    }, 600);
  };

  // Google sign in action
  const handleGoogleSelect = (account: (typeof DEMO_GOOGLE_ACCOUNTS)[0]) => {
    setIsLoading(true);
    setShowGoogleModal(false);
    setTimeout(() => {
      login(account.email, account.name, account.phone, undefined, false);
      router.push(redirectUrl);
    }, 500);
  };

  // Quick 1-click Google Sign In
  const handleInstantGoogleSignIn = () => {
    setShowGoogleModal(true);
  };

  return (
    <div className="min-h-screen bg-[#f0f4f9] flex flex-col justify-between text-gray-800 antialiased font-sans">
      {/* Top Header Bar */}
      <header className="w-full px-6 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:text-emerald-800 transition-colors group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
          <span>{selectedLanguage === 'kh' ? 'ត្រឡប់ទៅកាន់ទំព័រដើម' : 'Back to TastyByte'}</span>
        </Link>

        {/* Quick Demo Fill Pill */}
        <div className="hidden sm:flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setEmail('alex.vance@example.com');
              setPassword('password123');
              setErrorMessage('');
            }}
            className="text-xs bg-white/80 hover:bg-white text-gray-700 border border-gray-300/80 px-3 py-1.5 rounded-full font-medium shadow-2xs transition-all cursor-pointer"
          >
            ⚡ Auto-fill Demo
          </button>
        </div>
      </header>

      {/* Main Container - Google Account Style Card */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="w-full max-w-[940px] bg-white rounded-[28px] border border-gray-200/90 shadow-sm p-6 sm:p-10 lg:p-12 transition-all">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
            
            {/* Left Side: Brand & Identity */}
            <div className="flex flex-col justify-between h-full">
              <div>
                {/* Brand Logo & Name */}
                <div className="flex items-center gap-2.5 mb-6">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-extrabold text-lg shadow-sm">
                    T
                  </div>
                  <div>
                    <span className="text-xl font-bold tracking-tight text-gray-900">TastyByte</span>
                    <span className="text-[10px] block font-semibold text-emerald-600 uppercase tracking-wider">
                      Food &amp; Dining
                    </span>
                  </div>
                </div>

                {/* Dynamic Title */}
                <h1 className="text-2xl sm:text-3xl font-normal text-gray-900 tracking-tight mb-2">
                  {mode === 'login' && (selectedLanguage === 'kh' ? 'ចូលគណនី' : 'Sign in')}
                  {mode === 'signup' && (selectedLanguage === 'kh' ? 'បង្កើតគណនី TastyByte' : 'Create account')}
                  {mode === 'forgot' && (selectedLanguage === 'kh' ? 'ស្វែងរកគណនី' : 'Account recovery')}
                </h1>

                {/* Subtitle / Context */}
                <p className="text-sm text-gray-600 leading-relaxed mb-6">
                  {mode === 'login' &&
                    (selectedLanguage === 'kh'
                      ? 'បន្តទៅកាន់ TastyByte ដើម្បីបញ្ជាទិញម្ហូប'
                      : 'to continue to TastyByte Food Ordering')}
                  {mode === 'signup' &&
                    (selectedLanguage === 'kh'
                      ? 'ទទួលបានគូប៉ុង ១០% និងពិន្ទុរង្វាន់'
                      : 'Get 10% OFF welcome coupon & unlock reward points')}
                  {mode === 'forgot' &&
                    (selectedLanguage === 'kh'
                      ? 'បញ្ចូលអ៊ីមែលរបស់អ្នកដើម្បីទទួលបានតំណកំណត់ពាក្យសម្ងាត់'
                      : 'Enter your email to receive a password recovery link')}
                </p>

                {/* Welcome Perks Pill */}
                <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-100/90 rounded-2xl px-3.5 py-2 text-xs text-emerald-800">
                  <Sparkles size={15} className="text-emerald-600 shrink-0" />
                  <span>
                    {selectedLanguage === 'kh'
                      ? 'សមាជិកថ្មីទទួលបានគូប៉ុង ១០% OFF ដោយឥតគិតថ្លៃ'
                      : 'New members get instant 10% OFF coupon'}
                  </span>
                </div>
              </div>

              {/* Mode switch on desktop left bottom */}
              <div className="hidden md:block pt-8 mt-auto">
                {mode === 'login' ? (
                  <p className="text-xs text-gray-500">
                    {selectedLanguage === 'kh' ? 'មិនទាន់មានគណនីមែនទេ?' : "Don't have an account?"}{' '}
                    <button
                      type="button"
                      onClick={() => {
                        setMode('signup');
                        setErrorMessage('');
                        setSuccessNotice('');
                      }}
                      className="text-emerald-700 hover:text-emerald-800 font-semibold hover:underline cursor-pointer"
                    >
                      {selectedLanguage === 'kh' ? 'បង្កើតគណនី' : 'Create an account'}
                    </button>
                  </p>
                ) : (
                  <p className="text-xs text-gray-500">
                    {selectedLanguage === 'kh' ? 'មានគណនីរួចហើយ?' : 'Already have an account?'}{' '}
                    <button
                      type="button"
                      onClick={() => {
                        setMode('login');
                        setErrorMessage('');
                        setSuccessNotice('');
                      }}
                      className="text-emerald-700 hover:text-emerald-800 font-semibold hover:underline cursor-pointer"
                    >
                      {selectedLanguage === 'kh' ? 'ចូលគណនីវិញ' : 'Sign in instead'}
                    </button>
                  </p>
                )}
              </div>
            </div>

            {/* Right Side: Simple Google + Form Controls */}
            <div className="flex flex-col">
              
              {/* 1. SIGN IN WITH GOOGLE BUTTON (Google style) */}
              <div className="mb-5">
                <button
                  type="button"
                  id="google-signin-btn"
                  onClick={handleInstantGoogleSignIn}
                  disabled={isLoading}
                  className="w-full flex items-center justify-center gap-3 bg-white hover:bg-gray-50/90 text-gray-700 font-medium text-sm py-3 px-4 rounded-xl border border-gray-300 shadow-2xs hover:shadow-xs transition-all active:scale-[0.99] cursor-pointer"
                >
                  <GoogleIcon className="w-5 h-5 shrink-0" />
                  <span className="font-semibold text-gray-800">
                    {selectedLanguage === 'kh'
                      ? 'បន្តជាមួយ Google (Sign in with Google)'
                      : 'Sign in with Google'}
                  </span>
                </button>
              </div>

              {/* Divider: or use email */}
              <div className="flex items-center gap-3 my-2">
                <div className="flex-1 border-t border-gray-200" />
                <span className="text-xs text-gray-400 font-medium uppercase tracking-wider">
                  {selectedLanguage === 'kh' ? 'ឬប្រើអ៊ីមែល' : 'or with email'}
                </span>
                <div className="flex-1 border-t border-gray-200" />
              </div>

              {/* Error & Success Feedback */}
              {errorMessage && (
                <div className="mt-3 p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-start gap-2.5 text-xs text-rose-700 animate-fadeIn">
                  <AlertCircle size={15} className="text-rose-500 shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {successNotice && (
                <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start gap-2.5 text-xs text-emerald-800 animate-fadeIn">
                  <CheckCircle2 size={15} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span>{successNotice}</span>
                </div>
              )}

              {/* Simple Form */}
              <form onSubmit={handleSubmit} className="mt-4 space-y-4">
                
                {/* Full Name for Signup */}
                {mode === 'signup' && (
                  <div>
                    <label
                      htmlFor="user-fullname"
                      className="block text-xs font-semibold text-gray-700 mb-1"
                    >
                      {selectedLanguage === 'kh' ? 'ឈ្មោះពេញ' : 'Full Name'}
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                        <UserIcon size={16} />
                      </div>
                      <input
                        id="user-fullname"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Vance"
                        required={mode === 'signup'}
                        className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-gray-300 rounded-xl focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 text-gray-900 transition-all placeholder:text-gray-400"
                      />
                    </div>
                  </div>
                )}

                {/* Email Address */}
                <div>
                  <label
                    htmlFor="user-email"
                    className="block text-xs font-semibold text-gray-700 mb-1"
                  >
                    {selectedLanguage === 'kh' ? 'អ៊ីមែល' : 'Email address'}
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                      <Mail size={16} />
                    </div>
                    <input
                      id="user-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      required
                      className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-gray-300 rounded-xl focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 text-gray-900 transition-all placeholder:text-gray-400"
                    />
                  </div>
                </div>

                {/* Phone Number (Optional for signup) */}
                {mode === 'signup' && (
                  <div>
                    <label
                      htmlFor="user-phone"
                      className="block text-xs font-semibold text-gray-700 mb-1"
                    >
                      {selectedLanguage === 'kh' ? 'លេខទូរស័ព្ទ (សម្រាប់ដឹកជញ្ជូន)' : 'Phone number (for delivery)'}
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                        <Phone size={16} />
                      </div>
                      <input
                        id="user-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+855 12 345 678"
                        className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-gray-300 rounded-xl focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 text-gray-900 transition-all placeholder:text-gray-400"
                      />
                    </div>
                  </div>
                )}

                {/* Password field (only for login & signup) */}
                {mode !== 'forgot' && (
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label
                        htmlFor="user-password"
                        className="block text-xs font-semibold text-gray-700"
                      >
                        {selectedLanguage === 'kh' ? 'ពាក្យសម្ងាត់' : 'Password'}
                      </label>
                      {mode === 'login' && (
                        <button
                          type="button"
                          onClick={() => {
                            setMode('forgot');
                            setErrorMessage('');
                            setSuccessNotice('');
                          }}
                          className="text-xs text-emerald-700 hover:text-emerald-800 font-medium hover:underline cursor-pointer"
                        >
                          {selectedLanguage === 'kh' ? 'ភ្លេចពាក្យសម្ងាត់?' : 'Forgot password?'}
                        </button>
                      )}
                    </div>

                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                        <Lock size={16} />
                      </div>
                      <input
                        id="user-password"
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        required
                        className="w-full pl-10 pr-10 py-2.5 text-sm bg-white border border-gray-300 rounded-xl focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 text-gray-900 transition-all placeholder:text-gray-400"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-400 hover:text-gray-600 cursor-pointer"
                        aria-label="Toggle password visibility"
                      >
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>
                )}

                {/* Google-like Privacy Notice */}
                <p className="text-[11px] text-gray-500 leading-normal pt-1">
                  {selectedLanguage === 'kh'
                    ? 'ដោយការបន្ត អ្នកយល់ព្រមនឹងលក្ខខណ្ឌប្រើប្រាស់ និងគោលការណ៍ភាពឯកជនរបស់ TastyByte។'
                    : 'By signing in, you agree to TastyByte Terms of Service and Privacy Policy.'}
                </p>

                {/* Actions Row */}
                <div className="flex items-center justify-between pt-3 gap-3">
                  {/* Switch button on mobile / secondary action */}
                  {mode === 'login' ? (
                    <button
                      type="button"
                      onClick={() => {
                        setMode('signup');
                        setErrorMessage('');
                        setSuccessNotice('');
                      }}
                      className="text-xs sm:text-sm font-semibold text-emerald-700 hover:text-emerald-800 hover:bg-emerald-50 px-3 py-2 rounded-lg transition-colors cursor-pointer"
                    >
                      {selectedLanguage === 'kh' ? 'បង្កើតគណនី' : 'Create account'}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setMode('login');
                        setErrorMessage('');
                        setSuccessNotice('');
                      }}
                      className="text-xs sm:text-sm font-semibold text-emerald-700 hover:text-emerald-800 hover:bg-emerald-50 px-3 py-2 rounded-lg transition-colors cursor-pointer"
                    >
                      {selectedLanguage === 'kh' ? 'ចូលគណនីវិញ' : 'Sign in instead'}
                    </button>
                  )}

                  {/* Primary Submit Button */}
                  <button
                    type="submit"
                    id="submit-auth-btn"
                    disabled={isLoading}
                    className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm px-6 py-2.5 rounded-full shadow-xs hover:shadow-md transition-all active:scale-95 disabled:opacity-60 cursor-pointer ml-auto"
                  >
                    {isLoading ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>{selectedLanguage === 'kh' ? 'កំពុងដំណើរការ...' : 'Please wait...'}</span>
                      </span>
                    ) : (
                      <span>
                        {mode === 'login' && (selectedLanguage === 'kh' ? 'ចូលគណនី' : 'Sign in')}
                        {mode === 'signup' && (selectedLanguage === 'kh' ? 'បង្កើតគណនី' : 'Next')}
                        {mode === 'forgot' && (selectedLanguage === 'kh' ? 'ផ្ញើតំណ' : 'Send Reset Link')}
                      </span>
                    )}
                  </button>
                </div>
              </form>

            </div>
          </div>
        </div>
      </main>

      {/* Google Interactive Account Picker Modal */}
      {showGoogleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 animate-fadeIn">
          <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden animate-modalPop">
            {/* Header */}
            <div className="p-6 pb-4 border-b border-gray-100 flex items-center gap-3">
              <GoogleIcon className="w-6 h-6" />
              <div>
                <h3 className="text-base font-bold text-gray-900">
                  {selectedLanguage === 'kh' ? 'ជ្រើសរើសគណនី Google' : 'Choose an account'}
                </h3>
                <p className="text-xs text-gray-500">
                  {selectedLanguage === 'kh'
                    ? 'ដើម្បីបន្តទៅ TastyByte Food'
                    : 'to continue to TastyByte Food'}
                </p>
              </div>
            </div>

            {/* List of accounts */}
            <div className="p-4 space-y-2">
              {DEMO_GOOGLE_ACCOUNTS.map((acc) => (
                <button
                  key={acc.email}
                  type="button"
                  onClick={() => handleGoogleSelect(acc)}
                  className="w-full flex items-center justify-between p-3.5 hover:bg-gray-50 rounded-2xl border border-transparent hover:border-gray-200 transition-all text-left cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-full ${acc.bgColor} text-white font-bold flex items-center justify-center text-sm shadow-xs`}
                    >
                      {acc.avatar}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-gray-900 group-hover:text-emerald-700 transition-colors">
                        {acc.name}
                      </div>
                      <div className="text-xs text-gray-500">{acc.email}</div>
                    </div>
                  </div>
                  <ChevronRight size={16} className="text-gray-400 group-hover:text-emerald-600 transition-colors" />
                </button>
              ))}

              {/* Use custom Google account option */}
              <button
                type="button"
                onClick={() => {
                  const customGoogle = prompt('Enter your Google email:', 'my.google@gmail.com');
                  if (customGoogle) {
                    const customName = customGoogle.split('@')[0];
                    setIsLoading(true);
                    setShowGoogleModal(false);
                    setTimeout(() => {
                      login(customGoogle, customName, '+855 12 000 111', undefined, false);
                      router.push(redirectUrl);
                    }, 500);
                  }
                }}
                className="w-full flex items-center gap-3 p-3.5 hover:bg-gray-50 rounded-2xl border border-dashed border-gray-300 transition-all text-left cursor-pointer text-gray-700 text-xs font-semibold"
              >
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
                  <UserIcon size={18} />
                </div>
                <span>{selectedLanguage === 'kh' ? 'ប្រើគណនីផ្សេងទៀត' : 'Use another account'}</span>
              </button>
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
              <span className="text-[11px] text-gray-500 flex items-center gap-1">
                <ShieldCheck size={13} className="text-emerald-600" />
                <span>Protected by Google Identity</span>
              </span>
              <button
                type="button"
                onClick={() => setShowGoogleModal(false)}
                className="text-xs font-semibold text-gray-600 hover:text-gray-800 px-3 py-1.5 rounded-lg hover:bg-gray-200/60 transition-colors cursor-pointer"
              >
                {selectedLanguage === 'kh' ? 'បោះបង់' : 'Cancel'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Google-Style Clean Minimalist Footer */}
      <footer className="w-full max-w-[940px] mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
        {/* Language selector */}
        <div className="flex items-center gap-2">
          <Globe size={14} className="text-gray-400" />
          <select
            value={selectedLanguage}
            onChange={(e) => setSelectedLanguage(e.target.value as 'en' | 'kh')}
            className="bg-transparent border-none text-xs text-gray-600 font-medium focus:outline-none cursor-pointer hover:text-gray-900"
          >
            <option value="en">English (United States)</option>
            <option value="kh">ភាសាខ្មែរ (Cambodia)</option>
          </select>
        </div>

        {/* Legal & Help links */}
        <div className="flex items-center gap-6">
          <Link href="/Contact" className="hover:text-gray-800 transition-colors">
            {selectedLanguage === 'kh' ? 'ជំនួយ' : 'Help'}
          </Link>
          <a href="#" className="hover:text-gray-800 transition-colors">
            {selectedLanguage === 'kh' ? 'ភាពឯកជន' : 'Privacy'}
          </a>
          <a href="#" className="hover:text-gray-800 transition-colors">
            {selectedLanguage === 'kh' ? 'លក្ខខណ្ឌ' : 'Terms'}
          </a>
        </div>
      </footer>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#f0f4f9] flex items-center justify-center">
          <div className="w-8 h-8 border-3 border-emerald-600 border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <LoginFormContent />
    </Suspense>
  );
}
