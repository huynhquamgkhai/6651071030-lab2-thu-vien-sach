import { useCallback, useMemo, useState } from 'react';
import { LANGUAGES, SUBJECTS } from '../api';
import type { Filters } from '../types';
import { debounce } from '../utils';

interface Props { filters: Filters; onChange: (patch: Partial<Filters>) => void; onReset: () => void }

const field =
  'w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-900';

export default function FilterBar({ filters, onChange, onReset }: Props) {
  const [text, setText] = useState(filters.q);
  const [prevQ, setPrevQ] = useState(filters.q);
  if (filters.q !== prevQ) {
    setPrevQ(filters.q);
    setText(filters.q);
  }

  const pushQuery = useCallback((q: string) => onChange({ q }), [onChange]);
  const debouncedPush = useMemo(() => debounce(pushQuery, 300), [pushQuery]);

  return (
    <form role="search" onSubmit={(e) => e.preventDefault()} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      <div className="sm:col-span-2">
        <label htmlFor="q" className="mb-1 block text-sm font-medium">Tên sách hoặc tác giả</label>
        <input
          id="q"
          type="search"
          value={text}
          placeholder="Ví dụ: Harry Potter"
          onChange={(e) => {
            setText(e.target.value);
            debouncedPush(e.target.value);
          }}
          className={field}
        />
      </div>
      <div>
        <label htmlFor="lang" className="mb-1 block text-sm font-medium">Ngôn ngữ</label>
        <select id="lang" value={filters.lang} onChange={(e) => onChange({ lang: e.target.value })} className={field}>
          {LANGUAGES.map((l) => <option key={l.value} value={l.value}>{l.label}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="subject" className="mb-1 block text-sm font-medium">Chủ đề</label>
        <select id="subject" value={filters.subject} onChange={(e) => onChange({ subject: e.target.value })} className={field}>
          {SUBJECTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label htmlFor="from" className="mb-1 block text-sm font-medium">Từ năm</label>
          <input id="from" type="number" min={1400} max={2100} value={filters.from}
            onChange={(e) => onChange({ from: e.target.value })} className={field} />
        </div>
        <div>
          <label htmlFor="to" className="mb-1 block text-sm font-medium">Đến năm</label>
          <input id="to" type="number" min={1400} max={2100} value={filters.to}
            onChange={(e) => onChange({ to: e.target.value })} className={field} />
        </div>
      </div>
      <div className="sm:col-span-2 lg:col-span-5">
        <button type="button" onClick={onReset}
          className="rounded-md border border-slate-300 px-3 py-1.5 text-sm hover:bg-slate-100 dark:border-slate-600 dark:hover:bg-slate-800">
          Xóa bộ lọc
        </button>
      </div>
    </form>
  );
}
