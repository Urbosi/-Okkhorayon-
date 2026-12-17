'use client';

import React from 'react';
import Link from 'next/link';
import { BookOpen, Mail, ShieldCheck } from 'lucide-react';
import { useLibrary } from '@/context/LibraryContext';

export function Footer() {
  const { t, lang } = useLibrary();

  return (
    <footer className="mt-16 border-t border-[#C59B43]/30 bg-[#122E22] text-[#FAF6EE]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand Column */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FAF6EE]/10 text-[#E5C687] border border-[#C59B43]/40">
                <BookOpen className="h-5 w-5" />
              </div>
              <div>
                <span className="text-lg font-bold font-bengali-serif">অক্ষরায়ন</span>{' '}
                <span className="text-xs uppercase tracking-widest text-[#E5C687]">
                  Okkhorayon
                </span>
              </div>
            </div>
            <p className="text-sm font-medium text-[#E5C687] font-bengali-serif">
              “{t.tagline}”
            </p>
            <p className="text-xs leading-relaxed text-[#D7E0DA]">{t.footer.desc}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-[#E5C687] mb-3">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2 text-xs text-[#D7E0DA]">
              <li>
                <Link href="/books" className="hover:text-white transition">
                  {t.nav.allBooks}
                </Link>
              </li>
              <li>
                <Link href="/recommended" className="hover:text-white transition">
                  {t.nav.recommended}
                </Link>
              </li>
              <li>
                <Link href="/categories" className="hover:text-white transition">
                  {t.nav.categories}
                </Link>
              </li>
              <li>
                <Link href="/authors" className="hover:text-white transition">
                  {t.nav.authors}
                </Link>
              </li>
              <li>
                <Link href="/favourites" className="hover:text-white transition">
                  {t.nav.favourite}
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Contact */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-[#E5C687]">{t.footer.legal}</h3>
            <div className="flex items-start gap-2 text-xs text-[#D7E0DA]">
              <ShieldCheck className="w-4 h-4 text-[#E5C687] shrink-0 mt-0.5" />
              <span>{t.footer.copyrightNotice}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#D7E0DA]">
              <Mail className="w-4 h-4 text-[#E5C687] shrink-0" />
              <span>library@okkhorayon.org</span>
            </div>
            <div className="pt-1 flex flex-wrap gap-3 text-xs">
              <Link href="/about" className="text-[#E5C687] hover:underline">
                {t.nav.about}
              </Link>
              <Link href="/about#copyright" className="text-[#E5C687] hover:underline">
                {lang === 'bn' ? 'কপিরাইট অভিযোগ' : 'Copyright Inquiry'}
              </Link>
              <Link href="/admin" className="text-[#D7E0DA] hover:text-white">
                {t.nav.admin}
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#A9B9AF]">
          <p>{t.footer.rights}</p>
          <p>
            {lang === 'bn'
              ? 'বাংলা সাহিত্য প্রেমীদের জন্য ভালোবাসায় নির্মিত'
              : 'Crafted with care for lovers of Bengali literature'}
          </p>
        </div>
      </div>
    </footer>
  );
}
