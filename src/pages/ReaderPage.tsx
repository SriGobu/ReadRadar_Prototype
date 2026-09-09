import { useState, useMemo, useEffect } from 'react';
import { useApp } from '@/state/AppContext';
import { Button } from '@/components/common/Button';
import { Badge } from '@/components/common/Badge';
import { Dropdown } from '@/components/common/Dropdown';
import { ArticleSkeleton } from '@/components/common/LoadingState';
import {
  ArrowLeft, Bookmark, BookmarkCheck, Share2, MoreHorizontal, Clock,
  Settings2, X, Sun, Moon, Palette, Type, AlignLeft, Maximize2, Eye,
  CheckCircle2, Circle, ExternalLink, Copy, Tag, FileDown, Mail, EyeOff,
  Sparkles, Lightbulb, TrendingUp,
} from 'lucide-react';
import type { ReaderPreferences } from '@/types';

export function ReaderPage() {
  const { articles, selectedArticleId, closeArticle, toggleSave, toggleRead, addTag, hideArticle, showToast, preferences, updateReaderPrefs, setShareArticle } = useApp();
  const [showSettings, setShowSettings] = useState(false);
  const [readingProgress, setReadingProgress] = useState(0);

  const article = useMemo(() => articles.find((a) => a.id === selectedArticleId), [articles, selectedArticleId]);

  useEffect(() => {
    const handler = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setReadingProgress(docHeight > 0 ? Math.min(100, Math.round((scrollTop / docHeight) * 100)) : 0);
    };
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  if (!article) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-6">
        <ArticleSkeleton />
      </div>
    );
  }

  const readerPrefs = preferences.reader;

  const themeClasses: Record<ReaderPreferences['theme'], string> = {
    light: 'bg-white text-ink-900',
    dark: 'bg-ink-900 text-ink-100',
    sepia: 'bg-amber-50 text-amber-950',
  };

  const fontClasses: Record<ReaderPreferences['font'], string> = {
    system: 'font-sans',
    serif: 'font-serif',
    'sans-serif': 'font-sans',
  };

  const fontSizeClasses: Record<ReaderPreferences['fontSize'], string> = {
    small: 'text-sm',
    medium: 'text-base',
    large: 'text-lg',
    'x-large': 'text-xl',
  };

  const lineHeightClasses: Record<ReaderPreferences['lineHeight'], string> = {
    compact: 'leading-tight',
    comfortable: 'leading-relaxed',
    relaxed: 'leading-loose',
  };

  const widthClasses: Record<ReaderPreferences['contentWidth'], string> = {
    narrow: 'max-w-xl',
    medium: 'max-w-2xl',
    wide: 'max-w-3xl',
  };

  const handleShare = () => setShareArticle(article);
  const handleCopyLink = () => {
    navigator.clipboard?.writeText(article.url).catch(() => {});
    showToast('Link copied');
  };

  const menuItems = [
    { label: article.isRead ? 'Mark as unread' : 'Mark as read', icon: article.isRead ? <Circle size={15} /> : <CheckCircle2 size={15} />, onClick: () => toggleRead(article.id) },
    { label: article.isSaved ? 'Remove from saved' : 'Save', icon: <Bookmark size={15} />, onClick: () => toggleSave(article.id) },
    { label: 'Share', icon: <Share2 size={15} />, onClick: handleShare },
    { label: 'Copy link', icon: <Copy size={15} />, onClick: handleCopyLink },
    { label: 'Open original', icon: <ExternalLink size={15} />, onClick: () => window.open(article.url, '_blank') },
    { label: 'Add tag', icon: <Tag size={15} />, onClick: () => addTag(article.id, 'Review') },
    { divider: true },
    { label: 'Export as PDF', icon: <FileDown size={15} />, onClick: () => showToast('Exporting as PDF...', 'info') },
    { label: 'Send to email', icon: <Mail size={15} />, onClick: () => showToast('Sending to email...', 'info') },
    { label: 'Hide article', icon: <EyeOff size={15} />, onClick: () => { hideArticle(article.id); closeArticle(); } },
  ];

  return (
    <div className={`min-h-screen ${themeClasses[readerPrefs.theme]}`}>
      {/* Reading progress bar */}
      <div className="fixed top-0 inset-x-0 h-1 bg-ink-100 dark:bg-ink-800 z-40">
        <div className="h-full bg-brand-500 transition-all duration-150" style={{ width: `${readingProgress}%` }} />
      </div>

      {/* Top bar */}
      <div className={`sticky top-0 z-30 ${themeClasses[readerPrefs.theme]} border-b border-ink-100/50 dark:border-ink-800/50`}>
        <div className="flex items-center gap-2 px-4 lg:px-6 h-14 max-w-6xl mx-auto">
          <button onClick={closeArticle} className="flex items-center gap-1.5 text-sm font-medium hover:opacity-70 transition-opacity">
            <ArrowLeft size={18} />
            <span className="hidden sm:inline">Back</span>
          </button>
          <span className="text-sm text-ink-500 dark:text-ink-400 mx-2 hidden sm:inline truncate">{article.source}</span>

          <div className="ml-auto flex items-center gap-1">
            <button
              onClick={() => toggleSave(article.id)}
              className="p-2 rounded-lg hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors"
              aria-label="Save"
            >
              {article.isSaved ? <BookmarkCheck size={18} className="text-brand-600" /> : <Bookmark size={18} />}
            </button>
            <button
              onClick={handleShare}
              className="p-2 rounded-lg hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors"
              aria-label="Share"
            >
              <Share2 size={18} />
            </button>
            <button
              onClick={() => setShowSettings(!showSettings)}
              className={`p-2 rounded-lg hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors ${showSettings ? 'text-brand-600' : ''}`}
              aria-label="Reader settings"
            >
              <Settings2 size={18} />
            </button>
            <Dropdown
              trigger={
                <span className="p-2 rounded-lg hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors">
                  <MoreHorizontal size={18} />
                </span>
              }
              items={menuItems}
            />
          </div>
        </div>
      </div>

      <div className="flex gap-8 max-w-6xl mx-auto px-4 lg:px-6 py-8">
        {/* Article body */}
        <article className={`flex-1 ${widthClasses[readerPrefs.contentWidth]} mx-auto ${readerPrefs.readingMode === 'focus' ? 'mx-auto' : ''}`}>
          <div className="mb-6">
            <Badge variant="brand" className="mb-3">{article.category}</Badge>
            <h1 className="text-3xl font-bold leading-tight mb-3">{article.title}</h1>
            <p className="text-lg text-ink-500 dark:text-ink-400 leading-relaxed mb-4">{article.description}</p>
            <div className="flex items-center gap-2 text-sm text-ink-500 dark:text-ink-400">
              <span className="font-medium text-ink-700 dark:text-ink-200">{article.author}</span>
              <span>·</span>
              <span>{article.source}</span>
              <span>·</span>
              <span>{article.publishedAt}</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1"><Clock size={13} /> {article.readingTime} min read</span>
            </div>
          </div>

          <div
            className={`reader-content ${fontClasses[readerPrefs.font]} ${fontSizeClasses[readerPrefs.fontSize]} ${lineHeightClasses[readerPrefs.lineHeight]}`}
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          <div className="mt-8 pt-6 border-t border-ink-100 dark:border-ink-800 flex items-center gap-2 flex-wrap">
            {article.tags.map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>
        </article>

        {/* AI sidebar - desktop */}
        {readerPrefs.readingMode === 'standard' && (
          <aside className="hidden xl:block w-72 shrink-0">
            <div className="sticky top-20 space-y-4">
              {/* AI Summary */}
              <div className="bg-ink-50 dark:bg-ink-800/50 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles size={16} className="text-brand-600" />
                  <span className="text-sm font-semibold">AI Summary</span>
                </div>
                <p className="text-xs text-ink-600 dark:text-ink-300 leading-relaxed mb-4">{article.aiSummary}</p>

                <div className="text-xs font-semibold text-ink-500 dark:text-ink-400 uppercase tracking-wider mb-2">Key Points</div>
                <ul className="space-y-2 mb-4">
                  {article.aiKeyPoints.map((point, i) => (
                    <li key={i} className="text-xs text-ink-600 dark:text-ink-300 flex items-start gap-2">
                      <span className="text-brand-500 mt-0.5">·</span>
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Why it matters */}
              <div className="bg-accent-50 dark:bg-accent-900/10 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Lightbulb size={16} className="text-accent-600" />
                  <span className="text-sm font-semibold">Why It Matters</span>
                </div>
                <p className="text-xs text-ink-600 dark:text-ink-300 leading-relaxed">{article.aiWhyItMatters}</p>
              </div>

              {/* Topics */}
              <div className="bg-white dark:bg-ink-900 rounded-xl border border-ink-100 dark:border-ink-800 p-4">
                <div className="text-xs font-semibold text-ink-500 dark:text-ink-400 uppercase tracking-wider mb-2">Topics</div>
                <div className="flex flex-wrap gap-1.5">
                  {article.aiTopics.map((topic) => (
                    <Badge key={topic} variant="default">{topic}</Badge>
                  ))}
                </div>
              </div>

              {/* Relevance */}
              <div className="bg-white dark:bg-ink-900 rounded-xl border border-ink-100 dark:border-ink-800 p-4">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp size={16} className="text-brand-600" />
                  <span className="text-sm font-semibold">AI Relevance</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-ink-100 dark:bg-ink-800 rounded-full overflow-hidden">
                    <div className="h-full bg-brand-500 rounded-full" style={{ width: `${article.aiRelevance}%` }} />
                  </div>
                  <span className="text-sm font-bold text-brand-600">{article.aiRelevance}%</span>
                </div>
                <div className="mt-2 text-xs text-ink-500 dark:text-ink-400">Difficulty: {article.aiDifficulty}</div>
              </div>

              {/* Reading progress */}
              <div className="bg-white dark:bg-ink-900 rounded-xl border border-ink-100 dark:border-ink-800 p-4">
                <div className="text-xs font-semibold text-ink-500 dark:text-ink-400 uppercase tracking-wider mb-2">Reading Progress</div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-ink-100 dark:bg-ink-800 rounded-full overflow-hidden">
                    <div className="h-full bg-brand-500 rounded-full transition-all" style={{ width: `${readingProgress}%` }} />
                  </div>
                  <span className="text-sm font-bold">{readingProgress}%</span>
                </div>
              </div>
            </div>
          </aside>
        )}
      </div>

      {/* Reader settings panel */}
      {showSettings && (
        <div className="fixed right-0 top-0 bottom-0 w-80 bg-white dark:bg-ink-900 shadow-pop border-l border-ink-100 dark:border-ink-800 z-50 overflow-y-auto scrollbar-thin animate-slide-in-right">
          <div className="flex items-center justify-between px-5 py-4 border-b border-ink-100 dark:border-ink-800 sticky top-0 bg-white dark:bg-ink-900">
            <h3 className="font-semibold">Reader Settings</h3>
            <button onClick={() => setShowSettings(false)} className="p-1.5 rounded-lg hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors">
              <X size={18} />
            </button>
          </div>
          <div className="p-5 space-y-5">
            <SettingGroup label="Theme">
              <div className="grid grid-cols-3 gap-2">
                {([
                  { key: 'light', icon: <Sun size={15} />, label: 'Light' },
                  { key: 'dark', icon: <Moon size={15} />, label: 'Dark' },
                  { key: 'sepia', icon: <Palette size={15} />, label: 'Sepia' },
                ] as const).map((opt) => (
                  <button
                    key={opt.key}
                    onClick={() => updateReaderPrefs({ theme: opt.key })}
                    className={`flex flex-col items-center gap-1.5 py-2.5 rounded-lg border text-xs font-medium transition-all ${
                      readerPrefs.theme === opt.key
                        ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-300'
                        : 'border-ink-200 dark:border-ink-700 text-ink-600 dark:text-ink-400 hover:bg-ink-50 dark:hover:bg-ink-800'
                    }`}
                  >
                    {opt.icon}
                    {opt.label}
                  </button>
                ))}
              </div>
            </SettingGroup>

            <SettingGroup label="Font">
              <div className="grid grid-cols-3 gap-2">
                {([
                  { key: 'system', label: 'System' },
                  { key: 'serif', label: 'Serif' },
                  { key: 'sans-serif', label: 'Sans' },
                ] as const).map((opt) => (
                  <button
                    key={opt.key}
                    onClick={() => updateReaderPrefs({ font: opt.key })}
                    className={`py-2 rounded-lg border text-xs font-medium transition-all ${
                      readerPrefs.font === opt.key
                        ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-300'
                        : 'border-ink-200 dark:border-ink-700 text-ink-600 dark:text-ink-400 hover:bg-ink-50 dark:hover:bg-ink-800'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </SettingGroup>

            <SettingGroup label="Font Size">
              <div className="grid grid-cols-4 gap-2">
                {([
                  { key: 'small', label: 'S' },
                  { key: 'medium', label: 'M' },
                  { key: 'large', label: 'L' },
                  { key: 'x-large', label: 'XL' },
                ] as const).map((opt) => (
                  <button
                    key={opt.key}
                    onClick={() => updateReaderPrefs({ fontSize: opt.key })}
                    className={`py-2 rounded-lg border text-sm font-medium transition-all ${
                      readerPrefs.fontSize === opt.key
                        ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-300'
                        : 'border-ink-200 dark:border-ink-700 text-ink-600 dark:text-ink-400 hover:bg-ink-50 dark:hover:bg-ink-800'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </SettingGroup>

            <SettingGroup label="Line Height">
              <div className="grid grid-cols-3 gap-2">
                {([
                  { key: 'compact', label: 'Compact' },
                  { key: 'comfortable', label: 'Comfort' },
                  { key: 'relaxed', label: 'Relaxed' },
                ] as const).map((opt) => (
                  <button
                    key={opt.key}
                    onClick={() => updateReaderPrefs({ lineHeight: opt.key })}
                    className={`py-2 rounded-lg border text-xs font-medium transition-all ${
                      readerPrefs.lineHeight === opt.key
                        ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-300'
                        : 'border-ink-200 dark:border-ink-700 text-ink-600 dark:text-ink-400 hover:bg-ink-50 dark:hover:bg-ink-800'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </SettingGroup>

            <SettingGroup label="Content Width">
              <div className="grid grid-cols-3 gap-2">
                {([
                  { key: 'narrow', label: 'Narrow' },
                  { key: 'medium', label: 'Medium' },
                  { key: 'wide', label: 'Wide' },
                ] as const).map((opt) => (
                  <button
                    key={opt.key}
                    onClick={() => updateReaderPrefs({ contentWidth: opt.key })}
                    className={`py-2 rounded-lg border text-xs font-medium transition-all ${
                      readerPrefs.contentWidth === opt.key
                        ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-300'
                        : 'border-ink-200 dark:border-ink-700 text-ink-600 dark:text-ink-400 hover:bg-ink-50 dark:hover:bg-ink-800'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </SettingGroup>

            <SettingGroup label="Reading Mode">
              <div className="grid grid-cols-2 gap-2">
                {([
                  { key: 'standard', icon: <Type size={15} />, label: 'Standard' },
                  { key: 'focus', icon: <Eye size={15} />, label: 'Focus' },
                ] as const).map((opt) => (
                  <button
                    key={opt.key}
                    onClick={() => updateReaderPrefs({ readingMode: opt.key })}
                    className={`flex items-center justify-center gap-1.5 py-2.5 rounded-lg border text-xs font-medium transition-all ${
                      readerPrefs.readingMode === opt.key
                        ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-300'
                        : 'border-ink-200 dark:border-ink-700 text-ink-600 dark:text-ink-400 hover:bg-ink-50 dark:hover:bg-ink-800'
                    }`}
                  >
                    {opt.icon}
                    {opt.label}
                  </button>
                ))}
              </div>
            </SettingGroup>
          </div>
        </div>
      )}

    </div>
  );
}

function SettingGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-xs font-semibold text-ink-500 dark:text-ink-400 uppercase tracking-wider mb-2">{label}</div>
      {children}
    </div>
  );
}
