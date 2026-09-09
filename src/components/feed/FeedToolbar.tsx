import { useState } from 'react';
import { useApp } from '@/state/AppContext';
import { Button } from '@/components/common/Button';
import {
  CheckCircle2, Clock, Bookmark, Filter, ChevronDown, RefreshCw,
} from 'lucide-react';

export type FeedTab = 'all' | 'unread' | 'important' | 'saved';
export type SortOption = 'newest' | 'relevant' | 'shortest' | 'longest';

interface FeedToolbarProps {
  activeTab: FeedTab;
  onTabChange: (tab: FeedTab) => void;
  sort: SortOption;
  onSortChange: (sort: SortOption) => void;
  categoryFilter: string;
  onCategoryChange: (cat: string) => void;
}

const tabs: { key: FeedTab; label: string; icon: React.ReactNode }[] = [
  { key: 'all', label: 'All', icon: null },
  { key: 'unread', label: 'Unread', icon: <Clock size={14} /> },
  { key: 'important', label: 'Important', icon: <CheckCircle2 size={14} /> },
  { key: 'saved', label: 'Saved', icon: <Bookmark size={14} /> },
];

const sortOptions: { key: SortOption; label: string }[] = [
  { key: 'newest', label: 'Newest' },
  { key: 'relevant', label: 'Most relevant' },
  { key: 'shortest', label: 'Shortest' },
  { key: 'longest', label: 'Longest' },
];

export function FeedToolbar({ activeTab, onTabChange, sort, onSortChange, categoryFilter, onCategoryChange }: FeedToolbarProps) {
  const { markAllRead, isRefreshing, refresh, categories } = useApp();
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-1 bg-ink-100 dark:bg-ink-800 rounded-lg p-1">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => onTabChange(tab.key)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                activeTab === tab.key
                  ? 'bg-white dark:bg-ink-900 text-ink-900 dark:text-ink-100 shadow-sm'
                  : 'text-ink-500 dark:text-ink-400 hover:text-ink-700 dark:hover:text-ink-200'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm text-ink-600 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors"
          >
            <Filter size={15} />
            Filters
            <ChevronDown size={14} className={`transition-transform ${showFilters ? 'rotate-180' : ''}`} />
          </button>

          <div className="relative">
            <select
              value={sort}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="appearance-none bg-transparent text-sm text-ink-600 dark:text-ink-300 pl-3 pr-8 py-1.5 rounded-lg hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors cursor-pointer focus:outline-none"
            >
              {sortOptions.map((opt) => (
                <option key={opt.key} value={opt.key}>{opt.label}</option>
              ))}
            </select>
            <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-ink-400 pointer-events-none" />
          </div>

          <button
            onClick={markAllRead}
            className="hidden sm:block text-sm text-ink-500 dark:text-ink-400 hover:text-ink-700 dark:hover:text-ink-200 px-3 py-1.5 rounded-lg hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors"
          >
            Mark all read
          </button>

          <button
            onClick={refresh}
            className="p-1.5 rounded-lg text-ink-500 dark:text-ink-400 hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors"
            aria-label="Refresh"
          >
            <RefreshCw size={16} className={isRefreshing ? 'animate-spin' : ''} />
          </button>
        </div>
      </div>

      {showFilters && (
        <div className="flex items-center gap-3 flex-wrap bg-ink-50 dark:bg-ink-800/50 rounded-lg p-3 animate-slide-up">
          <div className="flex items-center gap-2">
            <label className="text-xs font-medium text-ink-500 dark:text-ink-400">Category</label>
            <select
              value={categoryFilter}
              onChange={(e) => onCategoryChange(e.target.value)}
              className="text-sm bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-700 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-brand-500"
            >
              <option value="all">All categories</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.name}>{cat.name}</option>
              ))}
            </select>
          </div>
        </div>
      )}
    </div>
  );
}
