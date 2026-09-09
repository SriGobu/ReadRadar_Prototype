import { useState } from 'react';
import { Modal } from '@/components/common/Modal';
import { Button } from '@/components/common/Button';
import { Badge } from '@/components/common/Badge';
import { useApp } from '@/state/AppContext';
import type { Source } from '@/types';
import {
  Link2, Loader2, CheckCircle2, AlertCircle, XCircle, Rss, Globe,
  Radar, Sparkles,
} from 'lucide-react';

type DetectionState = 'empty' | 'detecting' | 'found' | 'rss-available' | 'rss-unavailable' | 'website-monitoring' | 'unsupported' | 'invalid-url' | 'already-followed' | 'success';

const mockDetection: Record<string, { name: string; author: string; category: string; type: string; state: DetectionState }> = {
  'https://medium.com/@username': { name: 'Medium', author: 'John Doe', category: 'Software Engineering', type: 'blog', state: 'rss-available' },
  'https://martinfowler.com': { name: 'Martin Fowler', author: 'Martin Fowler', category: 'Architecture', type: 'blog', state: 'rss-available' },
  'https://blog.bytebytego.com': { name: 'Bytebytego', author: 'Alex Xu', category: 'System Design', type: 'newsletter', state: 'rss-available' },
};

export function AddSourceModal() {
  const { addSourceModalOpen, setAddSourceModalOpen, addSource, sources, showToast } = useApp();
  const [url, setUrl] = useState('');
  const [state, setState] = useState<DetectionState>('empty');
  const [detected, setDetected] = useState<{ name: string; author: string; category: string; type: string } | null>(null);

  const reset = () => {
    setUrl('');
    setState('empty');
    setDetected(null);
  };

  const handleClose = () => {
    setAddSourceModalOpen(false);
    setTimeout(reset, 200);
  };

  const handleDetect = () => {
    if (!url || !url.match(/^https?:\/\/.+/)) {
      setState('invalid-url');
      return;
    }

    setState('detecting');
    setTimeout(() => {
      const known = mockDetection[url];
      if (known) {
        if (sources.some((s) => s.url === url)) {
          setState('already-followed');
          return;
        }
        setDetected({ name: known.name, author: known.author, category: known.category, type: known.type });
        setState(known.state);
      } else if (url.includes('twitter') || url.includes('facebook') || url.includes('instagram')) {
        setState('unsupported');
      } else {
        setState('website-monitoring');
        setDetected({ name: new URL(url).hostname.replace('www.', ''), author: 'Unknown', category: 'Software Engineering', type: 'blog' });
      }
    }, 1800);
  };

  const handleStartMonitoring = () => {
    if (!detected) return;
    const newSource: Source = {
      id: `src-${Date.now()}`,
      name: detected.name,
      url,
      feedUrl: state === 'rss-available' ? `${url}/feed` : undefined,
      type: detected.type as Source['type'],
      author: detected.author,
      description: `${detected.name} — monitored content source.`,
      categories: [detected.category],
      status: 'active',
      monitoringStatus: state === 'rss-available' ? 'rss-connected' : 'website-monitoring',
      lastChecked: 'Just now',
      newCount: 0,
      notificationsEnabled: true,
      monitoringFrequency: 'Every 24 hours',
      followers: 0,
      logoColor: 'bg-brand-600',
      initials: detected.name.slice(0, 2).toUpperCase(),
    };
    addSource(newSource);
    setState('success');
    setTimeout(() => {
      handleClose();
    }, 1500);
  };

  return (
    <Modal open={addSourceModalOpen} onClose={handleClose} size="md">
      <div className="space-y-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-brand-600 flex items-center justify-center">
            <Radar size={20} className="text-white" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-ink-900 dark:text-ink-100">Add something to your radar</h2>
            <p className="text-sm text-ink-500 dark:text-ink-400">Paste a URL and we'll handle the rest.</p>
          </div>
        </div>

        {(state === 'empty' || state === 'invalid-url') && (
          <div className="space-y-3">
            <div className="relative">
              <Link2 size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
              <input
                type="text"
                value={url}
                onChange={(e) => { setUrl(e.target.value); setState('empty'); }}
                onKeyDown={(e) => e.key === 'Enter' && handleDetect()}
                placeholder="https://medium.com/@username"
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-ink-200 dark:border-ink-700 bg-white dark:bg-ink-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                autoFocus
              />
            </div>
            {state === 'invalid-url' && (
              <div className="flex items-center gap-2 text-sm text-red-600">
                <XCircle size={16} />
                Please enter a valid URL starting with http:// or https://
              </div>
            )}
            <Button onClick={handleDetect} className="w-full" size="lg">
              <Sparkles size={16} />
              Detect Source
            </Button>
            <p className="text-xs text-center text-ink-400 dark:text-ink-500">
              Works with blogs, newsletters, publications, RSS feeds, and more.
            </p>
          </div>
        )}

        {state === 'detecting' && (
          <div className="flex flex-col items-center justify-center py-8">
            <Loader2 size={32} className="animate-spin text-brand-600 mb-3" />
            <p className="text-sm font-medium text-ink-700 dark:text-ink-200">Detecting source...</p>
            <p className="text-xs text-ink-400 dark:text-ink-500 mt-1">Checking for RSS feeds and content patterns</p>
          </div>
        )}

        {(state === 'rss-available' || state === 'website-monitoring' || state === 'rss-unavailable') && detected && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-brand-600">
              <CheckCircle2 size={18} />
              Source Found
            </div>

            <div className="bg-ink-50 dark:bg-ink-800/50 rounded-xl p-4 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-brand-600 flex items-center justify-center text-white font-semibold text-sm">
                  {detected.name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <div className="font-semibold text-ink-900 dark:text-ink-100">{detected.name}</div>
                  <div className="text-xs text-ink-500 dark:text-ink-400">{detected.author}</div>
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <DetailRow label="Category" value={detected.category} />
                <DetailRow label="URL" value={url} />
                <DetailRow label="Monitoring" value="Every 24 hours" />
                <DetailRow label="Notification" value="Daily digest" />
              </div>

              <div className="flex items-center gap-2 pt-1">
                {state === 'rss-available' && (
                  <Badge variant="brand"><Rss size={11} /> RSS feed available</Badge>
                )}
                {state === 'website-monitoring' && (
                  <Badge variant="blue"><Globe size={11} /> Website monitoring</Badge>
                )}
                {state === 'rss-unavailable' && (
                  <Badge variant="amber"><AlertCircle size={11} /> RSS unavailable — using web monitoring</Badge>
                )}
              </div>
            </div>

            <div className="flex gap-2">
              <Button onClick={handleStartMonitoring} className="flex-1">
                Start Monitoring
              </Button>
              <Button variant="outline" onClick={handleClose}>Cancel</Button>
            </div>
          </div>
        )}

        {state === 'already-followed' && (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div className="w-12 h-12 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center mb-3">
              <AlertCircle size={24} className="text-amber-600" />
            </div>
            <p className="text-sm font-semibold text-ink-800 dark:text-ink-100">Already following this source</p>
            <p className="text-xs text-ink-500 dark:text-ink-400 mt-1 mb-4">You're already monitoring this URL.</p>
            <Button variant="outline" onClick={handleClose}>Close</Button>
          </div>
        )}

        {state === 'unsupported' && (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center mb-3">
              <XCircle size={24} className="text-red-600" />
            </div>
            <p className="text-sm font-semibold text-ink-800 dark:text-ink-100">Unsupported source</p>
            <p className="text-xs text-ink-500 dark:text-ink-400 mt-1 mb-4">Social media profiles can't be monitored yet. Try a blog, newsletter, or publication URL.</p>
            <div className="flex gap-2">
              <Button onClick={reset}>Try another URL</Button>
              <Button variant="outline" onClick={() => showToast('Manual add coming soon', 'info')}>Add manually</Button>
            </div>
          </div>
        )}

        {state === 'success' && (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div className="w-12 h-12 rounded-full bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center mb-3">
              <CheckCircle2 size={24} className="text-brand-600" />
            </div>
            <p className="text-sm font-semibold text-ink-800 dark:text-ink-100">Source added successfully!</p>
            <p className="text-xs text-ink-500 dark:text-ink-400 mt-1">ReadRadar is now monitoring this source.</p>
          </div>
        )}
      </div>
    </Modal>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-ink-500 dark:text-ink-400">{label}</span>
      <span className="font-medium text-ink-800 dark:text-ink-200 truncate ml-2 max-w-[200px]">{value}</span>
    </div>
  );
}
