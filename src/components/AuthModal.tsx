'use client';

import React, { useState } from 'react';
import { X, BookOpen, AlertCircle } from 'lucide-react';
import { useLibrary } from '@/context/LibraryContext';

export function AuthModal() {
  const { authModalMode, closeAuthModal, openAuthModal, refreshAuth, t, lang } =
    useLibrary();

  if (!authModalMode) return null;

  return (
    <AuthModalDialog
      key={authModalMode}
      mode={authModalMode}
      closeAuthModal={closeAuthModal}
      openAuthModal={openAuthModal}
      refreshAuth={refreshAuth}
      t={t}
      lang={lang}
    />
  );
}

function AuthModalDialog({
  mode,
  closeAuthModal,
  openAuthModal,
  refreshAuth,
  t,
  lang,
}: {
  mode: 'login' | 'register';
  closeAuthModal: () => void;
  openAuthModal: (m: 'login' | 'register') => void;
  refreshAuth: () => Promise<void>;
  t: ReturnType<typeof useLibrary>['t'];
  lang: ReturnType<typeof useLibrary>['lang'];
}) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const isLogin = mode === 'login';

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
      const payload = isLogin
        ? { email, password }
        : { fullName, email, password, confirmPassword };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Authentication failed.');
        return;
      }
      await refreshAuth();
      closeAuthModal();
    } catch {
      setError(lang === 'bn' ? 'সার্ভারে সংযোগ ব্যর্থ হয়েছে।' : 'Network error occurred.');
    } finally {
      setSubmitting(false);
    }
  }

  function fillDemo(role: 'reader' | 'admin') {
    if (role === 'reader') {
      setEmail('reader@okkhorayon.org');
      setPassword('Reader@123');
    } else {
      setEmail('admin@okkhorayon.org');
      setPassword('Admin@123');
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
      <div className="relative w-full max-w-md rounded-2xl bg-[#FAF6EE] border border-[#C59B43]/40 shadow-2xl overflow-hidden">
        <div className="bg-[#1B4332] px-6 py-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-[#E5C687]" />
            <div>
              <h2 className="text-lg font-bold font-literary">
                {isLogin ? t.auth.loginTitle : t.auth.registerTitle}
              </h2>
              <p className="text-xs text-white/80">
                {isLogin ? t.auth.loginSubtitle : t.auth.registerSubtitle}
              </p>
            </div>
          </div>
          <button
            onClick={closeAuthModal}
            className="p-1.5 rounded-lg hover:bg-white/10 transition"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="flex items-start gap-2 rounded-xl bg-[#7C1D26]/10 border border-[#7C1D26]/30 px-3.5 py-2.5 text-sm text-[#7C1D26]">
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {!isLogin && (
            <div>
              <label className="block text-xs font-semibold text-[#1B4332] mb-1">
                {t.auth.fullName}
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder={lang === 'bn' ? 'আপনার নাম লিখুন' : 'Your full name'}
                className="w-full rounded-xl border border-[#D8CEB8] bg-white px-3.5 py-2.5 text-sm focus:border-[#1B4332] focus:outline-none"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-[#1B4332] mb-1">
              {t.auth.email}
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="reader@okkhorayon.org"
              className="w-full rounded-xl border border-[#D8CEB8] bg-white px-3.5 py-2.5 text-sm focus:border-[#1B4332] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1B4332] mb-1">
              {t.auth.password}
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border border-[#D8CEB8] bg-white px-3.5 py-2.5 text-sm focus:border-[#1B4332] focus:outline-none"
            />
          </div>

          {!isLogin && (
            <div>
              <label className="block text-xs font-semibold text-[#1B4332] mb-1">
                {t.auth.confirmPassword}
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-[#D8CEB8] bg-white px-3.5 py-2.5 text-sm focus:border-[#1B4332] focus:outline-none"
              />
            </div>
          )}

          {isLogin && (
            <div className="rounded-xl bg-[#EFE6D2] px-3.5 py-2.5 text-xs text-[#3C4A40] space-y-1.5">
              <p className="font-medium">{t.auth.demoHint}</p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => fillDemo('reader')}
                  className="rounded-lg bg-white px-2.5 py-1 text-[11px] font-semibold text-[#1B4332] border border-[#C59B43]/40 hover:bg-[#1B4332] hover:text-white transition"
                >
                  {lang === 'bn' ? 'ডেমো পাঠক পূরণ করুন' : 'Fill Demo Reader'}
                </button>
                <button
                  type="button"
                  onClick={() => fillDemo('admin')}
                  className="rounded-lg bg-white px-2.5 py-1 text-[11px] font-semibold text-[#7C1D26] border border-[#7C1D26]/30 hover:bg-[#7C1D26] hover:text-white transition"
                >
                  {lang === 'bn' ? 'ডেমো অ্যাডমিন পূরণ করুন' : 'Fill Demo Admin'}
                </button>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-xl bg-[#1B4332] py-2.5 text-sm font-semibold text-white hover:bg-[#122E22] transition disabled:opacity-60 cursor-pointer"
          >
            {submitting
              ? lang === 'bn'
                ? 'অপেক্ষা করুন...'
                : 'Please wait...'
              : isLogin
              ? t.auth.login
              : t.auth.register}
          </button>

          <div className="text-center pt-1">
            <button
              type="button"
              onClick={() => openAuthModal(isLogin ? 'register' : 'login')}
              className="text-xs font-medium text-[#7C1D26] hover:underline cursor-pointer"
            >
              {isLogin ? t.auth.noAccount : t.auth.hasAccount}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
