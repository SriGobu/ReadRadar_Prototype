import { useState, useMemo } from 'react';
import { useApp } from '@/state/AppContext';
import { ArticleCard } from '@/components/feed/ArticleCard';
import { EmptyState } from '@/components/common/EmptyState';
import { Bookmark, Clock, CheckCircle2 } from 'lucide-react';

type Tab = 'all' | 'unread' | 'completed';

export function SavedPage() {
  const { articles } = useApp();
  const [tab, setTab] = useState<Tab>('all');

  const savedArticles = useMemo(() => {
    let result = articles.filter((a) => a.isSaved);
    if (tab === 'unread') result = result.filter((a) => !a.isRead);
    if (tab === 'completed') result = result.filter((a) => a.isRead);
    return result;
  }, [articles, tab]);

  const tabs: { key: Tab; label: string; icon: React.ReactNode }[] = [
    { key: 'all', label: 'All', icon: <Bookmark size={14} /> },
    { key: 'unread', label: 'Unread', icon: <Clock size={14} /> },
    { key: 'completed', label: 'Completed', icon: <CheckCircle2 size={14} /> },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 lg:px-6 py-6 pb-20 lg:pb-6">
      <h1 className="text-2xl font-bold text-ink-900 dark:text-ink-100 mb-1">Saved</h1>
      <p className="text-sm text-ink-500 dark:text-ink-400 mb-6">Your reading list, ready when you are.</p>

      <div className="flex items-center gap-1 bg-ink-100 dark:bg-ink-800 rounded-lg p-1 mb-5 w-fit">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
              tab === t.key
                ? 'bg-white dark:bg-ink-900 text-ink-900 dark:text-ink-100 shadow-sm'
                : 'text-ink-500 dark:text-ink-400 hover:text-ink-700 dark:hover:text-ink-200'
            }`}
          >
            {t.icon}
            {t.label}
          </button>
        ))}
      </div>

      {savedArticles.length === 0 ? (
        <EmptyState
          icon={<Bookmark size={28} />}
          title="Your reading list is empty"
          message="Save anything interesting and come back when you're ready."
        />
      ) : (
        <div className="space-y-3">
          {savedArticles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </div>
  );
}
