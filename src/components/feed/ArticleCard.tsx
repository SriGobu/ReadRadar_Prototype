import type { Article } from '@/types';
import { useApp } from '@/state/AppContext';
import { Avatar } from '@/components/common/Avatar';
import { Badge } from '@/components/common/Badge';
import { Dropdown } from '@/components/common/Dropdown';
import {
  Bookmark, BookmarkCheck, MoreHorizontal, Clock, Share2, Copy,
  CheckCircle2, Circle, ExternalLink, Tag, EyeOff, Flag,
} from 'lucide-react';

interface ArticleCardProps {
  article: Article;
}

export function ArticleCard({ article }: ArticleCardProps) {
  const { openArticle, toggleSave, toggleRead, addTag, hideArticle, showToast, setShareArticle } = useApp();

  const handleShare = () => {
    setShareArticle(article);
  };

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
    { label: 'Hide article', icon: <EyeOff size={15} />, onClick: () => hideArticle(article.id) },
    { label: 'Report', icon: <Flag size={15} />, danger: true, onClick: () => showToast('Article reported', 'info') },
  ];

  const relevanceColor = article.aiRelevance >= 85 ? 'text-brand-600' : article.aiRelevance >= 70 ? 'text-accent-600' : 'text-ink-400';

  return (
    <article
      className={`group bg-white dark:bg-ink-900 rounded-xl border border-ink-100 dark:border-ink-800 p-5 hover:shadow-card-hover transition-all duration-200 ${
        article.isRead ? 'opacity-70' : ''
      }`}
    >
      <div className="flex items-start gap-3">
        <Avatar initials={article.sourceInitials} color={article.sourceColor} size="md" />

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 text-xs text-ink-500 dark:text-ink-400 mb-1.5">
            <span className="font-medium text-ink-700 dark:text-ink-200">{article.source}</span>
            <span>·</span>
            <span>{article.author}</span>
            <span>·</span>
            <span>{article.publishedAt}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1"><Clock size={12} /> {article.readingTime} min read</span>
          </div>

          <h3
            onClick={() => openArticle(article.id)}
            className="text-base font-semibold text-ink-900 dark:text-ink-100 hover:text-brand-600 dark:hover:text-brand-400 cursor-pointer transition-colors mb-1.5 leading-snug"
          >
            {article.title}
          </h3>

          <p className="text-sm text-ink-600 dark:text-ink-400 leading-relaxed mb-3 line-clamp-2">
            {article.description}
          </p>

          {article.aiSummary && (
            <div className="flex items-start gap-2 mb-3 bg-brand-50/50 dark:bg-brand-900/10 rounded-lg p-2.5">
              <span className="text-xs font-semibold text-brand-600 dark:text-brand-400 shrink-0 mt-0.5">AI</span>
              <p className="text-xs text-ink-600 dark:text-ink-300 leading-relaxed line-clamp-2">{article.aiSummary}</p>
            </div>
          )}

          <div className="flex items-center gap-2 flex-wrap mb-3">
            <Badge variant="brand">{article.category}</Badge>
            {article.tags.slice(0, 2).map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
            {article.isImportant && (
              <Badge variant="accent">Important</Badge>
            )}
            <span className={`text-xs font-semibold ${relevanceColor} ml-auto`}>
              {article.aiRelevance}% relevant
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => openArticle(article.id)}
              className="px-3 py-1.5 rounded-lg bg-brand-600 text-white text-sm font-medium hover:bg-brand-700 transition-colors"
            >
              Read
            </button>
            <button
              onClick={() => toggleSave(article.id)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors inline-flex items-center gap-1.5 ${
                article.isSaved
                  ? 'bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300'
                  : 'text-ink-600 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-800'
              }`}
            >
              {article.isSaved ? <BookmarkCheck size={15} /> : <Bookmark size={15} />}
              {article.isSaved ? 'Saved' : 'Save'}
            </button>

            <div className="ml-auto flex items-center">
              <Dropdown
                trigger={
                  <span className="p-1.5 rounded-lg text-ink-400 hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors">
                    <MoreHorizontal size={18} />
                  </span>
                }
                items={menuItems}
              />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
