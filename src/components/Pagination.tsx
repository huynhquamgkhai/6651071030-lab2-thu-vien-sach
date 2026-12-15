interface Props { page: number; totalPages: number; onPage: (p: number) => void }

function windowOf(page: number, total: number): number[] {
  const start = Math.max(1, Math.min(page - 2, total - 4));
  const end = Math.min(total, start + 4);
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}

const btn = 'min-w-10 rounded-md border px-3 py-1.5 text-sm disabled:opacity-50';

export default function Pagination({ page, totalPages, onPage }: Props) {
  if (totalPages <= 1) return null;
  return (
    <nav aria-label="Phân trang" className="mt-8 flex flex-wrap items-center justify-center gap-2">
      <button type="button" className={`${btn} border-slate-300 dark:border-slate-600`} disabled={page <= 1} onClick={() => onPage(page - 1)}>
        Trước
      </button>
      {windowOf(page, totalPages).map((p) => (
        <button
          key={p}
          type="button"
          aria-current={p === page ? 'page' : undefined}
          aria-label={`Trang ${p}`}
          onClick={() => onPage(p)}
          className={`${btn} ${p === page ? 'border-brand-dark bg-brand-dark text-white' : 'border-slate-300 dark:border-slate-600'}`}
        >
          {p}
        </button>
      ))}
      <button type="button" className={`${btn} border-slate-300 dark:border-slate-600`} disabled={page >= totalPages} onClick={() => onPage(page + 1)}>
        Sau
      </button>
    </nav>
  );
}
