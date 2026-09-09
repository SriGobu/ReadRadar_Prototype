import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import type { Article, Source, AppNotification, User, Toast, Page, UserPreferences, Category } from '@/types';
import { mockArticles, mockSources, mockNotifications, mockUser, mockCategories } from '@/data/mockData';

interface AppContextValue {
  // Navigation
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  selectedArticleId: string | null;
  openArticle: (id: string) => void;
  closeArticle: () => void;

  // Data
  articles: Article[];
  sources: Source[];
  notifications: AppNotification[];
  categories: Category[];
  user: User;

  // Article actions
  toggleSave: (id: string) => void;
  toggleRead: (id: string) => void;
  markAllRead: () => void;
  toggleImportant: (id: string) => void;
  addTag: (id: string, tag: string) => void;
  hideArticle: (id: string) => void;

  // Source actions
  addSource: (source: Source) => void;
  removeSource: (id: string) => void;
  toggleSourcePause: (id: string) => void;
  toggleSourceNotifications: (id: string) => void;
  followDiscoverSource: (source: Source) => void;

  // Notification actions
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  deleteNotification: (id: string) => void;

  // Category actions
  addCategory: (name: string) => void;
  renameCategory: (id: string, name: string) => void;
  deleteCategory: (id: string) => void;

  // Preferences
  preferences: UserPreferences;
  updatePreferences: (prefs: Partial<UserPreferences>) => void;
  updateReaderPrefs: (prefs: Partial<UserPreferences['reader']>) => void;
  updateNotificationPrefs: (prefs: Partial<UserPreferences['notifications']>) => void;

  // Toast
  toasts: Toast[];
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  dismissToast: (id: string) => void;

  // UI state
  addSourceModalOpen: boolean;
  setAddSourceModalOpen: (open: boolean) => void;
  isRefreshing: boolean;
  refresh: () => void;
  shareArticle: Article | null;
  setShareArticle: (article: Article | null) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage<T>(key: string, value: T) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);

  const [articles, setArticles] = useState<Article[]>(() => loadFromStorage('rr_articles', mockArticles));
  const [sources, setSources] = useState<Source[]>(() => loadFromStorage('rr_sources', mockSources));
  const [notifications, setNotifications] = useState<AppNotification[]>(() => loadFromStorage('rr_notifications', mockNotifications));
  const [categories, setCategories] = useState<Category[]>(() => loadFromStorage('rr_categories', mockCategories));
  const [user, setUser] = useState<User>(() => loadFromStorage('rr_user', mockUser));
  const [preferences, setPreferences] = useState<UserPreferences>(() => loadFromStorage('rr_prefs', mockUser.preferences));

  const [toasts, setToasts] = useState<Toast[]>([]);
  const [addSourceModalOpen, setAddSourceModalOpen] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [shareArticle, setShareArticle] = useState<Article | null>(null);

  useEffect(() => saveToStorage('rr_articles', articles), [articles]);
  useEffect(() => saveToStorage('rr_sources', sources), [sources]);
  useEffect(() => saveToStorage('rr_notifications', notifications), [notifications]);
  useEffect(() => saveToStorage('rr_categories', categories), [categories]);
  useEffect(() => saveToStorage('rr_user', user), [user]);
  useEffect(() => saveToStorage('rr_prefs', preferences), [preferences]);

  // Apply theme
  useEffect(() => {
    const root = document.documentElement;
    if (preferences.theme === 'dark') {
      root.classList.add('dark');
    } else if (preferences.theme === 'system') {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      root.classList.toggle('dark', prefersDark);
    } else {
      root.classList.remove('dark');
    }
  }, [preferences.theme]);

  const showToast = useCallback((message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const openArticle = useCallback((id: string) => {
    setSelectedArticleId(id);
    setCurrentPage('reader');
  }, []);

  const closeArticle = useCallback(() => {
    setSelectedArticleId(null);
    setCurrentPage('home');
  }, []);

  const toggleSave = useCallback((id: string) => {
    setArticles((prev) => {
      const updated = prev.map((a) => (a.id === id ? { ...a, isSaved: !a.isSaved } : a));
      const article = updated.find((a) => a.id === id);
      if (article) showToast(article.isSaved ? 'Article saved' : 'Removed from saved');
      return updated;
    });
  }, [showToast]);

  const toggleRead = useCallback((id: string) => {
    setArticles((prev) => {
      const updated = prev.map((a) => (a.id === id ? { ...a, isRead: !a.isRead } : a));
      const article = updated.find((a) => a.id === id);
      if (article) showToast(article.isRead ? 'Article marked as read' : 'Article marked as unread');
      return updated;
    });
  }, [showToast]);

  const markAllRead = useCallback(() => {
    setArticles((prev) => prev.map((a) => ({ ...a, isRead: true })));
    showToast('All articles marked as read');
  }, [showToast]);

  const toggleImportant = useCallback((id: string) => {
    setArticles((prev) => prev.map((a) => (a.id === id ? { ...a, isImportant: !a.isImportant } : a)));
  }, []);

  const addTag = useCallback((id: string, tag: string) => {
    setArticles((prev) => prev.map((a) =>
      a.id === id && !a.tags.includes(tag) ? { ...a, tags: [...a.tags, tag] } : a
    ));
    showToast(`Tag "${tag}" added`);
  }, [showToast]);

  const hideArticle = useCallback((id: string) => {
    setArticles((prev) => prev.filter((a) => a.id !== id));
    showToast('Article hidden');
  }, [showToast]);

  const addSource = useCallback((source: Source) => {
    setSources((prev) => [...prev, source]);
    showToast('Source added successfully');
  }, [showToast]);

  const removeSource = useCallback((id: string) => {
    setSources((prev) => prev.filter((s) => s.id !== id));
    showToast('Source removed');
  }, [showToast]);

  const toggleSourcePause = useCallback((id: string) => {
    setSources((prev) => prev.map((s) =>
      s.id === id ? { ...s, status: s.status === 'paused' ? 'active' : 'paused' } : s
    ));
    showToast('Monitoring paused');
  }, [showToast]);

  const toggleSourceNotifications = useCallback((id: string) => {
    setSources((prev) => prev.map((s) =>
      s.id === id ? { ...s, notificationsEnabled: !s.notificationsEnabled } : s
    ));
  }, []);

  const followDiscoverSource = useCallback((source: Source) => {
    setSources((prev) => {
      if (prev.some((s) => s.name === source.name)) {
        showToast('Already following this source', 'info');
        return prev;
      }
      return [...prev, source];
    });
    showToast(`Following ${source.name}`);
  }, [showToast]);

  const markNotificationRead = useCallback((id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    showToast('All notifications marked as read');
  }, [showToast]);

  const deleteNotification = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const addCategory = useCallback((name: string) => {
    const newCat: Category = { id: `cat-${Date.now()}`, name, color: 'brand' };
    setCategories((prev) => [...prev, newCat]);
    showToast(`Category "${name}" created`);
  }, [showToast]);

  const renameCategory = useCallback((id: string, name: string) => {
    setCategories((prev) => prev.map((c) => (c.id === id ? { ...c, name } : c)));
    showToast('Category renamed');
  }, [showToast]);

  const deleteCategory = useCallback((id: string) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
    showToast('Category deleted');
  }, [showToast]);

  const updatePreferences = useCallback((prefs: Partial<UserPreferences>) => {
    setPreferences((prev) => ({ ...prev, ...prefs }));
  }, []);

  const updateReaderPrefs = useCallback((prefs: Partial<UserPreferences['reader']>) => {
    setPreferences((prev) => ({ ...prev, reader: { ...prev.reader, ...prefs } }));
  }, []);

  const updateNotificationPrefs = useCallback((prefs: Partial<UserPreferences['notifications']>) => {
    setPreferences((prev) => ({ ...prev, notifications: { ...prev.notifications, ...prefs } }));
  }, []);

  const refresh = useCallback(() => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      showToast('Feed updated');
    }, 1200);
  }, [showToast]);

  const value: AppContextValue = {
    currentPage, setCurrentPage,
    selectedArticleId, openArticle, closeArticle,
    articles, sources, notifications, categories, user,
    toggleSave, toggleRead, markAllRead, toggleImportant, addTag, hideArticle,
    addSource, removeSource, toggleSourcePause, toggleSourceNotifications, followDiscoverSource,
    markNotificationRead, markAllNotificationsRead, deleteNotification,
    addCategory, renameCategory, deleteCategory,
    preferences, updatePreferences, updateReaderPrefs, updateNotificationPrefs,
    toasts, showToast, dismissToast,
    addSourceModalOpen, setAddSourceModalOpen,
    isRefreshing, refresh,
    shareArticle, setShareArticle,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
