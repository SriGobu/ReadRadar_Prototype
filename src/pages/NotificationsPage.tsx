import { useApp } from '@/state/AppContext';
import { Button } from '@/components/common/Button';
import { EmptyState } from '@/components/common/EmptyState';
import {
  Bell, FileText, Newspaper, Radio, AlertCircle, CheckCircle2,
  Trash2, Check,
} from 'lucide-react';
import type { NotificationType } from '@/types';

const typeConfig: Record<NotificationType, { icon: React.ReactNode; color: string; bg: string }> = {
  'new-content': { icon: <FileText size={18} />, color: 'text-brand-600', bg: 'bg-brand-100 dark:bg-brand-900/30' },
  'daily-digest': { icon: <Newspaper size={18} />, color: 'text-accent-600', bg: 'bg-accent-100 dark:bg-accent-900/30' },
  'source-update': { icon: <Radio size={18} />, color: 'text-blue-600', bg: 'bg-blue-100 dark:bg-blue-900/30' },
  'system': { icon: <AlertCircle size={18} />, color: 'text-amber-600', bg: 'bg-amber-100 dark:bg-amber-900/30' },
};

export function NotificationsPage() {
  const { notifications, markNotificationRead, markAllNotificationsRead, deleteNotification } = useApp();
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <div className="max-w-2xl mx-auto px-4 lg:px-6 py-6 pb-20 lg:pb-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-ink-900 dark:text-ink-100">Notifications</h1>
          <p className="text-sm text-ink-500 dark:text-ink-400 mt-1">
            {unreadCount > 0 ? `${unreadCount} unread` : "You're all caught up."}
          </p>
        </div>
        {notifications.length > 0 && unreadCount > 0 && (
          <Button variant="outline" size="sm" onClick={markAllNotificationsRead}>
            <Check size={15} />
            Mark all read
          </Button>
        )}
      </div>

      {notifications.length === 0 ? (
        <EmptyState
          icon={<Bell size={28} />}
          title="You're all caught up"
          message="No notifications right now. New content and alerts will appear here."
        />
      ) : (
        <div className="space-y-2">
          {notifications.map((n) => {
            const config = typeConfig[n.type];
            return (
              <div
                key={n.id}
                className={`flex items-start gap-3 bg-white dark:bg-ink-900 rounded-xl border p-4 transition-all ${
                  n.isRead ? 'border-ink-100 dark:border-ink-800 opacity-70' : 'border-brand-200 dark:border-brand-800'
                }`}
              >
                <div className={`w-9 h-9 rounded-lg ${config.bg} flex items-center justify-center ${config.color} shrink-0`}>
                  {config.icon}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-semibold text-ink-900 dark:text-ink-100">{n.title}</h3>
                    {!n.isRead && <span className="w-2 h-2 rounded-full bg-brand-500 shrink-0" />}
                  </div>
                  <p className="text-sm text-ink-600 dark:text-ink-400 mt-0.5">{n.description}</p>
                  <p className="text-xs text-ink-400 dark:text-ink-500 mt-1">{n.createdAt}</p>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  {!n.isRead && (
                    <button
                      onClick={() => markNotificationRead(n.id)}
                      className="p-1.5 rounded-lg text-ink-400 hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors"
                      aria-label="Mark as read"
                    >
                      <CheckCircle2 size={16} />
                    </button>
                  )}
                  <button
                    onClick={() => deleteNotification(n.id)}
                    className="p-1.5 rounded-lg text-ink-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 transition-colors"
                    aria-label="Delete"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
