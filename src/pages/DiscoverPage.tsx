import { useApp } from '@/state/AppContext';
import { Button } from '@/components/common/Button';
import { Badge } from '@/components/common/Badge';
import { Avatar } from '@/components/common/Avatar';
import { discoverSources } from '@/data/mockData';
import type { Source } from '@/types';
import { Compass, Users, FileText, Newspaper, Microscope, BookOpen, Plus } from 'lucide-react';

const sections = [
  { title: 'Trending in Software Engineering', icon: <Users size={16} className="text-brand-600" />, filter: 'Software Engineering' },
  { title: 'Popular AI Sources', icon: <FileText size={16} className="text-accent-600" />, filter: 'AI & ML' },
  { title: 'Recommended Developers', icon: <Users size={16} className="text-blue-600" />, filter: 'Frontend' },
  { title: 'Popular Newsletters', icon: <Newspaper size={16} className="text-purple-600" />, filter: 'Software Engineering' },
  { title: 'Case Studies', icon: <BookOpen size={16} className="text-amber-600" />, filter: 'Case Studies' },
  { title: 'Research', icon: <Microscope size={16} className="text-indigo-600" />, filter: 'Research' },
];

export function DiscoverPage() {
  const { sources, followDiscoverSource, setAddSourceModalOpen } = useApp();

  const isFollowing = (name: string) => sources.some((s) => s.name === name);

  const handleFollow = (ds: typeof discoverSources[0]) => {
    if (isFollowing(ds.name)) return;
    const newSource: Source = {
      id: `src-${Date.now()}`,
      name: ds.name,
      url: `https://${ds.name.toLowerCase().replace(/\s/g, '')}.com`,
      feedUrl: `https://${ds.name.toLowerCase().replace(/\s/g, '')}.com/feed`,
      type: ds.type as Source['type'],
      author: ds.author,
      description: ds.description,
      categories: [ds.category],
      status: 'active',
      monitoringStatus: 'rss-connected',
      lastChecked: 'Just now',
      newCount: 0,
      notificationsEnabled: true,
      monitoringFrequency: 'Every 24 hours',
      followers: ds.followers,
      logoColor: ds.logoColor,
      initials: ds.initials,
    };
    followDiscoverSource(newSource);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 lg:px-6 py-6 pb-20 lg:pb-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-ink-900 dark:text-ink-100">Discover</h1>
          <p className="text-sm text-ink-500 dark:text-ink-400 mt-1">Find new sources to add to your radar.</p>
        </div>
        <Button variant="outline" onClick={() => setAddSourceModalOpen(true)}>
          <Plus size={16} />
          Add by URL
        </Button>
      </div>

      {sections.map((section) => {
        const sectionSources = discoverSources.filter((s) => s.category === section.filter);
        if (sectionSources.length === 0) return null;

        return (
          <div key={section.title} className="mb-8">
            <div className="flex items-center gap-2 mb-3">
              {section.icon}
              <h2 className="text-base font-bold text-ink-900 dark:text-ink-100">{section.title}</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {sectionSources.map((ds) => {
                const following = isFollowing(ds.name);
                return (
                  <div key={ds.id} className="bg-white dark:bg-ink-900 rounded-xl border border-ink-100 dark:border-ink-800 p-4 hover:shadow-card transition-shadow">
                    <div className="flex items-start gap-3">
                      <Avatar initials={ds.initials} color={ds.logoColor} size="md" />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-ink-900 dark:text-ink-100">{ds.name}</h3>
                        <p className="text-xs text-ink-500 dark:text-ink-400 mb-2">{ds.author}</p>
                        <p className="text-sm text-ink-600 dark:text-ink-400 mb-3 line-clamp-2">{ds.description}</p>
                        <div className="flex items-center gap-2">
                          <Badge variant="default">{ds.category}</Badge>
                          <span className="text-xs text-ink-400 dark:text-ink-500">
                            {ds.followers.toLocaleString()} readers
                          </span>
                        </div>
                      </div>
                    </div>
                    <Button
                      variant={following ? 'secondary' : 'primary'}
                      size="sm"
                      className="w-full mt-3"
                      disabled={following}
                      onClick={() => handleFollow(ds)}
                    >
                      {following ? 'Following' : 'Follow'}
                    </Button>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      {/* Suggested sources */}
      <div className="bg-gradient-to-br from-brand-50 to-accent-50 dark:from-brand-900/20 dark:to-accent-900/20 rounded-2xl p-5 border border-brand-100 dark:border-brand-800/50">
        <div className="flex items-center gap-2 mb-2">
          <Compass size={18} className="text-brand-600" />
          <h2 className="text-base font-bold text-ink-900 dark:text-ink-100">Can't find what you're looking for?</h2>
        </div>
        <p className="text-sm text-ink-600 dark:text-ink-300 mb-4">Paste any URL and ReadRadar will detect and monitor it for you.</p>
        <Button onClick={() => setAddSourceModalOpen(true)}>
          <Plus size={16} />
          Add a source by URL
        </Button>
      </div>
    </div>
  );
}
