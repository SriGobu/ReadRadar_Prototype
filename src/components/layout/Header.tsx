import { useApp } from '@/state/AppContext';
import { Search, Bell, Plus, RefreshCw, Radar } from 'lucide-react';

export function Header() {
  const { setCurrentPage, setAddSourceModalOpen, notifications, isRefreshing, refresh } = useApp();
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <header className="sticky top-0 z-30 bg-white/80 dark:bg-ink-950/80 backdrop-blur-md border-b border-ink-100 dark:border-ink-800">
      <div className="flex items-center gap-3 px-4 lg:px-6 h-14">
        <div className="flex items-center gap-2 lg:hidden">
          <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center">
            <Radar size={18} className="text-white" />
          </div>
          <span className="text-lg font-bold text-ink-900 dark:text-ink-100">ReadRadar</span>
        </div>

        <button
          onClick={() => setCurrentPage('search')}
          className="hidden md:flex items-center gap-2 flex-1 max-w-md px-3 py-1.5 rounded-lg bg-ink-50 dark:bg-ink-800 text-ink-400 dark:text-ink-500 text-sm hover:bg-ink-100 dark:hover:bg-ink-700 transition-colors"
        >
          <Search size={16} />
          <span>Search your reading history...</span>
        </button>

        <div className="flex-1 md:hidden" />

        <div className="flex items-center gap-1.5">
          <button
            onClick={refresh}
            className="p-2 rounded-lg text-ink-500 dark:text-ink-400 hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors"
            aria-label="Refresh feed"
          >
            <RefreshCw size={18} className={isRefreshing ? 'animate-spin' : ''} />
          </button>

          <button
            onClick={() => setAddSourceModalOpen(true)}
            className="md:hidden p-2 rounded-lg text-ink-500 dark:text-ink-400 hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors"
            aria-label="Add source"
          >
            <Plus size={18} />
          </button>

          <button
            onClick={() => setCurrentPage('notifications')}
            className="relative p-2 rounded-lg text-ink-500 dark:text-ink-400 hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors"
            aria-label="Notifications"
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-brand-500" />
            )}
          </button>

          <button
            onClick={() => setCurrentPage('settings')}
            className="w-8 h-8 rounded-full bg-brand-600 flex items-center justify-center text-white text-xs font-semibold ml-1"
          >
            AC
          </button>
        </div>
      </div>
    </header>
  );
}
