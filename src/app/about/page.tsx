'use client';

import React, { useState } from 'react';
import { BookOpen, CheckCircle2, Mail, ShieldCheck, Sparkles } from 'lucide-react';
import { useLibrary } from '@/context/LibraryContext';

export default function AboutPage() {
  const { lang, t } = useLibrary();
  const [reporterName, setReporterName] = useState('');
  const [reporterEmail, setReporterEmail] = useState('');
  const [reason, setReason] = useState('');
  const [details, setDetails] = useState('');
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch('/api/complaints', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        bookId: null,
        reporterName,
        reporterEmail,
        reason,
        details,
      }),
    });
    if (res.ok) {
      setSent(true);
      setReporterName('');
      setReporterEmail('');
      setReason('');
      setDetails('');
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="rounded-3xl bg-[#1B4332] text-[#FAF6EE] p-8 sm:p-12 space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#E5C687]">
          <BookOpen className="w-3.5 h-3.5" />
          <span>অক্ষরায়ন • Okkhorayon</span>
        </div>
        <h1 className="font-literary text-3xl sm:text-4xl font-bold">{t.about.title}</h1>
        <p className="font-bengali-serif text-lg text-[#E5C687]">“{t.about.subtitle}”</p>
      </div>

      {/* Mission */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-white border border-[#C59B43]/35 p-6 space-y-3">
          <h2 className="font-literary text-xl font-bold text-[#1B4332] flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#7C1D26]" />
            <span>{t.about.missionTitle}</span>
          </h2>
          <p className="text-sm leading-relaxed text-[#2B372E]">
            {lang === 'bn'
              ? 'অক্ষরায়ন বাংলা সাহিত্যের একটি সম্পূর্ণ, আধুনিক ও ব্যবহারবান্ধব ডিজিটাল পাঠাগার। আমাদের লক্ষ্য হলো বিশ্বজুড়ে বাংলা ভাষাভাষী পাঠকদের জন্য ধ্রুপদী ও অনুমোদিত বাংলা বই সহজে খুঁজে পাওয়া, অনলাইনে আরামে পড়া, প্রিয় বই সংরক্ষণ করা এবং পাঠক-সমালোচনার একটি সুস্থ পরিবেশ গড়ে তোলা।'
              : 'Okkhorayon is a modern digital home for Bengali literature—built to help readers everywhere discover timeless classics, read comfortably in PDF and EPUB formats, preserve personal favourites and bookmarks, and share thoughtful literary reviews.'}
          </p>
        </div>

        <div className="rounded-2xl bg-white border border-[#C59B43]/35 p-6 space-y-3">
          <h2 className="font-literary text-xl font-bold text-[#1B4332] flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#1B4332]" />
            <span>{t.about.copyrightTitle}</span>
          </h2>
          <ul className="space-y-2 text-sm text-[#2B372E] list-disc pl-5">
            <li>
              {lang === 'bn'
                ? 'পাবলিক ডোমেইন বই (যেগুলোর মেধাস্বত্ব মেয়াদ উত্তীর্ণ হয়েছে)।'
                : 'Verified Public-Domain classics.'}
            </li>
            <li>
              {lang === 'bn'
                ? 'লেখক বা প্রকাশকের লিখিত অনুমতিপ্রাপ্ত সংস্করণ।'
                : 'Editions published with explicit author or publisher permission.'}
            </li>
            <li>
              {lang === 'bn'
                ? 'সঠিক লাইসেন্সপ্রাপ্ত বই (যেখানে অনুমতি নেই, সেখানে ডাউনলোড বন্ধ রাখা হয়)।'
                : 'Properly licensed titles (download disabled wherever rights restrict offline export).'}
            </li>
            <li>
              {lang === 'bn'
                ? 'অনুমতিসহ জমা দেওয়া মৌলিক বাংলা সাহিত্যকর্ম।'
                : 'Original contemporary Bengali works submitted with creator consent.'}
            </li>
          </ul>
        </div>
      </section>

      {/* Contact & Copyright Complaint Form */}
      <section
        id="copyright"
        className="rounded-3xl bg-white border border-[#C59B43]/40 p-6 sm:p-8 space-y-5"
      >
        <div className="space-y-1">
          <h2 className="font-literary text-2xl font-bold text-[#1B4332] flex items-center gap-2">
            <Mail className="w-5 h-5 text-[#7C1D26]" />
            <span>{t.about.contactTitle}</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#525E55]">
            {lang === 'bn'
              ? 'কোনো বইয়ের কপিরাইট, অনুমতি বা সাধারণ পরামর্শের জন্য নিচের ফর্মের মাধ্যমে আমাদের জানান।'
              : 'Have a copyright inquiry, licensing proposal, or feedback? Reach the Okkhorayon editorial team below.'}
          </p>
        </div>

        {sent ? (
          <div className="rounded-2xl bg-[#1B4332]/10 border border-[#1B4332]/30 p-5 flex items-center gap-3 text-sm font-semibold text-[#1B4332]">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>
              {lang === 'bn'
                ? 'আপনার বার্তা/অভিযোগ সফলভাবে জমা হয়েছে। আমাদের অ্যাডমিন দল শীঘ্রই পর্যালোচনা করবে।'
                : 'Your message has been submitted. Our admin team will review it shortly.'}
            </span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                value={reporterName}
                onChange={(e) => setReporterName(e.target.value)}
                placeholder={lang === 'bn' ? 'আপনার পূর্ণ নাম' : 'Your Full Name'}
                className="rounded-xl border border-[#D8CEB8] px-4 py-2.5 text-sm"
              />
              <input
                type="email"
                required
                value={reporterEmail}
                onChange={(e) => setReporterEmail(e.target.value)}
                placeholder={lang === 'bn' ? 'ইমেইল ঠিকানা' : 'Email Address'}
                className="rounded-xl border border-[#D8CEB8] px-4 py-2.5 text-sm"
              />
            </div>
            <input
              type="text"
              required
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder={
                lang === 'bn'
                  ? 'বিষয় (যেমন: কপিরাইট যাচাই / বই প্রকাশের অনুমতি)'
                  : 'Subject (e.g., Copyright Review / Book Submission)'
              }
              className="w-full rounded-xl border border-[#D8CEB8] px-4 py-2.5 text-sm"
            />
            <textarea
              rows={4}
              required
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder={lang === 'bn' ? 'বিস্তারিত বার্তা লিখুন...' : 'Write your message...'}
              className="w-full rounded-xl border border-[#D8CEB8] px-4 py-2.5 text-sm"
            />
            <button
              type="submit"
              className="rounded-xl bg-[#7C1D26] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#9E2A35] transition cursor-pointer"
            >
              {lang === 'bn' ? 'বার্তা পাঠান' : 'Submit Inquiry'}
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
