export type SourceType = 'blog' | 'newsletter' | 'publication' | 'research' | 'case-study' | 'rss';
export type SourceStatus = 'active' | 'paused' | 'needs-attention';
export type MonitoringStatus = 'rss-connected' | 'website-monitoring' | 'checking' | 'error';

export interface Source {
  id: string;
  name: string;
  url: string;
  feedUrl?: string;
  type: SourceType;
  author: string;
  description: string;
  categories: string[];
  status: SourceStatus;
  monitoringStatus: MonitoringStatus;
  lastChecked: string;
  newCount: number;
  notificationsEnabled: boolean;
  monitoringFrequency: string;
  followers?: number;
  logoColor: string;
  initials: string;
}

export interface Article {
  id: string;
  sourceId: string;
  title: string;
  description: string;
  author: string;
  source: string;
  sourceInitials: string;
  sourceColor: string;
  url: string;
  publishedAt: string;
  image?: string;
  category: string;
  tags: string[];
  readingTime: number;
  isRead: boolean;
  isSaved: boolean;
  isImportant: boolean;
  aiSummary: string;
  aiRelevance: number;
  aiKeyPoints: string[];
  aiWhyItMatters: string;
  aiTopics: string[];
  aiDifficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  content: string;
}

export type NotificationType = 'new-content' | 'daily-digest' | 'source-update' | 'system';

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  description: string;
  createdAt: string;
  isRead: boolean;
}

export interface ReaderPreferences {
  theme: 'light' | 'dark' | 'sepia';
  font: 'system' | 'serif' | 'sans-serif';
  fontSize: 'small' | 'medium' | 'large' | 'x-large';
  lineHeight: 'compact' | 'comfortable' | 'relaxed';
  contentWidth: 'narrow' | 'medium' | 'wide';
  readingMode: 'standard' | 'focus';
}

export interface NotificationPreferences {
  dailyDigest: boolean;
  digestTime: string;
  newContent: boolean;
  importantContent: boolean;
  sourceAlerts: boolean;
  frequency: 'immediately' | 'every-few-hours' | 'once-daily';
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'system';
  reader: ReaderPreferences;
  notifications: NotificationPreferences;
  sources: {
    defaultMonitoringFrequency: string;
    defaultCategory: string;
    autoDetectRss: boolean;
  };
  ai: {
    enableSummaries: boolean;
    summaryLength: 'short' | 'medium' | 'detailed';
    relevanceThreshold: number;
  };
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  preferences: UserPreferences;
}

export interface Category {
  id: string;
  name: string;
  color: string;
}

export type Page =
  | 'home'
  | 'digest'
  | 'discover'
  | 'following'
  | 'saved'
  | 'notifications'
  | 'search'
  | 'reader'
  | 'settings';

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}
