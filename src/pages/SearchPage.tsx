import { useState, useMemo } from 'react';
import { useApp } from '@/state/AppContext';
import { Badge } from '@/components/common/Badge';
import { Avatar } from '@/components/common/Avatar';
import { EmptyState } from '@/components/common/EmptyState';
import { SearchSkeleton } from '@/components/common/LoadingState';
import { Search, X, Clock } from 'lucide-react';

type FilterType = 'all' | 'articles' | 'sources' | 'authors' | 'tags';

export function SearchPage() {
  const { articles, sources, categories, openArticle, isRefreshing } = useApp();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const results = useMemo(() => {
    if (!query.trim()) return { articles: [], sources: [], authors: [] };

    const q = query.toLowerCase();
    const filteredArticles = articles.filter((a) => {
      const matchesQuery = a.title.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q) ||
        a.tags.some((t) => t.toLowerCase().includes(q)) ||
        a.category.toLowerCase().includes(q) ||
        a.author.toLowerCase().includes(q) ||
        a.source.toLowerCase().includes(q);
      const matchesCat = categoryFilter === 'all' || a.category === categoryFilter;
      return matchesQuery && matchesCat;
    });

    const filteredSources = sources.filter((s) =>
      s.name.toLowerCase().includes(q) ||
      s.author.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q)
    );

    const authorSet = new Set<string>();
    articles.forEach((a) => { if (a.author.toLowerCase().includes(q)) authorSet.add(a.author); });
    sources.forEach((s) => { if (s.author.toLowerCase().includes(q)) authorSet.add(s.author); });

    return {
      articles: filter === 'all' || filter === 'articles' ? filteredArticles : [],
      sources: filter === 'all' || filter === 'sources' ? filteredSources : [],
      authors: filter === 'all' || filter === 'authors' ? Array.from(authorSet) : [],
    };
  }, [query, filter, categoryFilter, articles, sources]);

  const filters: { key: FilterType; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'articles', label: 'Articles' },
    { key: 'sources', label: 'Sources' },
    { key: 'authors', label: 'Authors' },
    { key: 'tags', label: 'Tags' },
  ];

  const hasResults = results.articles.length > 0 || results.sources.length > 0 || results.authors.length > 0;

  return (
    <div className="max-w-3xl mx-auto px-4 lg:px-6 py-6 pb-20 lg:pb-6">
      <h1 className="text-2xl font-bold text-ink-900 dark:text-ink-100 mb-4">Search</h1>

      <div className="relative mb-4">
        <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search your reading history..."
          className="w-full pl-11 pr-10 py-3 rounded-xl border border-ink-200 dark:border-ink-700 bg-white dark:bg-ink-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          autoFocus
        />
        {query && (
          <button onClick={() => setQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg text-ink-400 hover:bg-ink-100 dark:hover:bg-ink-800">
            <X size={16} />
          </button>
        )}
      </div>

      <div className="flex items-center gap-2 mb-4 flex-wrap">
        <div className="flex items-center gap-1 bg-ink-100 dark:bg-ink-800 rounded-lg p-1">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                filter === f.key
                  ? 'bg-white dark:bg-ink-900 text-ink-900 dark:text-ink-100 shadow-sm'
                  : 'text-ink-500 dark:text-ink-400 hover:text-ink-700 dark:hover:text-ink-200'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="text-sm bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-700 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-brand-500"
        >
          <option value="all">All categories</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.name}>{cat.name}</option>
          ))}
        </select>
      </div>

      {isRefreshing ? (
        <SearchSkeleton />
      ) : !query.trim() ? (
        <EmptyState
          icon={<Search size={28} />}
          title="Search your reading history"
          message="Find articles, authors, sources, and tags across everything in your radar."
        />
      ) : !hasResults ? (
        <EmptyState
          icon={<Search size={28} />}
          title="No content matched your search"
          message={`No results for "${query}". Try different keywords or filters.`}
        />
      ) : (
        <div className="space-y-6">
          {results.articles.length > 0 && (
            <div>
              <h2 className="text-sm font-semibold text-ink-500 dark:text-ink-400 uppercase tracking-wider mb-3">
                Articles ({results.articles.length})
              </h2>
              <div className="space-y-2">
                {results.articles.map((article) => (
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
                          {article.source} · {article.publishedAt} · <Clock size={11} className="inline" /> {article.readingTime} min
                        </p>
                        <div className="flex items-center gap-2">
                          <Badge variant="brand">{article.category}</Badge>
                          {article.tags.slice(0, 2).map((t) => <Badge key={t}>{t}</Badge>)}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {results.sources.length > 0 && (
            <div>
              <h2 className="text-sm font-semibold text-ink-500 dark:text-ink-400 uppercase tracking-wider mb-3">
                Sources ({results.sources.length})
              </h2>
              <div className="space-y-2">
                {results.sources.map((source) => (
                  <div key={source.id} className="bg-white dark:bg-ink-900 rounded-xl border border-ink-100 dark:border-ink-800 p-4">
                    <div className="flex items-center gap-3">
                      <Avatar initials={source.initials} color={source.logoColor} size="sm" />
                      <div>
                        <h3 className="text-sm font-semibold text-ink-900 dark:text-ink-100">{source.name}</h3>
                        <p className="text-xs text-ink-500 dark:text-ink-400">{source.author} · {source.url}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {results.authors.length > 0 && (
            <div>
              <h2 className="text-sm font-semibold text-ink-500 dark:text-ink-400 uppercase tracking-wider mb-3">
                Authors ({results.authors.length})
              </h2>
              <div className="space-y-2">
                {results.authors.map((author) => (
                  <div key={author} className="bg-white dark:bg-ink-900 rounded-xl border border-ink-100 dark:border-ink-800 p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-ink-200 dark:bg-ink-700 flex items-center justify-center text-xs font-semibold text-ink-600 dark:text-ink-300">
                        {author.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                      </div>
                      <span className="text-sm font-medium text-ink-900 dark:text-ink-100">{author}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
