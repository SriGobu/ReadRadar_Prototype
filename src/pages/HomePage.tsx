import { useState, useMemo } from 'react';
import { useApp } from '@/state/AppContext';
import { ArticleCard } from '@/components/feed/ArticleCard';
import { FeedToolbar, type FeedTab, type SortOption } from '@/components/feed/FeedToolbar';
import { FeedSkeleton } from '@/components/common/LoadingState';
import { EmptyState } from '@/components/common/EmptyState';
import { ShareModal } from '@/components/common/ShareModal';
import { Radar, FileText, CheckCircle2, Bookmark, Radio } from 'lucide-react';

export function HomePage() {
  const { articles, sources, isRefreshing, user, setAddSourceModalOpen, shareArticle, setShareArticle } = useApp();
  const [activeTab, setActiveTab] = useState<FeedTab>('all');
  const [sort, setSort] = useState<SortOption>('newest');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const newToday = articles.filter((a) => !a.isRead).length;
  const importantCount = articles.filter((a) => a.isImportant).length;
  const savedCount = articles.filter((a) => a.isSaved).length;
  const sourcesCount = sources.length;

  const filteredArticles = useMemo(() => {
    let result = [...articles];

    if (activeTab === 'unread') result = result.filter((a) => !a.isRead);
    if (activeTab === 'important') result = result.filter((a) => a.isImportant);
    if (activeTab === 'saved') result = result.filter((a) => a.isSaved);

    if (categoryFilter !== 'all') result = result.filter((a) => a.category === categoryFilter);

    switch (sort) {
      case 'relevant': result.sort((a, b) => b.aiRelevance - a.aiRelevance); break;
      case 'shortest': result.sort((a, b) => a.readingTime - b.readingTime); break;
      case 'longest': result.sort((a, b) => b.readingTime - a.readingTime); break;
      default: break;
    }

    return result;
  }, [articles, activeTab, categoryFilter, sort]);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  const stats = [
    { label: 'New Today', value: newToday, icon: <FileText size={16} />, color: 'text-brand-600 dark:text-brand-400' },
    { label: 'Important', value: importantCount, icon: <CheckCircle2 size={16} />, color: 'text-accent-600 dark:text-accent-400' },
    { label: 'Saved', value: savedCount, icon: <Bookmark size={16} />, color: 'text-blue-600 dark:text-blue-400' },
    { label: 'Sources', value: sourcesCount, icon: <Radio size={16} />, color: 'text-purple-600 dark:text-purple-400' },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 lg:px-6 py-6 pb-20 lg:pb-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-ink-900 dark:text-ink-100">{greeting}, {user.name.split(' ')[0]}</h1>
        <p className="text-sm text-ink-500 dark:text-ink-400 mt-1">Here is what's new from your radar.</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white dark:bg-ink-900 rounded-xl border border-ink-100 dark:border-ink-800 p-4">
            <div className={`flex items-center gap-1.5 text-xs font-medium ${stat.color} mb-2`}>
              {stat.icon}
              <span className="uppercase tracking-wider">{stat.label}</span>
            </div>
            <div className="text-2xl font-bold text-ink-900 dark:text-ink-100">{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="mb-4">
        <FeedToolbar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          sort={sort}
          onSortChange={setSort}
          categoryFilter={categoryFilter}
          onCategoryChange={setCategoryFilter}
        />
      </div>

      {isRefreshing ? (
        <FeedSkeleton />
      ) : filteredArticles.length === 0 ? (
        <EmptyState
          icon={<Radar size={28} />}
          title="No articles found"
          message={sources.length === 0 ? "You haven't added anything to your radar yet." : "No articles match your current filters."}
          actionLabel={sources.length === 0 ? 'Add your first source' : undefined}
          onAction={sources.length === 0 ? () => setAddSourceModalOpen(true) : undefined}
        />
      ) : (
        <div className="space-y-3">
          {filteredArticles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}

      <ShareModal article={shareArticle} onClose={() => setShareArticle(null)} />
    </div>
  );
}
