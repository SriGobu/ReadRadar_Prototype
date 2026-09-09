import { useApp } from '@/state/AppContext';
import { Button } from '@/components/common/Button';
import { Badge } from '@/components/common/Badge';
import { Avatar } from '@/components/common/Avatar';
import { DigestSkeleton } from '@/components/common/LoadingState';
import {
  Sparkles, Lightbulb, Clock, TrendingUp, ChevronRight,
} from 'lucide-react';

export function DigestPage() {
  const { articles, sources, isRefreshing } = useApp();

  if (isRefreshing) {
    return (
      <div className="max-w-3xl mx-auto px-4 lg:px-6 py-6">
        <DigestSkeleton />
      </div>
    );
  }

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  const mustRead = articles.filter((a) => a.aiRelevance >= 85).slice(0, 3);
  const worthReading = articles.filter((a) => a.aiRelevance >= 70 && a.aiRelevance < 85).slice(0, 5);
  const quickReads = articles.filter((a) => a.readingTime <= 5).slice(0, 4);
  const researchCase = articles.filter((a) => a.category === 'Case Studies' || a.category === 'Research' || a.category === 'AI & ML').slice(0, 3);

  const totalNew = articles.length;
  const aiOverview = {
    highlyRelevant: mustRead.length,
    worthReading: worthReading.length,
    quickReads: quickReads.length,
    lowPriority: articles.length - mustRead.length - worthReading.length - quickReads.length,
  };

  const topRecommendation = mustRead[0];

  return (
    <div className="max-w-3xl mx-auto px-4 lg:px-6 py-6 pb-20 lg:pb-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-ink-900 dark:text-ink-100">Your Daily Digest</h1>
        <p className="text-sm text-ink-500 dark:text-ink-400 mt-1">{today}</p>
        <p className="text-sm text-ink-600 dark:text-ink-300 mt-2">{totalNew} new items from {sources.length} monitored sources.</p>
      </div>

      {/* AI Overview */}
      <div className="bg-gradient-to-br from-brand-50 to-accent-50 dark:from-brand-900/20 dark:to-accent-900/20 rounded-2xl p-5 mb-6 border border-brand-100 dark:border-brand-800/50">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles size={18} className="text-brand-600" />
          <span className="text-sm font-semibold text-ink-800 dark:text-ink-100">AI Digest Overview</span>
        </div>
        <p className="text-sm text-ink-600 dark:text-ink-300 mb-4">Today you received {totalNew} new articles. Here's how AI categorized them:</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <OverviewStat label="Highly Relevant" value={aiOverview.highlyRelevant} color="text-brand-600" />
          <OverviewStat label="Worth Reading" value={aiOverview.worthReading} color="text-accent-600" />
          <OverviewStat label="Quick Reads" value={aiOverview.quickReads} color="text-blue-600" />
          <OverviewStat label="Low Priority" value={Math.max(0, aiOverview.lowPriority)} color="text-ink-400" />
        </div>
      </div>

      {/* Top Recommendation */}
      {topRecommendation && (
        <div className="bg-white dark:bg-ink-900 rounded-2xl border-2 border-brand-200 dark:border-brand-800 p-5 mb-6">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp size={16} className="text-brand-600" />
            <span className="text-xs font-bold text-brand-600 uppercase tracking-wider">Top Recommendation</span>
          </div>
          <h2 className="text-lg font-bold text-ink-900 dark:text-ink-100 mb-2">{topRecommendation.title}</h2>
          <p className="text-sm text-ink-600 dark:text-ink-400 mb-3">{topRecommendation.aiSummary}</p>
          <div className="bg-brand-50/50 dark:bg-brand-900/10 rounded-lg p-3 mb-3">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-600 mb-1">
              <Lightbulb size={13} /> Why recommended
            </div>
            <p className="text-xs text-ink-600 dark:text-ink-300">{topRecommendation.aiWhyItMatters}</p>
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            {topRecommendation.aiTopics.map((t) => (
              <Badge key={t} variant="brand">{t}</Badge>
            ))}
          </div>
        </div>
      )}

      {/* Must Read */}
      <DigestSection title="Must Read" icon={<Sparkles size={16} className="text-brand-600" />} articles={mustRead} />

      {/* Worth Reading */}
      <DigestSection title="Worth Reading" icon={<TrendingUp size={16} className="text-accent-600" />} articles={worthReading} />

      {/* Quick Reads */}
      <DigestSection title="Quick Reads" icon={<Clock size={16} className="text-blue-600" />} articles={quickReads} showReadingTime />

      {/* Research & Case Studies */}
      <DigestSection title="Research & Case Studies" icon={<Lightbulb size={16} className="text-purple-600" />} articles={researchCase} />

      <div className="text-center mt-6">
        <Button variant="outline">
          View all new content
          <ChevronRight size={16} />
        </Button>
      </div>
    </div>
  );
}

function OverviewStat({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div>
      <div className={`text-2xl font-bold ${color}`}>{value}</div>
      <div className="text-xs text-ink-500 dark:text-ink-400">{label}</div>
    </div>
  );
}

function DigestSection({ title, icon, articles, showReadingTime }: { title: string; icon: React.ReactNode; articles: any[]; showReadingTime?: boolean }) {
  const { openArticle } = useApp();
  if (articles.length === 0) return null;

  return (
    <div className="mb-6">
      <div className="flex items-center gap-2 mb-3">
        {icon}
        <h2 className="text-base font-bold text-ink-900 dark:text-ink-100">{title}</h2>
        <span className="text-xs text-ink-400 dark:text-ink-500">({articles.length})</span>
      </div>
      <div className="space-y-2">
        {articles.map((article) => (
          <div
            key={article.id}
            onClick={() => openArticle(article.id)}
            className="bg-white dark:bg-ink-900 rounded-xl border border-ink-100 dark:border-ink-800 p-4 hover:shadow-card-hover cursor-pointer transition-all"
          >
            <div className="flex items-start gap-3">
              <Avatar initials={article.sourceInitials} color={article.sourceColor} size="sm" />
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-ink-900 dark:text-ink-100 mb-1">{article.title}</h3>
                <p className="text-xs text-ink-500 dark:text-ink-400 mb-2">
                  {article.source} · {article.author} · {article.publishedAt}
                  {showReadingTime && ` · ${article.readingTime} min read`}
                </p>
                <p className="text-xs text-ink-600 dark:text-ink-300 line-clamp-2 mb-2">{article.aiSummary}</p>
                <div className="flex items-center gap-2">
                  <Badge variant="brand">{article.category}</Badge>
                  <span className="text-xs font-semibold text-brand-600 ml-auto">{article.aiRelevance}% relevant</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
