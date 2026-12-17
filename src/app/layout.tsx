import type { Metadata } from 'next';
import React, { Suspense } from 'react';
import {
  Noto_Sans_Bengali,
  Noto_Serif_Bengali,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import './globals.css';
import { LibraryProvider } from '@/context/LibraryContext';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { AuthModal } from '@/components/AuthModal';

const notoSerifBengali = Noto_Serif_Bengali({
  subsets: ['bengali', 'latin'],
  weight: ['400', '600', '700'],
  variable: '--font-noto-serif-bengali',
});

const notoSansBengali = Noto_Sans_Bengali({
  subsets: ['bengali', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-noto-sans-bengali',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-playfair',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
});

export const metadata: Metadata = {
  title: 'অক্ষরায়ন (Okkhorayon) — Complete Digital Bengali Library',
  description:
    'Discover, explore, read, save, and enjoy Bengali literature. অক্ষরে অক্ষরে গড়ে উঠুক সাহিত্যের পৃথিবী।',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="bn"
      className={`${notoSerifBengali.variable} ${notoSansBengali.variable} ${playfair.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FAF6EE] text-[#1C241E]">
        <LibraryProvider>
          <Suspense fallback={<div className="h-16 border-b border-[#C59B43]/30 bg-[#FAF6EE]" />}>
            <Header />
          </Suspense>
          <main className="flex-1">{children}</main>
          <Footer />
          <AuthModal />
        </LibraryProvider>
      </body>
    </html>
  );
}
