import { useCallback, useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import { PageHeader } from './AppShell';
import { Alert, Badge, Button, Card, ConfirmDialog, Icon, cx } from '../ui';
import { deleteHistoryItem, getHistoryItem, listHistory, TYPE_LABELS } from '../../lib/app/history';

const TYPE_ICON = { script: 'script', ad: 'megaphone', video_prompt: 'clapper' };
const FILTERS = [{ id: 'all', label: 'All' }, { id: 'script', label: 'Scripts' }, { id: 'ad', label: 'Ads' }, { id: 'video_prompt', label: 'Video prompts' }];

function when(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const mins = Math.round((Date.now() - d.getTime()) / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins} min ago`;
  if (mins < 60 * 24) return `${Math.round(mins / 60)} h ago`;
  return d.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: d.getFullYear() === new Date().getFullYear() ? undefined : 'numeric' });
}

/** "My scripts": every past script, ad and prompt set, newest first. */
export default function HistoryStudio({ active, onOpen, refreshKey }) {
  const [items, setItems] = useState(null);
  const [error, setError] = useState('');
  const [unavailable, setUnavailable] = useState(false);
  const [filter, setFilter] = useState('all');
  const [busy, setBusy] = useState(null);

  const load = useCallback(async () => {
    setError('');
    try {
      setItems(await listHistory());
      setUnavailable(false);
    } catch (e) {
      if (e.code === 'history_unavailable') setUnavailable(true);
      else setError(e.message);
      setItems([]);
    }
  }, []);

  // Load when the tab opens, and again after each new generation.
  useEffect(() => { if (active) load(); }, [active, refreshKey, load]);

  const open = async (id) => {
    setBusy(id);
    try {
      onOpen(await getHistoryItem(id));
    } catch (e) {
      toast.error(e.message || 'Could not open it. Please try again.');
    } finally {
      setBusy(null);
    }
  };

  const [pendingDelete, setPendingDelete] = useState(null);

  const remove = async (id) => {
    setPendingDelete(null);
    setBusy(id);
    try {
      await deleteHistoryItem(id);
      setItems((list) => (list || []).filter((i) => i.id !== id));
      toast.success('Deleted');
    } catch (e) {
      toast.error(e.message || 'Could not delete it. Please try again.');
    } finally {
      setBusy(null);
    }
  };

  const shown = (items || []).filter((i) => filter === 'all' || i.type === filter);

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
      <PageHeader
        title="My scripts"
        subtitle="Everything you’ve made, newest first. Open one to copy it, export it or turn it into video prompts."
        right={<Button variant="secondary" icon="refresh" onClick={load}>Refresh</Button>}
      />

      <div className="mt-6 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button key={f.id} type="button" onClick={() => setFilter(f.id)} aria-pressed={filter === f.id}
            className={cx('rounded-full px-3.5 py-1.5 text-sm font-semibold transition',
              filter === f.id ? 'bg-ink text-white' : 'bg-white text-zinc-600 ring-1 ring-inset ring-zinc-200 hover:bg-zinc-50')}>
            {f.label}
          </button>
        ))}
      </div>

      <div className="mt-5">
        {error && <Alert onClose={() => setError('')}>{error}</Alert>}

        {unavailable && (
          <Card className="p-6 text-center sm:p-8">
            <p className="text-[15px] font-semibold text-zinc-900">History is almost ready</p>
            <p className="mt-1.5 text-sm text-zinc-500">Your latest result is still kept on this device. Your full history will show here soon.</p>
          </Card>
        )}

        {items === null && (
          <div className="space-y-3">
            {[0, 1, 2].map((n) => <div key={n} className="h-[76px] animate-pulse rounded-2xl bg-white ring-1 ring-zinc-200/70" />)}
          </div>
        )}

        {items !== null && !unavailable && shown.length === 0 && !error && (
          <Card className="flex flex-col items-center p-8 text-center sm:p-10">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-500"><Icon name="clock" className="h-7 w-7" /></span>
            <p className="mt-4 text-[17px] font-bold text-zinc-950">Nothing here yet</p>
            <p className="mt-1.5 max-w-sm text-sm text-zinc-500">Every script, ad and prompt set you make is saved here automatically, so a refresh never loses your work.</p>
          </Card>
        )}

        {shown.length > 0 && (
          <ul className="space-y-3">
            {shown.map((item) => (
              <li key={item.id}>
                <Card className="flex items-center gap-4 p-4 sm:px-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-zinc-50 text-brand-500 ring-1 ring-zinc-200/70">
                    <Icon name={TYPE_ICON[item.type] || 'script'} className="h-5 w-5" />
                  </span>
                  <button type="button" onClick={() => open(item.id)} className="min-w-0 flex-1 text-left">
                    <span className="block truncate text-[15px] font-semibold text-zinc-900">{item.title || 'Untitled'}</span>
                    <span className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[13px] text-zinc-500">
                      <span>{TYPE_LABELS[item.type] || item.type}</span>
                      {item.type === 'video_prompt' && item.model && <span>· {item.model}</span>}
                      <span>· {when(item.created_at)}</span>
                    </span>
                  </button>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <Button size="sm" variant="secondary" loading={busy === item.id} onClick={() => open(item.id)}>Open</Button>
                    <button type="button" onClick={() => setPendingDelete(item.id)} disabled={busy === item.id} aria-label="Delete"
                      className="rounded-xl p-2 text-zinc-400 transition hover:bg-zinc-100 hover:text-red-600 disabled:opacity-50">
                      <Icon name="trash" className="h-[18px] w-[18px]" />
                    </button>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        )}
      </div>
      {items?.length > 0 && <p className="mt-4 text-center text-[13px] text-zinc-400"><Badge tone="zinc">{items.length}</Badge> saved</p>}
      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete this from your history?"
        message="It will be removed from My scripts for good. This can’t be undone."
        confirmLabel="Delete"
        onConfirm={() => remove(pendingDelete)}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}
