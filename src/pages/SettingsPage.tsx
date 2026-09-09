import { useState } from 'react';
import { useApp } from '@/state/AppContext';
import { Button } from '@/components/common/Button';
import {
  User, BookOpen, Bell, Radio, Sparkles, Database,
  Sun, Moon, Monitor, Plus, Pencil, Trash2, Download, Upload,
} from 'lucide-react';
import type { UserPreferences } from '@/types';

type Section = 'account' | 'reading' | 'notifications' | 'sources' | 'ai' | 'data';

const sections: { key: Section; label: string; icon: React.ReactNode }[] = [
  { key: 'account', label: 'Account', icon: <User size={18} /> },
  { key: 'reading', label: 'Reading', icon: <BookOpen size={18} /> },
  { key: 'notifications', label: 'Notifications', icon: <Bell size={18} /> },
  { key: 'sources', label: 'Sources', icon: <Radio size={18} /> },
  { key: 'ai', label: 'AI', icon: <Sparkles size={18} /> },
  { key: 'data', label: 'Data', icon: <Database size={18} /> },
];

export function SettingsPage() {
  const { user, preferences, updatePreferences, updateReaderPrefs, updateNotificationPrefs, showToast, categories, addCategory, renameCategory, deleteCategory } = useApp();
  const [activeSection, setActiveSection] = useState<Section>('account');
  const [newCategory, setNewCategory] = useState('');
  const [editingCat, setEditingCat] = useState<string | null>(null);
  const [editCatName, setEditCatName] = useState('');

  return (
    <div className="max-w-4xl mx-auto px-4 lg:px-6 py-6 pb-20 lg:pb-6">
      <h1 className="text-2xl font-bold text-ink-900 dark:text-ink-100 mb-6">Settings</h1>

      <div className="flex gap-6">
        {/* Section nav */}
        <nav className="hidden md:flex flex-col gap-0.5 w-48 shrink-0">
          {sections.map((s) => (
            <button
              key={s.key}
              onClick={() => setActiveSection(s.key)}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeSection === s.key
                  ? 'bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300'
                  : 'text-ink-600 dark:text-ink-300 hover:bg-ink-50 dark:hover:bg-ink-800'
              }`}
            >
              {s.icon}
              {s.label}
            </button>
          ))}
        </nav>

        {/* Mobile section selector */}
        <div className="md:hidden mb-4 w-full">
          <select
            value={activeSection}
            onChange={(e) => setActiveSection(e.target.value as Section)}
            className="w-full bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-700 rounded-lg px-3 py-2 text-sm"
          >
            {sections.map((s) => (
              <option key={s.key} value={s.key}>{s.label}</option>
            ))}
          </select>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {activeSection === 'account' && (
            <SettingsCard title="Account" icon={<User size={18} />}>
              <Field label="Name">
                <input type="text" defaultValue={user.name} className="settings-input" />
              </Field>
              <Field label="Email">
                <input type="email" defaultValue={user.email} className="settings-input" />
              </Field>
              <Field label="Avatar">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-brand-600 flex items-center justify-center text-white font-semibold">
                    {user.name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <Button variant="outline" size="sm" onClick={() => showToast('Avatar upload coming soon', 'info')}>Upload new</Button>
                </div>
              </Field>
              <div className="pt-2">
                <h3 className="text-sm font-semibold text-ink-700 dark:text-ink-200 mb-3">Appearance</h3>
                <div className="grid grid-cols-3 gap-2">
                  {([
                    { key: 'light', icon: <Sun size={15} />, label: 'Light' },
                    { key: 'dark', icon: <Moon size={15} />, label: 'Dark' },
                    { key: 'system', icon: <Monitor size={15} />, label: 'System' },
                  ] as const).map((opt) => (
                    <button
                      key={opt.key}
                      onClick={() => updatePreferences({ theme: opt.key })}
                      className={`flex flex-col items-center gap-1.5 py-2.5 rounded-lg border text-xs font-medium transition-all ${
                        preferences.theme === opt.key
                          ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-300'
                          : 'border-ink-200 dark:border-ink-700 text-ink-600 dark:text-ink-400 hover:bg-ink-50 dark:hover:bg-ink-800'
                      }`}
                    >
                      {opt.icon}
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </SettingsCard>
          )}

          {activeSection === 'reading' && (
            <SettingsCard title="Reading" icon={<BookOpen size={18} />}>
              <Field label="Theme">
                <div className="grid grid-cols-3 gap-2">
                  {(['light', 'dark', 'sepia'] as const).map((t) => (
                    <button key={t} onClick={() => updateReaderPrefs({ theme: t })} className={`py-2 rounded-lg border text-xs font-medium capitalize transition-all ${preferences.reader.theme === t ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-300' : 'border-ink-200 dark:border-ink-700 hover:bg-ink-50 dark:hover:bg-ink-800'}`}>{t}</button>
                  ))}
                </div>
              </Field>
              <Field label="Font">
                <div className="grid grid-cols-3 gap-2">
                  {(['system', 'serif', 'sans-serif'] as const).map((f) => (
                    <button key={f} onClick={() => updateReaderPrefs({ font: f })} className={`py-2 rounded-lg border text-xs font-medium capitalize transition-all ${preferences.reader.font === f ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-300' : 'border-ink-200 dark:border-ink-700 hover:bg-ink-50 dark:hover:bg-ink-800'}`}>{f}</button>
                  ))}
                </div>
              </Field>
              <Field label="Font Size">
                <div className="grid grid-cols-4 gap-2">
                  {(['small', 'medium', 'large', 'x-large'] as const).map((s) => (
                    <button key={s} onClick={() => updateReaderPrefs({ fontSize: s })} className={`py-2 rounded-lg border text-sm font-medium capitalize transition-all ${preferences.reader.fontSize === s ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-300' : 'border-ink-200 dark:border-ink-700 hover:bg-ink-50 dark:hover:bg-ink-800'}`}>{s}</button>
                  ))}
                </div>
              </Field>
              <Field label="Line Height">
                <div className="grid grid-cols-3 gap-2">
                  {(['compact', 'comfortable', 'relaxed'] as const).map((l) => (
                    <button key={l} onClick={() => updateReaderPrefs({ lineHeight: l })} className={`py-2 rounded-lg border text-xs font-medium capitalize transition-all ${preferences.reader.lineHeight === l ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-300' : 'border-ink-200 dark:border-ink-700 hover:bg-ink-50 dark:hover:bg-ink-800'}`}>{l}</button>
                  ))}
                </div>
              </Field>
              <Field label="Content Width">
                <div className="grid grid-cols-3 gap-2">
                  {(['narrow', 'medium', 'wide'] as const).map((w) => (
                    <button key={w} onClick={() => updateReaderPrefs({ contentWidth: w })} className={`py-2 rounded-lg border text-xs font-medium capitalize transition-all ${preferences.reader.contentWidth === w ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-300' : 'border-ink-200 dark:border-ink-700 hover:bg-ink-50 dark:hover:bg-ink-800'}`}>{w}</button>
                  ))}
                </div>
              </Field>
              <Field label="Reading Mode">
                <div className="grid grid-cols-2 gap-2">
                  {(['standard', 'focus'] as const).map((m) => (
                    <button key={m} onClick={() => updateReaderPrefs({ readingMode: m })} className={`py-2 rounded-lg border text-xs font-medium capitalize transition-all ${preferences.reader.readingMode === m ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-300' : 'border-ink-200 dark:border-ink-700 hover:bg-ink-50 dark:hover:bg-ink-800'}`}>{m}</button>
                  ))}
                </div>
              </Field>
            </SettingsCard>
          )}

          {activeSection === 'notifications' && (
            <SettingsCard title="Notifications" icon={<Bell size={18} />}>
              <ToggleField label="Daily digest" desc="Receive a daily summary of new content" value={preferences.notifications.dailyDigest} onChange={(v) => updateNotificationPrefs({ dailyDigest: v })} />
              <Field label="Digest time">
                <input type="time" defaultValue="09:00" className="settings-input max-w-[120px]" onChange={(e) => updateNotificationPrefs({ digestTime: `${e.target.value} AM` })} />
              </Field>
              <ToggleField label="New content notifications" desc="Get notified when new content is detected" value={preferences.notifications.newContent} onChange={(v) => updateNotificationPrefs({ newContent: v })} />
              <ToggleField label="Important content" desc="Only notify about highly relevant articles" value={preferences.notifications.importantContent} onChange={(v) => updateNotificationPrefs({ importantContent: v })} />
              <ToggleField label="Source alerts" desc="Get notified about source connection issues" value={preferences.notifications.sourceAlerts} onChange={(v) => updateNotificationPrefs({ sourceAlerts: v })} />
              <Field label="Notification frequency">
                <div className="grid grid-cols-3 gap-2">
                  {([
                    { key: 'immediately', label: 'Immediately' },
                    { key: 'every-few-hours', label: 'Every few hours' },
                    { key: 'once-daily', label: 'Once daily' },
                  ] as const).map((f) => (
                    <button key={f.key} onClick={() => updateNotificationPrefs({ frequency: f.key })} className={`py-2 rounded-lg border text-xs font-medium transition-all ${preferences.notifications.frequency === f.key ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-300' : 'border-ink-200 dark:border-ink-700 hover:bg-ink-50 dark:hover:bg-ink-800'}`}>{f.label}</button>
                  ))}
                </div>
              </Field>
            </SettingsCard>
          )}

          {activeSection === 'sources' && (
            <SettingsCard title="Sources" icon={<Radio size={18} />}>
              <Field label="Default monitoring frequency">
                <select className="settings-input" value={preferences.sources.defaultMonitoringFrequency} onChange={(e) => updatePreferences({ sources: { ...preferences.sources, defaultMonitoringFrequency: e.target.value } })}>
                  <option>Every 12 hours</option>
                  <option>Every 24 hours</option>
                  <option>Every 48 hours</option>
                  <option>Weekly</option>
                </select>
              </Field>
              <Field label="Default category">
                <select className="settings-input" value={preferences.sources.defaultCategory} onChange={(e) => updatePreferences({ sources: { ...preferences.sources, defaultCategory: e.target.value } })}>
                  {categories.map((c) => <option key={c.id}>{c.name}</option>)}
                </select>
              </Field>
              <ToggleField label="Auto-detect RSS" desc="Automatically detect RSS feeds when adding sources" value={preferences.sources.autoDetectRss} onChange={(v) => updatePreferences({ sources: { ...preferences.sources, autoDetectRss: v } })} />

              <div className="pt-4 border-t border-ink-100 dark:border-ink-800">
                <h3 className="text-sm font-semibold text-ink-700 dark:text-ink-200 mb-3">Categories</h3>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <div key={cat.id} className="flex items-center gap-2">
                      {editingCat === cat.id ? (
                        <>
                          <input type="text" value={editCatName} onChange={(e) => setEditCatName(e.target.value)} className="settings-input flex-1" autoFocus />
                          <Button size="sm" onClick={() => { renameCategory(cat.id, editCatName); setEditingCat(null); }}>Save</Button>
                        </>
                      ) : (
                        <>
                          <span className="w-2 h-2 rounded-full bg-brand-400" />
                          <span className="text-sm text-ink-700 dark:text-ink-200 flex-1">{cat.name}</span>
                          <button onClick={() => { setEditingCat(cat.id); setEditCatName(cat.name); }} className="p-1.5 rounded-lg text-ink-400 hover:bg-ink-100 dark:hover:bg-ink-800"><Pencil size={14} /></button>
                          <button onClick={() => deleteCategory(cat.id)} className="p-1.5 rounded-lg text-ink-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600"><Trash2 size={14} /></button>
                        </>
                      )}
                    </div>
                  ))}
                </div>
                <div className="flex gap-2 mt-3">
                  <input type="text" value={newCategory} onChange={(e) => setNewCategory(e.target.value)} placeholder="New category name" className="settings-input flex-1" onKeyDown={(e) => { if (e.key === 'Enter' && newCategory.trim()) { addCategory(newCategory); setNewCategory(''); } }} />
                  <Button size="sm" onClick={() => { if (newCategory.trim()) { addCategory(newCategory); setNewCategory(''); } }}>
                    <Plus size={14} /> Add
                  </Button>
                </div>
              </div>
            </SettingsCard>
          )}

          {activeSection === 'ai' && (
            <SettingsCard title="AI" icon={<Sparkles size={18} />}>
              <ToggleField label="Enable AI summaries" desc="Generate AI summaries for new articles" value={preferences.ai.enableSummaries} onChange={(v) => updatePreferences({ ai: { ...preferences.ai, enableSummaries: v } })} />
              <Field label="Summary length">
                <div className="grid grid-cols-3 gap-2">
                  {(['short', 'medium', 'detailed'] as const).map((l) => (
                    <button key={l} onClick={() => updatePreferences({ ai: { ...preferences.ai, summaryLength: l } })} className={`py-2 rounded-lg border text-xs font-medium capitalize transition-all ${preferences.ai.summaryLength === l ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-300' : 'border-ink-200 dark:border-ink-700 hover:bg-ink-50 dark:hover:bg-ink-800'}`}>{l}</button>
                  ))}
                </div>
              </Field>
              <Field label={`AI relevance threshold: ${preferences.ai.relevanceThreshold}%`}>
                <input type="range" min="0" max="100" value={preferences.ai.relevanceThreshold} onChange={(e) => updatePreferences({ ai: { ...preferences.ai, relevanceThreshold: parseInt(e.target.value) } })} className="w-full accent-brand-600" />
              </Field>
            </SettingsCard>
          )}

          {activeSection === 'data' && (
            <SettingsCard title="Data" icon={<Database size={18} />}>
              <div className="space-y-3">
                <Button variant="outline" onClick={() => showToast('Exporting data...', 'info')} className="w-full justify-start">
                  <Download size={16} /> Export data
                </Button>
                <Button variant="outline" onClick={() => showToast('Import coming soon', 'info')} className="w-full justify-start">
                  <Upload size={16} /> Import data
                </Button>
                <div className="pt-3 border-t border-ink-100 dark:border-ink-800">
                  <Button variant="outline" onClick={() => showToast('Read history cleared', 'info')} className="w-full justify-start text-amber-600 border-amber-200 dark:border-amber-800">
                    Clear read history
                  </Button>
                  <Button variant="outline" onClick={() => showToast('Saved articles cleared', 'info')} className="w-full justify-start text-amber-600 border-amber-200 dark:border-amber-800 mt-2">
                    Delete saved articles
                  </Button>
                </div>
                <div className="pt-3 border-t border-ink-100 dark:border-ink-800">
                  <Button variant="danger" onClick={() => showToast('Account deletion requires confirmation', 'error')} className="w-full">
                    Delete account
                  </Button>
                </div>
              </div>
            </SettingsCard>
          )}
        </div>
      </div>
    </div>
  );
}

function SettingsCard({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="bg-white dark:bg-ink-900 rounded-xl border border-ink-100 dark:border-ink-800 p-5">
      <div className="flex items-center gap-2 mb-5">
        <span className="text-ink-500 dark:text-ink-400">{icon}</span>
        <h2 className="text-lg font-semibold text-ink-900 dark:text-ink-100">{title}</h2>
      </div>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-medium text-ink-700 dark:text-ink-200 mb-1.5">{label}</label>
      {children}
    </div>
  );
}

function ToggleField({ label, desc, value, onChange }: { label: string; desc: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <div className="text-sm font-medium text-ink-700 dark:text-ink-200">{label}</div>
        <div className="text-xs text-ink-500 dark:text-ink-400">{desc}</div>
      </div>
      <button
        onClick={() => onChange(!value)}
        className={`relative w-11 h-6 rounded-full transition-colors ${value ? 'bg-brand-600' : 'bg-ink-200 dark:bg-ink-700'}`}
        role="switch"
        aria-checked={value}
      >
        <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${value ? 'translate-x-5' : ''}`} />
      </button>
    </div>
  );
}
