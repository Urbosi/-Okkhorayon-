'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  ChevronDown,
  Globe,
  Heart,
  History,
  Bookmark,
  LogOut,
  Menu,
  MessageSquare,
  Shield,
  User,
  X,
} from 'lucide-react';
import { useLibrary } from '@/context/LibraryContext';

export function Header() {
  const { lang, setLang, t, user, logout, openAuthModal } = useLibrary();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const navItems = [
    { href: '/', label: t.nav.home },
    { href: '/books', label: t.nav.allBooks },
    { href: '/recommended', label: t.nav.recommended },
    { href: '/categories', label: t.nav.categories },
    { href: '/authors', label: t.nav.authors },
    { href: '/favourites', label: t.nav.favourite },
    { href: '/about', label: t.nav.about },
  ];

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-[#C59B43]/30 bg-[#FAF6EE]/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-3">
          {/* Left: Logo & Website Name */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1B4332] text-[#E5C687] shadow-sm border border-[#C59B43]/40 group-hover:bg-[#7C1D26] transition-colors">
              <BookOpen className="h-5 w-5" />
            </div>
            <div className="leading-tight">
              <span className="block text-lg font-bold text-[#1B4332] font-bengali-serif tracking-tight">
                অক্ষরায়ন
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7C1D26]">
                Okkhorayon
              </span>
            </div>
          </Link>

          {/* Middle: Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-1.5 rounded-lg text-[13px] font-medium transition-colors whitespace-nowrap ${
                  isActive(item.href)
                    ? 'bg-[#1B4332] text-white shadow-xs'
                    : 'text-[#2B372E] hover:bg-[#EDE4D0] hover:text-[#1B4332]'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right: Language Switcher + Auth */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Language Toggle */}
            <div
              className="inline-flex items-center rounded-lg border border-[#C59B43]/40 bg-white p-0.5 text-xs shadow-2xs"
              role="group"
              aria-label="Language Switcher"
            >
              <Globe className="w-3.5 h-3.5 text-[#1B4332] ml-1.5 mr-1 hidden sm:block" />
              <button
                type="button"
                onClick={() => setLang('bn')}
                className={`px-2 py-1 rounded-md font-semibold transition cursor-pointer ${
                  lang === 'bn'
                    ? 'bg-[#1B4332] text-white'
                    : 'text-[#4B554E] hover:text-[#1B4332]'
                }`}
              >
                বাংলা
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2 py-1 rounded-md font-semibold transition cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#1B4332] text-white'
                    : 'text-[#4B554E] hover:text-[#1B4332]'
                }`}
              >
                EN
              </button>
            </div>

            {/* Auth Controls */}
            {user ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setUserMenuOpen((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#1B4332]/25 bg-white px-3 py-1.5 text-xs font-semibold text-[#1B4332] hover:bg-[#F3ECE0] transition cursor-pointer"
                >
                  <User className="w-4 h-4 text-[#7C1D26]" />
                  <span className="max-w-[110px] truncate hidden sm:inline">
                    {user.fullName.split('(')[0].trim()}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>

                {userMenuOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setUserMenuOpen(false)}
                    />
                    <div className="absolute right-0 mt-2 w-60 rounded-2xl border border-[#C59B43]/35 bg-white shadow-xl py-2 z-50 text-sm">
                      <div className="px-4 py-2 border-b border-[#EFE6D5]">
                        <p className="font-semibold text-[#1B4332] truncate">
                          {user.fullName}
                        </p>
                        <p className="text-xs text-[#647067] truncate">{user.email}</p>
                      </div>

                      <Link
                        href="/profile"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 hover:bg-[#FAF6EE] text-[#1C241E]"
                      >
                        <User className="w-4 h-4 text-[#1B4332]" />
                        <span>{t.auth.profile}</span>
                      </Link>
                      <Link
                        href="/favourites"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 hover:bg-[#FAF6EE] text-[#1C241E]"
                      >
                        <Heart className="w-4 h-4 text-[#7C1D26]" />
                        <span>{t.nav.favourite}</span>
                      </Link>
                      <Link
                        href="/profile?tab=history"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 hover:bg-[#FAF6EE] text-[#1C241E]"
                      >
                        <History className="w-4 h-4 text-[#1B4332]" />
                        <span>{t.auth.readingHistory}</span>
                      </Link>
                      <Link
                        href="/profile?tab=bookmarks"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 hover:bg-[#FAF6EE] text-[#1C241E]"
                      >
                        <Bookmark className="w-4 h-4 text-[#C59B43]" />
                        <span>{t.auth.bookmarks}</span>
                      </Link>
                      <Link
                        href="/profile?tab=reviews"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 hover:bg-[#FAF6EE] text-[#1C241E]"
                      >
                        <MessageSquare className="w-4 h-4 text-[#1B4332]" />
                        <span>{t.auth.myReviews}</span>
                      </Link>

                      {user.role === 'admin' && (
                        <Link
                          href="/admin"
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2 mt-1 border-t border-[#EFE6D5] bg-[#1B4332]/5 font-semibold text-[#1B4332] hover:bg-[#1B4332]/10"
                        >
                          <Shield className="w-4 h-4 text-[#7C1D26]" />
                          <span>{t.nav.admin} Dashboard</span>
                        </Link>
                      )}

                      <button
                        type="button"
                        onClick={() => {
                          setUserMenuOpen(false);
                          logout();
                        }}
                        className="w-full flex items-center gap-2.5 px-4 py-2 mt-1 border-t border-[#EFE6D5] text-left text-[#7C1D26] hover:bg-[#7C1D26]/5 cursor-pointer"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>{t.auth.logout}</span>
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => openAuthModal('login')}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold text-[#1B4332] border border-[#1B4332]/30 bg-white hover:bg-[#EFE6D2] transition cursor-pointer"
                >
                  {t.auth.login}
                </button>
                <button
                  type="button"
                  onClick={() => openAuthModal('register')}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-[#7C1D26] hover:bg-[#61151C] transition shadow-2xs cursor-pointer"
                >
                  {t.auth.register}
                </button>
              </div>
            )}

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-lg text-[#1B4332] hover:bg-[#EFE6D2]"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden pb-4 pt-2 border-t border-[#E5DEC9] space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2 rounded-lg text-sm font-medium ${
                  isActive(item.href)
                    ? 'bg-[#1B4332] text-white'
                    : 'text-[#2B372E] hover:bg-[#EFE6D2]'
                }`}
              >
                {item.label}
              </Link>
            ))}
            {!user && (
              <div className="flex gap-2 pt-2 px-1">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openAuthModal('login');
                  }}
                  className="flex-1 py-2 rounded-lg text-xs font-semibold text-[#1B4332] border border-[#1B4332]/30 bg-white"
                >
                  {t.auth.login}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openAuthModal('register');
                  }}
                  className="flex-1 py-2 rounded-lg text-xs font-semibold text-white bg-[#7C1D26]"
                >
                  {t.auth.register}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
