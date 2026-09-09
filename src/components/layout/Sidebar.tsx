import { useApp } from '@/state/AppContext';
import type { Page } from '@/types';
import {
  Home, Newspaper, Compass, Users, Bookmark, Bell, Search,
  Settings, Plus, Radar,
} from 'lucide-react';

interface NavItem {
  page: Page;
  label: string;
  icon: React.ReactNode;
}

const mainNav: NavItem[] = [
  { page: 'home', label: 'Home', icon: <Home size={18} /> },
  { page: 'digest', label: 'Daily Digest', icon: <Newspaper size={18} /> },
  { page: 'discover', label: 'Discover', icon: <Compass size={18} /> },
  { page: 'following', label: 'Following', icon: <Users size={18} /> },
  { page: 'saved', label: 'Saved', icon: <Bookmark size={18} /> },
  { page: 'notifications', label: 'Notifications', icon: <Bell size={18} /> },
  { page: 'search', label: 'Search', icon: <Search size={18} /> },
];

const categoryNav = [
  'Software Engineering',
  'AI & ML',
  'Web Development',
  'System Design',
  'Case Studies',
  'Research',
];

export function Sidebar() {
  const { currentPage, setCurrentPage, notifications, setAddSourceModalOpen } = useApp();
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <aside className="hidden lg:flex flex-col w-60 border-r border-ink-100 dark:border-ink-800 bg-white dark:bg-ink-900 h-screen sticky top-0">
      <div className="flex items-center gap-2 px-5 py-5">
        <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center">
          <Radar size={18} className="text-white" />
        </div>
        <span className="text-lg font-bold text-ink-900 dark:text-ink-100">ReadRadar</span>
      </div>

      <div className="px-3 pb-2">
        <button
          onClick={() => setAddSourceModalOpen(true)}
          className="w-full flex items-center justify-center gap-2 rounded-lg bg-brand-600 text-white py-2.5 text-sm font-medium hover:bg-brand-700 transition-colors"
        >
          <Plus size={16} />
          Add Source
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto scrollbar-thin px-3 py-2">
        <div className="space-y-0.5">
          {mainNav.map((item) => (
            <button
              key={item.page}
              onClick={() => setCurrentPage(item.page)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                currentPage === item.page
                  ? 'bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300'
                  : 'text-ink-600 dark:text-ink-300 hover:bg-ink-50 dark:hover:bg-ink-800'
              }`}
            >
              {item.icon}
              <span className="flex-1 text-left">{item.label}</span>
              {item.page === 'notifications' && unreadCount > 0 && (
                <span className="bg-brand-600 text-white text-xs px-1.5 py-0.5 rounded-full min-w-[20px] text-center">
                  {unreadCount}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="my-4 border-t border-ink-100 dark:border-ink-800" />

        <div className="px-3 mb-2">
          <span className="text-xs font-semibold text-ink-400 dark:text-ink-500 uppercase tracking-wider">Categories</span>
        </div>
        <div className="space-y-0.5">
          {categoryNav.map((cat) => (
            <button
              key={cat}
              onClick={() => setCurrentPage('home')}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-ink-600 dark:text-ink-300 hover:bg-ink-50 dark:hover:bg-ink-800 transition-colors"
            >
              <span className="w-2 h-2 rounded-full bg-brand-400" />
              <span className="flex-1 text-left">{cat}</span>
            </button>
          ))}
        </div>
      </nav>

      <div className="border-t border-ink-100 dark:border-ink-800 p-3 space-y-0.5">
        <button
          onClick={() => setCurrentPage('settings')}
          className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
            currentPage === 'settings'
              ? 'bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300'
              : 'text-ink-600 dark:text-ink-300 hover:bg-ink-50 dark:hover:bg-ink-800'
          }`}
        >
          <Settings size={18} />
          Settings
        </button>
        <button
          onClick={() => setCurrentPage('settings')}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-ink-600 dark:text-ink-300 hover:bg-ink-50 dark:hover:bg-ink-800 transition-colors"
        >
          <div className="w-6 h-6 rounded-full bg-brand-600 flex items-center justify-center text-white text-xs font-semibold">
            AC
          </div>
          <span className="flex-1 text-left">Alex Chen</span>
        </button>
      </div>
    </aside>
  );
}
