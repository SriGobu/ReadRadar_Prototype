import { useState } from 'react';
import { Modal } from '@/components/common/Modal';
import { useApp } from '@/state/AppContext';
import type { Article } from '@/types';
import { Copy, Check, Mail, Linkedin, Twitter, MessageCircle, Share2 } from 'lucide-react';

interface ShareModalProps {
  article: Article | null;
  onClose: () => void;
}

export function ShareModal({ article, onClose }: ShareModalProps) {
  const { showToast } = useApp();
  const [copied, setCopied] = useState(false);

  if (!article) return null;

  const handleCopy = () => {
    navigator.clipboard?.writeText(article.url).catch(() => {});
    setCopied(true);
    showToast('Link copied');
    setTimeout(() => setCopied(false), 2000);
  };

  const options = [
    { label: 'Email', icon: <Mail size={18} />, action: () => { showToast('Opening email...', 'info'); } },
    { label: 'LinkedIn', icon: <Linkedin size={18} />, action: () => { showToast('Opening LinkedIn...', 'info'); } },
    { label: 'X', icon: <Twitter size={18} />, action: () => { showToast('Opening X...', 'info'); } },
    { label: 'WhatsApp', icon: <MessageCircle size={18} />, action: () => { showToast('Opening WhatsApp...', 'info'); } },
  ];

  return (
    <Modal open={!!article} onClose={onClose} title="Share article" size="sm">
      <div className="space-y-4">
        <div className="flex items-center gap-2 bg-ink-50 dark:bg-ink-800 rounded-lg p-3">
          <span className="text-sm text-ink-600 dark:text-ink-300 flex-1 truncate">{article.url}</span>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-600 text-white text-sm font-medium hover:bg-brand-700 transition-colors shrink-0"
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {options.map((opt) => (
            <button
              key={opt.label}
              onClick={opt.action}
              className="flex flex-col items-center gap-2 p-3 rounded-xl border border-ink-100 dark:border-ink-800 hover:bg-ink-50 dark:hover:bg-ink-800 transition-colors"
            >
              <span className="w-10 h-10 rounded-full bg-ink-100 dark:bg-ink-800 flex items-center justify-center text-ink-600 dark:text-ink-300">
                {opt.icon}
              </span>
              <span className="text-xs text-ink-600 dark:text-ink-400">{opt.label}</span>
            </button>
          ))}
        </div>

        <button
          onClick={() => {
            if (navigator.share) {
              navigator.share({ title: article.title, url: article.url }).catch(() => {});
            } else {
              showToast('System share not available', 'info');
            }
          }}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg border border-ink-200 dark:border-ink-700 text-sm font-medium text-ink-700 dark:text-ink-200 hover:bg-ink-50 dark:hover:bg-ink-800 transition-colors"
        >
          <Share2 size={16} />
          Share via system
        </button>
      </div>
    </Modal>
  );
}
