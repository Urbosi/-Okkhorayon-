'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Check,
  Eye,
  FolderPlus,
  Layers,
  MessageSquare,
  Plus,
  Shield,
  Sparkles,
  Trash2,
  Upload,
  Users,
  X,
} from 'lucide-react';
import { useLibrary } from '@/context/LibraryContext';
import type {
  Author,
  Book,
  Category,
  ComplaintStatus,
  CopyrightComplaint,
  LicenseType,
  Review,
  UserProfile,
} from '@/types/library';

interface AdminOverview {
  stats: {
    totalBooks: number;
    totalAuthors: number;
    totalCategories: number;
    totalUsers: number;
    totalReviews: number;
    totalFavourites: number;
    totalViews: number;
    pendingComplaints: number;
  };
  books: Book[];
  authors: Author[];
  categories: Category[];
  users: UserProfile[];
  reviews: Review[];
  complaints: CopyrightComplaint[];
}

type AdminTab = 'books' | 'authors' | 'categories' | 'reviews' | 'users' | 'complaints';

export default function AdminDashboardPage() {
  const { lang, user, openAuthModal, refreshLibrary } = useLibrary();
  const [data, setData] = useState<AdminOverview | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<AdminTab>('books');
  const [statusMsg, setStatusMsg] = useState('');

  // Add Book Form
  const [showAddBook, setShowAddBook] = useState(false);
  const [titleBn, setTitleBn] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [authorId, setAuthorId] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [descriptionBn, setDescriptionBn] = useState('');
  const [descriptionEn, setDescriptionEn] = useState('');
  const [publishYear, setPublishYear] = useState('2026');
  const [coverUrl, setCoverUrl] = useState('/covers/gitanjali.svg');
  const [fileUrl, setFileUrl] = useState('/books/gitanjali.pdf');
  const [fileFormat, setFileFormat] = useState<'pdf' | 'epub'>('pdf');
  const [licenseType, setLicenseType] = useState<LicenseType>('public_domain');
  const [canDownload, setCanDownload] = useState(true);
  const [isRecommended, setIsRecommended] = useState(false);

  // Add Author Form
  const [authNameBn, setAuthNameBn] = useState('');
  const [authNameEn, setAuthNameEn] = useState('');
  const [authBioBn, setAuthBioBn] = useState('');
  const [authBioEn, setAuthBioEn] = useState('');
  const [authPeriodEn, setAuthPeriodEn] = useState('Modern Era');
  const [authRegionEn, setAuthRegionEn] = useState('Dhaka, Bangladesh');

  // Add Category Form
  const [catNameBn, setCatNameBn] = useState('');
  const [catNameEn, setCatNameEn] = useState('');
  const [catDescBn, setCatDescBn] = useState('');
  const [catDescEn, setCatDescEn] = useState('');

  const loadOverview = useCallback(async () => {
    if (!user || user.role !== 'admin') {
      return;
    }
    try {
      const res = await fetch('/api/admin/overview', { cache: 'no-store' });
      if (res.ok) {
        const json = (await res.json()) as AdminOverview;
        setData(json);
        if (!authorId && json.authors[0]) setAuthorId(json.authors[0].id);
        if (!categoryId && json.categories[0]) setCategoryId(json.categories[0].id);
      }
    } finally {
      setLoading(false);
    }
  }, [user, authorId, categoryId]);

  useEffect(() => {
    let active = true;
    if (!user || user.role !== 'admin') return;
    fetch('/api/admin/overview', { cache: 'no-store' })
      .then((res) => (res.ok ? (res.json() as Promise<AdminOverview>) : null))
      .then((json) => {
        if (!active || !json) return;
        setData(json);
        if (!authorId && json.authors[0]) setAuthorId(json.authors[0].id);
        if (!categoryId && json.categories[0]) setCategoryId(json.categories[0].id);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [user, authorId, categoryId]);

  function flash(msg: string) {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 3000);
  }

  async function handleFileUpload(
    file: File,
    target: 'cover' | 'book'
  ) {
    const fd = new FormData();
    fd.append('file', file);
    const res = await fetch('/api/admin/upload', { method: 'POST', body: fd });
    const json = await res.json();
    if (res.ok && json.url) {
      if (target === 'cover') setCoverUrl(json.url);
      else {
        setFileUrl(json.url);
        if (file.name.toLowerCase().endsWith('.epub')) setFileFormat('epub');
        else setFileFormat('pdf');
      }
      flash(lang === 'bn' ? 'ফাইল আপলোড সফল হয়েছে!' : 'File uploaded successfully!');
    } else {
      flash(json.error || 'Upload failed.');
    }
  }

  async function handleAddBook(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch('/api/admin/books', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        titleBn,
        titleEn,
        authorId,
        categoryId,
        descriptionBn,
        descriptionEn,
        publishYear: Number(publishYear) || 2026,
        coverUrl,
        fileUrl,
        fileFormat,
        licenseType,
        canDownload,
        canReadOnline: true,
        isRecommended,
      }),
    });
    if (res.ok) {
      setTitleBn('');
      setTitleEn('');
      setDescriptionBn('');
      setDescriptionEn('');
      setShowAddBook(false);
      await Promise.all([loadOverview(), refreshLibrary()]);
      flash(lang === 'bn' ? 'নতুন বই যুক্ত হয়েছে!' : 'New book added!');
    }
  }

  async function toggleBookField(
    book: Book,
    field: 'isRecommended' | 'isPopular' | 'canDownload' | 'canReadOnline'
  ) {
    await fetch(`/api/admin/books/${book.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ [field]: !book[field] }),
    });
    await Promise.all([loadOverview(), refreshLibrary()]);
  }

  async function deleteBook(id: string) {
    await fetch(`/api/admin/books/${id}`, { method: 'DELETE' });
    await Promise.all([loadOverview(), refreshLibrary()]);
    flash(lang === 'bn' ? 'বই মুছে ফেলা হয়েছে।' : 'Book deleted.');
  }

  async function handleAddAuthor(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch('/api/admin/authors', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nameBn: authNameBn,
        nameEn: authNameEn,
        bioBn: authBioBn,
        bioEn: authBioEn,
        periodBn: authPeriodEn,
        periodEn: authPeriodEn,
        regionBn: authRegionEn,
        regionEn: authRegionEn,
      }),
    });
    if (res.ok) {
      setAuthNameBn('');
      setAuthNameEn('');
      setAuthBioBn('');
      setAuthBioEn('');
      await Promise.all([loadOverview(), refreshLibrary()]);
      flash(lang === 'bn' ? 'নতুন লেখক যুক্ত হয়েছে!' : 'Author added!');
    }
  }

  async function deleteAuthor(id: string) {
    const res = await fetch(`/api/admin/authors/${id}`, { method: 'DELETE' });
    const json = await res.json();
    if (!res.ok) {
      flash(json.error);
      return;
    }
    await Promise.all([loadOverview(), refreshLibrary()]);
  }

  async function handleAddCategory(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch('/api/admin/categories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nameBn: catNameBn,
        nameEn: catNameEn,
        descriptionBn: catDescBn,
        descriptionEn: catDescEn,
      }),
    });
    if (res.ok) {
      setCatNameBn('');
      setCatNameEn('');
      setCatDescBn('');
      setCatDescEn('');
      await Promise.all([loadOverview(), refreshLibrary()]);
      flash(lang === 'bn' ? 'নতুন বিভাগ যুক্ত হয়েছে!' : 'Category added!');
    }
  }

  async function deleteCategory(id: string) {
    const res = await fetch(`/api/admin/categories/${id}`, { method: 'DELETE' });
    const json = await res.json();
    if (!res.ok) {
      flash(json.error);
      return;
    }
    await Promise.all([loadOverview(), refreshLibrary()]);
  }

  async function toggleReviewApproval(rev: Review) {
    await fetch(`/api/admin/reviews/${rev.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isApproved: !rev.isApproved }),
    });
    await Promise.all([loadOverview(), refreshLibrary()]);
  }

  async function deleteReview(id: string) {
    await fetch(`/api/admin/reviews/${id}`, { method: 'DELETE' });
    await Promise.all([loadOverview(), refreshLibrary()]);
  }

  async function updateComplaintStatus(id: string, status: ComplaintStatus) {
    await fetch(`/api/admin/complaints/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    await loadOverview();
  }

  if (!user || user.role !== 'admin') {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center space-y-4">
        <Shield className="w-12 h-12 text-[#7C1D26] mx-auto" />
        <h1 className="font-literary text-3xl font-bold text-[#1B4332]">
          {lang === 'bn' ? 'অ্যাডমিন ড্যাশবোর্ড' : 'Admin Dashboard'}
        </h1>
        <p className="text-sm text-[#525E55]">
          {lang === 'bn'
            ? 'এই পৃষ্ঠাটি দেখার জন্য অনুগ্রহ করে অ্যাডমিন অ্যাকাউন্টে লগইন করুন (admin@okkhorayon.org / Admin@123)।'
            : 'Please sign in with an administrator account to access library management (admin@okkhorayon.org / Admin@123).'}
        </p>
        <button
          type="button"
          onClick={() => openAuthModal('login')}
          className="rounded-xl bg-[#1B4332] px-6 py-2.5 text-sm font-semibold text-white cursor-pointer"
        >
          {lang === 'bn' ? 'অ্যাডমিন লগইন' : 'Admin Login'}
        </button>
      </div>
    );
  }

  if (loading || !data) {
    return <div className="p-16 text-center text-sm">Loading dashboard...</div>;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#C59B43]/30 pb-6">
        <div>
          <h1 className="font-literary text-3xl font-bold text-[#1B4332] flex items-center gap-2.5">
            <Shield className="w-7 h-7 text-[#7C1D26]" />
            <span>
              {lang === 'bn'
                ? 'অক্ষরায়ন অ্যাডমিন ড্যাশবোর্ড'
                : 'Okkhorayon Admin Dashboard'}
            </span>
          </h1>
          <p className="text-sm text-[#525E55] mt-1">
            {lang === 'bn'
              ? 'বই, লেখক, বিভাগ, রিভিউ ও কপিরাইট পরিচালনা করুন'
              : 'Manage books, covers, authors, categories, reviews, users, and copyright compliance'}
          </p>
        </div>
        {statusMsg && (
          <div className="rounded-xl bg-[#1B4332] text-[#E5C687] px-4 py-2 text-xs font-semibold">
            {statusMsg}
          </div>
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        {[
          { label: lang === 'bn' ? 'মোট বই' : 'Books', val: data.stats.totalBooks },
          { label: lang === 'bn' ? 'লেখক' : 'Authors', val: data.stats.totalAuthors },
          { label: lang === 'bn' ? 'বিভাগ' : 'Categories', val: data.stats.totalCategories },
          { label: lang === 'bn' ? 'পাঠক' : 'Users', val: data.stats.totalUsers },
          { label: lang === 'bn' ? 'রিভিউ' : 'Reviews', val: data.stats.totalReviews },
          { label: lang === 'bn' ? 'মোট পাঠ' : 'Views', val: data.stats.totalViews },
          {
            label: lang === 'bn' ? 'অভিযোগ' : 'Pending Claims',
            val: data.stats.pendingComplaints,
          },
        ].map((st) => (
          <div
            key={st.label}
            className="rounded-2xl bg-white border border-[#C59B43]/30 p-4 text-center"
          >
            <p className="text-2xl font-bold text-[#1B4332]">{st.val}</p>
            <p className="text-[11px] font-medium text-[#647067] mt-0.5">{st.label}</p>
          </div>
        ))}
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { key: 'books', label: lang === 'bn' ? 'বইসমূহ' : 'Books', icon: <BookOpen className="w-4 h-4" /> },
            { key: 'authors', label: lang === 'bn' ? 'লেখক ও কবি' : 'Authors', icon: <Users className="w-4 h-4" /> },
            { key: 'categories', label: lang === 'bn' ? 'বিভাগসমূহ' : 'Categories', icon: <Layers className="w-4 h-4" /> },
            { key: 'reviews', label: lang === 'bn' ? 'রিভিউ ও রেটিং' : 'Reviews', icon: <MessageSquare className="w-4 h-4" /> },
            { key: 'users', label: lang === 'bn' ? 'ব্যবহারকারী' : 'Users', icon: <Users className="w-4 h-4" /> },
            {
              key: 'complaints',
              label: lang === 'bn' ? 'কপিরাইট অভিযোগ' : 'Copyright Claims',
              icon: <AlertTriangle className="w-4 h-4" />,
            },
          ] as const
        ).map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setTab(item.key)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer ${
              tab === item.key
                ? 'bg-[#1B4332] text-white'
                : 'bg-white border border-[#C59B43]/35 text-[#2B372E] hover:bg-[#EFE6D2]'
            }`}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      {/* BOOKS TAB */}
      {tab === 'books' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-bold text-[#1B4332]">
              {lang === 'bn' ? 'বই ও সুপারিশ ব্যবস্থাপনা' : 'Books & Recommendations Manager'}
            </h2>
            <button
              type="button"
              onClick={() => setShowAddBook((p) => !p)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#7C1D26] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{lang === 'bn' ? 'নতুন বই যোগ করুন' : 'Add New Book'}</span>
            </button>
          </div>

          {showAddBook && (
            <form
              onSubmit={handleAddBook}
              className="rounded-2xl bg-white border border-[#C59B43]/40 p-6 space-y-4 shadow-sm"
            >
              <h3 className="font-bold text-[#1B4332]">
                {lang === 'bn' ? 'নতুন বইয়ের তথ্য' : 'New Book Details'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  required
                  value={titleBn}
                  onChange={(e) => setTitleBn(e.target.value)}
                  placeholder="বইয়ের বাংলা নাম"
                  className="rounded-xl border border-[#D8CEB8] px-3.5 py-2 text-sm"
                />
                <input
                  required
                  value={titleEn}
                  onChange={(e) => setTitleEn(e.target.value)}
                  placeholder="Book Title (English)"
                  className="rounded-xl border border-[#D8CEB8] px-3.5 py-2 text-sm"
                />
                <select
                  value={authorId}
                  onChange={(e) => setAuthorId(e.target.value)}
                  className="rounded-xl border border-[#D8CEB8] px-3.5 py-2 text-sm"
                >
                  {data.authors.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.nameBn} ({a.nameEn})
                    </option>
                  ))}
                </select>
                <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className="rounded-xl border border-[#D8CEB8] px-3.5 py-2 text-sm"
                >
                  {data.categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.nameBn} ({c.nameEn})
                    </option>
                  ))}
                </select>
                <select
                  value={licenseType}
                  onChange={(e) => setLicenseType(e.target.value as LicenseType)}
                  className="rounded-xl border border-[#D8CEB8] px-3.5 py-2 text-sm"
                >
                  <option value="public_domain">Public Domain</option>
                  <option value="author_permission">Author Permission</option>
                  <option value="licensed">Licensed (Read-Only)</option>
                  <option value="original_submission">Original Submission</option>
                </select>
                <input
                  type="number"
                  value={publishYear}
                  onChange={(e) => setPublishYear(e.target.value)}
                  placeholder="Publish Year"
                  className="rounded-xl border border-[#D8CEB8] px-3.5 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <textarea
                  rows={2}
                  value={descriptionBn}
                  onChange={(e) => setDescriptionBn(e.target.value)}
                  placeholder="বই পরিচিতি (বাংলা)"
                  className="rounded-xl border border-[#D8CEB8] px-3.5 py-2 text-sm"
                />
                <textarea
                  rows={2}
                  value={descriptionEn}
                  onChange={(e) => setDescriptionEn(e.target.value)}
                  placeholder="Description (English)"
                  className="rounded-xl border border-[#D8CEB8] px-3.5 py-2 text-sm"
                />
              </div>

              {/* Cover & Book File Uploads */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl bg-[#FAF6EE] p-3 border border-[#E5DEC9] space-y-2">
                  <label className="text-xs font-semibold text-[#1B4332] flex items-center gap-1.5">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Cover Image (PNG/JPG/SVG)</span>
                  </label>
                  <input
                    type="file"
                    accept=".png,.jpg,.jpeg,.webp,.svg"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleFileUpload(f, 'cover');
                    }}
                    className="text-xs w-full"
                  />
                  <p className="text-[11px] text-[#647067] truncate">Current: {coverUrl}</p>
                </div>

                <div className="rounded-xl bg-[#FAF6EE] p-3 border border-[#E5DEC9] space-y-2">
                  <label className="text-xs font-semibold text-[#1B4332] flex items-center gap-1.5">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Book File (PDF / EPUB)</span>
                  </label>
                  <input
                    type="file"
                    accept=".pdf,.epub"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleFileUpload(f, 'book');
                    }}
                    className="text-xs w-full"
                  />
                  <p className="text-[11px] text-[#647067] truncate">
                    Current: {fileUrl} ({fileFormat.toUpperCase()})
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-5 text-xs font-medium">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={canDownload}
                    onChange={(e) => setCanDownload(e.target.checked)}
                  />
                  <span>Allow Download</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isRecommended}
                    onChange={(e) => setIsRecommended(e.target.checked)}
                  />
                  <span>Mark as Recommended</span>
                </label>
              </div>

              <button
                type="submit"
                className="rounded-xl bg-[#1B4332] px-6 py-2.5 text-sm font-semibold text-white cursor-pointer"
              >
                {lang === 'bn' ? 'বই সংরক্ষণ করুন' : 'Save Book'}
              </button>
            </form>
          )}

          {/* Books Table */}
          <div className="overflow-x-auto rounded-2xl border border-[#C59B43]/30 bg-white">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF6EE] border-b border-[#E5DEC9] text-[#1B4332]">
                <tr>
                  <th className="p-3.5">Book</th>
                  <th className="p-3.5">Format & License</th>
                  <th className="p-3.5">Recommended</th>
                  <th className="p-3.5">Downloadable</th>
                  <th className="p-3.5">Online Visible</th>
                  <th className="p-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFE6D5]">
                {data.books.map((book) => (
                  <tr key={book.id} className="hover:bg-[#FAF6EE]/50">
                    <td className="p-3.5">
                      <div className="flex items-center gap-3">
                        <img
                          src={book.coverUrl}
                          alt={book.titleBn}
                          className="w-9 h-12 rounded object-cover"
                        />
                        <div>
                          <p className="font-bold text-[#1B4332] font-bengali-serif">
                            {book.titleBn}
                          </p>
                          <p className="text-[11px] text-[#647067]">{book.titleEn}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-3.5">
                      <span className="uppercase font-bold text-[#7C1D26]">
                        {book.fileFormat}
                      </span>{' '}
                      • <span className="text-[#525E55]">{book.licenseType}</span>
                    </td>
                    <td className="p-3.5">
                      <button
                        type="button"
                        onClick={() => toggleBookField(book, 'isRecommended')}
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-semibold cursor-pointer ${
                          book.isRecommended
                            ? 'bg-[#C59B43]/20 text-[#7C1D26]'
                            : 'bg-gray-100 text-gray-500'
                        }`}
                      >
                        <Sparkles className="w-3 h-3" />
                        <span>{book.isRecommended ? 'Yes' : 'No'}</span>
                      </button>
                    </td>
                    <td className="p-3.5">
                      <button
                        type="button"
                        onClick={() => toggleBookField(book, 'canDownload')}
                        className={`rounded-full px-2.5 py-1 font-semibold cursor-pointer ${
                          book.canDownload
                            ? 'bg-[#1B4332]/10 text-[#1B4332]'
                            : 'bg-gray-100 text-gray-500'
                        }`}
                      >
                        {book.canDownload ? 'Permitted' : 'Disabled'}
                      </button>
                    </td>
                    <td className="p-3.5">
                      <button
                        type="button"
                        onClick={() => toggleBookField(book, 'canReadOnline')}
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-semibold cursor-pointer ${
                          book.canReadOnline
                            ? 'bg-[#1B4332]/10 text-[#1B4332]'
                            : 'bg-[#7C1D26]/10 text-[#7C1D26]'
                        }`}
                      >
                        <Eye className="w-3 h-3" />
                        <span>{book.canReadOnline ? 'Published' : 'Hidden'}</span>
                      </button>
                    </td>
                    <td className="p-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => deleteBook(book.id)}
                        className="p-1.5 rounded-lg text-[#7C1D26] hover:bg-[#7C1D26]/10 cursor-pointer"
                        title="Delete book"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* AUTHORS TAB */}
      {tab === 'authors' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleAddAuthor}
            className="lg:col-span-4 rounded-2xl bg-white border border-[#C59B43]/35 p-5 space-y-3 h-fit"
          >
            <h3 className="font-bold text-[#1B4332]">Add Author / Poet</h3>
            <input
              required
              value={authNameBn}
              onChange={(e) => setAuthNameBn(e.target.value)}
              placeholder="নাম (বাংলা)"
              className="w-full rounded-xl border border-[#D8CEB8] px-3 py-2 text-xs"
            />
            <input
              required
              value={authNameEn}
              onChange={(e) => setAuthNameEn(e.target.value)}
              placeholder="Name (English)"
              className="w-full rounded-xl border border-[#D8CEB8] px-3 py-2 text-xs"
            />
            <input
              value={authPeriodEn}
              onChange={(e) => setAuthPeriodEn(e.target.value)}
              placeholder="Literary Period"
              className="w-full rounded-xl border border-[#D8CEB8] px-3 py-2 text-xs"
            />
            <input
              value={authRegionEn}
              onChange={(e) => setAuthRegionEn(e.target.value)}
              placeholder="Region"
              className="w-full rounded-xl border border-[#D8CEB8] px-3 py-2 text-xs"
            />
            <textarea
              rows={2}
              value={authBioBn}
              onChange={(e) => setAuthBioBn(e.target.value)}
              placeholder="সংক্ষিপ্ত জীবনী (বাংলা)"
              className="w-full rounded-xl border border-[#D8CEB8] px-3 py-2 text-xs"
            />
            <textarea
              rows={2}
              value={authBioEn}
              onChange={(e) => setAuthBioEn(e.target.value)}
              placeholder="Biography (English)"
              className="w-full rounded-xl border border-[#D8CEB8] px-3 py-2 text-xs"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-[#1B4332] py-2 text-xs font-semibold text-white cursor-pointer"
            >
              Add Author
            </button>
          </form>

          <div className="lg:col-span-8 space-y-3">
            {data.authors.map((a) => (
              <div
                key={a.id}
                className="rounded-2xl bg-white border border-[#C59B43]/30 p-4 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={a.photoUrl}
                    alt={a.nameBn}
                    className="w-11 h-11 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-bold text-sm text-[#1B4332] font-bengali-serif">
                      {a.nameBn} ({a.nameEn})
                    </p>
                    <p className="text-xs text-[#647067]">
                      {a.periodEn} • {a.regionEn}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => deleteAuthor(a.id)}
                  className="p-2 text-[#7C1D26] hover:bg-[#7C1D26]/10 rounded-lg cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CATEGORIES TAB */}
      {tab === 'categories' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleAddCategory}
            className="lg:col-span-4 rounded-2xl bg-white border border-[#C59B43]/35 p-5 space-y-3 h-fit"
          >
            <h3 className="font-bold text-[#1B4332] flex items-center gap-1.5">
              <FolderPlus className="w-4 h-4" />
              <span>Add Category</span>
            </h3>
            <input
              required
              value={catNameBn}
              onChange={(e) => setCatNameBn(e.target.value)}
              placeholder="বিভাগের নাম (বাংলা)"
              className="w-full rounded-xl border border-[#D8CEB8] px-3 py-2 text-xs"
            />
            <input
              required
              value={catNameEn}
              onChange={(e) => setCatNameEn(e.target.value)}
              placeholder="Category Name (English)"
              className="w-full rounded-xl border border-[#D8CEB8] px-3 py-2 text-xs"
            />
            <textarea
              rows={2}
              value={catDescBn}
              onChange={(e) => setCatDescBn(e.target.value)}
              placeholder="বিবরণ (বাংলা)"
              className="w-full rounded-xl border border-[#D8CEB8] px-3 py-2 text-xs"
            />
            <textarea
              rows={2}
              value={catDescEn}
              onChange={(e) => setCatDescEn(e.target.value)}
              placeholder="Description (English)"
              className="w-full rounded-xl border border-[#D8CEB8] px-3 py-2 text-xs"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-[#1B4332] py-2 text-xs font-semibold text-white cursor-pointer"
            >
              Add Category
            </button>
          </form>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {data.categories.map((c) => (
              <div
                key={c.id}
                className="rounded-2xl bg-white border border-[#C59B43]/30 p-4 flex items-center justify-between gap-2"
              >
                <div>
                  <p className="font-bold text-sm text-[#1B4332] font-bengali-serif">
                    {c.nameBn}
                  </p>
                  <p className="text-xs text-[#647067]">{c.nameEn}</p>
                </div>
                <button
                  type="button"
                  onClick={() => deleteCategory(c.id)}
                  className="p-2 text-[#7C1D26] hover:bg-[#7C1D26]/10 rounded-lg cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* REVIEWS TAB */}
      {tab === 'reviews' && (
        <div className="space-y-3">
          {data.reviews.map((rev) => {
            const book = data.books.find((b) => b.id === rev.bookId);
            return (
              <div
                key={rev.id}
                className="rounded-2xl bg-white border border-[#C59B43]/30 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <p className="text-xs font-bold text-[#7C1D26]">
                    {book?.titleBn || rev.bookId} • {rev.rating}/5 ★ by {rev.userName}
                  </p>
                  <p className="text-sm text-[#2B372E]">{rev.comment}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => toggleReviewApproval(rev)}
                    className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                      rev.isApproved
                        ? 'bg-[#1B4332]/10 text-[#1B4332]'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {rev.isApproved ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                    <span>{rev.isApproved ? 'Approved' : 'Hidden'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteReview(rev.id)}
                    className="p-2 rounded-xl text-[#7C1D26] hover:bg-[#7C1D26]/10 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* USERS TAB */}
      {tab === 'users' && (
        <div className="overflow-x-auto rounded-2xl border border-[#C59B43]/30 bg-white">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF6EE] border-b border-[#E5DEC9] text-[#1B4332]">
              <tr>
                <th className="p-3.5">Full Name</th>
                <th className="p-3.5">Email</th>
                <th className="p-3.5">Role</th>
                <th className="p-3.5">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFE6D5]">
              {data.users.map((u) => (
                <tr key={u.id}>
                  <td className="p-3.5 font-semibold text-[#1B4332]">{u.fullName}</td>
                  <td className="p-3.5 text-[#525E55]">{u.email}</td>
                  <td className="p-3.5">
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-semibold uppercase text-[10px] ${
                        u.role === 'admin'
                          ? 'bg-[#7C1D26]/10 text-[#7C1D26]'
                          : 'bg-[#1B4332]/10 text-[#1B4332]'
                      }`}
                    >
                      {u.role}
                    </span>
                  </td>
                  <td className="p-3.5 text-[#647067]">
                    {new Date(u.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* COPYRIGHT COMPLAINTS TAB */}
      {tab === 'complaints' && (
        <div className="space-y-3">
          {data.complaints.length === 0 ? (
            <div className="rounded-2xl bg-white p-8 text-center text-sm text-[#647067]">
              No copyright complaints filed.
            </div>
          ) : (
            data.complaints.map((c) => (
              <div
                key={c.id}
                className="rounded-2xl bg-white border border-[#C59B43]/30 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <p className="font-bold text-sm text-[#1B4332]">
                    {c.reason} {c.bookTitle ? `• ${c.bookTitle}` : ''}
                  </p>
                  <p className="text-xs text-[#525E55]">
                    {c.reporterName} ({c.reporterEmail})
                  </p>
                  <p className="text-xs text-[#2B372E] mt-1">{c.details}</p>
                </div>
                <select
                  value={c.status}
                  onChange={(e) =>
                    updateComplaintStatus(c.id, e.target.value as ComplaintStatus)
                  }
                  className="rounded-xl border border-[#D8CEB8] px-3 py-2 text-xs font-semibold text-[#1B4332]"
                >
                  <option value="pending">Pending</option>
                  <option value="reviewing">Reviewing</option>
                  <option value="resolved">Resolved</option>
                  <option value="dismissed">Dismissed</option>
                </select>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
