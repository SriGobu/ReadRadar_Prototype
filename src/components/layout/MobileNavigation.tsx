import { useApp } from '@/state/AppContext';
import type { Page } from '@/types';
import { Home, Newspaper, Compass, Bookmark, Search } from 'lucide-react';

const items: { page: Page; label: string; icon: React.ReactNode }[] = [
  { page: 'home', label: 'Home', icon: <Home size={20} /> },
  { page: 'digest', label: 'Digest', icon: <Newspaper size={20} /> },
  { page: 'discover', label: 'Discover', icon: <Compass size={20} /> },
  { page: 'saved', label: 'Saved', icon: <Bookmark size={20} /> },
  { page: 'search', label: 'Search', icon: <Search size={20} /> },
];

export function MobileNavigation() {
  const { currentPage, setCurrentPage } = useApp();

  return (
    <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white dark:bg-ink-900 border-t border-ink-100 dark:border-ink-800 flex items-center justify-around px-2 py-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))]">
      {items.map((item) => (
        <button
          key={item.page}
          onClick={() => setCurrentPage(item.page)}
          className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg transition-colors ${
            currentPage === item.page
              ? 'text-brand-600 dark:text-brand-400'
              : 'text-ink-400 dark:text-ink-500'
          }`}
        >
          {item.icon}
          <span className="text-[10px] font-medium">{item.label}</span>
        </button>
      ))}
    </nav>
  );
}
