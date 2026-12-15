import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MAX_PAGES, PAGE_SIZE, searchBooks } from '../api';
import BookCard from '../components/BookCard';
import FilterBar from '../components/FilterBar';
import Pagination from '../components/Pagination';
import SkeletonCard from '../components/SkeletonCard';
import type { BookPage, Filters } from '../types';

export default function ListPage() {
  const [params, setParams] = useSearchParams();
  const [data, setData] = useState<BookPage | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [retry, setRetry] = useState(0);

  const filters: Filters = useMemo(
    () => ({
      q: params.get('q') ?? '',
      lang: params.get('lang') ?? '',
      subject: params.get('subject') ?? '',
      from: params.get('from') ?? '',
      to: params.get('to') ?? '',
      page: Math.max(1, Number(params.get('page')) || 1),
    }),
    [params],
  );

  const update = useCallback(
    (patch: Partial<Filters>) => {
      setParams((prev) => {
        const next = new URLSearchParams(prev);
        Object.entries(patch).forEach(([k, v]) => {
          if (v === '' || v === undefined) next.delete(k);
          else next.set(k, String(v));
        });
        if (!('page' in patch)) next.delete('page'); // đổi bộ lọc thì về trang 1
        return next;
      });
    },
    [setParams],
  );

  useEffect(() => {
    const controller = new AbortController();
    setData(null);
    setError(null);
    searchBooks(filters, controller.signal)
      .then(setData)
      .catch((e: unknown) => {
        if (e instanceof DOMException && e.name === 'AbortError') return;
        setError(e instanceof Error ? e.message : 'Đã có lỗi xảy ra');
      });
    return () => controller.abort();
  }, [filters, retry]);

  const totalPages = data ? Math.min(MAX_PAGES, Math.ceil(data.total / PAGE_SIZE)) : 0;

  return (
    <main className="mx-auto max-w-7xl px-4 py-6">
      <h1 className="mb-4 font-serif text-3xl font-bold">Tra cứu sách</h1>
      <FilterBar filters={filters} onChange={update} onReset={() => setParams({})} />

      <p className="mt-6 text-sm text-slate-600 dark:text-slate-300" aria-live="polite">
        {data ? `Tìm thấy ${data.total.toLocaleString('vi-VN')} đầu sách` : error ? '' : 'Đang tải…'}
      </p>

      {error && (
        <div role="alert" className="mt-4 rounded-md border border-red-300 bg-red-50 p-4 text-red-900 dark:border-red-800 dark:bg-red-950 dark:text-red-100">
          <p>{error}. Kiểm tra kết nối mạng rồi thử lại.</p>
          <button type="button" onClick={() => setRetry((n) => n + 1)} className="mt-2 rounded-md bg-brand-dark px-3 py-1.5 text-sm text-white">
            Tải lại
          </button>
        </div>
      )}

      <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {!data && !error && Array.from({ length: PAGE_SIZE }, (_, i) => <SkeletonCard key={i} />)}
        {data?.books.map((b) => <BookCard key={b.id} book={b} />)}
      </ul>

      {data && data.books.length === 0 && (
        <p className="mt-6">Không có sách phù hợp. Thử bỏ bớt bộ lọc hoặc đổi từ khóa.</p>
      )}

      <Pagination page={filters.page} totalPages={totalPages} onPage={(p) => update({ page: p })} />
    </main>
  );
}
