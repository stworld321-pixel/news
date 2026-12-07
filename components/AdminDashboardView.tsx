'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  Edit3,
  ExternalLink,
  FileText,
  FolderPlus,
  Globe,
  Image as ImageIcon,
  Layers,
  LayoutDashboard,
  Loader2,
  LogOut,
  Plus,
  RefreshCw,
  Search,
  Settings,
  Sparkles,
  Trash2,
  TrendingUp,
  X,
  Zap,
} from 'lucide-react';
import { AUTHORS } from '@/lib/authors';
import { CategoryMeta, EditionLang, NewsArticle } from '@/lib/types';
import { SiteSettings } from '@/lib/admin-store';

type AdminTab = 'overview' | 'articles' | 'categories' | 'settings';

function countArticleWords(article: Partial<NewsArticle>): number {
  const parts = [
    article.directAnswer || '',
    article.excerpt || '',
    ...(article.keyTakeaways || []),
    ...(article.sections || []).flatMap((s) => [s.heading || '', ...(s.paragraphs || [])]),
    ...(article.faqs || []).flatMap((f) => [f.question || '', f.answer || '']),
  ];
  return parts
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

const COLOR_OPTIONS = [
  { label: 'Pink', value: 'bg-pink-600 text-white' },
  { label: 'Indigo', value: 'bg-indigo-600 text-white' },
  { label: 'Emerald', value: 'bg-emerald-600 text-white' },
  { label: 'Fuchsia', value: 'bg-fuchsia-600 text-white' },
  { label: 'Sky', value: 'bg-sky-600 text-white' },
  { label: 'Amber', value: 'bg-amber-600 text-white' },
  { label: 'Violet', value: 'bg-violet-600 text-white' },
  { label: 'Rose', value: 'bg-rose-600 text-white' },
];

export default function AdminDashboardView() {
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [categories, setCategories] = useState<CategoryMeta[]>([]);
  const [images, setImages] = useState<string[]>([]);
  const [settings, setSettings] = useState<SiteSettings>({
    dailyTargetPerLang: 5,
    enableBreakingTicker: true,
    editorialEmail: 'editorial@mediafornews.com',
  });
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [toast, setToast] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [langFilter, setLangFilter] = useState<'all' | EditionLang>('all');
  const [catFilter, setCatFilter] = useState<string>('all');

  // Article modal state
  const [editingArticle, setEditingArticle] = useState<Partial<NewsArticle> | null>(null);
  const [savingArticle, setSavingArticle] = useState(false);

  // Category modal state
  const [editingCategory, setEditingCategory] = useState<Partial<CategoryMeta> | null>(null);
  const [savingCategory, setSavingCategory] = useState(false);

  const showToast = useCallback((type: 'ok' | 'err', text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 4500);
  }, []);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [artRes, catRes, setRes] = await Promise.all([
        fetch('/api/admin/articles'),
        fetch('/api/admin/categories'),
        fetch('/api/admin/settings'),
      ]);
      const artData = await artRes.json();
      const catData = await catRes.json();
      const setData = await setRes.json();
      if (Array.isArray(artData.articles)) setArticles(artData.articles);
      if (Array.isArray(artData.images)) setImages(artData.images);
      if (Array.isArray(catData.categories)) setCategories(catData.categories);
      if (setData.settings) setSettings(setData.settings);
    } catch {
      showToast('err', 'Failed to load dashboard data.');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const stats = useMemo(() => {
    const enCount = articles.filter((a) => a.lang === 'en').length;
    const taCount = articles.filter((a) => a.lang === 'ta').length;
    const breakingCount = articles.filter((a) => a.isBreaking).length;
    const longFormCount = articles.filter((a) => countArticleWords(a) >= 500).length;
    return {
      total: articles.length,
      enCount,
      taCount,
      breakingCount,
      longFormCount,
    };
  }, [articles]);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articles.filter((a) => {
      if (langFilter !== 'all' && a.lang !== langFilter) return false;
      if (catFilter !== 'all' && a.category !== catFilter) return false;
      if (
        q &&
        !a.title.toLowerCase().includes(q) &&
        !a.slug.toLowerCase().includes(q) &&
        !a.categoryLabel.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [articles, langFilter, catFilter, searchQuery]);

  async function handleLogout() {
    await fetch('/api/admin/logout', { method: 'POST' });
    window.location.reload();
  }

  async function handleRunDailySync() {
    setSyncing(true);
    try {
      const res = await fetch('/api/admin/publish-now', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ targetPerLang: settings.dailyTargetPerLang }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Sync failed');
      }
      showToast(
        'ok',
        `Published ${data.publishedEnglish} English & ${data.publishedTamil} Tamil trending articles.`
      );
      await loadAll();
    } catch (err) {
      showToast('err', err instanceof Error ? err.message : 'Daily sync failed');
    } finally {
      setSyncing(false);
    }
  }

  async function handleQuickToggle(
    article: NewsArticle,
    field: 'isBreaking' | 'isLeadHero' | 'isTrending'
  ) {
    try {
      const updated = { ...article, [field]: !article[field] };
      const res = await fetch('/api/admin/articles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
      });
      if (!res.ok) throw new Error('Update failed');
      setArticles((prev) => prev.map((a) => (a.slug === article.slug ? updated : a)));
      showToast('ok', `Updated ${field} for "${article.title.slice(0, 36)}..."`);
    } catch {
      showToast('err', 'Could not update article flag.');
    }
  }

  async function handleDeleteArticle(article: NewsArticle) {
    if (!window.confirm(`Delete "${article.title}"? This removes it from the live site.`)) return;
    try {
      const res = await fetch(
        `/api/admin/articles?slug=${encodeURIComponent(article.slug)}&lang=${article.lang}`,
        { method: 'DELETE' }
      );
      if (!res.ok) throw new Error('Delete failed');
      setArticles((prev) => prev.filter((a) => a.slug !== article.slug));
      showToast('ok', 'Article deleted.');
    } catch {
      showToast('err', 'Failed to delete article.');
    }
  }

  function openNewArticleModal() {
    setEditingArticle({
      lang: 'en',
      category: categories[0]?.slug || 'entertainment',
      kind: 'news',
      title: '',
      slug: '',
      excerpt: '',
      directAnswer: '',
      coverImage: images[0] || '/images/news/srk-king-film.jpg',
      coverAlt: '',
      authorId: 'editorial-desk',
      tags: ['News', 'Trending'],
      isBreaking: true,
      isLeadHero: false,
      isTrending: true,
      keyTakeaways: ['', '', ''],
      sections: [
        { heading: 'Key Developments', paragraphs: ['', ''] },
        { heading: 'Background & Context', paragraphs: ['', ''] },
      ],
      faqs: [{ question: '', answer: '' }],
    });
  }

  async function handleSaveArticle(e: React.FormEvent) {
    e.preventDefault();
    if (!editingArticle?.title || !editingArticle?.category || !editingArticle?.lang) {
      showToast('err', 'Title, edition, and category are required.');
      return;
    }
    setSavingArticle(true);
    try {
      const catMeta = categories.find((c) => c.slug === editingArticle.category);
      const payload = {
        ...editingArticle,
        categoryLabel:
          editingArticle.lang === 'ta'
            ? catMeta?.nameTa || editingArticle.category
            : catMeta?.nameEn || editingArticle.category,
        readTimeMinutes: Math.max(3, Math.ceil(countArticleWords(editingArticle) / 180)),
      };
      const res = await fetch('/api/admin/articles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || 'Failed to save');
      showToast('ok', 'Article saved and published.');
      setEditingArticle(null);
      await loadAll();
    } catch (err) {
      showToast('err', err instanceof Error ? err.message : 'Save failed');
    } finally {
      setSavingArticle(false);
    }
  }

  async function handleSaveCategory(e: React.FormEvent) {
    e.preventDefault();
    if (!editingCategory?.slug || !editingCategory?.nameEn || !editingCategory?.nameTa) {
      showToast('err', 'Slug, English name, and Tamil name are required.');
      return;
    }
    setSavingCategory(true);
    try {
      const res = await fetch('/api/admin/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingCategory),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || 'Failed to save category');
      setCategories(data.categories);
      setEditingCategory(null);
      showToast('ok', 'Category saved.');
    } catch (err) {
      showToast('err', err instanceof Error ? err.message : 'Failed to save category');
    } finally {
      setSavingCategory(false);
    }
  }

  async function handleDeleteCategory(slug: string) {
    if (!window.confirm(`Delete category "${slug}"?`)) return;
    try {
      const res = await fetch(`/api/admin/categories?slug=${encodeURIComponent(slug)}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || 'Delete failed');
      setCategories(data.categories);
      showToast('ok', 'Category removed.');
    } catch (err) {
      showToast('err', err instanceof Error ? err.message : 'Failed to delete category');
    }
  }

  async function handleSaveSettings(e: React.FormEvent) {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || 'Failed to save settings');
      setSettings(data.settings);
      showToast('ok', 'Editorial settings saved.');
    } catch (err) {
      showToast('err', err instanceof Error ? err.message : 'Save failed');
    }
  }

  const editorWordCount = editingArticle ? countArticleWords(editingArticle) : 0;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Admin Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-pink-600 text-white font-bold">
              M
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight text-slate-900">
                Media <span className="text-pink-600">For News</span> · Admin Desk
              </h1>
              <p className="text-xs text-slate-500">
                Manage articles, bilingual categories, images & daily trend publishing
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              English Site <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/tamil"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              தமிழ் தளம் <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              onClick={handleRunDailySync}
              disabled={syncing}
              className="inline-flex items-center gap-1.5 rounded-lg bg-pink-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-pink-700 disabled:opacity-60"
            >
              {syncing ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <RefreshCw className="h-3.5 w-3.5" />
              )}
              {syncing ? 'Syncing Trends...' : 'Sync Daily News'}
            </button>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-rose-50 hover:border-rose-200 hover:text-rose-700"
              title="Sign out"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Sign Out</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 sm:px-6">
          {[
            { id: 'overview', label: 'Overview', icon: LayoutDashboard },
            { id: 'articles', label: `Articles (${articles.length})`, icon: FileText },
            { id: 'categories', label: `Categories (${categories.length})`, icon: Layers },
            { id: 'settings', label: 'Auto-Publisher & Settings', icon: Settings },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as AdminTab)}
                className={`inline-flex items-center gap-2 border-b-2 px-4 py-2.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? 'border-pink-600 text-pink-600'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium shadow-lg">
          <CheckCircle2
            className={`h-4 w-4 ${toast.type === 'ok' ? 'text-emerald-600' : 'text-rose-600'}`}
          />
          <span>{toast.text}</span>
        </div>
      )}

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {loading ? (
          <div className="flex h-64 items-center justify-center">
            <Loader2 className="h-7 w-7 animate-spin text-pink-600" />
          </div>
        ) : (
          <>
            {/* OVERVIEW TAB */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-500">
                      <span>Total Published</span>
                      <FileText className="h-4 w-4 text-pink-600" />
                    </div>
                    <p className="mt-2 text-3xl font-bold text-slate-900">{stats.total}</p>
                    <p className="mt-1 text-xs text-slate-500">
                      {stats.enCount} English · {stats.taCount} Tamil
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-500">
                      <span>500+ Word Articles</span>
                      <Sparkles className="h-4 w-4 text-emerald-600" />
                    </div>
                    <p className="mt-2 text-3xl font-bold text-slate-900">
                      {stats.longFormCount}/{stats.total}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">Long-form editorial standard</p>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-500">
                      <span>Breaking Ticker</span>
                      <Zap className="h-4 w-4 text-amber-500" />
                    </div>
                    <p className="mt-2 text-3xl font-bold text-slate-900">{stats.breakingCount}</p>
                    <p className="mt-1 text-xs text-slate-500">Active breaking stories</p>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-500">
                      <span>Active Desks</span>
                      <Layers className="h-4 w-4 text-indigo-600" />
                    </div>
                    <p className="mt-2 text-3xl font-bold text-slate-900">{categories.length}</p>
                    <p className="mt-1 text-xs text-slate-500">Bilingual English & Tamil</p>
                  </div>
                </div>

                {/* Quick Actions + Category Distribution */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                  <div className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-2">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-sm font-bold text-slate-900">Coverage by Category</h2>
                      <button
                        onClick={() => setActiveTab('categories')}
                        className="text-xs font-semibold text-pink-600 hover:underline"
                      >
                        Manage Categories →
                      </button>
                    </div>
                    <div className="space-y-3">
                      {categories.map((cat) => {
                        const count = articles.filter((a) => a.category === cat.slug).length;
                        const pct = stats.total ? Math.round((count / stats.total) * 100) : 0;
                        return (
                          <div key={cat.slug}>
                            <div className="flex items-center justify-between text-xs mb-1">
                              <span className="font-semibold text-slate-700">
                                {cat.nameEn} <span className="text-slate-400">· {cat.nameTa}</span>
                              </span>
                              <span className="font-mono text-slate-600">{count} stories</span>
                            </div>
                            <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                              <div
                                className="h-full rounded-full bg-pink-600"
                                style={{ width: `${Math.max(4, pct)}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
                    <h2 className="text-sm font-bold text-slate-900">Quick Editorial Actions</h2>
                    <button
                      onClick={() => {
                        setActiveTab('articles');
                        openNewArticleModal();
                      }}
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-pink-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-pink-700"
                    >
                      <Plus className="h-4 w-4" /> Write New Article
                    </button>
                    <button
                      onClick={() => {
                        setActiveTab('categories');
                        setEditingCategory({
                          slug: '' as CategoryMeta['slug'],
                          nameEn: '',
                          nameTa: '',
                          descriptionEn: '',
                          descriptionTa: '',
                          colorClass: 'bg-pink-600 text-white',
                        });
                      }}
                      className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      <FolderPlus className="h-4 w-4" /> Add New Category
                    </button>
                    <button
                      onClick={handleRunDailySync}
                      disabled={syncing}
                      className="flex w-full items-center justify-center gap-2 rounded-lg border border-pink-200 bg-pink-50 px-4 py-2.5 text-xs font-semibold text-pink-700 hover:bg-pink-100"
                    >
                      <TrendingUp className="h-4 w-4" /> Research & Publish Today’s Trends
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ARTICLES TAB */}
            {activeTab === 'articles' && (
              <div className="space-y-4">
                <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-1 flex-wrap items-center gap-2">
                    <div className="relative flex-1 min-w-[200px]">
                      <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Search headlines or slugs..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full rounded-lg border border-slate-200 pl-9 pr-3 py-2 text-xs focus:border-pink-500 focus:outline-none"
                      />
                    </div>
                    <select
                      value={langFilter}
                      onChange={(e) => setLangFilter(e.target.value as 'all' | EditionLang)}
                      className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium"
                    >
                      <option value="all">All Editions</option>
                      <option value="en">English Only</option>
                      <option value="ta">Tamil Only (தமிழ்)</option>
                    </select>
                    <select
                      value={catFilter}
                      onChange={(e) => setCatFilter(e.target.value)}
                      className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium"
                    >
                      <option value="all">All Categories</option>
                      {categories.map((c) => (
                        <option key={c.slug} value={c.slug}>
                          {c.nameEn}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    onClick={openNewArticleModal}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-pink-600 px-4 py-2 text-xs font-semibold text-white hover:bg-pink-700"
                  >
                    <Plus className="h-4 w-4" /> New Blog / Article
                  </button>
                </div>

                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-slate-200 bg-slate-50 text-slate-500 uppercase tracking-wider">
                        <tr>
                          <th className="px-4 py-3">Story</th>
                          <th className="px-4 py-3">Edition</th>
                          <th className="px-4 py-3">Category</th>
                          <th className="px-4 py-3">Words</th>
                          <th className="px-4 py-3">Flags</th>
                          <th className="px-4 py-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredArticles.map((article) => {
                          const words = countArticleWords(article);
                          const viewHref =
                            article.lang === 'ta'
                              ? `/tamil/news/${article.slug}`
                              : `/news/${article.slug}`;
                          return (
                            <tr key={`${article.lang}-${article.slug}`} className="hover:bg-slate-50">
                              <td className="px-4 py-3 max-w-md">
                                <div className="flex items-center gap-3">
                                  <img
                                    src={article.coverImage}
                                    alt={article.title}
                                    className="h-12 w-20 shrink-0 rounded-md object-cover border border-slate-200"
                                  />
                                  <div className="min-w-0">
                                    <p className="font-semibold text-slate-900 line-clamp-2">
                                      {article.title}
                                    </p>
                                    <p className="text-[11px] text-slate-400 truncate">
                                      {article.displayDate} · {article.slug}
                                    </p>
                                  </div>
                                </div>
                              </td>
                              <td className="px-4 py-3">
                                <span
                                  className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                                    article.lang === 'ta'
                                      ? 'bg-pink-50 text-pink-700'
                                      : 'bg-slate-100 text-slate-700'
                                  }`}
                                >
                                  <Globe className="h-3 w-3" />
                                  {article.lang === 'ta' ? 'தமிழ்' : 'EN'}
                                </span>
                              </td>
                              <td className="px-4 py-3 font-medium text-slate-700">
                                {article.categoryLabel}
                              </td>
                              <td className="px-4 py-3">
                                <span
                                  className={`rounded-full px-2 py-0.5 font-mono text-[11px] font-semibold ${
                                    words >= 500
                                      ? 'bg-emerald-50 text-emerald-700'
                                      : 'bg-amber-50 text-amber-700'
                                  }`}
                                >
                                  {words}w
                                </span>
                              </td>
                              <td className="px-4 py-3">
                                <div className="flex flex-wrap gap-1">
                                  <button
                                    onClick={() => handleQuickToggle(article, 'isBreaking')}
                                    className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase ${
                                      article.isBreaking
                                        ? 'bg-pink-600 text-white'
                                        : 'bg-slate-100 text-slate-400'
                                    }`}
                                  >
                                    Breaking
                                  </button>
                                  <button
                                    onClick={() => handleQuickToggle(article, 'isLeadHero')}
                                    className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase ${
                                      article.isLeadHero
                                        ? 'bg-indigo-600 text-white'
                                        : 'bg-slate-100 text-slate-400'
                                    }`}
                                  >
                                    Hero
                                  </button>
                                  <button
                                    onClick={() => handleQuickToggle(article, 'isTrending')}
                                    className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase ${
                                      article.isTrending
                                        ? 'bg-amber-500 text-white'
                                        : 'bg-slate-100 text-slate-400'
                                    }`}
                                  >
                                    Trending
                                  </button>
                                </div>
                              </td>
                              <td className="px-4 py-3 text-right">
                                <div className="inline-flex items-center gap-1">
                                  <Link
                                    href={viewHref}
                                    target="_blank"
                                    className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                                    title="View live"
                                  >
                                    <ExternalLink className="h-4 w-4" />
                                  </Link>
                                  <button
                                    onClick={() => setEditingArticle({ ...article })}
                                    className="rounded-lg p-1.5 text-slate-500 hover:bg-pink-50 hover:text-pink-600"
                                    title="Edit article"
                                  >
                                    <Edit3 className="h-4 w-4" />
                                  </button>
                                  <button
                                    onClick={() => handleDeleteArticle(article)}
                                    className="rounded-lg p-1.5 text-slate-500 hover:bg-rose-50 hover:text-rose-600"
                                    title="Delete article"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* CATEGORIES TAB */}
            {activeTab === 'categories' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-base font-bold text-slate-900">Bilingual News Desks</h2>
                    <p className="text-xs text-slate-500">
                      Add, rename, or customize English and Tamil categories across the site.
                    </p>
                  </div>
                  <button
                    onClick={() =>
                      setEditingCategory({
                        slug: '' as CategoryMeta['slug'],
                        nameEn: '',
                        nameTa: '',
                        descriptionEn: '',
                        descriptionTa: '',
                        colorClass: 'bg-pink-600 text-white',
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg bg-pink-600 px-4 py-2 text-xs font-semibold text-white hover:bg-pink-700"
                  >
                    <Plus className="h-4 w-4" /> Add Category
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {categories.map((cat) => {
                    const count = articles.filter((a) => a.category === cat.slug).length;
                    return (
                      <div
                        key={cat.slug}
                        className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${cat.colorClass}`}
                            >
                              /{cat.slug}
                            </span>
                            <span className="text-xs font-mono text-slate-500">{count} posts</span>
                          </div>
                          <h3 className="mt-3 text-base font-bold text-slate-900">{cat.nameEn}</h3>
                          <p className="text-sm font-medium text-pink-600">{cat.nameTa}</p>
                          <p className="mt-2 text-xs text-slate-500 line-clamp-2">
                            {cat.descriptionEn}
                          </p>
                        </div>

                        <div className="mt-4 flex items-center justify-end gap-2 border-t border-slate-100 pt-3">
                          <button
                            onClick={() => setEditingCategory({ ...cat })}
                            className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                          >
                            <Edit3 className="h-3.5 w-3.5" /> Edit
                          </button>
                          <button
                            onClick={() => handleDeleteCategory(cat.slug)}
                            className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" /> Delete
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* SETTINGS TAB */}
            {activeTab === 'settings' && (
              <div className="max-w-2xl space-y-6">
                <form
                  onSubmit={handleSaveSettings}
                  className="rounded-xl border border-slate-200 bg-white p-6 space-y-5"
                >
                  <div>
                    <h2 className="text-base font-bold text-slate-900">
                      Daily Auto-Publisher & Site Configuration
                    </h2>
                    <p className="text-xs text-slate-500">
                      Control automated trend research volume and global newsroom preferences.
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Daily Articles Per Language Edition (5–10 total recommended)
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={15}
                      value={settings.dailyTargetPerLang}
                      onChange={(e) =>
                        setSettings({ ...settings, dailyTargetPerLang: Number(e.target.value) })
                      }
                      className="w-32 rounded-lg border border-slate-200 px-3 py-2 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Editorial Contact Email
                    </label>
                    <input
                      type="email"
                      value={settings.editorialEmail}
                      onChange={(e) =>
                        setSettings({ ...settings, editorialEmail: e.target.value })
                      }
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                    />
                  </div>

                  <label className="flex items-center gap-2.5 text-sm font-medium text-slate-700">
                    <input
                      type="checkbox"
                      checked={settings.enableBreakingTicker}
                      onChange={(e) =>
                        setSettings({ ...settings, enableBreakingTicker: e.target.checked })
                      }
                      className="h-4 w-4 rounded border-slate-300 text-pink-600 focus:ring-pink-500"
                    />
                    Show Breaking News Ticker in Header
                  </label>

                  {settings.lastSyncedAt && (
                    <p className="text-xs text-slate-500">
                      Last manual trend sync: {new Date(settings.lastSyncedAt).toLocaleString()}
                    </p>
                  )}

                  <div className="flex items-center gap-3 pt-2">
                    <button
                      type="submit"
                      className="rounded-lg bg-pink-600 px-4 py-2 text-xs font-semibold text-white hover:bg-pink-700"
                    >
                      Save Settings
                    </button>
                    <button
                      type="button"
                      onClick={handleRunDailySync}
                      disabled={syncing}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      <RefreshCw className={`h-3.5 w-3.5 ${syncing ? 'animate-spin' : ''}`} />
                      Run Daily Research Now
                    </button>
                  </div>
                </form>
              </div>
            )}
          </>
        )}
      </main>

      {/* ARTICLE EDITOR MODAL */}
      {editingArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
          <div className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <div className="flex items-center gap-3">
                <h3 className="text-base font-bold text-slate-900">
                  {editingArticle.id ? 'Edit Article' : 'Create New Article'}
                </h3>
                <span
                  className={`rounded-full px-2.5 py-0.5 font-mono text-xs font-semibold ${
                    editorWordCount >= 500
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-amber-50 text-amber-700'
                  }`}
                >
                  {editorWordCount} words {editorWordCount >= 500 ? '✓ 500+' : '(target 500+)'}
                </span>
              </div>
              <button
                onClick={() => setEditingArticle(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveArticle} className="flex-1 overflow-y-auto p-6 space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Edition *
                  </label>
                  <select
                    value={editingArticle.lang || 'en'}
                    onChange={(e) =>
                      setEditingArticle({
                        ...editingArticle,
                        lang: e.target.value as EditionLang,
                      })
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  >
                    <option value="en">English Edition</option>
                    <option value="ta">Tamil Edition (தமிழ்)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Category *
                  </label>
                  <select
                    value={editingArticle.category || 'entertainment'}
                    onChange={(e) =>
                      setEditingArticle({
                        ...editingArticle,
                        category: e.target.value as CategoryMeta['slug'],
                      })
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  >
                    {categories.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.nameEn} ({c.nameTa})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Author
                  </label>
                  <select
                    value={editingArticle.authorId || 'editorial-desk'}
                    onChange={(e) =>
                      setEditingArticle({ ...editingArticle, authorId: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  >
                    {Object.values(AUTHORS).map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Headline *
                </label>
                <input
                  type="text"
                  required
                  value={editingArticle.title || ''}
                  onChange={(e) => setEditingArticle({ ...editingArticle, title: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    URL Slug (auto-generated if blank)
                  </label>
                  <input
                    type="text"
                    value={editingArticle.slug || ''}
                    onChange={(e) => setEditingArticle({ ...editingArticle, slug: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Tags (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={(editingArticle.tags || []).join(', ')}
                    onChange={(e) =>
                      setEditingArticle({
                        ...editingArticle,
                        tags: e.target.value
                          .split(',')
                          .map((t) => t.trim())
                          .filter(Boolean),
                      })
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs"
                  />
                </div>
              </div>

              {/* Cover Image Picker */}
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                    <ImageIcon className="h-4 w-4 text-pink-600" /> Cover Image URL or Local Gallery
                  </label>
                </div>
                <input
                  type="text"
                  value={editingArticle.coverImage || ''}
                  onChange={(e) =>
                    setEditingArticle({ ...editingArticle, coverImage: e.target.value })
                  }
                  placeholder="/images/news/..."
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-mono"
                />
                {images.length > 0 && (
                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {images.map((img) => (
                      <button
                        type="button"
                        key={img}
                        onClick={() => setEditingArticle({ ...editingArticle, coverImage: img })}
                        className={`shrink-0 rounded-lg border-2 overflow-hidden ${
                          editingArticle.coverImage === img
                            ? 'border-pink-600'
                            : 'border-transparent opacity-75 hover:opacity-100'
                        }`}
                      >
                        <img src={img} alt={img} className="h-12 w-20 object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Excerpt / Summary
                </label>
                <textarea
                  rows={2}
                  value={editingArticle.excerpt || ''}
                  onChange={(e) =>
                    setEditingArticle({ ...editingArticle, excerpt: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  At a Glance / Direct Answer
                </label>
                <textarea
                  rows={3}
                  value={editingArticle.directAnswer || ''}
                  onChange={(e) =>
                    setEditingArticle({ ...editingArticle, directAnswer: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                />
              </div>

              {/* Sections Builder */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    Article Sections
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingArticle({
                        ...editingArticle,
                        sections: [
                          ...(editingArticle.sections || []),
                          { heading: 'New Section', paragraphs: [''] },
                        ],
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-lg border border-pink-200 bg-pink-50 px-2.5 py-1 text-xs font-semibold text-pink-700"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Section
                  </button>
                </div>

                {(editingArticle.sections || []).map((sec, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2"
                  >
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={sec.heading}
                        placeholder="Section heading..."
                        onChange={(e) => {
                          const next = [...(editingArticle.sections || [])];
                          next[idx] = { ...sec, heading: e.target.value };
                          setEditingArticle({ ...editingArticle, sections: next });
                        }}
                        className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-semibold"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const next = (editingArticle.sections || []).filter((_, i) => i !== idx);
                          setEditingArticle({ ...editingArticle, sections: next });
                        }}
                        className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <textarea
                      rows={4}
                      value={(sec.paragraphs || []).join('\n\n')}
                      placeholder="Write paragraphs separated by blank lines..."
                      onChange={(e) => {
                        const next = [...(editingArticle.sections || [])];
                        next[idx] = {
                          ...sec,
                          paragraphs: e.target.value.split(/\n\s*\n/).filter(Boolean),
                        };
                        setEditingArticle({ ...editingArticle, sections: next });
                      }}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                    />
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4 pt-2">
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <input
                    type="checkbox"
                    checked={Boolean(editingArticle.isBreaking)}
                    onChange={(e) =>
                      setEditingArticle({ ...editingArticle, isBreaking: e.target.checked })
                    }
                  />
                  Breaking News
                </label>
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <input
                    type="checkbox"
                    checked={Boolean(editingArticle.isLeadHero)}
                    onChange={(e) =>
                      setEditingArticle({ ...editingArticle, isLeadHero: e.target.checked })
                    }
                  />
                  Lead Hero Story
                </label>
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <input
                    type="checkbox"
                    checked={Boolean(editingArticle.isTrending)}
                    onChange={(e) =>
                      setEditingArticle({ ...editingArticle, isTrending: e.target.checked })
                    }
                  />
                  Trending
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 border-t border-slate-200 pt-4">
                <button
                  type="button"
                  onClick={() => setEditingArticle(null)}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingArticle}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-pink-600 px-5 py-2 text-xs font-semibold text-white hover:bg-pink-700 disabled:opacity-60"
                >
                  {savingArticle && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  Save & Publish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CATEGORY EDITOR MODAL */}
      {editingCategory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-base font-bold text-slate-900">Category Details</h3>
              <button
                onClick={() => setEditingCategory(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCategory} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  URL Slug * (e.g. entertainment, finance)
                </label>
                <input
                  type="text"
                  required
                  value={editingCategory.slug || ''}
                  onChange={(e) =>
                    setEditingCategory({
                      ...editingCategory,
                      slug: e.target.value as CategoryMeta['slug'],
                    })
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs font-mono"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    English Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingCategory.nameEn || ''}
                    onChange={(e) =>
                      setEditingCategory({ ...editingCategory, nameEn: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Tamil Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingCategory.nameTa || ''}
                    onChange={(e) =>
                      setEditingCategory({ ...editingCategory, nameTa: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  English Description
                </label>
                <textarea
                  rows={2}
                  value={editingCategory.descriptionEn || ''}
                  onChange={(e) =>
                    setEditingCategory({ ...editingCategory, descriptionEn: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Tamil Description
                </label>
                <textarea
                  rows={2}
                  value={editingCategory.descriptionTa || ''}
                  onChange={(e) =>
                    setEditingCategory({ ...editingCategory, descriptionTa: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Badge Color
                </label>
                <div className="flex flex-wrap gap-2">
                  {COLOR_OPTIONS.map((c) => (
                    <button
                      type="button"
                      key={c.value}
                      onClick={() => setEditingCategory({ ...editingCategory, colorClass: c.value })}
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${c.value} ${
                        editingCategory.colorClass === c.value
                          ? 'ring-2 ring-slate-900 ring-offset-2'
                          : 'opacity-80'
                      }`}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setEditingCategory(null)}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingCategory}
                  className="rounded-lg bg-pink-600 px-4 py-2 text-xs font-semibold text-white hover:bg-pink-700"
                >
                  {savingCategory ? 'Saving...' : 'Save Category'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
