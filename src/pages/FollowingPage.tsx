import { useApp } from '@/state/AppContext';
import { Button } from '@/components/common/Button';
import { Badge } from '@/components/common/Badge';
import { Avatar } from '@/components/common/Avatar';
import { Dropdown } from '@/components/common/Dropdown';
import { EmptyState } from '@/components/common/EmptyState';
import { SourcesSkeleton } from '@/components/common/LoadingState';
import {
  Plus, MoreHorizontal, ExternalLink, Pause, Play, Bell, BellOff,
  Trash2, Pencil, Radio, AlertCircle,
} from 'lucide-react';

export function FollowingPage() {
  const { sources, setAddSourceModalOpen, removeSource, toggleSourcePause, toggleSourceNotifications, showToast } = useApp();

  const activeCount = sources.filter((s) => s.status === 'active').length;
  const needsAttention = sources.filter((s) => s.status === 'needs-attention').length;
  const categoryCount = new Set(sources.flatMap((s) => s.categories)).size;

  const stats = [
    { label: 'Sources', value: sources.length },
    { label: 'Categories', value: categoryCount },
    { label: 'Active', value: activeCount },
    { label: 'Needs Attention', value: needsAttention },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 lg:px-6 py-6 pb-20 lg:pb-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-ink-900 dark:text-ink-100">Your Sources</h1>
          <p className="text-sm text-ink-500 dark:text-ink-400 mt-1">Manage everything on your radar.</p>
        </div>
        <Button onClick={() => setAddSourceModalOpen(true)}>
          <Plus size={16} />
          Add Source
        </Button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white dark:bg-ink-900 rounded-xl border border-ink-100 dark:border-ink-800 p-4">
            <div className="text-xs font-medium text-ink-500 dark:text-ink-400 uppercase tracking-wider mb-1">{stat.label}</div>
            <div className="text-2xl font-bold text-ink-900 dark:text-ink-100">{stat.value}</div>
          </div>
        ))}
      </div>

      {sources.length === 0 ? (
        <EmptyState
          icon={<Radio size={28} />}
          title="You haven't added anything to your radar yet"
          message="Add a blog, newsletter, or publication URL and ReadRadar will monitor it for new content."
          actionLabel="Add your first source"
          onAction={() => setAddSourceModalOpen(true)}
        />
      ) : (
        <div className="space-y-3">
          {sources.map((source) => (
            <div key={source.id} className="bg-white dark:bg-ink-900 rounded-xl border border-ink-100 dark:border-ink-800 p-4 hover:shadow-card transition-shadow">
              <div className="flex items-start gap-3">
                <Avatar initials={source.initials} color={source.logoColor} size="md" />

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-ink-900 dark:text-ink-100 truncate">{source.name}</h3>
                    {source.status === 'paused' && <Badge variant="default">Paused</Badge>}
                    {source.status === 'needs-attention' && <Badge variant="red"><AlertCircle size={11} /> Needs attention</Badge>}
                  </div>

                  <p className="text-xs text-ink-500 dark:text-ink-400 mb-2">{source.url}</p>

                  <div className="flex items-center gap-3 flex-wrap text-xs text-ink-500 dark:text-ink-400">
                    <span className="inline-flex items-center gap-1">
                      {source.monitoringStatus === 'rss-connected' ? <Radio size={12} className="text-brand-600" /> : <AlertCircle size={12} className="text-amber-500" />}
                      {source.monitoringStatus === 'rss-connected' ? 'RSS Connected' : source.monitoringStatus === 'error' ? 'Connection error' : 'Web monitoring'}
                    </span>
                    <span>·</span>
                    <span>Last checked: {source.lastChecked}</span>
                    {source.newCount > 0 && (
                      <>
                        <span>·</span>
                        <span className="text-brand-600 font-medium">{source.newCount} new</span>
                      </>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5 mt-2">
                    {source.categories.slice(0, 3).map((cat) => (
                      <Badge key={cat} variant="default">{cat}</Badge>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => toggleSourceNotifications(source.id)}
                    className="p-2 rounded-lg text-ink-400 hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors"
                    aria-label="Toggle notifications"
                  >
                    {source.notificationsEnabled ? <Bell size={16} className="text-brand-600" /> : <BellOff size={16} />}
                  </button>
                  <Dropdown
                    trigger={
                      <span className="p-2 rounded-lg text-ink-400 hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors">
                        <MoreHorizontal size={18} />
                      </span>
                    }
                    items={[
                      { label: 'Open', icon: <ExternalLink size={15} />, onClick: () => window.open(source.url, '_blank') },
                      { label: 'Edit', icon: <Pencil size={15} />, onClick: () => showToast('Edit source coming soon', 'info') },
                      { label: source.status === 'paused' ? 'Resume monitoring' : 'Pause monitoring', icon: source.status === 'paused' ? <Play size={15} /> : <Pause size={15} />, onClick: () => toggleSourcePause(source.id) },
                      { label: source.notificationsEnabled ? 'Disable notifications' : 'Enable notifications', icon: source.notificationsEnabled ? <BellOff size={15} /> : <Bell size={15} />, onClick: () => toggleSourceNotifications(source.id) },
                      { divider: true },
                      { label: 'Unfollow', icon: <Trash2 size={15} />, danger: true, onClick: () => removeSource(source.id) },
                    ]}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
